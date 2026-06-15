import { Router } from 'express';
import { StorefrontConfig } from '../models/StorefrontConfig';
import { Product } from '../models/Product';
import { Category } from '../models/Category';

const router = Router();

// Public route to get the storefront configuration
router.get('/', async (req, res) => {
  try {
    let config = await StorefrontConfig.findOne().sort({ createdAt: -1 });
    if (!config) {
      config = new StorefrontConfig();
      await config.save();
    }
    
    // Also fetch dynamic categories to merge
    const categories = await Category.find({ isVisible: true });
    
    res.json({ success: true, config, categories });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get products by displayLocation
router.get('/collection/:location', async (req, res) => {
  try {
    const { location } = req.params;
    const limit = parseInt(req.query.limit as string) || 30;
    
    const products = await Product.find({ 
      isPublished: true, 
      displayLocations: location 
    }).limit(limit);
    
    res.json({ success: true, products });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
