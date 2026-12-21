import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://indukcja.pl',
  output: 'static',
  build: { format: 'directory' },
  compressHTML: false,
});
