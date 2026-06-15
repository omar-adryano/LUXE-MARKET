"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/components/pages/Home.tsx
var Home_exports = {};
__export(Home_exports, {
  Home: () => Home
});
module.exports = __toCommonJS(Home_exports);
var import_react2 = __toESM(require("react"), 1);

// src/context/AppContext.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var AppContext = (0, import_react.createContext)(void 0);
var useApp = () => {
  const context = (0, import_react.useContext)(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

// src/components/pages/Home.tsx
var import_lucide_react = require("lucide-react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var CATEGORY_META = {
  "Electronics": { image: "https://images.unsplash.com/photo-1550009158-9fdf6c8bea86?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Cutting-edge technology and smart devices designed to elevate your everyday life.", theme: "from-blue-900/80 to-slate-950", cta: "Explore Tech" },
  "Apparel & Fashion": { image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Curated apparel and statement pieces that define modern style.", theme: "from-rose-900/80 to-slate-950", cta: "Shop the Look" },
  "Fashion": { image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Curated apparel and statement pieces that define modern style.", theme: "from-rose-900/80 to-slate-950", cta: "Shop the Look" },
  "Beauty & Skincare": { image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Premium formulations and essentials for your daily care routine.", theme: "from-pink-900/80 to-slate-950", cta: "Discover Beauty" },
  "Home & Kitchen": { image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Transform your living space with our collection of home essentials.", theme: "from-amber-900/80 to-slate-950", cta: "Enhance Your Space" },
  "Smart Gadgets": { image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Next-generation connected devices for a smarter ecosystem.", theme: "from-cyan-900/80 to-slate-950", cta: "Upgrade Now" },
  "Phone Accessories": { image: "https://images.unsplash.com/photo-1601524909162-ae8725290836?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Premium companions and protection for your mobile devices.", theme: "from-indigo-900/80 to-slate-950", cta: "Shop Accessories" },
  "Fitness & Health": { image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "High-performance gear to support your active lifestyle.", theme: "from-emerald-900/80 to-slate-950", cta: "Get Active" },
  "Pet Supplies": { image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Quality essentials and accessories for your companions.", theme: "from-orange-900/80 to-slate-950", cta: "Pamper Your Pet" },
  "Watches & Jewelry": { image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Timeless statement pieces and elegant accessories.", theme: "from-stone-800/80 to-slate-950", cta: "View Collection" },
  "Shoes & Footwear": { image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Urban style and performance footwear for every journey.", theme: "from-red-900/80 to-slate-950", cta: "Step Up" },
  "Toys & Hobbies": { image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Engaging activities and creative leisure for all ages.", theme: "from-violet-900/80 to-slate-950", cta: "Start Playing" },
  "Automotive": { image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Premium accessories for the modern driver.", theme: "from-gray-900/80 to-slate-950", cta: "Equip Your Ride" },
  "Office & School": { image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Tools and organization to streamline your workspace.", theme: "from-teal-900/80 to-slate-950", cta: "Organize Now" },
  "Sports & Outdoors": { image: "https://images.unsplash.com/photo-1504280390227-331ef290d140?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Adventure-ready equipment for your next excursion.", theme: "from-green-900/80 to-slate-950", cta: "Gear Up" },
  "Bags & Luggage": { image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Durable and stylish travel companions.", theme: "from-yellow-900/80 to-slate-950", cta: "Travel in Style" },
  "Gifts & Occasions": { image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Thoughtful selections for life\u2019s special moments.", theme: "from-fuchsia-900/80 to-slate-950", cta: "Find the Perfect Gift" },
  "All": { image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80", description: "Explore our complete collection of premium products.", theme: "from-slate-800 to-slate-950", cta: "Shop All" }
};
var SHOWCASE_BLOCKS = [
  {
    title: "Curated Categories.",
    subtitle: "Discover top tier selections across lifestyle essentials.",
    categories: [
      { id: "Electronics", name: "Technology", subtitle: "Smart Devices & Gadgets", image: "https://images.unsplash.com/photo-1550009158-9fdf6c8bea86?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" },
      { id: "Apparel & Fashion", name: "Fashion", subtitle: "Apparel Showcase", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Beauty & Skincare", name: "Beauty", subtitle: "Premium Skincare", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Home & Kitchen", name: "Home Decor", subtitle: "Elevate Your Space", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" }
    ]
  },
  {
    title: "Lifestyle & Activity.",
    subtitle: "Elevate your daily routines and personal wellness.",
    categories: [
      { id: "Smart Gadgets", name: "Smart Gadgets", subtitle: "Next-Gen Tech", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" },
      { id: "Phone Accessories", name: "Accessories", subtitle: "Mobile Essentials", image: "https://images.unsplash.com/photo-1601524909162-ae8725290836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Fitness & Health", name: "Fitness", subtitle: "Active Lifestyle", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Pet Supplies", name: "Pet Care", subtitle: "Premium Pet Goods", image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" }
    ]
  },
  {
    title: "Expression & Leisure.",
    subtitle: "Find your signature style and embrace your passions.",
    categories: [
      { id: "Watches & Jewelry", name: "Jewelry", subtitle: "Timeless Pieces", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" },
      { id: "Shoes & Footwear", name: "Footwear", subtitle: "Urban Style", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Toys & Hobbies", name: "Hobbies", subtitle: "Creative Leisure", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Automotive", name: "Automotive", subtitle: "Car Accessories", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" }
    ]
  },
  {
    title: "Journey & Pursuits.",
    subtitle: "Gear up for your next great adventure and professional goals.",
    categories: [
      { id: "Office & School", name: "Workspace", subtitle: "Professional Tools", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" },
      { id: "Sports & Outdoors", name: "Outdoors", subtitle: "Adventure Gear", image: "https://images.unsplash.com/photo-1504280390227-331ef290d140?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Bags & Luggage", name: "Luggage", subtitle: "Travel Companions", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { id: "Gifts & Occasions", name: "Gifts", subtitle: "Special Moments", image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" }
    ]
  }
];
var Home = () => {
  const { products, setSelectedProduct, setActiveView, addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedCategory, setSelectedCategory] = (0, import_react2.useState)("All");
  const activeProducts = products.filter((p) => p.isArchived !== true && p.isPublished !== false);
  const bestSellers = activeProducts.slice(0, 8);
  const trendingProducts = activeProducts.slice(8, 16);
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setActiveView("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const ProductCard = ({ product }) => {
    const original = product.originalPrice || 0;
    const sale = product.price || 0;
    const hasDiscount = original > sale;
    const discountPercent = hasDiscount ? Math.round((original - sale) / original * 100) : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "div",
      {
        onClick: () => handleProductClick(product),
        className: "group relative flex flex-col cursor-pointer transition-all duration-300",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 dark:bg-zinc-900 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "img",
              {
                src: product.image,
                alt: product.name,
                className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                referrerPolicy: "no-referrer"
              }
            ),
            hasDiscount ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "absolute left-3 top-3 rounded-full bg-slate-900/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white dark:bg-white/90 dark:text-black", children: [
              discountPercent,
              "% OFF"
            ] }) : product.discount ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "absolute left-3 top-3 rounded-full bg-slate-900/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white dark:bg-white/90 dark:text-black", children: [
              product.discount,
              "% OFF"
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  toggleWishlist(product);
                },
                className: `absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all shadow-sm ${isInWishlist(product.id) ? "bg-white text-red-500" : "bg-white/70 text-slate-600 hover:bg-white hover:text-slate-900 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Heart, { className: `h-4 w-4 ${isInWishlist(product.id) ? "fill-current" : ""}` })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-x-0 bottom-0 p-3 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden md:block", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  addToCart(product, 1);
                },
                className: "w-full py-2.5 rounded-xl bg-white/95 backdrop-blur-sm text-slate-900 text-sm font-bold shadow-lg hover:bg-white transition-colors dark:bg-zinc-900/95 dark:text-white dark:hover:bg-zinc-900 flex items-center justify-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ShoppingCart, { className: "h-4 w-4" }),
                  " Quick Add"
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-4 flex flex-col", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-widest text-[#2563eb]", children: product.category }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-1 text-slate-400", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Star, { className: "h-3 w-3 fill-amber-400 text-amber-400" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[10px] sm:text-xs text-slate-500 dark:text-zinc-400", children: product.rating?.toFixed(1) || "4.9" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "line-clamp-2 text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-[#2563eb] transition-colors", children: product.name }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-baseline gap-2 mt-auto", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-sm sm:text-base font-bold text-slate-900 dark:text-white", children: [
                "$",
                sale.toFixed(2)
              ] }),
              hasDiscount && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs sm:text-sm font-medium text-slate-400 line-through", children: [
                "$",
                original.toFixed(2)
              ] })
            ] })
          ] })
        ]
      }
    );
  };
  const getProductsForBlock = (blockCategories, startIndex) => {
    const matching = activeProducts.filter((p) => blockCategories.includes(p.category) || blockCategories.includes("Apparel & Fashion") && p.category === "Fashion");
    const targetCount = 30;
    if (matching.length >= targetCount) {
      return matching.slice(0, targetCount);
    }
    const padded = [...matching];
    const needed = targetCount - matching.length;
    const fallbacks = activeProducts.filter((p) => !matching.find((m) => m.id === p.id));
    for (let i = 0; i < needed; i++) {
      if (fallbacks.length > 0) {
        padded.push(fallbacks[(startIndex + i) % fallbacks.length]);
      }
    }
    return padded;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { id: "home-page", className: "pb-24 bg-white dark:bg-zinc-950 font-sans", children: selectedCategory === "All" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "relative w-[100vw] left-1/2 -translate-x-1/2 h-[75vh] min-h-[500px] bg-slate-950 flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "img",
          {
            src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80",
            alt: "Premium Brand Abstract",
            className: "w-full h-full object-cover opacity-40 mix-blend-luminosity"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "inline-block mb-6 tracking-[0.2em] text-slate-400 text-xs font-bold uppercase", children: "Tech \u2022 Beauty \u2022 Fashion \u2022 Home" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h1", { className: "text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[1.05]", children: [
          "The New Standard ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", { className: "hidden sm:block" }),
          "of ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-br from-indigo-300 via-blue-500 to-[#2563eb]", children: "Excellence." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light", children: "MORVEX is the definitive destination for premium lifestyle products. Form, function, and cutting-edge design curated for those who demand the extraordinary." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex flex-col sm:flex-row gap-4 w-full sm:w-auto", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: () => {
              const el = document.getElementById(`showcase-0`);
              if (el)
                el.scrollIntoView({ behavior: "smooth" });
            },
            className: "px-8 py-4 rounded-full bg-white text-slate-950 text-sm font-bold tracking-wide hover:bg-slate-100 transition-all active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]",
            children: "Explore Collections"
          }
        ) })
      ] })
    ] }),
    SHOWCASE_BLOCKS.map((block, blockIndex) => {
      const productsForBlock = getProductsForBlock(block.categories.map((c) => c.id), blockIndex * 13);
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react2.default.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { id: `showcase-${blockIndex}`, className: "bg-slate-50 dark:bg-zinc-900/30 py-20 pb-16 border-t border-b border-slate-100 dark:border-zinc-900", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-2", children: block.title }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-slate-500 text-sm font-medium dark:text-zinc-400", children: block.subtitle })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 h-auto lg:h-[450px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[0].id),
                className: "lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer h-[300px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: block.categories[0].image, alt: block.categories[0].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute bottom-0 left-0 p-8 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "text-3xl font-bold text-white mb-2", children: block.categories[0].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white/80 text-sm font-medium", children: block.categories[0].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowRight, { className: "h-5 w-5" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[1].id),
                className: "relative rounded-3xl overflow-hidden group cursor-pointer h-[250px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: block.categories[1].image, alt: block.categories[1].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute bottom-0 left-0 p-6 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "text-2xl font-bold text-white mb-1", children: block.categories[1].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white/80 text-xs font-medium", children: block.categories[1].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowRight, { className: "h-4 w-4" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[2].id),
                className: "relative rounded-3xl overflow-hidden group cursor-pointer h-[250px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: block.categories[2].image, alt: block.categories[2].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute bottom-0 left-0 p-6 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "text-2xl font-bold text-white mb-1", children: block.categories[2].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white/80 text-xs font-medium", children: block.categories[2].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowRight, { className: "h-4 w-4" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[3].id),
                className: "lg:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer h-[250px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: block.categories[3].image, alt: block.categories[3].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute bottom-0 left-0 p-6 sm:p-8 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "text-2xl sm:text-3xl font-bold text-white mb-1", children: block.categories[3].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white/80 text-sm font-medium", children: block.categories[3].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowRight, { className: "h-5 w-5" }) })
                  ] })
                ]
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { className: "py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6", children: productsForBlock.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ProductCard, { product: p }, `${p.id}-${blockIndex}-${idx}`)) }) })
      ] }, blockIndex);
    }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { className: "py-16 border-t border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 mt-12 mb-12", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12 text-center md:text-left", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Globe, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Global Delivery" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "Direct fulfillment to over 100+ countries automatically." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ShieldCheck, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Quality Assured" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "Every item is rigorously tested and curated for excellence." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Zap, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Fast Support" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "24/7 dedicated customer service to resolve any issues." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.CheckCircle2, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Secure Checkout" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "Encrypted payments guaranteeing your data safety." })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "relative w-[100vw] left-1/2 -translate-x-1/2 bg-slate-900 py-24 text-center overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute inset-0 opacity-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563eb] rounded-full blur-[150px] mix-blend-screen translate-x-1/2 -translate-y-1/2" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600 rounded-full blur-[150px] mix-blend-screen -translate-x-1/2 translate-y-1/2" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative z-10 max-w-3xl mx-auto px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 32 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "h-16 w-16 mx-auto mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M10 12V8C10 4.686 12.686 2 16 2C19.314 2 22 4.686 22 8V12", stroke: "#2563eb", strokeWidth: "2.5", strokeLinecap: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "4", y: "10", width: "24", height: "20", rx: "3", fill: "#2563eb" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 23V15L16 21L23 15V23", stroke: "white", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "text-3xl sm:text-5xl font-black text-white mb-6 tracking-tight", children: "The Modern Lifestyle Standard." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-lg text-slate-300 font-light leading-relaxed mb-10 max-w-2xl mx-auto", children: "We meticulously curate global products so you don't have to. Every item on MORVEX represents a commitment to high-end design, flawless execution, and a premium unboxing experience." })
      ] })
    ] })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: `relative w-[100vw] left-1/2 -translate-x-1/2 h-[400px] sm:h-[500px] mb-12 overflow-hidden bg-slate-900`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "img",
          {
            src: CATEGORY_META[selectedCategory]?.image || CATEGORY_META["All"].image,
            alt: selectedCategory,
            className: "w-full h-full object-cover opacity-60 mix-blend-overlay"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `absolute inset-0 bg-gradient-to-t ${CATEGORY_META[selectedCategory]?.theme || "from-slate-900 to-slate-900/40"} opacity-90` }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-slate-950/50 to-transparent h-32" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12 sm:pb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            onClick: () => handleCategoryClick("All"),
            className: "group flex items-center gap-2 text-xs font-bold text-white/60 hover:text-white transition-colors w-fit mb-8 uppercase tracking-widest",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowLeft, { className: "h-4 w-4 transition-transform group-hover:-translate-x-2" }),
              " All Collections"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "max-w-3xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter mb-4 leading-none", children: selectedCategory }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-base sm:text-xl text-slate-200 font-light max-w-2xl leading-relaxed", children: CATEGORY_META[selectedCategory]?.description || "Explore our premium collection of highly curated essentials." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "shrink-0 flex flex-col items-start sm:items-end gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg", children: [
              activeProducts.filter((p) => p.category === selectedCategory || selectedCategory === "Fashion" && p.category === "Apparel & Fashion").length,
              " Products Handpicked"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "px-6 py-3 bg-white text-slate-900 text-sm font-bold rounded-full hover:bg-slate-100 transition-colors shadow-xl flex items-center gap-2", children: [
              CATEGORY_META[selectedCategory]?.cta || "Explore Collection",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowRight, { className: "h-4 w-4" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "mt-8 mb-24 min-h-[50vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-slate-200 dark:border-zinc-800 mb-8 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Filter, { className: "h-4 w-4" }),
            " Filter"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "hidden sm:flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.SlidersHorizontal, { className: "h-4 w-4" }),
            " Attributes"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "hidden sm:inline text-sm font-medium text-slate-500 dark:text-zinc-400", children: "Sort by:" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "bg-transparent text-sm font-bold text-slate-900 dark:text-white outline-none cursor-pointer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { children: "Recommended" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { children: "Newest Arrivals" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { children: "Price: Low to High" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { children: "Price: High to Low" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5", children: activeProducts.filter((p) => p.category === selectedCategory || selectedCategory === "Fashion" && p.category === "Apparel & Fashion").map((p) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ProductCard, { product: p }, p.id)) })
    ] })
  ] }) });
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Home
});
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
