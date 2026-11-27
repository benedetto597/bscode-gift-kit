import preact from '@preact/preset-vite';
import { defineConfig } from 'vitest/config';

// base './' so the build works under any GitHub Pages sub-path. Your photos go in public/photos/.
export default defineConfig({
  base: './',
  plugins: [preact()],
  build: { outDir: 'dist', emptyOutDir: true },
  test: { environment: 'happy-dom' },
});
