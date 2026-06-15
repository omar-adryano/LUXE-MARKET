import { Request, Response, NextFunction } from 'express';
import { Product } from '../models/Product';
import { APIError } from '../middleware/errorHandler';
import mongoose from 'mongoose';

// @desc    Get all products with searching and filtering
// @route   GET /api/products
// @access  Public
export async function getProducts(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const { category, search, sort } = req.query;

  const query: any = {};

  if (category && category !== 'All' && category !== '') {
    query.category = { $regex: new RegExp(category as string, 'i') };
  }

  if (search && search !== '') {
    query.$or = [
      { name: { $regex: new RegExp(search as string, 'i') } },
      { description: { $regex: new RegExp(search as string, 'i') } },
    ];
  }

  try {
    let apiCall = Product.find(query);

    // Dynamic High Density Sorting Option
    if (sort === 'price-asc') {
      apiCall = apiCall.sort({ price: 1 });
    } else if (sort === 'price-desc') {
      apiCall = apiCall.sort({ price: -1 });
    } else if (sort === 'rating') {
      apiCall = apiCall.sort({ rating: -1 });
    } else {
      apiCall = apiCall.sort({ createdAt: -1 }); // default newest items
    }

    const products = await apiCall;
    res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    next(error);
  }
}

// @desc    Get single product details
// @route   GET /api/products/:id
// @access  Public
export async function getProductById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      next(new APIError('Requested product not found', 404));
      return;
    }
    const product = await Product.findById(req.params.id);
    if (!product) {
      next(new APIError('Requested product not found', 404));
      return;
    }
    res.json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
}

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export async function createProduct(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const productData = {
      ...req.body,
      source: req.body.source || 'manual',
    };
    const product = await Product.create(productData);
    res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
}

// @desc    Update a product listing
// @route   PUT /api/products/:id
// @access  Private/Admin
export async function updateProduct(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      next(new APIError('Product details update target not found', 404));
      return;
    }
    const existingProduct = await Product.findById(req.params.id);
    if (!existingProduct) {
      next(new APIError('Product details update target not found', 404));
      return;
    }

    if (existingProduct.source === 'cj' && req.body.category && !existingProduct.cjCategory) {
      req.body.cjCategory = existingProduct.category;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
}

// @desc    Delete a product item
// @route   DELETE /api/products/:id
// @access  Private/Admin
export async function deleteProduct(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      next(new APIError('Product deletion target not found', 404));
      return;
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      next(new APIError('Product deletion target not found', 404));
      return;
    }
    res.json({
      success: true,
      message: 'Product removed successfully',
    });
  } catch (error) {
    next(error);
  }
}

import { CJDropshippingService } from '../services/aliexpressService';
import { ShippingCache } from '../models/ShippingCache';

// @desc    Sync a specific product with CJ Dropshipping
// @route   POST /api/products/:id/sync
// @access  Private/Admin
export async function syncProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.source !== 'cj') {
      res.status(400).json({ success: false, message: 'Invalid product or not a CJ product' });
      return;
    }

    const cjData = await CJDropshippingService.getProductInfo(product.aliexpressProductId || '');
    if (!cjData) {
      res.status(400).json({ success: false, message: 'Could not fetch data from CJ' });
      return;
    }

    let stock = 0;
    let supplierCost = 0;
    let weight = product.weight;
    
    if (cjData.variants && cjData.variants.length > 0) {
       stock = Number(cjData.variants[0].variantKey) || Number(cjData.variants[0].variantInventory) || Number(cjData.variants[0].inventory) || 0;
       supplierCost = Number(cjData.variants[0].variantSellPrice) || Number(cjData.variants[0].sellPrice) || 0;
       weight = Number(cjData.variants[0].variantWeight) || Number(cjData.variants[0].weight) || weight;
    } else {
       stock = Number(cjData.inventory) || 0;
       supplierCost = Number(cjData.sellPrice) || 0;
       weight = Number(cjData.weight) || weight;
    }

    product.stock = stock;
    product.weight = weight;
    if (supplierCost > 0) {
       product.supplierCost = supplierCost;
    }
    
    if (cjData.productWeight) product.weight = Number(cjData.productWeight);

    // Update availability
    product.isPublished = stock > 0;
    
    if (supplierCost > 0 && !product.isManualPrice) {
       let shippingCost = product.shippingCost || 0;
       if (shippingCost === 0 && product.vid) {
         const cache = await ShippingCache.findOne({ vid: product.vid, countryCode: 'US' });
         if (cache && cache.shippingCost) {
           shippingCost = cache.shippingCost;
         }
       }
       const { salePrice, originalPrice } = await PricingEngine.calculatePrice(supplierCost, shippingCost);
       product.price = salePrice;
       product.originalPrice = originalPrice;
    }
    
    if (cjData.variants) {
      product.cjVariants = cjData.variants;
    }

    product.lastCostSync = new Date();
    await product.save();
    
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
}

