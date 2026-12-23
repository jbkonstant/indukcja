import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://indukcjamed.pl',
  output: 'static',
  build: { format: 'file' }, // kurs-ekg.html w katalogu głównym, żeby działały względne adresy skryptów
  compressHTML: false,
});
