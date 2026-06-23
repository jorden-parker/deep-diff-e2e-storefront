import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deterministic mock API served by the dev server itself, so `npm run dev` serves
// the app + its /api endpoints together (same origin). No timestamps/randomness —
// control routes must render byte-identically across branches for the visual diff.
const API = {
  '/api/summary': {
    title: 'Northwind Outfitters',
    tagline: 'Gear for every trail.',
    stats: { customers: 2840, orders: 19210 },
  },
  '/api/products': [
    { id: 'p1', name: 'Trail Jacket', price: 129 },
    { id: 'p2', name: 'Summit Pack', price: 89 },
    { id: 'p3', name: 'Cloud Tent', price: 240 },
  ],
  '/api/team': {
    members: [
      { name: 'Ada Reyes', role: 'Founder' },
      { name: 'Sam Okafor', role: 'Design' },
    ],
  },
};

export default defineConfig({
  appType: 'spa', // serve index.html for /products, /about, … so client routing works
  plugins: [
    react(),
    {
      name: 'mock-api',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = (req.url || '').split('?')[0];
          if (Object.prototype.hasOwnProperty.call(API, url)) {
            res.setHeader('content-type', 'application/json');
            res.end(JSON.stringify(API[url]));
            return;
          }
          next();
        });
      },
    },
  ],
});
