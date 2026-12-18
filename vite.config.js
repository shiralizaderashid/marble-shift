import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function copyAssetsPlugin() {
  return {
    name: 'copy-game-assets',
    closeBundle() {
      const srcDir = path.resolve('assets');
      const destDir = path.resolve('dist/assets');
      if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true, force: true });
      }
      fs.writeFileSync(path.resolve('dist/.nojekyll'), '');
    }
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  server: {
    host: '127.0.0.1',
    port: 5173
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        entryFileNames: 'src/bundle/[name]-[hash].js',
        chunkFileNames: 'src/bundle/[name]-[hash].js'
      }
    }
  },
  plugins: [copyAssetsPlugin()]
});
