import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { 
  Star,
  ChevronRight,
  ChevronLeft,
  Flame,
  Clock,
  TrendingUp,
  ArrowRight,
  LayoutTemplate
} from 'lucide-react';
import { BRAND_STORES, FEATURED_BRANDS_BLACK, DETAILED_SECTIONS, ROTATING_BANNERS_2 } from '../../data/homeData';
import { ProductCard, ProductSlider, CategoryStrip, NoonCategorySection } from './HomeSections';

const MARKETPLACE_CATEGORIES = [
  { id: 'mobile-acc', name: 'Mobile Accessories', image: 'https://images.unsplash.com/photo-1601524909162-ae8725290836?w=400&q=80', keywords: ['phone', 'mobile', 'case', 'charger', 'apple', 'iphone', 'samsung', 'usb', 'cable', 'cover'] },
  { id: 'laptop-acc', name: 'Laptop Accessories', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80', keywords: ['laptop', 'macbook', 'keyboard', 'mouse', 'hub', 'stand', 'cooling', 'pad'] },
  { id: 'smart-dev', name: 'Smart Devices', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80', keywords: ['smart', 'watch', 'camera', 'security', 'bluetooth', 'wifi', 'iot'] },
  { id: 'gaming', name: 'Gaming', image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=400&q=80', keywords: ['gaming', 'game', 'playstation', 'xbox', 'rgb', 'controller', 'headset', 'nintendo'] },
  { id: 'fashion', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80', keywords: ['fashion', 'apparel', 'shirt', 'clothing', 'shoe', 'bag', 'wear', 'men', 'women', 'hoodie'] },
  { id: 'beauty', name: 'Beauty & Cosmetics', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80', keywords: ['beauty', 'cosmetics', 'skincare', 'makeup', 'hair', 'face'] },
  { id: 'home', name: 'Home Decor', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80', keywords: ['home', 'decor', 'lighting', 'wall', 'living', 'lamp', 'rug'] },
  { id: 'kitchen', name: 'Kitchen Essentials', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80', keywords: ['kitchen', 'cook', 'appliance', 'mug', 'cup', 'pan', 'knife'] },
  { id: 'gym', name: 'Gym Equipment', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80', keywords: ['gym', 'fitness', 'dumbbell', 'band', 'yoga', 'workout', 'exercise'] },
  { id: 'sports', name: 'Sports Equipment', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80', keywords: ['sport', 'football', 'basketball', 'training', 'outdoor'] },
  { id: 'kids', name: 'Kids & Toys', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&q=80', keywords: ['kid', 'toy', 'rc', 'child', 'baby', 'play'] },
  { id: 'medical', name: 'Medical Supplies', image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=400&q=80', keywords: ['medical', 'health', 'first aid', 'monitor', 'blood', 'thermometer'] },
  { id: 'tools', name: 'Maintenance Tools', image: 'https://images.unsplash.com/photo-1581147036324-c1ce41fa1fa0?w=400&q=80', keywords: ['tool', 'repair', 'hand tool', 'drill', 'wrench', 'screwdriver'] },
  { id: 'electrical', name: 'Electrical Appliances', image: 'https://images.unsplash.com/photo-1558550186-50db5da1e2db?w=400&q=80', keywords: ['electrical', 'fan', 'appliance', 'plug', 'power', 'socket'] }
];

const HERO_SLIDES = [
  { id: 1, image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=2400&q=80', title: 'Flash Deals', subtitle: 'Unbeatable prices on your favorite brands.', cta: 'Shop Now' },
  { id: 2, image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=2400&q=80', title: 'Free Shipping', subtitle: 'On all orders above $50.', cta: 'Discover' },
  { id: 3, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=2400&q=80', title: 'Smart Devices', subtitle: 'Upgrade your tech this season.', cta: 'Tech Up' },
  { id: 4, image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=2400&q=80', title: 'Summer Sale', subtitle: 'Hot prices for the sunny days.', cta: 'Explore' },
  { id: 5, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2400&q=80', title: 'New Arrivals', subtitle: 'Be the first to wear the latest trends.', cta: 'Shop Now' },
];

const PROMO_CARDS = [
  { id: 1, title: 'Flash Deals', image: 'https://images.unsplash.com/photo-1607083206869-4c7672072395?auto=format&fit=crop&w=800&q=80', badge: 'Up to 50% Off' },
  { id: 2, title: 'Best Sellers', image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=800&q=80', badge: 'Top Rated' },
  { id: 3, title: 'New Arrivals', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', badge: 'Just Added' },
  { id: 4, title: 'Free Shipping', image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=800&q=80', badge: 'On Orders $50+' }
];

const MEGA_DEALS = [
  { id: 1, title: 'Fashion Deals', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80' },
  { id: 2, title: 'Electronics Deals', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80' },
  { id: 3, title: 'Accessories Deals', image: 'https://images.unsplash.com/photo-1512496015851-a1fb8882b5b3?w=600&q=80' },
  { id: 4, title: 'Home Deals', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80' }
];

const IN_FOCUS_BANNERS = [
  { id: 1, title: 'Smart Home', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80' },
  { id: 2, title: 'Gaming Setup', image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=800&q=80' }
];

const ROTATING_BANNERS = [
  { id: 1, image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=2400&q=80', title: 'Summer Sale' },
  { id: 2, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=2400&q=80', title: 'Smart Devices' },
  { id: 3, image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=2400&q=80', title: 'Free Shipping' }
];

const DEFAULT_LAYOUT = [
  { id: 'hero', type: 'HeroSlider', label: 'Hero Slider', enabled: true },
  { id: 'promoCards', type: 'PromoCards', label: 'Promo Cards', enabled: true },
  { id: 'categoriesNav', type: 'CategoriesNav', label: 'Category Navigation', enabled: true },
  { id: 'todayDeals', type: 'ProductSlider', collection: "Today's Deals", title: "Today's Deals", label: "Today's Deals", enabled: true, limit: 16, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'megaDeals', type: 'MegaDeals', label: 'Mega Deals Grid', enabled: true },
  { id: 'featuredBanners', type: 'FeaturedBanners', label: 'In Focus Banners', enabled: true },
  { id: 'rotatingBanners1', type: 'RotatingBanners', layoutId:'rotatingBanners1', label: 'Promotional Banner 1', enabled: true },
  { id: 'categoryBlocks', type: 'DynamicCategories', label: 'Category Rows', enabled: true, limit: 20 },
  { id: 'brandStores', type: 'BrandStores', label: 'Brand Stores', enabled: true },
  { id: 'rotatingBanners2', type: 'RotatingBanners', layoutId:'rotatingBanners2', label: 'Promotional Banner 2', enabled: true },
  { id: 'recommended', type: 'ProductSlider', collection: "Recommended", title: "Recommended For You", label: 'Recommended For You', enabled: true, limit: 12, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'trendingProducts', type: 'ProductSlider', collection: "Trending Products", title: "Trending Products", label: 'Trending Products', enabled: true, limit: 12, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'featuredProducts', type: 'ProductSlider', collection: "Featured Products", title: "Featured Products", label: 'Featured Products', enabled: true, limit: 12, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'bestSellers', type: 'ProductSlider', collection: "Best Sellers", title: "Best Sellers", label: 'Best Sellers', enabled: true, limit: 24, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'newArrivals', type: 'ProductSlider', collection: "New Arrivals", title: "New Arrivals", label: 'New Arrivals', enabled: true, limit: 24, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 }
];

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: any}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-red-50 text-red-900 h-full w-full">
          <h1 className="text-xl font-bold mb-4">Storefront Render Error</h1>
          <pre className="text-xs overflow-auto bg-red-100 p-4 rounded">{this.state.error?.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export const Home: React.FC = () => {
  return (
    <ErrorBoundary>
      <HomeContent />
    </ErrorBoundary>
  );
};

const HomeContent: React.FC = () => {
  const { products, setSelectedProduct, setActiveView, toggleWishlist, isInWishlist } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [promoSlide, setPromoSlide] = useState(0);
  const [promoSlide2, setPromoSlide2] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [dynamicCategories, setDynamicCategories] = useState<any[]>([]);

  const [cmsConfig, setCmsConfig] = useState<any>({
    heroSlides: HERO_SLIDES,
    promoCards: PROMO_CARDS,
    megaDeals: MEGA_DEALS,
    featuredBanners: IN_FOCUS_BANNERS,
    rotatingBanners1: ROTATING_BANNERS,
    rotatingBanners2: ROTATING_BANNERS_2
  });

  const urlParams = new URLSearchParams(window.location.search);
  const isPreview = urlParams.get('preview') === 'true';

  const activeProducts = products.filter(p => !p.isArchived && p.isPublished !== false);

  useEffect(() => {
    fetch('/api/storefront')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.config) {
          setCmsConfig({
            heroSlides: data.config.heroSlides?.length ? data.config.heroSlides : HERO_SLIDES,
            promoCards: data.config.promoCards?.length ? data.config.promoCards : PROMO_CARDS,
            megaDeals: data.config.megaDeals?.length ? data.config.megaDeals : MEGA_DEALS,
            featuredBanners: data.config.featuredBanners?.length ? data.config.featuredBanners : IN_FOCUS_BANNERS,
            rotatingBanners1: data.config.settings?.rotatingBanners1?.length ? data.config.settings.rotatingBanners1 : ROTATING_BANNERS,
            rotatingBanners2: data.config.settings?.rotatingBanners2?.length ? data.config.settings.rotatingBanners2 : ROTATING_BANNERS_2,
            settings: data.config.settings || {}
          });
        }
        if (data.success && data.categories) {
          setDynamicCategories(data.categories);
        }
      })
      .catch(console.error);
      
    // Listen for live preview updates from Admin Builder
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === 'UPDATE_CMS_CONFIG') {
         console.log('[Received Layout]', e.data.settings);
         setCmsConfig((prevConfig: any) => ({
           ...prevConfig,
           settings: e.data.settings
         }));
      }
    };
    window.addEventListener('message', handleMessage);

    if (isPreview) {
        console.log('[PREVIEW_READY]');
        window.parent.postMessage({ type: 'PREVIEW_READY' }, '*');
    }

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Auto-play sliders
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % cmsConfig.heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [cmsConfig.heroSlides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoSlide((prev) => (prev + 1) % cmsConfig.rotatingBanners1.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [cmsConfig.rotatingBanners1.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoSlide2((prev) => (prev + 1) % cmsConfig.rotatingBanners2.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [cmsConfig.rotatingBanners2.length]);

  const filterProductsByCategory = (categoryKeywords: string[]) => {
    return activeProducts.filter(p => {
      const searchString = `${p.name} ${p.category} ${p.description || ''}`.toLowerCase();
      return categoryKeywords.some(k => searchString.includes(k.toLowerCase()));
    });
  };

  const getSubcategoriesWithProducts = () => {
    return MARKETPLACE_CATEGORIES.map(cat => ({
      ...cat,
      products: filterProductsByCategory(cat.keywords)
    }));
  };

  const validCategories = getSubcategoriesWithProducts().filter(cat => cat.products.length > 0);

  // Curated Lists
  const getProductsForCollection = (collectionName: string) => {
    const manualList = activeProducts.filter(p => p.displayLocations?.includes(collectionName));
    if (manualList.length > 0) return manualList;
    
    // Fallbacks
    if (collectionName === "Today's Deals") return activeProducts.filter(p => p.originalPrice && p.originalPrice > p.price);
    if (collectionName === "Best Sellers") return [...activeProducts].sort((a, b) => ((b.rating || 4.5) * (b.numReviews || 50)) - ((a.rating || 4.5) * (a.numReviews || 50)));
    if (collectionName === "New Arrivals") return [...activeProducts].reverse();
    if (collectionName === "Recommended" || collectionName === "Recommended For You") return [...activeProducts].sort(() => 0.5 - Math.random());
    return [];
  };

  const bestSellers = getProductsForCollection('Best Sellers');
  const newArrivals = getProductsForCollection('New Arrivals');
  const todayDeals = getProductsForCollection("Today's Deals");
  const recommended = getProductsForCollection('Recommended');
  const trending = getProductsForCollection('Trending Products');
  const featuredProducts = getProductsForCollection('Featured Products');

  // If a category was chosen, render the Category view
  if (selectedCategory) {
    // Attempt to find an exact match in validCategories first
    let categoryData = validCategories.find(c => c.id === selectedCategory || c.name === selectedCategory);
    
    // If not found, dynamically generate a category page from the name
    if (!categoryData) {
      let filteredProducts = filterProductsByCategory([selectedCategory]);
      
      // Special collections
      if (selectedCategory === "Today's Deals" || selectedCategory === "Flash Deals") {
        filteredProducts = todayDeals;
      } else if (selectedCategory === "Best Sellers") {
        filteredProducts = bestSellers;
      } else if (selectedCategory === "New Arrivals") {
        filteredProducts = newArrivals;
      } else if (selectedCategory === "Recommended For You" || selectedCategory === "Recommended") {
        filteredProducts = recommended;
      } else if (selectedCategory === "Trending Products") {
        filteredProducts = trending;
      } else if (selectedCategory === "Featured Products") {
        filteredProducts = featuredProducts;
      } else if (selectedCategory === "Mega Deals" || selectedCategory === "Free Shipping" || selectedCategory === "Featured Brands") {
        // Fallback for promotional categories
        filteredProducts = activeProducts.sort(() => 0.5 - Math.random()).slice(0, 30);
      }

      categoryData = {
         id: selectedCategory,
         name: selectedCategory,
         image: '',
         products: filteredProducts,
         keywords: [selectedCategory]
      };
    }

    return (
      <div className="bg-[#f2f4f8] min-h-screen pb-16 font-sans">
        <div className="bg-white border-b border-gray-200 py-4 px-4 sm:px-6 md:px-8 mb-6 shadow-sm">
           <div className="max-w-[1500px] mx-auto">
              <button 
                onClick={() => setSelectedCategory(null)} 
                className="text-sm font-bold text-gray-500 hover:text-black flex items-center mb-4 transition-colors"
              >
                 <ChevronLeft className="h-4 w-4 mr-1" /> Back to Home
              </button>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 relative">
                 {categoryData.image && (
                   <div className="w-24 h-24 sm:w-32 sm:h-32 rounded bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                      <img src={categoryData.image} alt={categoryData.name} className="w-full h-full object-cover" />
                   </div>
                 )}
                 <div className="flex-1">
                    <h1 className="text-2xl sm:text-4xl font-black text-gray-900 mb-1 sm:mb-2">{categoryData.name}</h1>
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                         {categoryData.products.length} Products
                      </span>
                    </div>
                 </div>
                 
                 <div className="sm:absolute sm:right-0 sm:bottom-0 flex items-center gap-2 mt-2 sm:mt-0">
                    <select className="border border-gray-300 rounded px-3 py-1.5 text-sm font-semibold bg-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400">
                       <option>Recommended</option>
                       <option>Price: Low to High</option>
                       <option>Price: High to Low</option>
                       <option>Newest Arrivals</option>
                    </select>
                 </div>
              </div>
           </div>
        </div>
        <div className="max-w-[1500px] mx-auto px-2 sm:px-4 md:px-6">
           <div className="flex gap-6">
              <div className="hidden lg:block w-64 shrink-0">
                 <div className="bg-white rounded-md border border-gray-200 shadow-sm p-4 sticky top-24">
                    <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Filters</h3>
                    <div className="mb-6">
                       <h4 className="text-sm font-bold text-gray-700 mb-3 block">Price Range</h4>
                       <div className="flex items-center gap-2">
                          <input type="text" placeholder="Min" className="w-full border border-gray-200 p-2 rounded text-sm outline-none focus:border-amber-400" />
                          <span className="text-gray-400 block">-</span>
                          <input type="text" placeholder="Max" className="w-full border border-gray-200 p-2 rounded text-sm outline-none focus:border-amber-400" />
                          <button className="bg-gray-100 text-black px-2 py-2 rounded text-sm font-bold hover:bg-gray-200 block">Go</button>
                       </div>
                    </div>
                    <div className="mb-6">
                       <h4 className="text-sm font-bold text-gray-700 mb-3 block">Customer Reviews</h4>
                       <div className="space-y-2">
                          {[4, 3, 2, 1].map(stars => (
                             <label key={stars} className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="rounded text-amber-400 focus:ring-amber-400" />
                                <div className="flex text-orange-400">
                                   {Array(stars).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                                   {Array(5-stars).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 text-gray-200" />)}
                                </div>
                                <span className="text-sm text-gray-600 group-hover:text-black">& Up</span>
                             </label>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>
              <div className="flex-1">
                 {categoryData.products.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
                       {categoryData.products.map(p => (
                          <ProductCard key={p.id} product={p} />
                       ))}
                    </div>
                 ) : (
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
                       <h3 className="text-lg font-bold text-gray-900 mb-2">No products found</h3>
                       <p className="text-gray-500">We couldn't find any products in this category at the moment. Please check back later.</p>
                       <button 
                         onClick={() => setSelectedCategory(null)}
                         className="mt-4 px-6 py-2 bg-yellow-400 font-bold rounded hover:bg-yellow-500 transition-colors"
                       >
                         Continue Shopping
                       </button>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    );
  }

  let activeLayout = DEFAULT_LAYOUT;
  if (cmsConfig.settings?.layout) {
    activeLayout = cmsConfig.settings.layout;
  }
  if (isPreview && cmsConfig.settings?.draftLayout) {
    activeLayout = cmsConfig.settings.draftLayout;
  }

  // Diagnostic log for section rendering
  if (isPreview) {
      console.log('[Storefront Console Diagnostic]');
      console.log('Loaded layout count:', activeLayout.length);
      const enabledSections = activeLayout.filter((b: any) => b.enabled);
      console.log('Rendered section count:', enabledSections.length);
      
      const supportedSectionTypes = ['hero', 'HeroSlider', 'promoCards', 'PromoCards', 'categoriesNav', 'CategoriesNav', 'todayDeals', 'today', 'ProductSlider', 'megaDeals', 'MegaDeals', 'inFocus', 'InFocusBanners', 'promotionalBanners', 'rotatingBanners1', 'brandStores', 'BrandStores'];
      const failedSections = activeLayout.filter((b: any) => b.enabled && !supportedSectionTypes.includes(b.id) && !supportedSectionTypes.includes(b.type));
      if (failedSections.length > 0) {
        console.log('Failed section names:', failedSections.map((b: any) => b.id || b.type).join(', '));
      }
  }

  const getSpacingClass = (spacingType: string, isTop: boolean) => {
    if (spacingType === 'none') return '';
    if (spacingType === 'tight') return isTop ? 'pt-2 sm:pt-4' : 'pb-2 sm:pb-4';
    if (spacingType === 'loose') return isTop ? 'pt-8 sm:pt-12' : 'pb-8 sm:pb-12';
    return isTop ? 'pt-4 sm:pt-6' : 'pb-4 sm:pb-6';
  };

  return (
    <div id="home-page-marketplace" className="bg-[#f2f4f8] min-h-screen pb-16 font-sans flex flex-col">
      {isPreview && activeLayout.length === 0 && (
        <div className="w-full max-w-[1500px] mx-auto px-4 py-16 flex flex-col items-center justify-center text-center bg-white border-2 border-dashed border-gray-300 rounded-xl my-8 mx-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <LayoutTemplate className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Sections Enabled</h2>
            <p className="text-gray-500 max-w-md">Your storefront layout is currently empty. Add or enable sections from the builder sidebar to see them here.</p>
        </div>
      )}

      {activeLayout.map((block: any, index: number) => {
        if (!block.enabled) return null;

        const spacingTopClass = getSpacingClass(block.spacingTop || block.spacing || 'normal', true);
        const spacingBottomClass = getSpacingClass(block.spacingBottom || block.spacing || 'normal', false);
        const bgClass = block.bg === 'transparent' ? 'bg-transparent shadow-none border-none' : block.bg === 'gray' ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-100 shadow-sm';
        const wrapperClass = `w-full max-w-[1500px] mx-auto px-2 sm:px-4 md:px-6 shrink-0 ${spacingTopClass} ${spacingBottomClass}`;

        if (block.id === 'hero' || block.type === 'HeroSlider') {
          return (
            <section key={block.id} className={`relative w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px] overflow-hidden ${bgClass} shrink-0`}>
                {cmsConfig.heroSlides.map((slide: any, index: number) => (
                    <div 
                      key={slide.id || index}
                      onClick={() => setSelectedCategory(slide.title)}
                      className={`absolute inset-0 transition-opacity duration-700 cursor-pointer ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                    >
                      <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/40 to-transparent"></div>
                      <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-6 md:px-12 lg:px-24">
                          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-2 md:mb-3 tracking-tight max-w-xl leading-tight drop-shadow-md">
                            {slide.title}
                          </h2>
                          <p className="text-xs sm:text-base md:text-lg text-gray-200 mb-4 md:mb-6 max-w-md font-medium drop-shadow-md">
                            {slide.subtitle}
                          </p>
                          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 md:px-8 py-2 md:py-3 w-fit rounded font-bold text-xs md:text-sm transition-colors shadow-lg flex items-center">
                            {slide.cta || 'Shop Now'} <ArrowRight className="ml-2 h-4 w-4" />
                          </button>
                      </div>
                    </div>
                ))}
                <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-1.5 md:gap-2">
                    {cmsConfig.heroSlides.map((_: any, index: number) => (
                      <button 
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`h-1.5 md:h-2 rounded-full transition-all ${index === currentSlide ? 'bg-yellow-400 w-6 md:w-8' : 'bg-white/50 w-2 md:w-3 hover:bg-white/80'}`}
                      />
                    ))}
                </div>
            </section>
          );
        }

        if (block.id === 'promoCards' || block.type === 'PromoCards') {
          return (
            <section key={block.id} className={wrapperClass}>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
                  {cmsConfig.promoCards.map((card: any, index: number) => (
                      <div 
                        key={card.id || index} 
                        onClick={() => setSelectedCategory(card.title)}
                        className="relative aspect-[16/9] sm:aspect-[4/3] lg:aspect-square rounded-lg overflow-hidden cursor-pointer group shadow-sm bg-white border border-gray-200/50"
                      >
                        <img src={card.image} alt={card.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent"></div>
                        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                            <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold shadow-sm">
                              {card.badge}
                            </span>
                        </div>
                        <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 flex flex-col">
                            <span className="text-white font-bold text-sm sm:text-lg mb-1">{card.title}</span>
                            <button className="bg-white/20 hover:bg-white text-white hover:text-black border border-white/40 rounded px-3 py-1.5 text-xs font-bold w-fit transition-colors flex items-center backdrop-blur-sm">
                              Shop Now <ChevronRight className="h-3 w-3 ml-1" />
                            </button>
                        </div>
                      </div>
                  ))}
                </div>
            </section>
          );
        }

        if (block.id === 'categoriesNav' || block.type === 'CategoriesNav') {
          if (!validCategories.length) return null;
          return (
            <div key={block.id} className={wrapperClass}>
                <CategoryStrip validCategories={validCategories} onSelectCategory={setSelectedCategory} />
            </div>
          );
        }

        if (block.type === 'ProductSlider') {
          let productsList = getProductsForCollection(block.collection || block.title);
          if (!productsList.length && block.collection) {
             productsList = activeProducts; // fallback if no matching collection
          }
          
          if (!productsList.length) return null;

          return (
            <section key={block.id} className={wrapperClass}>
                <div className={`p-4 sm:p-6 rounded-lg ${bgClass} border`}>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                           {block.collection?.includes('Deals') && <Flame className="h-5 w-5 text-red-500 fill-current" />}
                           {block.collection?.includes('Sellers') && <TrendingUp className="h-5 w-5 text-orange-500" />}
                           {block.collection?.includes('Arrivals') && <Clock className="h-5 w-5 text-blue-500" />}
                           <h2 className="text-lg sm:text-2xl font-bold text-gray-900">{block.title || block.label}</h2>
                        </div>
                        {block.subtitle && <p className="text-xs sm:text-sm text-gray-500 mt-1">{block.subtitle}</p>}
                      </div>
                      <button onClick={() => setSelectedCategory(block.collection || block.title)} className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center transition-colors">
                        View All <ChevronRight className="h-4 w-4 ml-0.5" />
                      </button>
                  </div>
                  <ProductSlider 
                      products={productsList.slice(0, block.limit || 24)} 
                      mobileColumns={block.mobileColumns} 
                      desktopColumns={block.desktopColumns}
                  />
                </div>
            </section>
          );
        }

        if (block.type === 'MegaDeals' || block.id === 'megaDeals') {
          return (
            <section key={block.id} className={wrapperClass}>
                <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                  <div className={`flex-1 p-4 sm:p-5 rounded-lg border ${bgClass}`}>
                      <div className="mb-4">
                         <h2 className="text-lg sm:text-xl font-bold text-gray-900 bg-yellow-100 w-fit px-3 py-1 rounded inline-block">{block.title || 'Mega Deals'}</h2>
                         {block.subtitle && <p className="text-sm text-gray-500 mt-2">{block.subtitle}</p>}
                      </div>
                      <div className={`grid grid-cols-${block.mobileColumns || 2} sm:grid-cols-${block.mobileColumns || 2} md:grid-cols-${block.desktopColumns || 4} gap-2 sm:gap-4`}>
                        {cmsConfig.megaDeals.map((deal: any, index: number) => (
                          <div 
                            key={deal.id || index} 
                            onClick={() => setSelectedCategory(deal.title)}
                            className="relative aspect-[3/4] sm:aspect-square rounded shadow-sm overflow-hidden group cursor-pointer border border-gray-100"
                          >
                            <img src={deal.image} alt={deal.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2 sm:p-3">
                                <span className="text-white font-bold text-xs sm:text-sm shadow-sm">{deal.title}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                  </div>
                </div>
            </section>
          );
        }

        if (block.id === 'featuredBanners' || block.type === 'FeaturedBanners') {
          return (
            <section key={block.id} className={wrapperClass}>
                <div className="flex-1 flex flex-col lg:flex-row gap-4 sm:gap-6">
                  {cmsConfig.featuredBanners.map((banner: any, index: number) => (
                      <div 
                        key={banner.id || index} 
                        onClick={() => setSelectedCategory(banner.title)}
                        className="relative h-48 lg:h-64 flex-1 rounded-lg shadow-sm border border-gray-100 overflow-hidden group cursor-pointer"
                      >
                        <img src={banner.image} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
                        <div className="absolute inset-0 flex flex-col justify-center items-start p-6 sm:p-8">
                            <span className="text-yellow-400 font-bold text-xs tracking-wider mb-1 uppercase drop-shadow">In Focus</span>
                            <h3 className="text-white font-black text-2xl sm:text-3xl mb-3 drop-shadow-md">{banner.title}</h3>
                            <button className="bg-white text-black px-4 py-2 rounded text-xs sm:text-sm font-bold shadow hover:bg-gray-100 transition-colors">
                              Explore
                            </button>
                        </div>
                      </div>
                  ))}
                </div>
            </section>
          );
        }

        if (block.type === 'RotatingBanners') {
          const banners = block.layoutId === 'rotatingBanners1' ? cmsConfig.rotatingBanners1 : cmsConfig.rotatingBanners2;
          const slideState = block.layoutId === 'rotatingBanners1' ? promoSlide : promoSlide2;
          const setSlideState = block.layoutId === 'rotatingBanners1' ? setPromoSlide : setPromoSlide2;
          
          if (!banners || !banners.length) return null;

          return (
            <section key={block.id} className={wrapperClass}>
                <div className="relative w-full h-[150px] sm:h-[200px] md:h-[250px] rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                  {banners.map((banner: any, index: number) => (
                      <div 
                        key={banner.id || index}
                        onClick={() => setSelectedCategory(banner.title)}
                        className={`absolute inset-0 transition-opacity duration-500 cursor-pointer ${index === slideState ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                      >
                        <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
                        <div className={`absolute z-20 ${block.layoutId === 'rotatingBanners1' ? 'bottom-4 left-6 sm:left-10' : 'top-1/2 left-6 sm:left-10 -translate-y-1/2'}`}>
                            <h3 className={`text-white font-black tracking-wide drop-shadow-md ${block.layoutId === 'rotatingBanners1' ? 'text-xl sm:text-3xl' : 'text-xl sm:text-4xl'}`}>{banner.title}</h3>
                            {banner.subtitle && <p className="text-yellow-400 font-bold mt-1 text-sm sm:text-lg">{banner.subtitle}</p>}
                        </div>
                      </div>
                  ))}
                  <div className="absolute bottom-4 right-6 sm:right-10 z-20 flex gap-2">
                    {banners.map((_: any, index: number) => (
                        <button 
                          key={index}
                          onClick={() => setSlideState(index)}
                          className={`h-1.5 rounded-full transition-all ${index === slideState ? 'bg-yellow-400 w-6' : 'bg-white/50 w-2 hover:bg-white/80'}`}
                        />
                    ))}
                  </div>
                </div>
            </section>
          );
        }

        if (block.type === 'DynamicCategories' || block.id === 'categoryBlocks') {
          return (
            <div key={block.id} className="flex flex-col">
              {dynamicCategories.length > 0 ? (
                dynamicCategories.filter(cat => cat.isVisible !== false).map(cat => {
                    let catProducts = products.filter(p => !p.isArchived && p.isPublished !== false && p.category === cat.name);
                    
                    if (cat.sortMode === 'auto_bestseller') {
                      catProducts = catProducts.sort((a,b) => (b.rating || 0) - (a.rating || 0));
                    } else if (cat.sortMode === 'auto_price_low_high') {
                      catProducts = catProducts.sort((a,b) => a.price - b.price);
                    } else if (cat.sortMode === 'auto_price_high_low') {
                      catProducts = catProducts.sort((a,b) => b.price - a.price);
                    }

                    return (
                      <section key={cat._id || cat.name} className={wrapperClass.replace('shrink-0', '')}>
                          <div className={`p-4 sm:p-6 rounded-lg ${bgClass} border`}>
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                   <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-900">{cat.name}</h2>
                                   {block.subtitle && <p className="text-xs sm:text-sm text-gray-500 mt-1">{block.subtitle}</p>}
                                </div>
                                <button onClick={() => setSelectedCategory(cat.name)} className="text-blue-600 font-bold hover:text-blue-700 transition">View All</button>
                            </div>
                            {cat.bannerImage && (
                                <div 
                                  className="w-full h-32 sm:h-48 mb-6 rounded bg-gray-100 cursor-pointer object-cover overflow-hidden"
                                  onClick={() => setSelectedCategory(cat.name)}
                                >
                                  <img src={cat.bannerImage} alt={cat.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                                </div>
                            )}
                            <ProductSlider 
                              products={catProducts.slice(0, cat.productLimit || block.limit || 20)}
                              mobileColumns={block.mobileColumns} 
                              desktopColumns={block.desktopColumns}
                            />
                          </div>
                      </section>
                    );
                })
              ) : (
                DETAILED_SECTIONS.map(section => (
                  <section key={section.title} className={wrapperClass.replace('shrink-0', '')}>
                    <NoonCategorySection 
                        title={section.title}
                        banner={section.banner}
                        tiles={section.tiles}
                        largeCards={section.largeCards}
                        products={filterProductsByCategory(section.keywords)}
                        onSelectCategory={setSelectedCategory}
                    />
                  </section>
                ))
              )}
            </div>
          );
        }

        if (block.type === 'BrandStores' || block.id === 'brandStores') {
          if (!BRAND_STORES) return null;
          return (
            <section key={block.id} className={wrapperClass}>
                <div className={`p-4 sm:p-6 rounded-lg ${bgClass} border`}>
                  <div className="mb-4 sm:mb-6">
                     <h2 className="text-lg sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
                         <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" /> {block.title || 'Official Brand Stores'}
                     </h2>
                     {block.subtitle && <p className="text-sm text-gray-500 mt-1">{block.subtitle}</p>}
                  </div>
                  <div className={`grid grid-cols-${block.mobileColumns || 2} sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-${block.desktopColumns || 8} gap-3 sm:gap-4`}>
                      {BRAND_STORES.map((brand, i) => {
                         // Truncate based on columns if necessary, but keep displaying them
                         if (block.limit && i >= block.limit) return null;
                         return (
                          <div 
                            key={brand.name} 
                            onClick={() => setSelectedCategory(brand.name)}
                            className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-white rounded border border-gray-100 hover:border-blue-500 hover:shadow-md cursor-pointer transition-all group"
                          >
                            <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mb-3 mix-blend-multiply">
                                <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                            </div>
                            <span className="text-[10px] sm:text-xs font-bold text-gray-600 group-hover:text-blue-600 text-center w-full truncate">{brand.name}</span>
                          </div>
                      )})}
                  </div>
                </div>
            </section>
          );
        }

        return null;
      })}

      <div className="w-full max-w-[1500px] mx-auto px-2 sm:px-4 md:px-6 mt-8">
        <section className="bg-white rounded-lg p-6 sm:p-8 mb-16 border border-gray-200/50 shadow-sm shrink-0">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                 <div className="flex flex-col items-center">
                     <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3 border border-gray-100">
                         <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                     </div>
                     <h4 className="text-sm font-bold text-gray-900">Quality Assured</h4>
                     <p className="text-xs text-gray-500 mt-1">Verified sellers</p>
                 </div>
                 <div className="flex flex-col items-center">
                     <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3 border border-gray-100">
                         <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                     </div>
                     <h4 className="text-sm font-bold text-gray-900">Fast Delivery</h4>
                     <p className="text-xs text-gray-500 mt-1">On millions of items</p>
                 </div>
                 <div className="flex flex-col items-center">
                     <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3 border border-gray-100">
                         <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                     </div>
                     <h4 className="text-sm font-bold text-gray-900">Secure Payments</h4>
                     <p className="text-xs text-gray-500 mt-1">100% Encrypted</p>
                 </div>
                 <div className="flex flex-col items-center">
                     <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3 border border-gray-100">
                         <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                     </div>
                     <h4 className="text-sm font-bold text-gray-900">24/7 Support</h4>
                     <p className="text-xs text-gray-500 mt-1">We are here to help</p>
                 </div>
             </div>
        </section>
      </div>
    </div>
  );
};
