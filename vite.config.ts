import path from 'path';
import fs from 'fs';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ersetzt im gebauten sw.js den Platzhalter __CACHE_VERSION__ durch App-Version + Build-Kennung,
// damit jeder Build einen neuen Cache-Namen hat. Fehlt der Platzhalter, bricht der Build ab.
const SW_PLACEHOLDER = '__CACHE_VERSION__';
function serviceWorkerCacheName(): Plugin {
  let root = process.cwd();
  let outDir = 'dist';
  return {
    name: 'service-worker-cache-name',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const swPath = path.join(outDir, 'sw.js');
      if (!fs.existsSync(swPath)) {
        throw new Error(`sw.js fehlt im Build-Ordner (${swPath}).`);
      }
      const notes = fs.readFileSync(path.join(root, 'releaseNotes.ts'), 'utf-8');
      const version = /version:\s*["']([^"']+)["']/.exec(notes)?.[1];
      if (!version) {
        throw new Error('Version in releaseNotes.ts nicht gefunden.');
      }
      const source = fs.readFileSync(swPath, 'utf-8');
      if (!source.includes(SW_PLACEHOLDER)) {
        throw new Error(`Platzhalter ${SW_PLACEHOLDER} fehlt in public/sw.js, der Cache-Name würde sich nicht ändern.`);
      }
      const buildId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      fs.writeFileSync(swPath, source.split(SW_PLACEHOLDER).join(`${version}-${buildId}`));
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    // Setzt die Basis-URL für die App.
    // Dies ist entscheidend, damit die Assets von GitHub Pages korrekt geladen werden.
    base: '/Party-Games/',
    plugins: [serviceWorkerCacheName()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    build: {
      rollupOptions: {
        output: {
          // Erzwingt einen festen Namen für die Haupt-JS-Datei, damit der Service Worker sie finden kann.
          // Andere Chunks behalten ihre Hashes, was für das Caching in Ordnung ist.
          entryFileNames: 'assets/index.js',
          assetFileNames: 'assets/[name].[ext]',
        },
      },
    },
  };
});