// @desc    Recalculate prices
// @route   POST /api/products/:id/recalculate-prices
// @access  Private/Admin
import { PricingEngine } from '../services/pricingEngine';

export async function recalculatePrices(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
     const product = await Product.findById(req.params.id);
     if (!product || product.source !== 'cj') {
         res.status(400).json({ success: false, message: 'Invalid product or not CJ' });
         return;
     }

     if (product.isManualPrice) {
         res.json({ success: true, message: 'Price is manual, skipping' });
         return;
     }

     if (!product.vid) {
         res.json({ success: true, message: 'Missing VID, skipping', status: 'skipped', reason: 'missing VID' });
         return;
     }

     const cache = await ShippingCache.findOne({ vid: product.vid, countryCode: 'US' });
     if (!cache || !cache.shippingCost) {
         res.json({ success: true, message: 'Missing Shipping Data, skipping', status: 'skipped', reason: 'missing ShippingCache' });
         return;
     }

     let shippingCost = cache.shippingCost;

     const cjCost = product.supplierCost || 0; // Use the stored real supplier cost

     const { salePrice, originalPrice } = await PricingEngine.calculatePrice(cjCost, shippingCost);

     product.price = salePrice;
     product.originalPrice = originalPrice;
     await product.save();

     res.json({ success: true, product, status: 'recalculated' });
  } catch(error) {
     next(error);
  }
}

// @desc    Get pricing audit results for CJ products
// @route   GET /api/products/pricing-audit
// @access  Private/Admin
export async function getPricingAudit(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const products = await Product.find({ source: 'cj' });
    const caches = await ShippingCache.find({ countryCode: 'US' });
    
    const shippingMap = new Map();
    caches.forEach(c => {
        if (c.vid && c.shippingCost) {
            shippingMap.set(c.vid, c.shippingCost);
        }
    });

    let validProducts = 0;
    let skippedProducts = 0;
    let dataErrors = 0;
    let heavyShippingItems = 0;

    const recalculated = [];
    const skipped = [];

    for (const p of products) {
        if (!p.vid) {
            skippedProducts++;
            skipped.push({ id: p._id, name: p.name, reason: 'missing VID' });
            continue;
        }

        const origPrice = p.originalPrice || 0;
        
        if (origPrice <= 0.05) {
            skippedProducts++;
            dataErrors++;
            skipped.push({ id: p._id, name: p.name, reason: 'originalPrice <= 0.05' });
            continue;
        }

        const shipCost = shippingMap.get(p.vid);
        
        if (shipCost === undefined) {
            skippedProducts++;
            skipped.push({ id: p._id, name: p.name, reason: 'missing ShippingCache' });
            continue;
        }

        if (shipCost > 50) {
            skippedProducts++;
            heavyShippingItems++;
            skipped.push({ id: p._id, name: p.name, reason: 'shippingCost > 50' });
            continue;
        }

        validProducts++;
        recalculated.push({ id: p._id, name: p.name });
    }

    res.json({
        success: true,
        summary: {
            validProducts,
            skippedProducts,
            dataErrors,
            heavyShippingItems
        },
        report: {
            recalculated,
            skipped
        }
    });
  } catch(error) {
    next(error);
  }
}

