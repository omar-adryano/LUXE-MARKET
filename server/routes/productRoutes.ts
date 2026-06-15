import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  syncProduct,
  recalculatePrices,
  resetPricing,
  getPricingAudit,
  pricingManagerPreview,
  pricingManagerApply
} from '../controllers/productController';
import { protect, admin } from '../middleware/auth';
import { validateProduct } from '../middleware/validation';

const router = Router();

router.post('/pricing-manager/preview', protect, admin, pricingManagerPreview);
router.post('/pricing-manager/apply', protect, admin, pricingManagerApply);

router.get('/', getProducts);
router.get('/pricing-audit', protect, admin, getPricingAudit); // MUST be before /:id
router.get('/:id', getProductById);
router.post('/', protect, admin, validateProduct, createProduct);
router.put('/:id', protect, admin, validateProduct, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

// New CJ automation specific individual bulk action endpoints
router.post('/:id/sync', protect, admin, syncProduct);
router.post('/:id/recalculate-prices', protect, admin, recalculatePrices);
router.post('/:id/reset-pricing', protect, admin, resetPricing);

export default router;
