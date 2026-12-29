import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

// WhatsApp and other apps show the preview image only if its address is complete.
// Vercel supplies the site's domain at build time; elsewhere the path stays as it is.
function absolutePreviewImage(): Plugin {
  const domain = loadEnv('production', '.', 'VERCEL_').VERCEL_PROJECT_PRODUCTION_URL;
  return {
    name: 'absolute-preview-image',
    apply: 'build',
    transformIndexHtml: (html) =>
      domain ? html.replaceAll('content="/assets/', `content="https://${domain}/assets/`) : html,
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), absolutePreviewImage()],
  build: {
    rolldownOptions: {
      output: {
        // Keep large libraries in their own long-cached files.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'router', test: /node_modules[\\/](react-router|react-router-dom)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    // Forward API calls to the Express backend during development.
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