// @desc    Reset pricing to original CJ cost
// @route   POST /api/products/:id/reset-pricing
// @access  Private/Admin
export async function resetPricing(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
      const product = await Product.findById(req.params.id);
      if (!product || product.source !== 'cj') {
          res.status(400).json({ success: false, message: 'Invalid product or not a CJ product' });
          return;
      }
      
      const cjCost = product.supplierCost || 0;
      
      // Attempt to get shipping cost
      let shippingCost = product.shippingCost || 0;
      if (shippingCost === 0 && product.vid) {
          const cache = await ShippingCache.findOne({ vid: product.vid, countryCode: 'US' });
          if (cache && cache.shippingCost) {
              shippingCost = cache.shippingCost;
          }
      }

      const { salePrice, originalPrice } = await PricingEngine.calculatePrice(cjCost, shippingCost);

      product.price = salePrice;
      product.originalPrice = originalPrice;
      product.isManualPrice = false;
      await product.save();

      res.json({ success: true, product });
  } catch(error) {
      next(error);
  }
}

export async function pricingManagerPreview(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { profitTier1, profitTier2, profitTier3 } = req.body;
    
    // Fallbacks just in case
    const t1 = profitTier1 ?? 1;
    const t2 = profitTier2 ?? 5;
    const t3 = profitTier3 ?? 10;

    const products = await Product.find({ source: 'cj' });
    
    let totalOldPrice = 0;
    let totalNewPrice = 0;
    let affectedCount = 0;
    const samples: any[] = [];
    
    for (const p of products) {
       let supplier = p.supplierCost || 0;
       let shipping = p.shippingCost || 0;
       
       if (shipping === 0 && p.vid) {
         const cache = await ShippingCache.findOne({ vid: p.vid, countryCode: 'US' });
         if (cache && cache.shippingCost) {
            shipping = cache.shippingCost;
         }
       }
       
       const base = supplier + shipping;
       let profit = base <= 50 ? t1 : (base <= 100 ? t2 : t3);
       
       let salePrice = base + profit;
       
       if (salePrice !== p.price) {
           affectedCount++;
           totalOldPrice += (p.price || 0);
           totalNewPrice += salePrice;
           
           if (samples.length < 5) {
               samples.push({
                   name: p.name,
                   oldPrice: p.price,
                   newPrice: salePrice
               });
           }
       }
    }
    
    res.json({
        success: true,
        preview: {
            affectedCount,
            avgOldPrice: affectedCount > 0 ? (totalOldPrice / affectedCount) : 0,
            avgNewPrice: affectedCount > 0 ? (totalNewPrice / affectedCount) : 0,
            samples
        }
    });

  } catch(error) {
      next(error);
  }
}

export async function pricingManagerApply(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { profitTier1, profitTier2, profitTier3 } = req.body;
    
    const StorefrontConfig = mongoose.model('StorefrontConfig');
    let config = await StorefrontConfig.findOne().sort({ createdAt: -1 });
    if (!config) {
       config = new StorefrontConfig();
    }
    config.profitTier1 = profitTier1;
    config.profitTier2 = profitTier2;
    config.profitTier3 = profitTier3;
    await config.save();

    const t1 = profitTier1 ?? 1;
    const t2 = profitTier2 ?? 5;
    const t3 = profitTier3 ?? 10;

    const products = await Product.find({ source: 'cj' });
    let updatedCount = 0;
    
    for (const p of products) {
       let supplier = p.supplierCost || 0;
       let shipping = p.shippingCost || 0;
       
       if (shipping === 0 && p.vid) {
         const cache = await ShippingCache.findOne({ vid: p.vid, countryCode: 'US' });
         if (cache && cache.shippingCost) {
            shipping = cache.shippingCost;
         }
       }
       
       const base = supplier + shipping;
       let profit = base <= 50 ? t1 : (base <= 100 ? t2 : t3);
       
       let salePrice = base + profit;
       
       p.price = salePrice;
       p.originalPrice = salePrice;
       p.isManualPrice = false;
       await p.save();
       updatedCount++;
    }
    
    res.json({
       success: true,
       updatedCount
    });

  } catch(error) {
      next(error);
  }
}
