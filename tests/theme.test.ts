import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildThemeBootScript, createThemeControl } from '../src/lib/theme.ts';

type BootEnv = {
  stored?: string | null;
  readThrows?: boolean;
  prefersDark: boolean;
  initiallyDark?: boolean;
};

function runBootScript(env: BootEnv): boolean {
  let isDark = env.initiallyDark ?? false;
  const window = {
    localStorage: {
      getItem(key: string) {
        assert.equal(key, 'theme');
        if (env.readThrows) throw new Error('storage unavailable');
        return env.stored ?? null;
      },
    },
    matchMedia(query: string) {
      assert.equal(query, '(prefers-color-scheme: dark)');
      return { matches: env.prefersDark };
    },
  };
  const document = {
    documentElement: {
      classList: {
        toggle(token: string, force?: boolean) {
          assert.equal(token, 'dark');
          isDark = Boolean(force);
          return isDark;
        },
      },
    },
  };

  runInNewContext(buildThemeBootScript(), { window, document });
  return isDark;
}

function makeRoot(initiallyDark = false) {
  const classes = new Set<string>(initiallyDark ? ['dark'] : []);
  return {
    classes,
    classList: {
      contains(token: string) {
        return classes.has(token);
      },
      toggle(token: string, force?: boolean) {
        const shouldAdd = force ?? !classes.has(token);
        if (shouldAdd) classes.add(token);
        else classes.delete(token);
        return shouldAdd;
      },
    },
  };
}

function makeToggle() {
  const attributes = new Map<string, string>();
  return {
    attributes,
    setAttribute(name: string, value: string) {
      attributes.set(name, value);
    },
  };
}

function makeStorage(shouldThrow = false) {
  const entries = new Map<string, string>();
  return {
    entries,
    storage: {
      setItem(key: string, value: string) {
        if (shouldThrow) throw new Error('storage unavailable');
        entries.set(key, value);
      },
    },
  };
}

test('boot: a valid stored preference wins over the system color scheme', () => {
  assert.equal(runBootScript({ stored: 'dark', prefersDark: false }), true);
  assert.equal(runBootScript({ stored: 'light', prefersDark: true }), false);
});

test('boot: missing or invalid storage falls back to the system color scheme', () => {
  for (const stored of [null, undefined, '', 'system', 'DARK', 'anything']) {
    assert.equal(runBootScript({ stored, prefersDark: true }), true);
    assert.equal(runBootScript({ stored, prefersDark: false }), false);
  }
});

test('boot: unreadable storage falls back to the system color scheme', () => {
  assert.equal(runBootScript({ readThrows: true, prefersDark: true }), true);
  assert.equal(runBootScript({ readThrows: true, prefersDark: false }), false);
});

test('boot: resolves an existing dark class to light when appropriate', () => {
  assert.equal(
    runBootScript({ stored: 'light', prefersDark: false, initiallyDark: true }),
    false,
  );
  assert.equal(
    runBootScript({ stored: 'dark', prefersDark: true, initiallyDark: true }),
    true,
  );
});

test('control: reads the live theme from html.dark', () => {
  const root = makeRoot(true);
  const lightRoot = makeRoot(false);
  const { storage } = makeStorage();

  assert.equal(createThemeControl({ root, storage, toggles: [] }).next(), 'light');
  assert.equal(createThemeControl({ root: lightRoot, storage, toggles: [] }).next(), 'dark');
});

test('control: sync reflects the current theme on all toggles', () => {
  const first = makeToggle();
  const second = makeToggle();
  const { storage } = makeStorage();

  createThemeControl({ root: makeRoot(true), storage, toggles: [first, second] }).sync();

  for (const toggle of [first, second]) {
    assert.equal(toggle.attributes.get('aria-pressed'), 'true');
    assert.equal(toggle.attributes.get('aria-label'), 'Switch to light theme');
    assert.equal(toggle.attributes.get('title'), 'Switch to light theme');
  }
});

test('control: set applies the class, persists the preference, and updates toggles', () => {
  const root = makeRoot(false);
  const toggle = makeToggle();
  const { storage, entries } = makeStorage();
  const control = createThemeControl({ root, storage, toggles: [toggle] });

  control.set('dark');
  assert.equal(root.classes.has('dark'), true);
  assert.equal(entries.get('theme'), 'dark');
  assert.equal(toggle.attributes.get('aria-pressed'), 'true');
  assert.equal(toggle.attributes.get('aria-label'), 'Switch to light theme');

  control.set('light');
  assert.equal(root.classes.has('dark'), false);
  assert.equal(entries.get('theme'), 'light');
  assert.equal(toggle.attributes.get('aria-pressed'), 'false');
  assert.equal(toggle.attributes.get('aria-label'), 'Switch to dark theme');
});

test('control: next returns the opposite of the live theme', () => {
  const root = makeRoot(false);
  const { storage } = makeStorage();
  const control = createThemeControl({ root, storage, toggles: [] });

  assert.equal(control.next(), 'dark');
  control.set('dark');
  assert.equal(control.next(), 'light');
});

test('control: storage failures do not block applying the theme', () => {
  const root = makeRoot(false);
  const toggle = makeToggle();
  const { storage } = makeStorage(true);
  const control = createThemeControl({ root, storage, toggles: [toggle] });

  control.set('dark');
  assert.equal(root.classes.has('dark'), true);
  assert.equal(toggle.attributes.get('aria-pressed'), 'true');
  assert.equal(toggle.attributes.get('aria-label'), 'Switch to light theme');
});
