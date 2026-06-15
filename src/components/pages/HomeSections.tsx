import React, { useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { Star, Heart, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { setSelectedProduct, setActiveView, toggleWishlist, isInWishlist, addToCart } = useApp();
  
  const original = product.originalPrice || product.price * 1.25; 
  const sale = product.price || 0;
  const hasDiscount = original > sale;
  const discountPercent = hasDiscount ? Math.round(((original - sale) / original) * 100) : 0;

  const handleProductClick = () => {
    setSelectedProduct(product);
    setActiveView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      onClick={handleProductClick}
      className="group flex flex-col cursor-pointer transition-shadow duration-200 bg-white border border-gray-100 rounded-md overflow-hidden hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] relative h-full min-h-[320px] sm:min-h-[360px] w-full shrink-0"
    >
      <div className="relative h-[140px] sm:h-[180px] w-full bg-white p-2 sm:p-4 shrink-0 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        
        {(hasDiscount || product.discount) ? (
          <span className="absolute left-0 top-2 rounded-r bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white z-10 shadow-sm">
            {discountPercent || product.discount || 15}% OFF
          </span>
        ) : null}

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition-all z-10 ${
            isInWishlist(product.id) 
              ? 'text-red-500' 
              : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-2 sm:p-3 flex flex-col flex-1 border-t border-gray-50 bg-white justify-between">
        <h3 className="line-clamp-2 text-xs sm:text-sm text-gray-800 mb-1 min-h-[32px] sm:min-h-[40px] leading-tight group-hover:text-blue-600 font-medium">{product.name}</h3>
        
        <div className="mt-auto flex flex-col gap-1">
           <div className="flex items-center gap-1 mb-1">
              <div className="flex text-orange-400">
                 <Star className="h-3 w-3 fill-current" />
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-gray-600">{product.rating?.toFixed(1) || '4.5'}</span>
              <span className="text-[10px] sm:text-xs text-gray-400">({product.numReviews || Math.floor(Math.random() * 500) + 50})</span>
           </div>

          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-sm sm:text-lg font-bold text-gray-900">${sale.toFixed(2)}</span>
            {hasDiscount ? (
              <span className="text-[10px] sm:text-xs text-gray-500 line-through">List: ${original.toFixed(2)}</span>
            ) : null}
          </div>
          
          <div className="mt-2 flex items-center gap-1">
             <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-800 text-[9px] font-bold uppercase rounded-sm tracking-wider flex items-center gap-0.5">
               <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
               EXPRESS
             </span>
          </div>
        </div>
        
        <button
          onClick={(e) => {
             e.stopPropagation();
             addToCart(product, 1);
          }}
          className="w-full mt-2 py-1.5 rounded bg-yellow-400 hover:bg-yellow-500 text-black text-[10px] sm:text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
        >
           <ShoppingCart className="h-3 w-3" />
           Add to Cart
        </button>
      </div>
    </div>
  );
};

export const ProductSlider: React.FC<{ products: Product[], limit?: number, mobileColumns?: number, desktopColumns?: number }> = ({ products, limit = 16, mobileColumns, desktopColumns }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  if (!products || products.length === 0) return null;

  let itemWidthClass = 'w-[150px] sm:w-[180px] lg:w-[210px]'; // Default
  if (mobileColumns || desktopColumns) {
    const mCol = mobileColumns || 2;
    const dCol = desktopColumns || 4;
    // Calculate precise percentage width minus flex gaps (gap-2 = 8px, gap-3 = 12px)
    itemWidthClass = `w-[calc(100%/${mCol}-8px)] sm:w-[calc(100%/${mCol}-12px)] lg:w-[calc(100%/${dCol}-12px)]`;
  }

  return (
    <div className="relative group/slider">
       <button onClick={scrollLeft} className="hidden md:flex absolute -left-4 top-[40%] -translate-y-1/2 w-8 h-8 bg-white border border-gray-200 rounded-full shadow-md items-center justify-center text-gray-600 hover:text-black z-10 opacity-0 group-hover/slider:opacity-100 transition-opacity">
          <ChevronLeft className="h-5 w-5" />
       </button>
       <button onClick={scrollRight} className="hidden md:flex absolute -right-4 top-[40%] -translate-y-1/2 w-8 h-8 bg-white border border-gray-200 rounded-full shadow-md items-center justify-center text-gray-600 hover:text-black z-10 opacity-0 group-hover/slider:opacity-100 transition-opacity">
          <ChevronRight className="h-5 w-5" />
       </button>

       <div ref={scrollRef} className="flex overflow-x-auto pb-4 -mx-2 px-2 sm:mx-0 sm:px-0 gap-2 sm:gap-3 snap-x scrollbar-none items-stretch">
          {products.slice(0, limit).map(p => (
             <div key={p.id} className={`${itemWidthClass} snap-start flex-shrink-0 flex`}>
                <ProductCard product={p} />
             </div>
          ))}
       </div>
    </div>
  );
};

export const CategoryStrip: React.FC<{ validCategories: any[], onSelectCategory: (id: string) => void }> = ({ validCategories, onSelectCategory }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <section className="mb-6 sm:mb-8 group/section">
       <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100 relative">
          <div className="flex items-center justify-between mb-4">
             <h2 className="text-base sm:text-xl font-bold text-gray-900">Explore Categories</h2>
          </div>
          
          <button 
             onClick={scrollLeft}
             className="hidden md:flex absolute left-4 top-[55%] -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg items-center justify-center text-gray-600 hover:text-black hover:bg-gray-50 z-10 transition-opacity opacity-0 group-hover/section:opacity-100"
          >
             <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button 
             onClick={scrollRight}
             className="hidden md:flex absolute right-4 top-[55%] -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg items-center justify-center text-gray-600 hover:text-black hover:bg-gray-50 z-10 transition-opacity opacity-0 group-hover/section:opacity-100"
          >
             <ChevronRight className="h-6 w-6" />
          </button>

          <div 
             ref={scrollRef}
             className="flex overflow-x-auto scrollbar-none pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 gap-3 sm:gap-4 lg:gap-5 justify-start snap-x"
          >
             {validCategories.map(category => (
                <div 
                   key={category.id} 
                   onClick={() => onSelectCategory(category.id)}
                   className="flex flex-col items-center min-w-[80px] sm:min-w-[100px] lg:min-w-[110px] px-1 cursor-pointer group snap-start"
                >
                   <div className="w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] lg:w-[100px] lg:h-[100px] rounded-full bg-gray-50 overflow-hidden mb-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-gray-100 group-hover:border-yellow-400 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all relative">
                      <img 
                        src={category.image} 
                        alt={category.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 rounded-full"></div>
                   </div>
                   <span className="text-[10px] sm:text-xs font-bold text-gray-800 text-center leading-tight line-clamp-2 px-1 group-hover:text-blue-600 transition-colors">
                      {category.name}
                   </span>
                </div>
             ))}
          </div>
       </div>
    </section>
  );
};

export const NoonCategorySection: React.FC<{
  title: string;
  banner: string;
  tiles: { name: string, image: string }[];
  largeCards?: boolean;
  products: Product[];
  onSelectCategory?: (category: string) => void;
}> = ({ title, banner, tiles, largeCards, products, onSelectCategory }) => {
  return (
    <section className="mb-8">
      {/* 1. Category Banner */}
      <div 
        className="w-full relative rounded-lg overflow-hidden mb-4 border border-gray-200 cursor-pointer"
        onClick={() => onSelectCategory && onSelectCategory(title)}
      >
        <img src={banner} alt={title} className="w-full h-[120px] sm:h-[160px] md:h-[200px] object-cover" />
        <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors"></div>
        <h2 className="absolute top-1/2 left-8 -translate-y-1/2 text-white font-black text-2xl sm:text-4xl shadow-sm">{title}</h2>
      </div>

      <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-xl font-bold text-gray-900">{title} Tiles</h3>
           <button 
             onClick={() => onSelectCategory && onSelectCategory(title)}
             className="bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded text-xs font-bold hover:bg-gray-50 flex items-center shadow-sm"
           >
             VIEW ALL
           </button>
        </div>

        {/* 2. Category Tiles */}
        <div className={`grid gap-3 sm:gap-4 mb-6 ${largeCards ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-6'}`}>
          {tiles.map(tile => (
            <div 
              key={tile.name} 
              className="group cursor-pointer"
              onClick={() => onSelectCategory && onSelectCategory(tile.name)}
            >
              <div className={`w-full ${largeCards ? 'aspect-[3/4]' : 'aspect-square'} bg-gray-50 rounded-lg overflow-hidden border border-gray-100 shadow-sm group-hover:border-blue-400 group-hover:shadow transition-all`}>
                <img src={tile.image} alt={tile.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h4 className="mt-2 text-center text-xs sm:text-sm font-bold text-gray-800 group-hover:text-blue-600 line-clamp-1">{tile.name}</h4>
            </div>
          ))}
        </div>

        {/* 3. Picks / Product Slider */}
        {products.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-xl font-bold text-gray-900">{title.split(' ')[0]} Picks</h3>
            </div>
            <ProductSlider products={products} />
          </div>
        )}
      </div>
    </section>
  );
};
