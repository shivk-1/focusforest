import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync, unlinkSync } from 'fs';

function renameHtmlPlugin() {
  return {
    name: 'rename-html',
    generateBundle(options, bundle) {
      for (const fileName in bundle) {
        const chunk = bundle[fileName];
        if (chunk.type === 'asset' && chunk.fileName && chunk.fileName.endsWith('.html')) {
          if (fileName.includes('popup') || chunk.fileName.includes('popup')) {
            chunk.fileName = 'popup.html';
          } else if (fileName.includes('newtab') || chunk.fileName.includes('newtab')) {
            chunk.fileName = 'newtab.html';
          }
        }
      }
    },
    writeBundle() {
      const htmlFiles = [
        { src: 'dist/src/popup/index.html', dest: 'dist/popup.html' },
        { src: 'dist/src/newtab/index.html', dest: 'dist/newtab.html' }
      ];

      htmlFiles.forEach(({ src, dest }) => {
        if (existsSync(src)) {
          const targetDir = dest.substring(0, dest.lastIndexOf('/'));
          if (targetDir && !existsSync(targetDir)) {
            mkdirSync(targetDir, { recursive: true });
          }
          copyFileSync(src, dest);
          try {
            unlinkSync(src);
          } catch (e) {
          }
        }
      });

      if (existsSync('manifest.json')) {
        copyFileSync('manifest.json', 'dist/manifest.json');
      }
      if (existsSync('blocked.html')) {
        copyFileSync('blocked.html', 'dist/blocked.html');
      }
      if (existsSync('icons')) {
        if (!existsSync('dist/icons')) {
          mkdirSync('dist/icons', { recursive: true });
        }
      }
    }
  };
}

export default defineConfig({
  base: './', // Use relative paths for Chrome extension
  plugins: [
    react(),
    renameHtmlPlugin()
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: false, // Disable minification to avoid eval
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'src/popup/index.html'),
        newtab: resolve(__dirname, 'src/newtab/index.html'),
        background: resolve(__dirname, 'src/background/background.ts'),
        content: resolve(__dirname, 'src/content/content.ts')
      },
      output: {
        format: 'es',
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === 'background') return 'background.js';
          if (chunkInfo.name === 'content') return 'content.js';
          return 'assets/[name]-[hash].js';
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          // Handle HTML files - put them in root with proper names
          if (assetInfo.name && assetInfo.name.endsWith('.html')) {
            if (assetInfo.name.includes('popup')) {
              return 'popup.html';
            }
            if (assetInfo.name.includes('newtab')) {
              return 'newtab.html';
            }
          }
          return 'assets/[name]-[hash][extname]';
        }
      }
    }
  },
  resolve: {
    alias: {
      '@shared': resolve(__dirname, 'src/shared'),
      '@popup': resolve(__dirname, 'src/popup'),
      '@newtab': resolve(__dirname, 'src/newtab'),
      '@background': resolve(__dirname, 'src/background'),
      '@content': resolve(__dirname, 'src/content')
    }
  }
});

