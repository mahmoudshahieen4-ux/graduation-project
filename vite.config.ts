import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  if (command === 'build' && process.env.VERCEL) {
    const apiBase = loadEnv(mode, process.cwd(), '').VITE_API_BASE?.trim();
    let apiUrl: URL;
    try {
      apiUrl = new URL(apiBase || '');
    } catch {
      throw new Error('VITE_API_BASE must be set to the HTTPS origin of the production API on Vercel.');
    }

    if (
      apiUrl.protocol !== 'https:' ||
      apiUrl.hostname === 'localhost' ||
      apiUrl.hostname === '127.0.0.1' ||
      apiUrl.pathname !== '/' ||
      apiUrl.search ||
      apiUrl.hash
    ) {
      throw new Error('VITE_API_BASE must be an HTTPS API origin without a path, query, or fragment on Vercel.');
    }
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      // T2.12: Removed external: ['react-is'] - recharts needs it bundled for browser
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/recharts") || id.includes("node_modules/d3-")) {
              return "charts";
            }
            if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) {
              return "react-vendor";
            }
            return undefined;
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
