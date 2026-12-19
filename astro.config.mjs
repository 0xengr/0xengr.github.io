import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import planetscaleLight from './src/themes/planetscale-light.json' with { type: 'json' };
import planetscaleDark from './src/themes/planetscale-dark.json' with { type: 'json' };

export default defineConfig({
  site: 'https://0xengr.github.io',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname === '/blog/') return false;
        if (pathname === '/llms.txt' || pathname === '/llms-full.txt') {
          return false;
        }
        if (pathname.startsWith('/blogs/') && pathname.endsWith('.md')) {
          return false;
        }
        return true;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: planetscaleLight,
        dark: planetscaleDark,
      },
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
