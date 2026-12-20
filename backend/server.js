import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import enquiryRoutes from './routes/enquiryRoutes.js';
import productRoutes from './routes/productRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigins = new Set([
  process.env.CLIENT_URL || 'http://localhost:5173',
  `http://localhost:${port}`,
]);
const siteDir = fileURLToPath(new URL('../frontend/dist', import.meta.url));

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) return callback(null, true);
      return callback(new Error('This origin is not allowed by CORS.'));
    },
  }),
);
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});
app.use('/api/products', productRoutes);
app.use('/api/enquiries', enquiryRoutes);

// In production, serve the built website too. Any page URL that isn't a file
// (e.g. /products/or-nbr-90) gets index.html, so direct links and refreshes work.
if (existsSync(siteDir)) {
  app.use(express.static(siteDir, { index: false, maxAge: '1d' }));
  app.get(/^\/(?!api\/).*/, (_request, response) => {
    response.sendFile('index.html', { root: siteDir });
  });
}

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Synat backend listening at http://localhost:${port}`);
  if (existsSync(siteDir)) console.log(`Serving the built website at http://localhost:${port}`);
});
