import node from '@astrojs/node';
import { defineConfig } from 'astro/config';
import tina from '@tinacms/astro/integration';
import mdx from '@astrojs/mdx';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [tina(), react(), mdx()],
  vite: {
    plugins: [tinaAdminDevRedirect(), tailwindcss()],
    ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] },
  },
});