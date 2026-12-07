import { resolve } from 'node:path';
import { defineConfig } from 'electron-vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  main: {
    build: {
      rolldownOptions: {
        input: { index: resolve('electron/main.ts') },
      },
    },
  },
  renderer: {
    root: 'src',
    plugins: [react()],
    resolve: {
      alias: { '@': resolve('src') },
    },
    build: {
      rolldownOptions: {
        input: resolve('src/index.html'),
      },
    },
  },
});
