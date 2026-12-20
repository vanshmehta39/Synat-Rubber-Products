import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './components/RootLayout';
import { HomePage } from './pages/HomePage';

// The home page ships in the main bundle; other pages load on first visit.
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // Shown for a moment while a page's code loads on a first, direct visit.
    hydrateFallbackElement: <div className="min-h-dvh bg-paper" />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/products', lazy: () => import('./pages/ProductsPage').then((m) => ({ Component: m.ProductsPage })) },
      {
        path: '/products/:productId',
        lazy: () => import('./pages/ProductDetailPage').then((m) => ({ Component: m.ProductDetailPage })),
      },
      { path: '/enquiry', lazy: () => import('./pages/EnquiryPage').then((m) => ({ Component: m.EnquiryPage })) },
      { path: '*', lazy: () => import('./pages/NotFoundPage').then((m) => ({ Component: m.NotFoundPage })) },
    ],
  },
]);
