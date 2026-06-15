import fetch from 'node-fetch';
import { APIError } from '../middleware/errorHandler';
import { Product } from '../models/Product';
import { CJShippingService } from './cjShippingService';
import { PricingEngine } from './pricingEngine';

/**
 * Service to interact with CJ Dropshipping API (replacing AliExpress RapidAPI)
 */
export class CJDropshippingService {
  private static cachedToken: string | null = null;
  private static tokenExpiry: Date | null = null;
  private static BASE_URL = 'https://developers.cjdropshipping.com/api2.0/v1';

  /**
   * Auto-authenticate and cache token
   */
  private static async getAccessToken(): Promise<string> {
    if (this.cachedToken && this.tokenExpiry && new Date() < this.tokenExpiry) {
      return this.cachedToken;
    }

    const email = process.env.CJ_API_EMAIL;
    const apiKey = process.env.CJ_API_KEY;

    if (!email || !apiKey) {
      throw new APIError('CJ Dropshipping credentials not configured.', 500);
    }

    try {
      const response = await fetch(`${this.BASE_URL}/authentication/getAccessToken`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: apiKey }),
      });

      const data = await response.json() as any;
      if (!data.success || !data.data?.accessToken) {
        throw new Error(data.message || 'Authentication failed');
      }

      this.cachedToken = data.data.accessToken;
      // Token usually expires after some time, parse expiry if possible or set a default (e.g. 24h)
      if (data.data.accessTokenExpiryDate) {
        this.tokenExpiry = new Date(data.data.accessTokenExpiryDate);
      } else {
        const expiry = new Date();
        expiry.setHours(expiry.getHours() + 12);
        this.tokenExpiry = expiry;
      }

      return this.cachedToken!;
    } catch (error: any) {
      console.error('[CJDropshipping.getAccessToken] error:', error);
      throw new APIError(`Failed to authenticate with CJ Dropshipping: ${error.message}`, 500);
    }
  }

  /**
   * Search products by keyword or category
   */
  static async getProducts(keyword: string = '', page: number = 1) {
    try {
      const token = await this.getAccessToken();
      const maxKeywordLength = 100;
      const safeKeyword = keyword.length > maxKeywordLength ? keyword.substring(0, maxKeywordLength) : keyword;
      const encodedKeyword = safeKeyword ? encodeURIComponent(safeKeyword) : '';
      // Always pass keyWord to CJ API, though it might be ignored without strict params.
      const url = `${this.BASE_URL}/product/list?pageNum=${page}&pageSize=50${encodedKeyword ? `&keyword=${encodedKeyword}` : ''}`;
      
      // limit url logging length
      const displayUrl = url.length > 200 ? url.substring(0, 200) + '...' : url;
      console.log(`[CJDropshipping] Searching payload: GET ${displayUrl}`);
      
      const response = await fetch(url, {
        headers: { 'CJ-Access-Token': token }
      });

      const data = await response.json() as any;
      console.log(`[CJDropshipping] Response: status ${response.status}, success body: ${data.success}, items: ${data.data?.list?.length || 0}`);
      
      if (!data.success) {
        throw new Error(data.message || 'Product search failed');
      }
      
      if (keyword && data.data && data.data.list) {
          // Fallback logic cleanup: If we provided a keyword, but the returned results don't contain it,
          // CJ API probably ignored the keyword and returned random trending items.
          // Filter to strictly match the keyword to avoid displaying unrelated random products.
          const searchTerms = keyword.toLowerCase().split(/\s+/).filter(w => w.length > 1);
          
          if (searchTerms.length > 0) {
              const exactFiltered = data.data.list.filter((p: any) => {
                  const text = `${p.productNameEn || ''} ${p.categoryName || ''}`.toLowerCase();
                  return searchTerms.some(term => text.includes(term));
              });
              
              if (exactFiltered.length === 0) {
                 const displayKeyword = keyword.length > 50 ? keyword.substring(0, 50) + '...' : keyword;
                 return { pageNum: 1, total: 0, list: [], message: `CJ Dropshipping API returned 0 legitimate results for product keyword "${displayKeyword}". Try fetching by exact Product URL.` };
              }
              // Replace the list with our filtered list
              data.data.list = exactFiltered;
          }
      }

      return data.data; // Usually an object with { pageNum, total, list: [...] }
    } catch (error: any) {
      console.error('[CJDropshipping.getProducts] error:', error);
      throw new APIError(error.message || `Failed to fetch products from CJ Dropshipping`, 500);
    }
  }

  /**
   * Get product info
   */
  static async getProductInfo(productId: string) {
    try {
      const token = await this.getAccessToken();
      // Using /product/query as it retrieves full details for a pid
      const response = await fetch(`${this.BASE_URL}/product/query?pid=${productId}`, {
        headers: { 'CJ-Access-Token': token }
      });

      const data = await response.json() as any;
      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch product info');
      }

      return data.data;
    } catch (error: any) {
      console.error('[CJDropshipping.getProductInfo] error:', error);
      throw new APIError(`Failed to fetch product info: ${error.message}`, 500);
    }
  }

  /**
   * Import product to MongoDB
   */
  static async importProductToDB(productId: string, fallbackImage?: string) {
    try {
      const info = await this.getProductInfo(productId);
      if (!info || !info.productNameEn) {
        throw new APIError('Invalid product data received from CJ Dropshipping', 400);
      }

      const existingProduct = await Product.findOne({ aliexpressProductId: productId });
      if (existingProduct) {
        throw new APIError('Product is already imported', 409);
      }

      let finalImage = fallbackImage || info.productImageSet?.[0] || info.bigImage || '';
      if (!fallbackImage && info.productImage) {
        try {
          const parsed = JSON.parse(info.productImage);
          if (Array.isArray(parsed) && parsed.length > 0) finalImage = parsed[0];
          else if (typeof parsed === 'string') finalImage = parsed;
        } catch {
          if (typeof info.productImage === 'string') finalImage = info.productImage;
        }
      }

      let supplierCost = 0;
      if (info.sellPrice) supplierCost = Number(info.sellPrice);
      else if (info.variants && info.variants.length > 0) supplierCost = Number(info.variants[0].variantSellPrice) || Number(info.variants[0].sellPrice) || 0;
      
      let shippingCost = 0;
      const vid = info.variants?.[0]?.vid || '';
      
      if (vid) {
        // Automatically fetch real shipping cost to US as baseline
        const fetchedShippingCost = await CJShippingService.updateCacheForVariant(vid, 'US');
        if (fetchedShippingCost !== null) {
          shippingCost = fetchedShippingCost;
        }
      }
      
      let totalCost = supplierCost + shippingCost;
      
      const { salePrice, originalPrice } = await PricingEngine.calculatePrice(supplierCost, shippingCost);

      const importedProductData = {
         name: info.productNameEn || info.productName,
         category: info.categoryName || 'Imported CJ',
         cjCategory: info.categoryName || 'Imported CJ',
         price: salePrice,
         originalPrice: originalPrice,
         supplierCost: supplierCost,
         shippingCost: shippingCost,
         totalCost: totalCost,
         supplierSource: 'cj',
         lastCostSync: new Date(),
        image: finalImage,
        thumbnails: info.productImageSet || [],
        description: info.remark || info.productNameEn,
        stock: info.listedNum || 100,
        source: 'cj',
        aliexpressProductId: productId,
        aliexpressUrl: `https://cjdropshipping.com/product/${productId}.html`, 
        videoUrl: info.productVideo || '',
        vid: info.variants?.[0]?.vid || '',
        weight: Number(info.productWeight) || 0,
        sourceCountry: 'CN', // Defaulting to CN since mostly dropshipped from China
        cjVariants: info.variants || [],
      };

      console.log(`[CJ Import] Preparing to save product. Payload:`, JSON.stringify(importedProductData).substring(0, 200) + '...');
      const product = await Product.create(importedProductData);
      console.log(`[CJ Import] Database insert successful. Inserted ID: ${product._id}`);
      return product;
    } catch (error: any) {
      if (error instanceof APIError) {
        throw error;
      }
      console.error('[CJDropshipping.importProductToDB] error:', error);
      throw new APIError(`Failed to import product: ${error.message}`, 500);
    }
  }

  /**
   * Auto-fulfill orders through CJ API (Scaffold)
   */
  static async createOrder(orderData: any) {
    try {
      const token = await this.getAccessToken();
      const response = await fetch(`${this.BASE_URL}/shopping/order/createOrder`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'CJ-Access-Token': token 
        },
        body: JSON.stringify(orderData)
      });
      const data = await response.json() as any;
      return data;
    } catch (error: any) {
      throw new APIError(`Failed to create order on CJ Dropshipping: ${error.message}`, 500);
    }
  }

  /**
   * Sync tracking numbers back to orders (Scaffold)
   */
  static async trackOrder(trackNumber: string) {
    try {
      const token = await this.getAccessToken();
      const response = await fetch(`${this.BASE_URL}/logistic/track/queryTrack?trackNumber=${trackNumber}`, {
        method: 'GET',
        headers: { 'CJ-Access-Token': token }
      });
      const data = await response.json() as any;
      return data;
    } catch (error: any) {
      throw new APIError(`Failed to track order: ${error.message}`, 500);
    }
  }
}
