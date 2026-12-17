import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://cdglissov.github.io',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()]
  },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true
    }
  }
});
