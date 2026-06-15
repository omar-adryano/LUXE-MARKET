/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { 
  ShoppingBag, 
  Search, 
  Sun, 
  Moon, 
  User, 
  ShieldAlert, 
  Menu, 
  X,
  Heart
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    cart, 
    activeView, 
    setActiveView, 
    searchQuery, 
    setSearchQuery,
    products,
    setSelectedProduct,
    user
  } = useApp();
  
  const { isDarkMode, toggleDarkMode } = useTheme();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter products based on search
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchSelect = (product: any) => {
    setSelectedProduct(product);
    setActiveView('product');
    setShowSearchResults(false);
    setSearchQuery('');
  };

  return (
    <header id="morvex-navbar" className="sticky top-0 z-50 w-full bg-white dark:bg-black border-b border-black/5 dark:border-white/10 transition-colors duration-300 text-black dark:text-white shadow-sm">
      <div className="mx-auto flex h-16 md:h-[72px] lg:h-20 max-w-[1400px] items-center px-4 sm:px-6 lg:px-8 gap-4 lg:gap-8">
        
        {/* Mobile Menu Trigger & Logo */}
        <div className="flex items-center gap-3">
           <button
             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
             className="md:hidden flex items-center justify-center p-1.5 text-gray-700 dark:text-gray-300"
           >
             {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
           </button>
           <div 
             onClick={() => setActiveView('home')} 
             className="flex cursor-pointer items-center space-x-2 duration-150 active:scale-95 group shrink-0"
           >
             <span className="font-sans text-xl md:text-3xl font-black tracking-widest uppercase text-black dark:text-white">MORVEX</span>
           </div>
        </div>

        {/* Large Market-style Search Bar */}
        <div className="relative hidden md:flex flex-1 max-w-3xl ml-4 lg:ml-8">
          <div className="relative flex w-full items-center group">
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(e.target.value.length > 0);
              }}
              onFocus={() => setShowSearchResults(searchQuery.length > 0)}
              className="w-full rounded bg-gray-100 dark:bg-zinc-800/50 border border-transparent pl-4 pr-12 py-3 text-sm font-medium focus:outline-none focus:bg-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all dark:focus:bg-zinc-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-4 text-gray-400 dark:text-gray-500 pointer-events-none">
               <Search className="h-5 w-5" />
            </div>
            {searchQuery ? (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchResults(false);
                }}
                className="absolute right-10 rounded-full p-1 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
            
            {/* Search Dropdown Results */}
            {showSearchResults && (
              <div className="absolute top-14 z-50 w-full rounded-md border border-gray-200 bg-white p-2 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
                {filteredProducts.length > 0 ? (
                  <div className="max-h-96 overflow-y-auto">
                    <p className="px-3 py-2 font-sans text-xs font-bold text-gray-400 uppercase tracking-wider">Products</p>
                    {filteredProducts.slice(0, 8).map(product => (
                      <div
                        key={product.id}
                        onClick={() => handleSearchSelect(product)}
                        className="flex cursor-pointer items-center space-x-3 rounded p-2 text-left hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="h-12 w-12 rounded object-cover bg-gray-100 dark:bg-zinc-950" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-black dark:text-white line-clamp-1">{product.name}</p>
                          <p className="text-sm font-bold text-gray-800 dark:text-gray-300">${product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">No items match "{searchQuery}"</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex items-center space-x-4 md:space-x-6 ml-auto shrink-0">
          <div className="hidden md:flex items-center space-x-6 shrink-0">
             {/* Admin Link */}
             {user?.role === 'admin' && (
               <button
                 onClick={() => setActiveView('admin-dashboard')}
                 className="flex flex-col items-center justify-center transition-colors group"
                 title="Console"
               >
                 <ShieldAlert className="h-5 w-5 text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white mb-0.5" />
                 <span className="text-[10px] font-bold text-gray-500 group-hover:text-black dark:text-gray-400 dark:group-hover:text-white">Admin</span>
               </button>
             )}

             <div className="h-8 w-px bg-gray-200 dark:bg-zinc-800"></div>

             {/* Account */}
             {user ? (
               <div className="flex items-center gap-3">
                  <div className="flex flex-col text-right">
                     <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Welcome,</span>
                     <button
                        onClick={() => {
                          setActiveView('user-dashboard');
                          window.location.hash = 'orders';
                        }}
                        className="text-sm font-bold truncate max-w-[100px] hover:text-amber-500"
                     >
                        {user.name.split(' ')[0]}
                     </button>
                  </div>
                  <User className="h-6 w-6 text-gray-700 dark:text-gray-300" />
               </div>
             ) : (
               <button
                 onClick={() => setActiveView('auth')}
                 className="flex items-center gap-2 transition-colors group cursor-pointer"
               >
                 <span className="text-sm font-bold text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white">Sign In</span>
                 <User className="h-6 w-6 text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white" />
               </button>
             )}

             <div className="h-8 w-px bg-gray-200 dark:bg-zinc-800"></div>

             {/* Wishlist */}
             <button
               onClick={() => setActiveView('wishlist')}
               className="flex items-center gap-2 transition-colors group"
             >
               <span className="text-sm font-bold text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white">Wishlist</span>
               <Heart className="h-6 w-6 text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white" />
             </button>

             <div className="h-8 w-px bg-gray-200 dark:bg-zinc-800"></div>
          </div>

          <div className="flex items-center space-x-4 md:space-x-6">
             <button
               onClick={() => setActiveView('cart')}
               className="flex items-center gap-2 transition-colors group cursor-pointer"
             >
               <span className="hidden md:inline text-sm font-bold text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white">Cart</span>
               <div className="relative">
                  <ShoppingBag className="h-6 w-6 md:h-7 md:w-7 text-gray-700 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white" />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] md:h-5 md:min-w-[20px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] md:text-xs font-bold text-black shadow-sm ring-2 ring-white dark:ring-black">
                      {cartItemsCount}
                    </span>
                  )}
               </div>
             </button>

             {/* Theme Toggle Button */}
             <button
               onClick={toggleDarkMode}
               className="flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors p-1"
               title="Toggle Theme"
             >
               {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Always-Visible Search Row */}
      <div className="bg-white dark:bg-black px-4 py-3 md:hidden border-t border-gray-100 dark:border-zinc-800 shadow-sm">
        <div className="relative flex w-full items-center">
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(e.target.value.length > 0);
              }}
              onFocus={() => setShowSearchResults(searchQuery.length > 0)}
              className="w-full rounded bg-gray-100 dark:bg-zinc-800/50 border border-transparent pl-4 pr-10 py-2.5 text-sm font-medium focus:outline-none focus:bg-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all dark:focus:bg-zinc-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-3 text-gray-400 dark:text-gray-500 pointer-events-none">
               <Search className="h-4 w-4" />
            </div>
            {searchQuery ? (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchResults(false);
                }}
                className="absolute right-9 rounded-full p-1 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}

          {/* Mobile Search Dropdown Results */}
          {showSearchResults && (
            <div className="absolute top-14 left-0 right-0 z-50 rounded border border-gray-200 bg-white p-2 shadow-xl dark:border-zinc-700 dark:bg-zinc-900 mx-4">
              {filteredProducts.length > 0 ? (
                <div className="max-h-60 overflow-y-auto">
                  <p className="px-3 py-2 font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">Products Found</p>
                  {filteredProducts.slice(0, 5).map(product => (
                    <div
                      key={product.id}
                      onClick={() => handleSearchSelect(product)}
                      className="flex cursor-pointer items-center space-x-3 rounded p-2 text-left hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="h-10 w-10 rounded object-cover bg-gray-100 dark:bg-zinc-950" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-black dark:text-white line-clamp-1">{product.name}</p>
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-300">${product.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">No items match "{searchQuery}"</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white shadow-lg sm:hidden dark:border-zinc-800 dark:bg-zinc-950 absolute w-full z-40">
          <div className="space-y-1.5 px-4 py-4">
            <button
              onClick={() => {
                setActiveView('home');
                setMobileMenuOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <div className="flex items-center space-x-3">
                <Search className="h-5 w-5" />
                <span>Explore</span>
              </div>
            </button>
            
            <button
              onClick={() => {
                setActiveView('wishlist');
                setMobileMenuOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <div className="flex items-center space-x-3">
                <Heart className="h-5 w-5" />
                <span>Wishlist</span>
              </div>
            </button>

            {user ? (
              <button
                onClick={() => {
                  setActiveView('user-dashboard');
                  window.location.hash = 'orders';
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5" />
                  <span>Account</span>
                </div>
              </button>
            ) : (
              <button
                onClick={() => {
                  setActiveView('auth');
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5" />
                  <span>Sign In</span>
                </div>
              </button>
            )}

            {user?.role === 'admin' && (
              <button
                onClick={() => {
                  setActiveView('admin-dashboard');
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <div className="flex items-center space-x-3">
                  <ShieldAlert className="h-5 w-5" />
                  <span>Console</span>
                </div>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

