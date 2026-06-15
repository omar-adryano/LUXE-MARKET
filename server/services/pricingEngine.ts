import { StorefrontConfig } from '../models/StorefrontConfig';

export class PricingEngine {
  static async calculatePrice(supplierCost: number, shippingCost: number): Promise<{ salePrice: number, originalPrice: number }> {
    const baseCost = (supplierCost || 0) + (shippingCost || 0);

    let config = await StorefrontConfig.findOne().sort({ createdAt: -1 });
    const t1 = config?.profitTier1 != null ? config.profitTier1 : 1;
    const t2 = config?.profitTier2 != null ? config.profitTier2 : 5;
    const t3 = config?.profitTier3 != null ? config.profitTier3 : 10;

    let profit = 0;
    if (baseCost <= 50) {
      profit = t1;
    } else if (baseCost > 50 && baseCost <= 100) {
      profit = t2;
    } else {
      profit = t3;
    }

    // Final Selling Price = baseCost + profit
    let finalSellingPrice = baseCost + profit;

    // No hidden calculations, no PayPal fees, no artificial .99 rounding.
    // The prompt explicitly forbids PayPal fees, multipliers, percentages, and hidden logic.
    // But then: "No hidden calculations."
    
    // We remove the artificial original price generation with random discounts too.
    let originalPrice = finalSellingPrice;

    return {
      salePrice: finalSellingPrice,
      originalPrice: originalPrice
    };
  }
}
