import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://indukcjamed.pl',
  output: 'static',
  build: { format: 'directory' },
  compressHTML: false,
});
