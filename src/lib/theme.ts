export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';
const DARK_CLASS = 'dark';
const SYSTEM_DARK_QUERY = '(prefers-color-scheme: dark)';

const LABELS: Record<Theme, string> = {
  dark: 'Switch to light theme',
  light: 'Switch to dark theme',
};

type ClassListLike = {
  contains(token: string): boolean;
  toggle(token: string, force?: boolean): boolean;
};

export type ThemeRoot = {
  classList: ClassListLike;
};

export type ThemeStorage = {
  setItem(key: string, value: string): void;
};

export type ThemeToggleTarget = {
  setAttribute(name: string, value: string): void;
};

export type ThemeControlDeps = {
  root: ThemeRoot;
  storage: ThemeStorage;
  toggles: Iterable<ThemeToggleTarget>;
};

export type ThemeControl = {
  sync(): void;
  next(): Theme;
  set(theme: Theme): void;
};

function currentTheme(root: ThemeRoot): Theme {
  return root.classList.contains(DARK_CLASS) ? 'dark' : 'light';
}

function syncToggles(toggles: Iterable<ThemeToggleTarget>, theme: Theme): void {
  const label = LABELS[theme];
  for (const toggle of toggles) {
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  }
}

/**
 * Owns runtime theme state: reads the live theme from `html.dark`, applies
 * changes, persists the preference best-effort, and syncs toggle affordances.
 */
export function createThemeControl({
  root,
  storage,
  toggles,
}: ThemeControlDeps): ThemeControl {
  const targets = [...toggles];

  return {
    sync() {
      syncToggles(targets, currentTheme(root));
    },
    next() {
      return currentTheme(root) === 'dark' ? 'light' : 'dark';
    },
    set(theme) {
      root.classList.toggle(DARK_CLASS, theme === 'dark');
      try {
        storage.setItem(STORAGE_KEY, theme);
      } catch {
        /* storage might be unavailable */
      }
      syncToggles(targets, theme);
    },
  };
}

function scriptString(value: string): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/**
 * Generates the synchronous pre-paint script injected into the document head.
 * Only exact stored values count; otherwise the system color scheme decides.
 */
export function buildThemeBootScript(): string {
  return `(function () {
  var stored = null;
  try {
    stored = window.localStorage.getItem(${scriptString(STORAGE_KEY)});
  } catch (error) {
    stored = null;
  }
  var dark;
  if (stored === ${scriptString('dark')} || stored === ${scriptString('light')}) {
    dark = stored === ${scriptString('dark')};
  } else {
    dark = window.matchMedia(${scriptString(SYSTEM_DARK_QUERY)}).matches;
  }
  document.documentElement.classList.toggle(${scriptString(DARK_CLASS)}, dark);
})();`;
}
