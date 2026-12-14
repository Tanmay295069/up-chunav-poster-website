import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function cleanLegalRoutes() {
  const rewrite = (req, _res, next) => {
    const pathname = req.url?.split('?')[0];
    if (pathname === '/privacy-policy' || pathname === '/privacy-policy/') {
      req.url = '/privacy-policy.html';
    } else if (pathname === '/terms-and-conditions' || pathname === '/terms-and-conditions/') {
      req.url = '/terms-and-conditions.html';
    }
    next();
  };

  return {
    name: 'clean-legal-routes',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [react(), cleanLegalRoutes()],
});
