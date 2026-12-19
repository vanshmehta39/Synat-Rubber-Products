import { Router } from 'express';
import {
  getAllProducts,
  getFeaturedProducts,
  getProductBySlug,
  getProductsByCategory,
  getProductsByMaterial,
} from '../controllers/productController.js';

const router = Router();

router.get('/', getAllProducts);
router.get('/featured', getFeaturedProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/material/:material', getProductsByMaterial);
router.get('/:slug', getProductBySlug);

export default router;
