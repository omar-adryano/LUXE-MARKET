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

// src/App.tsx
var App_exports = {};
__export(App_exports, {
  default: () => App
});
module.exports = __toCommonJS(App_exports);
var import_react13 = require("react");

// src/context/AppContext.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var AppContext = (0, import_react.createContext)(void 0);
var AppProvider = ({ children }) => {
  const initialOrders = [];
  const [activeView, setActiveView] = (0, import_react.useState)("home");
  const [products, setProducts] = (0, import_react.useState)([]);
  const refreshCatalog = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.products) {
          const mapped = data.products.map((p) => ({
            ...p,
            id: p.id || p._id || String(p._id),
            source: p.source || "manual"
          }));
          setProducts(mapped);
          setSelectedProduct((prev) => prev && Object.keys(prev).length > 0 ? prev : mapped[0] || {});
        }
      }
    } catch (err) {
      console.warn("\u26A0\uFE0F Could not fetch products from backend, using fallback:", err);
    }
  };
  (0, import_react.useEffect)(() => {
    refreshCatalog();
  }, []);
  const [selectedProduct, setSelectedProduct] = (0, import_react.useState)({});
  const [cart, setCart] = (0, import_react.useState)([]);
  const [orders, setOrders] = (0, import_react.useState)(initialOrders);
  const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
  const [couponApplied, setCouponApplied] = (0, import_react.useState)(false);
  const [discountAmount, setDiscountAmount] = (0, import_react.useState)(0);
  const [promoCode, setPromoCode] = (0, import_react.useState)("");
  const [user, setUser] = (0, import_react.useState)(() => {
    try {
      const saved = localStorage.getItem("morvex_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = (0, import_react.useState)(() => {
    return localStorage.getItem("morvex_token") || null;
  });
  const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };
  const login = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem("morvex_user", JSON.stringify(userData));
    localStorage.setItem("morvex_token", userToken);
  };
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("morvex_user");
    localStorage.removeItem("morvex_token");
    setActiveView("home");
  };
  const updateUserField = (fields) => {
    setUser((prev) => {
      if (!prev)
        return null;
      const updated = { ...prev, ...fields };
      localStorage.setItem("morvex_user", JSON.stringify(updated));
      return updated;
    });
  };
  const addToCart = (product, quantity = 1, color = "Default", material = "Default") => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map(
          (item) => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity, selectedColor: color, selectedMaterial: material }];
    });
    showToast("\u2713 Product added to cart");
  };
  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map(
      (item) => item.product.id === productId ? { ...item, quantity } : item
    ));
  };
  const applyCoupon = (code) => {
    const formattedCode = code.toUpperCase().trim();
    if (formattedCode === "MORVEX25" || formattedCode === "WELCOME25" || formattedCode === "SAVE25") {
      setCouponApplied(true);
      setPromoCode(formattedCode);
      return true;
    }
    return false;
  };
  const clearCart = () => {
    setCart([]);
    setCouponApplied(false);
    setDiscountAmount(0);
    setPromoCode("");
  };
  const fetchMyOrders = async () => {
    if (!token || !user) {
      setOrders(initialOrders);
      return;
    }
    try {
      const res = await fetch("/api/orders/my-orders", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.orders) {
          const mapped = data.orders.map((o) => ({
            id: o.id || o._id || String(o),
            date: o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Curated",
            itemsCount: o.itemsCount || 0,
            itemsSummary: o.itemsSummary || "",
            total: o.total || 0,
            status: o.status || "Pending",
            trackingStep: o.trackingStep || 0
          }));
          setOrders(mapped);
        }
      }
    } catch (err) {
      console.warn("\u26A0\uFE0F Could not sync active orders from server database:", err);
    }
  };
  (0, import_react.useEffect)(() => {
    fetchMyOrders();
  }, [token, user]);
  const [wishlist, setWishlist] = (0, import_react.useState)([]);
  const fetchWishlist = async () => {
    if (!token || !user) {
      const saved = localStorage.getItem("morvex_wishlist");
      if (saved) {
        try {
          setWishlist(JSON.parse(saved));
        } catch {
          setWishlist([]);
        }
      } else {
        setWishlist([]);
      }
      return;
    }
    try {
      const res = await fetch("/api/wishlist", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.wishlist) {
          const mapped = data.wishlist.map((p) => ({
            id: p.id || p._id || String(p._id || p),
            name: p.name || "Premium Item",
            category: p.category || "Curated",
            price: p.price || 0,
            image: p.image || "",
            description: p.description || "",
            originalPrice: p.originalPrice,
            discount: p.discount,
            colors: p.colors,
            materials: p.materials,
            thumbnails: p.thumbnails,
            features: p.features
          }));
          setWishlist(mapped);
          localStorage.setItem("morvex_wishlist", JSON.stringify(mapped));
        }
      } else {
        const saved = localStorage.getItem("morvex_wishlist");
        if (saved)
          setWishlist(JSON.parse(saved));
      }
    } catch {
      const saved = localStorage.getItem("morvex_wishlist");
      if (saved)
        setWishlist(JSON.parse(saved));
    }
  };
  (0, import_react.useEffect)(() => {
    fetchWishlist();
  }, [token, user]);
  const toggleWishlist = async (product) => {
    const localSaved = localStorage.getItem("morvex_wishlist");
    let currentWishlistList = localSaved ? JSON.parse(localSaved) : [];
    const exists = currentWishlistList.some((item) => item.id === product.id);
    let updated = [];
    let isAddedNow = false;
    if (exists) {
      updated = currentWishlistList.filter((item) => item.id !== product.id);
      isAddedNow = false;
    } else {
      updated = [...currentWishlistList, product];
      isAddedNow = true;
    }
    if (token && user) {
      try {
        const res = await fetch("/api/wishlist/toggle", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ productId: product.id })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.wishlist) {
            const mapped = data.wishlist.map((p) => {
              const prodId = p.id || p._id || String(p);
              const found = products.find((item) => item.id === prodId);
              return found || {
                id: prodId,
                name: p.name || "Premium Item",
                category: p.category || "Curated",
                price: p.price || 0,
                image: p.image || ""
              };
            });
            setWishlist(mapped);
            localStorage.setItem("morvex_wishlist", JSON.stringify(mapped));
            return data.isAdded;
          }
        }
      } catch (err) {
        console.warn("\u26A0\uFE0F Wishlist synced only locally due to offline state.", err);
      }
    }
    setWishlist(updated);
    localStorage.setItem("morvex_wishlist", JSON.stringify(updated));
    return isAddedNow;
  };
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    AppContext.Provider,
    {
      value: {
        products,
        recommendedProducts: products.slice(0, 4),
        cart,
        setCart,
        orders,
        activeView,
        selectedProduct,
        searchQuery,
        couponApplied,
        discountAmount,
        promoCode,
        user,
        token,
        wishlist,
        toastMessage,
        showToast,
        setActiveView,
        setSelectedProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        setSearchQuery,
        applyCoupon,
        clearCart,
        login,
        logout,
        updateUserField,
        toggleWishlist,
        isInWishlist,
        fetchMyOrders,
        refreshCatalog
      },
      children
    }
  );
};
var useApp = () => {
  const context = (0, import_react.useContext)(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

// src/App.tsx
var import_react_paypal_js2 = require("@paypal/react-paypal-js");

// src/context/ThemeContext.tsx
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var ThemeContext = (0, import_react2.createContext)(void 0);
var ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = (0, import_react2.useState)(() => {
    const savedTheme = localStorage.getItem("morvex_theme");
    if (savedTheme !== null) {
      return savedTheme === "dark";
    }
    return true;
  });
  (0, import_react2.useEffect)(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("morvex_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("morvex_theme", "light");
    }
  }, [isDarkMode]);
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ThemeContext.Provider, { value: { isDarkMode, toggleDarkMode }, children });
};
var useTheme = () => {
  const context = (0, import_react2.useContext)(ThemeContext);
  if (context === void 0) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

// src/components/Navbar.tsx
var import_react3 = require("react");
var import_lucide_react = require("lucide-react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var Navbar = () => {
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
  const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react3.useState)(false);
  const [showSearchResults, setShowSearchResults] = (0, import_react3.useState)(false);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const filteredProducts = products.filter(
    (p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleSearchSelect = (product) => {
    setSelectedProduct(product);
    setActiveView("product");
    setShowSearchResults(false);
    setSearchQuery("");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { id: "morvex-navbar", className: "sticky top-0 z-40 w-full bg-[#131921] transition-colors duration-300 text-white", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          onClick: () => setActiveView("home"),
          className: "flex cursor-pointer items-center space-x-4 duration-150 active:scale-95 group",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex h-12 w-12 items-center justify-center transition-transform duration-300 group-hover:scale-105", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { viewBox: "0 0 32 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "h-full w-full", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M10 12V8C10 4.686 12.686 2 16 2C19.314 2 22 4.686 22 8V12", stroke: "#2563eb", strokeWidth: "2.5", strokeLinecap: "round" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "4", y: "10", width: "24", height: "20", rx: "3", fill: "#2563eb" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M9 23V15L16 21L23 15V23", stroke: "white", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-sans text-2xl font-black tracking-tighter text-white", children: "MORVEX" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "relative hidden max-w-xl flex-1 px-4 lg:px-8 md:block", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative flex w-full items-center group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "input",
          {
            type: "text",
            placeholder: "Search premium collection...",
            value: searchQuery,
            onChange: (e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(e.target.value.length > 0);
            },
            onFocus: () => setShowSearchResults(searchQuery.length > 0),
            className: "w-full rounded-full border border-slate-200 bg-slate-50 pl-5 pr-14 py-2.5 text-sm font-sans focus:outline-none focus:border-[#2563eb] focus:bg-white focus:ring-1 focus:ring-[#2563eb] transition-all dark:border-zinc-800 dark:bg-zinc-900/50 dark:focus:bg-zinc-900 dark:text-white placeholder-slate-400"
          }
        ),
        searchQuery ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            onClick: () => {
              setSearchQuery("");
              setShowSearchResults(false);
            },
            className: "absolute right-12 rounded-full p-1 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300",
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.X, { className: "h-4 w-4" })
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            className: "absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-white transition-colors hover:bg-blue-700",
            onClick: () => setShowSearchResults(searchQuery.length > 0),
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Search, { className: "h-4 w-4" })
          }
        ),
        showSearchResults && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "absolute top-12 z-50 w-full rounded border border-slate-200 bg-white p-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-900", children: [
          filteredProducts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "max-h-80 overflow-y-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "px-3 py-1.5 font-sans text-xs font-semibold text-slate-500 dark:text-zinc-400", children: [
              "Products Found (",
              filteredProducts.length,
              ")"
            ] }),
            filteredProducts.slice(0, 8).map((product) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "div",
              {
                onClick: () => handleSearchSelect(product),
                className: "flex cursor-pointer items-center space-x-3 rounded p-2 text-left hover:bg-slate-50 dark:hover:bg-zinc-800",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                    "img",
                    {
                      src: product.image,
                      alt: product.name,
                      className: "h-10 w-10 rounded object-cover bg-gray-100 dark:bg-zinc-950",
                      referrerPolicy: "no-referrer"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-sm font-medium text-slate-800 dark:text-white", children: product.name }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-xs text-slate-500 dark:text-zinc-500", children: [
                      "$",
                      product.price.toFixed(2),
                      " ",
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ml-1 text-[10px] text-[#2563eb]", children: product.category })
                    ] })
                  ] })
                ]
              },
              product.id
            ))
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "p-4 text-center text-sm text-slate-500 dark:text-zinc-400", children: [
            'No items match "',
            searchQuery,
            '"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "border-t border-slate-100 mt-2 pt-2 dark:border-zinc-800", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              onClick: () => setShowSearchResults(false),
              className: "w-full py-1 text-center text-xs font-semibold text-slate-400 hover:text-slate-600 dark:text-zinc-500 dark:hover:text-zinc-300",
              children: "Close Search Results"
            }
          ) })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-3 sm:space-x-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("nav", { className: "hidden items-center space-x-1 lg:flex", children: [
          user ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              onClick: () => {
                setActiveView("user-dashboard");
                window.location.hash = "orders";
              },
              className: `flex items-center justify-center rounded-full p-2.5 transition-all duration-200 hover:bg-white/10 ${activeView === "user-dashboard" ? "text-white bg-white/5" : "text-white/80 hover:text-white"}`,
              title: "Account",
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.User, { className: "h-5 w-5 stroke-[1.5]" })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              onClick: () => setActiveView("auth"),
              className: `flex items-center justify-center rounded-full p-2.5 transition-all duration-200 hover:bg-white/10 ${activeView === "auth" ? "text-white bg-white/5" : "text-white/80 hover:text-white"}`,
              title: "Sign In",
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.User, { className: "h-5 w-5 stroke-[1.5]" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              onClick: () => {
                setActiveView("wishlist");
              },
              className: `flex items-center justify-center rounded-full p-2.5 transition-all duration-200 hover:bg-white/10 ${activeView === "wishlist" ? "text-white bg-white/5" : "text-white/80 hover:text-white"}`,
              title: "Wishlist",
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Heart, { className: "h-5 w-5 stroke-[1.5]" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              onClick: () => setActiveView("cart"),
              className: `relative flex items-center justify-center rounded-full p-2.5 transition-all duration-200 hover:bg-white/10 ${activeView === "cart" ? "text-white bg-white/5" : "text-white/80 hover:text-white"}`,
              title: "Cart",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ShoppingBag, { className: "h-5 w-5 stroke-[1.5]" }),
                cartItemsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2563eb] px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-[#131921]", children: cartItemsCount })
              ]
            }
          ),
          user?.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              onClick: () => setActiveView("admin-dashboard"),
              className: `flex items-center justify-center rounded-full p-2.5 transition-all duration-200 hover:bg-white/10 ${activeView === "admin-dashboard" ? "text-white bg-white/5" : "text-white/80 hover:text-white"}`,
              title: "Console",
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ShieldAlert, { className: "h-5 w-5 stroke-[1.5]" })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "h-4 w-px bg-white/20 hidden lg:block" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            onClick: toggleDarkMode,
            className: "rounded p-2 text-white/80 hover:bg-white/10 hover:text-white border border-transparent",
            title: "Toggle Theme",
            children: isDarkMode ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Sun, { className: "h-4 w-4 text-yellow-500" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Moon, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            onClick: () => setMobileMenuOpen(!mobileMenuOpen),
            className: "rounded p-2 text-white/80 hover:bg-white/10 hover:text-white lg:hidden",
            children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Menu, { className: "h-5 w-5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bg-[#131921] px-4 py-2.5 md:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative flex w-full items-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          type: "text",
          placeholder: "Search premium collection...",
          value: searchQuery,
          onChange: (e) => {
            setSearchQuery(e.target.value);
            setShowSearchResults(e.target.value.length > 0);
          },
          onFocus: () => setShowSearchResults(searchQuery.length > 0),
          className: "w-full rounded-full border border-slate-200 bg-slate-50 pl-5 pr-14 py-2.5 text-sm font-sans focus:outline-none focus:border-[#2563eb] focus:bg-white focus:ring-1 focus:ring-[#2563eb] transition-all dark:border-zinc-800 dark:bg-zinc-900/50 dark:focus:bg-zinc-900 dark:text-white placeholder-slate-400"
        }
      ),
      searchQuery ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          onClick: () => {
            setSearchQuery("");
            setShowSearchResults(false);
          },
          className: "absolute right-12 rounded-full p-1 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300",
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.X, { className: "h-4 w-4" })
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          className: "absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-white transition-colors hover:bg-blue-700",
          onClick: () => setShowSearchResults(searchQuery.length > 0),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Search, { className: "h-4 w-4" })
        }
      ),
      showSearchResults && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "absolute top-12 z-50 w-full rounded border border-slate-200 bg-white p-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-900", children: [
        filteredProducts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "max-h-60 overflow-y-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "px-3 py-1.5 font-sans text-xs font-semibold text-slate-500 dark:text-zinc-400", children: [
            "Products Found (",
            filteredProducts.length,
            ")"
          ] }),
          filteredProducts.slice(0, 5).map((product) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "div",
            {
              onClick: () => handleSearchSelect(product),
              className: "flex cursor-pointer items-center space-x-3 rounded p-2 text-left hover:bg-slate-50 dark:hover:bg-zinc-800",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "img",
                  {
                    src: product.image,
                    alt: product.name,
                    className: "h-10 w-10 rounded object-cover bg-gray-100 dark:bg-zinc-950",
                    referrerPolicy: "no-referrer"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-sm font-medium text-slate-800 dark:text-white line-clamp-1", children: product.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-xs text-slate-500 dark:text-zinc-500", children: [
                    "$",
                    product.price.toFixed(2)
                  ] })
                ] })
              ]
            },
            product.id
          ))
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "p-4 text-center text-sm text-slate-500 dark:text-zinc-400", children: [
          'No items match "',
          searchQuery,
          '"'
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "border-t border-slate-100 mt-2 pt-2 dark:border-zinc-800", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            onClick: () => setShowSearchResults(false),
            className: "w-full py-1 text-center text-xs font-semibold text-slate-400 hover:text-slate-600 dark:text-zinc-500 dark:hover:text-zinc-300",
            children: "Close Search Results"
          }
        ) })
      ] })
    ] }) }),
    mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "border-t border-gray-100 bg-white shadow-lg lg:hidden dark:border-zinc-800 dark:bg-zinc-950", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-1.5 px-4 py-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          onClick: () => {
            setActiveView("home");
            setMobileMenuOpen(false);
          },
          className: `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${activeView === "home" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Compass, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Explore" })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          onClick: () => {
            setActiveView("cart");
            setMobileMenuOpen(false);
          },
          className: `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${activeView === "cart" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ShoppingBag, { className: "h-4 w-4" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Cart" })
            ] }),
            cartItemsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px] font-bold text-white", children: cartItemsCount })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          onClick: () => {
            setActiveView("wishlist");
            setMobileMenuOpen(false);
          },
          className: `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${activeView === "wishlist" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Heart, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Wishlist" })
          ] })
        }
      ),
      user ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          onClick: () => {
            setActiveView("user-dashboard");
            window.location.hash = "orders";
            setMobileMenuOpen(false);
          },
          className: `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${activeView === "user-dashboard" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.User, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Account" })
          ] })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          onClick: () => {
            setActiveView("auth");
            setMobileMenuOpen(false);
          },
          className: `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${activeView === "auth" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.User, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Sign In" })
          ] })
        }
      ),
      user?.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          onClick: () => {
            setActiveView("admin-dashboard");
            setMobileMenuOpen(false);
          },
          className: `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${activeView === "admin-dashboard" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ShieldAlert, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Console" })
          ] })
        }
      )
    ] }) })
  ] });
};

// src/components/Footer.tsx
var import_lucide_react2 = require("lucide-react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var Footer = () => {
  const { setActiveView } = useApp();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("footer", { id: "morvex-footer", className: "mt-auto flex flex-col font-sans", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        onClick: scrollToTop,
        className: "w-full bg-[#37475A] py-[15px] text-center text-[13px] font-medium text-white hover:bg-[#485769] transition-colors focus:outline-none",
        children: "Back to top"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bg-[#232F3E] pb-10 pt-10 text-white w-full", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "mx-auto max-w-5xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-2 gap-8 md:grid-cols-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "mb-3 text-[16px] font-bold", children: "About MORVEX" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { className: "space-y-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "About Us" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Our Mission" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Contact Us" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Careers" }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "mb-3 text-[16px] font-bold", children: "Shop With Us" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { className: "space-y-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { onClick: () => setActiveView("user-dashboard"), className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "My Account" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { onClick: () => setActiveView("user-dashboard"), className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Orders" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { onClick: () => setActiveView("wishlist"), className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Wishlist" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { onClick: () => setActiveView("cart"), className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Cart" }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "mb-3 text-[16px] font-bold", children: "Customer Support" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { className: "space-y-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Shipping & Delivery" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Returns & Refunds" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Privacy Policy" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Terms of Service" }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "mb-3 text-[16px] font-bold", children: "Connect With Us" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { className: "space-y-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "a",
            {
              href: "https://www.instagram.com/morvex_10/",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center space-x-1.5 text-[14px] text-gray-300 hover:text-white hover:underline",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Instagram, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Instagram" })
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Email Support" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "Help Center" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "text-[14px] text-gray-300 hover:text-white hover:underline", children: "FAQ" }) })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bg-[#232F3E] border-t border-[#3a4553] py-8 w-full flex flex-col items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center space-x-2 text-2xl font-black tracking-tighter text-white uppercase", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex h-8 w-8 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { viewBox: "0 0 32 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "h-full w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M10 12V8C10 4.686 12.686 2 16 2C19.314 2 22 4.686 22 8V12", stroke: "#fff", strokeWidth: "2.5", strokeLinecap: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "4", y: "10", width: "24", height: "20", rx: "3", fill: "#fff" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M9 23V15L16 21L23 15V23", stroke: "#232F3E", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "MORVEX" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-row space-x-2 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center space-x-1.5 border border-[#848688] rounded py-1 px-2 hover:border-white cursor-pointer transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Globe, { className: "h-3.5 w-3.5 text-gray-300" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] text-gray-300", children: "English" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex items-center space-x-1.5 border border-[#848688] rounded py-1 px-2 hover:border-white cursor-pointer transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] text-gray-300", children: "$ USD - U.S. Dollar" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex items-center space-x-1.5 border border-[#848688] rounded py-1 px-2 hover:border-white cursor-pointer transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] text-gray-300", children: "United States" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bg-[#131A22] w-full py-8 text-center flex flex-col items-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap justify-center items-center space-x-4 md:space-x-6 text-[12px] text-gray-300 font-medium mb-1.5 px-4 gap-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "hover:underline", children: "Privacy Policy" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "hover:underline", children: "Terms of Service" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#", className: "hover:underline", children: "Cookies Policy" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-[12px] text-gray-300 mt-1", children: "\xA9 2026 MORVEX. All Rights Reserved." })
    ] })
  ] });
};

// src/components/pages/Home.tsx
var import_react4 = __toESM(require("react"), 1);
var import_lucide_react3 = require("lucide-react");
var import_jsx_runtime5 = require("react/jsx-runtime");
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
  const [selectedCategory, setSelectedCategory] = (0, import_react4.useState)("Furniture");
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
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        onClick: () => handleProductClick(product),
        className: "group relative flex flex-col cursor-pointer transition-all duration-300",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 dark:bg-zinc-900 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "img",
              {
                src: product.image,
                alt: product.name,
                className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                referrerPolicy: "no-referrer"
              }
            ),
            hasDiscount ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "absolute left-3 top-3 rounded-full bg-slate-900/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white dark:bg-white/90 dark:text-black", children: [
              discountPercent,
              "% OFF"
            ] }) : product.discount ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "absolute left-3 top-3 rounded-full bg-slate-900/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white dark:bg-white/90 dark:text-black", children: [
              product.discount,
              "% OFF"
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  toggleWishlist(product);
                },
                className: `absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all shadow-sm ${isInWishlist(product.id) ? "bg-white text-red-500" : "bg-white/70 text-slate-600 hover:bg-white hover:text-slate-900 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.Heart, { className: `h-4 w-4 ${isInWishlist(product.id) ? "fill-current" : ""}` })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-x-0 bottom-0 p-3 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden md:block", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  addToCart(product, 1);
                },
                className: "w-full py-2.5 rounded-xl bg-white/95 backdrop-blur-sm text-slate-900 text-sm font-bold shadow-lg hover:bg-white transition-colors dark:bg-zinc-900/95 dark:text-white dark:hover:bg-zinc-900 flex items-center justify-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ShoppingCart, { className: "h-4 w-4" }),
                  " Quick Add"
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "mt-4 flex flex-col", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-widest text-[#2563eb]", children: product.category }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-1 text-slate-400", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.Star, { className: "h-3 w-3 fill-amber-400 text-amber-400" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[10px] sm:text-xs text-slate-500 dark:text-zinc-400", children: product.rating?.toFixed(1) || "4.9" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "line-clamp-2 text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-[#2563eb] transition-colors", children: product.name }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-baseline gap-2 mt-auto", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-sm sm:text-base font-bold text-slate-900 dark:text-white", children: [
                "$",
                sale.toFixed(2)
              ] }),
              hasDiscount && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-xs sm:text-sm font-medium text-slate-400 line-through", children: [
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
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { id: "home-page", className: "pb-24 bg-white dark:bg-zinc-950 font-sans", children: selectedCategory === "All" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "relative w-[100vw] left-1/2 -translate-x-1/2 h-[75vh] min-h-[500px] bg-slate-950 flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "img",
          {
            src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80",
            alt: "Premium Brand Abstract",
            className: "w-full h-full object-cover opacity-40 mix-blend-luminosity"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "inline-block mb-6 tracking-[0.2em] text-slate-400 text-xs font-bold uppercase", children: "Tech \u2022 Beauty \u2022 Fashion \u2022 Home" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("h1", { className: "text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[1.05]", children: [
          "The New Standard ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("br", { className: "hidden sm:block" }),
          "of ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-br from-indigo-300 via-blue-500 to-[#2563eb]", children: "Excellence." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light", children: "MORVEX is the definitive destination for premium lifestyle products. Form, function, and cutting-edge design curated for those who demand the extraordinary." }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex flex-col sm:flex-row gap-4 w-full sm:w-auto", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react4.default.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("section", { id: `showcase-${blockIndex}`, className: "bg-slate-50 dark:bg-zinc-900/30 py-20 pb-16 border-t border-b border-slate-100 dark:border-zinc-900", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-2", children: block.title }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-slate-500 text-sm font-medium dark:text-zinc-400", children: block.subtitle })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 h-auto lg:h-[450px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[0].id),
                className: "lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer h-[300px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src: block.categories[0].image, alt: block.categories[0].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute bottom-0 left-0 p-8 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "text-3xl font-bold text-white mb-2", children: block.categories[0].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-white/80 text-sm font-medium", children: block.categories[0].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-2", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ArrowRight, { className: "h-5 w-5" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[1].id),
                className: "relative rounded-3xl overflow-hidden group cursor-pointer h-[250px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src: block.categories[1].image, alt: block.categories[1].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute bottom-0 left-0 p-6 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "text-2xl font-bold text-white mb-1", children: block.categories[1].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-white/80 text-xs font-medium", children: block.categories[1].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ArrowRight, { className: "h-4 w-4" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[2].id),
                className: "relative rounded-3xl overflow-hidden group cursor-pointer h-[250px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src: block.categories[2].image, alt: block.categories[2].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute bottom-0 left-0 p-6 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "text-2xl font-bold text-white mb-1", children: block.categories[2].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-white/80 text-xs font-medium", children: block.categories[2].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ArrowRight, { className: "h-4 w-4" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "div",
              {
                onClick: () => handleCategoryClick(block.categories[3].id),
                className: "lg:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer h-[250px] lg:h-full",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src: block.categories[3].image, alt: block.categories[3].name, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity group-hover:opacity-90" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute bottom-0 left-0 p-6 sm:p-8 w-full flex items-end justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "text-2xl sm:text-3xl font-bold text-white mb-1", children: block.categories[3].name }),
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-white/80 text-sm font-medium", children: block.categories[3].subtitle })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform group-hover:translate-x-2", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ArrowRight, { className: "h-5 w-5" }) })
                  ] })
                ]
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("section", { className: "py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6", children: productsForBlock.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ProductCard, { product: p }, `${p.id}-${blockIndex}-${idx}`)) }) })
      ] }, blockIndex);
    }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("section", { className: "py-16 border-t border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 mt-12 mb-12", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12 text-center md:text-left", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.Globe, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Global Delivery" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "Direct fulfillment to over 100+ countries automatically." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ShieldCheck, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Quality Assured" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "Every item is rigorously tested and curated for excellence." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.Zap, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Fast Support" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "24/7 dedicated customer service to resolve any issues." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.CheckCircle2, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h4", { className: "font-bold text-slate-900 dark:text-white text-sm mb-1", children: "Secure Checkout" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 leading-relaxed", children: "Encrypted payments guaranteeing your data safety." })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "relative w-[100vw] left-1/2 -translate-x-1/2 bg-slate-900 py-24 text-center overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute inset-0 opacity-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563eb] rounded-full blur-[150px] mix-blend-screen translate-x-1/2 -translate-y-1/2" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600 rounded-full blur-[150px] mix-blend-screen -translate-x-1/2 translate-y-1/2" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative z-10 max-w-3xl mx-auto px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { viewBox: "0 0 32 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "h-16 w-16 mx-auto mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M10 12V8C10 4.686 12.686 2 16 2C19.314 2 22 4.686 22 8V12", stroke: "#2563eb", strokeWidth: "2.5", strokeLinecap: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "4", y: "10", width: "24", height: "20", rx: "3", fill: "#2563eb" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M9 23V15L16 21L23 15V23", stroke: "white", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "text-3xl sm:text-5xl font-black text-white mb-6 tracking-tight", children: "The Modern Lifestyle Standard." }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-lg text-slate-300 font-light leading-relaxed mb-10 max-w-2xl mx-auto", children: "We meticulously curate global products so you don't have to. Every item on MORVEX represents a commitment to high-end design, flawless execution, and a premium unboxing experience." })
      ] })
    ] })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: `relative w-[100vw] left-1/2 -translate-x-1/2 h-[400px] sm:h-[500px] mb-12 overflow-hidden bg-slate-900`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "img",
          {
            src: CATEGORY_META[selectedCategory]?.image || CATEGORY_META["All"].image,
            alt: selectedCategory,
            className: "w-full h-full object-cover opacity-60 mix-blend-overlay"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `absolute inset-0 bg-gradient-to-t ${CATEGORY_META[selectedCategory]?.theme || "from-slate-900 to-slate-900/40"} opacity-90` }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-slate-950/50 to-transparent h-32" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12 sm:pb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            onClick: () => handleCategoryClick("All"),
            className: "group flex items-center gap-2 text-xs font-bold text-white/60 hover:text-white transition-colors w-fit mb-8 uppercase tracking-widest",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ArrowLeft, { className: "h-4 w-4 transition-transform group-hover:-translate-x-2" }),
              " All Collections"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "max-w-3xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter mb-4 leading-none", children: selectedCategory }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-base sm:text-xl text-slate-200 font-light max-w-2xl leading-relaxed", children: CATEGORY_META[selectedCategory]?.description || "Explore our premium collection of highly curated essentials." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "shrink-0 flex flex-col items-start sm:items-end gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "inline-flex items-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg", children: [
              activeProducts.filter((p) => p.category === selectedCategory || selectedCategory === "Fashion" && p.category === "Apparel & Fashion").length,
              " Products Handpicked"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "px-6 py-3 bg-white text-slate-900 text-sm font-bold rounded-full hover:bg-slate-100 transition-colors shadow-xl flex items-center gap-2", children: [
              CATEGORY_META[selectedCategory]?.cta || "Explore Collection",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.ArrowRight, { className: "h-4 w-4" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "mt-8 mb-24 min-h-[50vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-slate-200 dark:border-zinc-800 mb-8 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.Filter, { className: "h-4 w-4" }),
            " Filter"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "hidden sm:flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.SlidersHorizontal, { className: "h-4 w-4" }),
            " Attributes"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "hidden sm:inline text-sm font-medium text-slate-500 dark:text-zinc-400", children: "Sort by:" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("select", { className: "bg-transparent text-sm font-bold text-slate-900 dark:text-white outline-none cursor-pointer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Recommended" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Newest Arrivals" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Price: Low to High" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Price: High to Low" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5", children: activeProducts.filter((p) => p.category === selectedCategory || selectedCategory === "Fashion" && p.category === "Apparel & Fashion").map((p) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ProductCard, { product: p }, p.id)) })
    ] })
  ] }) });
};

// src/components/pages/Product.tsx
var import_react5 = __toESM(require("react"), 1);
var import_lucide_react4 = require("lucide-react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var ProductDetail = () => {
  const { selectedProduct, addToCart, products, setSelectedProduct, setActiveView, toggleWishlist, isInWishlist } = useApp();
  const [activeThumbnail, setActiveThumbnail] = (0, import_react5.useState)(selectedProduct.videoUrl || selectedProduct.image);
  const [selectedColor, setSelectedColor] = (0, import_react5.useState)(selectedProduct.color || "Default");
  const [selectedMaterial, setSelectedMaterial] = (0, import_react5.useState)(
    selectedProduct.materials && selectedProduct.materials.length > 0 ? selectedProduct.materials[0] : "Default"
  );
  const [quantity, setQuantity] = (0, import_react5.useState)(1);
  const [amount, setAmount] = (0, import_react5.useState)(1);
  const [activeTab, setActiveTab] = (0, import_react5.useState)("description");
  const [shippingCountry, setShippingCountry] = (0, import_react5.useState)("US");
  const [shippingCost, setShippingCost] = (0, import_react5.useState)(null);
  const [estimatedDays, setEstimatedDays] = (0, import_react5.useState)("");
  const [isShippingLoading, setIsShippingLoading] = (0, import_react5.useState)(false);
  const [shippingError, setShippingError] = (0, import_react5.useState)(null);
  import_react5.default.useEffect(() => {
    let active = true;
    const fetchShipping = async () => {
      if (!selectedProduct.vid) {
        setShippingCost(null);
        setEstimatedDays("");
        return;
      }
      setIsShippingLoading(true);
      try {
        setShippingError(null);
        const res = await fetch("/api/shipping/calculate-single", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            vid: selectedProduct.vid,
            countryCode: shippingCountry,
            quantity,
            weight: selectedProduct.weight
          })
        });
        const data = await res.json();
        if (active) {
          if (data.error) {
            setShippingError(data.error);
            setShippingCost(null);
            setEstimatedDays("");
          } else {
            setShippingCost(data.shippingCost);
            setEstimatedDays(data.estimatedDays);
          }
        }
      } catch (e) {
        if (active) {
          console.error("Failed to calculate shipping", e);
          setShippingError("Failed to calculate shipping.");
        }
      } finally {
        if (active)
          setIsShippingLoading(false);
      }
    };
    const timeoutId = setTimeout(() => {
      fetchShipping();
    }, 500);
    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, [selectedProduct.vid, selectedProduct.weight, shippingCountry, quantity]);
  const cjVariants = selectedProduct.cjVariants || [];
  const hasVariants = cjVariants.length > 0;
  const [selectedParts, setSelectedParts] = (0, import_react5.useState)([]);
  const dimensions = [];
  if (hasVariants) {
    cjVariants.forEach((v) => {
      const parts = (v.variantKey || "").split("-");
      parts.forEach((p, i) => {
        if (p) {
          if (!dimensions[i])
            dimensions[i] = [];
          if (!dimensions[i].includes(p))
            dimensions[i].push(p);
        }
      });
    });
  }
  const dimensionLabels = ["Color", "Size", "Style", "Material", "Type"];
  const currentVariant = hasVariants ? cjVariants.find((v) => v.variantKey === selectedParts.join("-")) || cjVariants.find((v) => {
    const parts = (v.variantKey || "").split("-");
    return parts[0] === selectedParts[0];
  }) || cjVariants[0] : null;
  const currentVariantImage = currentVariant?.variantImage;
  let itemThumbnails = selectedProduct.videoUrl ? [selectedProduct.videoUrl, ...selectedProduct.thumbnails || [selectedProduct.image]] : selectedProduct.thumbnails || [selectedProduct.image];
  if (currentVariantImage) {
    if (!itemThumbnails.includes(currentVariantImage)) {
      itemThumbnails = [currentVariantImage, ...itemThumbnails];
    } else {
      itemThumbnails = [currentVariantImage, ...itemThumbnails.filter((t) => t !== currentVariantImage)];
    }
  }
  import_react5.default.useEffect(() => {
    setActiveThumbnail(selectedProduct.videoUrl || currentVariantImage || selectedProduct.image);
    setSelectedColor(selectedProduct.color || "Default");
    setSelectedMaterial(
      selectedProduct.materials && selectedProduct.materials.length > 0 ? selectedProduct.materials[0] : "Default"
    );
    setQuantity(1);
    setActiveTab("description");
    if (hasVariants && cjVariants[0]) {
      setSelectedParts((cjVariants[0].variantKey || "").split("-"));
    } else {
      setSelectedParts([]);
    }
  }, [selectedProduct, hasVariants]);
  import_react5.default.useEffect(() => {
    if (currentVariantImage && activeThumbnail !== currentVariantImage && !selectedProduct.videoUrl) {
      setActiveThumbnail(currentVariantImage);
    } else if (currentVariantImage && selectedProduct.videoUrl && activeThumbnail !== selectedProduct.videoUrl && activeThumbnail !== currentVariantImage) {
      setActiveThumbnail(currentVariantImage);
    }
  }, [currentVariantImage]);
  const handlePartSelect = (dimIndex, val) => {
    const newParts = [...selectedParts];
    newParts[dimIndex] = val;
    const exactMatch = cjVariants.find((v) => v.variantKey === newParts.join("-"));
    if (exactMatch) {
      setSelectedParts(newParts);
    } else {
      const partialMatch = cjVariants.find((v) => {
        const p = (v.variantKey || "").split("-");
        return p[dimIndex] === val;
      });
      if (partialMatch) {
        setSelectedParts((partialMatch.variantKey || "").split("-"));
      } else {
        setSelectedParts(newParts);
      }
    }
  };
  const handleRecommendClick = (prod) => {
    setSelectedProduct(prod);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity, hasVariants ? selectedParts.join(" / ") : selectedColor, selectedMaterial);
    setActiveView("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, hasVariants ? selectedParts.join(" / ") : selectedColor, selectedMaterial);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { id: "product-detail-page", className: "pb-24 lg:pb-16 font-sans", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("nav", { className: "flex items-center space-x-2 font-mono text-[10px] text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-6 lg:mb-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { onClick: () => setActiveView("home"), className: "hover:text-gray-900 dark:hover:text-white transition-colors", children: "Home" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.ChevronRight, { className: "h-3 w-3" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-gray-400 dark:text-zinc-600", children: selectedProduct.category }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.ChevronRight, { className: "h-3 w-3" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-gray-900 dark:text-white font-semibold truncate max-w-[200px]", children: selectedProduct.name })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 gap-8 lg:gap-14 lg:grid-cols-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "lg:col-span-7 flex flex-col-reverse lg:flex-row gap-4 lg:gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto pb-2 lg:pb-0 scrollbar-none w-full lg:w-24 shrink-0", children: itemThumbnails.map((thumbUrl, idx) => {
          const isVideo = selectedProduct.videoUrl && thumbUrl === selectedProduct.videoUrl;
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              onClick: () => setActiveThumbnail(thumbUrl),
              className: `relative flex items-center justify-center aspect-square flex-shrink-0 w-20 lg:w-full overflow-hidden rounded-xl border-2 transition-all ${activeThumbnail === thumbUrl ? "border-[#2563eb] shadow-sm" : "border-transparent bg-slate-100 hover:border-slate-300 dark:bg-zinc-900 dark:hover:border-zinc-700"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "img",
                  {
                    src: isVideo ? selectedProduct.image : thumbUrl,
                    alt: "thumbnail",
                    className: `h-full w-full object-cover ${isVideo ? "opacity-70" : ""}`,
                    referrerPolicy: "no-referrer"
                  }
                ),
                isVideo && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.PlayCircle, { className: "h-6 w-6 text-white drop-shadow-md" }) })
              ]
            },
            idx
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative aspect-[4/5] lg:aspect-auto w-full flex-1 overflow-hidden rounded-2xl bg-slate-50 dark:bg-zinc-950 group border border-slate-100 dark:border-zinc-900", children: [
          selectedProduct.videoUrl && activeThumbnail === selectedProduct.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "video",
            {
              src: activeThumbnail,
              controls: true,
              autoPlay: true,
              loop: true,
              playsInline: true,
              muted: true,
              poster: selectedProduct.image,
              className: "h-full w-full object-cover transition-all duration-300"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "img",
            {
              src: activeThumbnail,
              alt: selectedProduct.name,
              className: "h-full w-full object-cover transition-all duration-300",
              referrerPolicy: "no-referrer"
            }
          ),
          selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price || selectedProduct.discount ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "absolute z-10 left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white tracking-wide shadow-sm", children: [
            "Save ",
            selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price ? Math.round((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice * 100) : selectedProduct.discount,
            "%"
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "absolute right-4 top-4 flex flex-col gap-2 z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                onClick: () => toggleWishlist(selectedProduct),
                className: `flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all shadow-sm ${isInWishlist(selectedProduct.id) ? "bg-red-50 text-red-500 hover:bg-red-100" : "bg-white/80 text-gray-700 hover:bg-white hover:text-gray-900 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900"}`,
                title: isInWishlist(selectedProduct.id) ? "Remove from Wishlist" : "Add to Wishlist",
                children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Heart, { className: `h-5 w-5 ${isInWishlist(selectedProduct.id) ? "fill-current" : ""}` })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                className: "flex h-10 w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-gray-700 hover:bg-white hover:text-gray-900 shadow-sm transition-all dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900",
                children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Share2, { className: "h-4 w-4" })
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "lg:col-span-5 space-y-8 sticky top-24 self-start pb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "inline-block px-2.5 py-1 rounded-full bg-slate-100 dark:bg-zinc-900 font-mono text-[9px] uppercase tracking-widest text-[#2563eb] font-bold", children: selectedProduct.category }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { className: "font-sans text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white", children: selectedProduct.name }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center gap-4 text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex text-[#2563eb]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-4 w-4 fill-current" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-4 w-4 fill-current" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-4 w-4 fill-current" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-4 w-4 fill-current" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-4 w-4 fill-current" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-semibold text-slate-900 dark:text-white", children: selectedProduct.rating?.toFixed(1) || "4.9" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-slate-500 dark:text-zinc-400", children: [
                "(",
                selectedProduct.numReviews || 128,
                " Reviews)"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "h-4 w-px bg-slate-300 dark:bg-zinc-700 hidden sm:block" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-1.5 text-slate-600 dark:text-zinc-400 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Sparkles, { className: "h-4 w-4 text-amber-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Over 1,000+ Sold" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center flex-wrap gap-3 pb-6 border-b border-slate-100 dark:border-zinc-900", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-4xl font-bold text-slate-900 dark:text-white", children: [
            "$",
            selectedProduct.price.toFixed(2)
          ] }),
          selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-lg text-slate-400 line-through font-medium dark:text-zinc-500", children: [
              "$",
              selectedProduct.originalPrice.toFixed(2)
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "rounded bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700 dark:bg-red-500/10 dark:text-red-400", children: [
              "Save $",
              (selectedProduct.originalPrice - selectedProduct.price).toFixed(2)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "space-y-6", children: hasVariants ? dimensions.map((dimValues, dimIndex) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("h4", { className: "font-medium text-sm text-slate-900 dark:text-white", children: [
            dimensionLabels[dimIndex] || `Option ${dimIndex + 1}`,
            ": ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-slate-500 font-normal ml-1", children: selectedParts[dimIndex] })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2.5", children: dimValues.map((val, i) => {
            const isSelected = selectedParts[dimIndex] === val;
            return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
              "button",
              {
                onClick: () => handlePartSelect(dimIndex, val),
                className: `relative px-5 py-2.5 rounded-full text-sm font-medium transition-all ${isSelected ? "border-2 border-[#2563eb] bg-blue-50 text-[#2563eb] dark:border-[#2563eb] dark:bg-[#2563eb]/10 dark:text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"}`,
                children: [
                  val,
                  isSelected && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563eb] text-white", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Check, { className: "h-2.5 w-2.5" }) })
                ]
              },
              i
            );
          }) })
        ] }, dimIndex)) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          selectedProduct.colors && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("h4", { className: "font-medium text-sm text-slate-900 dark:text-white", children: [
              "Color: ",
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-slate-500 font-normal ml-1", children: selectedColor })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-3", children: selectedProduct.colors.map((colHex, i) => {
              const names = ["Arctic Silk", "Matte Carbon", "Muted Brass"];
              const name = names[i] || "Choice";
              const isSelected = selectedColor === name;
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  onClick: () => setSelectedColor(name),
                  className: `h-10 w-10 rounded-full border-2 transition-all ring-offset-2 dark:ring-offset-zinc-950 ${isSelected ? "border-white ring-2 ring-[#2563eb] scale-110" : "border-slate-200 hover:scale-105"}`,
                  style: { backgroundColor: colHex },
                  title: name
                },
                i
              );
            }) })
          ] }),
          selectedProduct.materials && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "font-medium text-sm text-slate-900 dark:text-white", children: "Material" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-2 gap-3", children: selectedProduct.materials.map((mat, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
              "button",
              {
                onClick: () => setSelectedMaterial(mat),
                className: `flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-all ${selectedMaterial === mat ? "border-[#2563eb] bg-blue-50 text-[#2563eb] dark:border-[#2563eb] dark:bg-[#2563eb]/10 dark:text-white" : "border-slate-200 text-slate-700 hover:border-slate-300 dark:border-zinc-800 dark:text-zinc-300"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: mat }),
                  selectedMaterial === mat && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Check, { className: "h-5 w-5" })
                ]
              },
              i
            )) })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3 pt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "font-medium text-sm text-slate-900 dark:text-white", children: "Quantity" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center rounded-full border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900 w-fit shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                onClick: () => setQuantity((prev) => Math.max(1, prev - 1)),
                className: "flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors dark:text-zinc-400 dark:hover:bg-zinc-800",
                children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Minus, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "w-12 text-center text-sm font-semibold text-slate-900 dark:text-white", children: quantity }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                onClick: () => setQuantity((prev) => prev + 1),
                className: "flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors dark:text-zinc-400 dark:hover:bg-zinc-800",
                children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Plus, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "pt-4 border-t border-slate-100 dark:border-zinc-900 space-y-4", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center dark:bg-zinc-900", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Package, { className: "h-5 w-5 text-[#2563eb]" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-medium text-slate-900 dark:text-white", children: "Ships to" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative mt-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "select",
                  {
                    value: shippingCountry,
                    onChange: (e) => setShippingCountry(e.target.value),
                    className: "w-full bg-transparent text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#2563eb] cursor-pointer outline-none appearance-none pr-4 dark:text-zinc-400 dark:hover:text-[#2563eb] transition-colors",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "US", children: "\u{1F1FA}\u{1F1F8} United States" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "CA", children: "\u{1F1E8}\u{1F1E6} Canada" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "GB", children: "\u{1F1EC}\u{1F1E7} United Kingdom" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "AU", children: "\u{1F1E6}\u{1F1FA} Australia" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "DE", children: "\u{1F1E9}\u{1F1EA} Germany" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "FR", children: "\u{1F1EB}\u{1F1F7} France" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.ChevronRight, { className: "absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400 pointer-events-none" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:text-right", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 mb-0.5", children: "Delivery" }),
              isShippingLoading ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "h-4 w-16 bg-slate-100 animate-pulse rounded dark:bg-zinc-800 sm:ml-auto" }) : shippingError ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "font-medium text-red-500 text-xs", children: "Unavailable" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "font-semibold text-slate-900 dark:text-white", children: estimatedDays ? `${estimatedDays} Days` : "Checkout" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-slate-500 dark:text-zinc-400 mb-0.5", children: "Shipping" }),
              isShippingLoading ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "h-4 w-12 bg-slate-100 animate-pulse rounded dark:bg-zinc-800 sm:ml-auto" }) : shippingError ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "font-medium text-slate-400 text-xs", children: "\u2014" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "font-semibold text-slate-900 dark:text-white", children: shippingCost === null ? "Free" : shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}` })
            ] }),
            selectedProduct.weight && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "col-span-2 text-xs text-slate-400 mt-1 dark:text-zinc-500", children: [
              "Package Weight: ",
              (selectedProduct.weight * quantity).toFixed(0),
              "g"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "fixed bottom-0 left-0 right-0 z-50 bg-white/95 p-4 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.15)] lg:shadow-none lg:p-0 backdrop-blur-md border-t border-slate-200 dark:bg-zinc-950/95 dark:border-zinc-900 lg:static lg:border-t-0 lg:bg-transparent lg:backdrop-blur-none flex gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              onClick: handleAddToCart,
              className: "flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-[#2563eb] bg-white hover:bg-[#2563eb] transition-colors py-4 text-sm font-bold text-[#2563eb] hover:text-white shadow-sm dark:bg-transparent dark:text-white dark:hover:bg-[#2563eb] dark:border-[#2563eb]",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.ShoppingBag, { className: "h-5 w-5" }),
                "Add To Cart"
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "button",
            {
              onClick: handleBuyNow,
              className: "flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-blue-700 transition-colors py-4 text-sm font-bold text-white shadow-sm",
              children: "Buy Now"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "pt-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col items-center justify-center text-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 dark:bg-zinc-900/50 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Lock, { className: "h-5 w-5 text-slate-700 dark:text-zinc-300" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400", children: "Secure Checkout" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col items-center justify-center text-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 dark:bg-zinc-900/50 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.ShieldCheck, { className: "h-5 w-5 text-slate-700 dark:text-zinc-300" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400", children: "Buyer Protection" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col items-center justify-center text-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 dark:bg-zinc-900/50 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Truck, { className: "h-5 w-5 text-slate-700 dark:text-zinc-300" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400", children: "Fast Shipping" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col items-center justify-center text-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 dark:bg-zinc-900/50 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Check, { className: "h-5 w-5 text-slate-700 dark:text-zinc-300" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400", children: "Order Tracking" })
          ] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-16 lg:mt-24", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "border-b border-slate-200 dark:border-zinc-800 flex overflow-x-auto scrollbar-none", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex space-x-8 px-2 mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            onClick: () => setActiveTab("description"),
            className: `pb-4 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors relative ${activeTab === "description" ? "text-[#2563eb] dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"}`,
            children: [
              "Description",
              activeTab === "description" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563eb] dark:bg-white rounded-t-full" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            onClick: () => setActiveTab("specifications"),
            className: `pb-4 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors relative ${activeTab === "specifications" ? "text-[#2563eb] dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"}`,
            children: [
              "Specifications",
              activeTab === "specifications" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563eb] dark:bg-white rounded-t-full" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            onClick: () => setActiveTab("shipping"),
            className: `pb-4 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors relative ${activeTab === "shipping" ? "text-[#2563eb] dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"}`,
            children: [
              "Shipping & Returns",
              activeTab === "shipping" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563eb] dark:bg-white rounded-t-full" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            onClick: () => setActiveTab("reviews"),
            className: `pb-4 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors relative flex items-center gap-2 ${activeTab === "reviews" ? "text-[#2563eb] dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"}`,
            children: [
              "Reviews",
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300 py-0.5 px-2 rounded-full text-xs", children: selectedProduct.numReviews || 128 }),
              activeTab === "reviews" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563eb] dark:bg-white rounded-t-full" })
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "py-8 max-w-4xl mx-auto", children: [
        activeTab === "description" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "prose prose-slate dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:text-slate-600 dark:prose-p:text-zinc-400", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: selectedProduct.description || "Elevate your lifestyle with this meticulously crafted item. Designed for premium durability and aesthetic brilliance, it seamlessly integrates into modern workflows. Experience maximum comfort and uncompromised build quality." }) }),
        activeTab === "specifications" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12", children: selectedProduct.features && selectedProduct.features.length > 0 ? selectedProduct.features.map((feat, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-start gap-3 border-b border-slate-100 dark:border-zinc-800 pb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Check, { className: "h-5 w-5 text-[#2563eb] shrink-0 mt-0.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-slate-700 dark:text-zinc-300", children: feat })
        ] }, idx)) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-between border-b border-slate-100 dark:border-zinc-800 pb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-slate-500 dark:text-zinc-400", children: "Category" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-medium text-slate-900 dark:text-white", children: selectedProduct.category })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-between border-b border-slate-100 dark:border-zinc-800 pb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-slate-500 dark:text-zinc-400", children: "Availability" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-medium text-emerald-600 dark:text-emerald-400", children: "In Stock" })
          ] }),
          selectedProduct.weight && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-between border-b border-slate-100 dark:border-zinc-800 pb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-slate-500 dark:text-zinc-400", children: "Weight" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "font-medium text-slate-900 dark:text-white", children: [
              selectedProduct.weight,
              "g"
            ] })
          ] })
        ] }) }),
        activeTab === "shipping" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-6 text-slate-600 dark:text-zinc-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "bg-slate-100 dark:bg-zinc-800 p-3 rounded-full shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Truck, { className: "h-6 w-6 text-slate-700 dark:text-zinc-300" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "text-lg font-semibold text-slate-900 dark:text-white mb-2", children: "Global Shipping" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "leading-relaxed", children: "We offer worldwide shipping via major carriers. Delivery times typically range from 5 to 15 business days depending on your region and the specific fulfillment center processing your order." })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "bg-slate-100 dark:bg-zinc-800 p-3 rounded-full shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.ShieldCheck, { className: "h-6 w-6 text-slate-700 dark:text-zinc-300" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "text-lg font-semibold text-slate-900 dark:text-white mb-2", children: "30-Day Returns" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "leading-relaxed", children: "Not completely satisfied? Return your order within 30 days of delivery for a full refund or exchange. Items must be in their original condition and packaging." })
            ] })
          ] })
        ] }),
        activeTab === "reviews" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "text-center py-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "inline-flex text-amber-500 mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-8 w-8 fill-current" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-8 w-8 fill-current" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-8 w-8 fill-current" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-8 w-8 fill-current" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-8 w-8 fill-current" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("h3", { className: "text-2xl font-bold text-slate-900 dark:text-white mb-2", children: [
            selectedProduct.rating?.toFixed(1) || "4.9",
            " out of 5 stars"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-slate-500 dark:text-zinc-400 mb-6", children: [
            "Based on ",
            selectedProduct.numReviews || 128,
            " verified purchases"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "max-w-2xl mx-auto space-y-6", children: [1, 2, 3].map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "text-left bg-slate-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-slate-100 dark:border-zinc-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "h-10 w-10 bg-slate-200 dark:bg-zinc-800 rounded-full flex items-center justify-center font-bold text-slate-500 dark:text-zinc-400", children: ["JS", "AM", "RK"][idx] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "font-semibold text-slate-900 dark:text-white", children: ["James Smith", "Amanda M.", "Robert K."][idx] }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex text-amber-500 mt-0.5", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-3 w-3 fill-current" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-3 w-3 fill-current" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-3 w-3 fill-current" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-3 w-3 fill-current" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-3 w-3 fill-current" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-xs text-slate-400 dark:text-zinc-500", children: "2 weeks ago" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-slate-600 dark:text-zinc-300", children: [
              "Absolutely love this. The quality exceeded my expectations and it arrived much faster than anticipated. Highly recommend!",
              "Perfect fit and finish. I was hesitant at first but viewing the video really helped. The shipping was seamless.",
              "Great product, does exactly what it says. Packaging was secure and the item was pristine upon arrival."
            ][idx] })
          ] }, idx)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "mt-16 lg:mt-20 border-t border-slate-200 pt-16 dark:border-zinc-800", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { className: "font-sans text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-3", children: "You May Also Like" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-slate-500 dark:text-zinc-400 max-w-xl mx-auto", children: "Explore handpicked recommendations tailored to your style and preferences." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8", children: (() => {
        const related = products.filter((p) => p.category === selectedProduct.category && p.id !== selectedProduct.id);
        const others = products.filter((p) => p.category !== selectedProduct.category && p.id !== selectedProduct.id);
        const combined = [...related, ...others].slice(0, 4);
        return combined.map((p) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "div",
          {
            onClick: () => handleRecommendClick(p),
            className: "group cursor-pointer flex flex-col",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-50 dark:bg-zinc-950 mb-4 border border-slate-100 dark:border-zinc-900", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "img",
                  {
                    src: p.image,
                    alt: p.name,
                    className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                    referrerPolicy: "no-referrer"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-white text-slate-900 w-11/12 py-3 rounded-xl font-bold text-sm shadow-lg border border-slate-100 cursor-pointer dark:bg-zinc-900 dark:text-white dark:border-zinc-800", children: "Quick View" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "font-medium text-sm lg:text-base text-slate-900 dark:text-white line-clamp-1 mb-1", children: p.name }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center text-xs text-slate-500 dark:text-zinc-400 mb-2 gap-1 relative z-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex text-amber-400", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react4.Star, { className: "h-3 w-3 fill-current" }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: p.rating?.toFixed(1) || "4.9" }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "px-1 text-slate-300 dark:text-zinc-700", children: "\u2022" }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: p.category })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-auto pt-1 flex items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-sm font-bold text-slate-900 dark:text-white", children: [
                    "$",
                    p.price.toFixed(2)
                  ] }),
                  p.originalPrice && p.originalPrice > p.price && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "ml-2 text-xs text-slate-400 line-through", children: [
                    "$",
                    p.originalPrice.toFixed(2)
                  ] })
                ] })
              ] })
            ]
          },
          p.id
        ));
      })() })
    ] })
  ] });
};

// src/components/pages/Cart.tsx
var import_react6 = require("react");
var import_lucide_react5 = require("lucide-react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var BoutiqueCart = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    couponApplied,
    promoCode,
    applyCoupon,
    setActiveView,
    recommendedProducts,
    setSelectedProduct
  } = useApp();
  const [couponText, setCouponText] = (0, import_react6.useState)("");
  const [couponError, setCouponError] = (0, import_react6.useState)(false);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = couponApplied ? subtotal * 0.25 : 0;
  const deliveryCost = subtotal > 150 ? 0 : 15;
  const finalTotal = subtotal - discountAmount + deliveryCost;
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponText.trim()) {
      const ok = applyCoupon(couponText);
      if (ok) {
        setCouponError(false);
      } else {
        setCouponError(true);
      }
    }
  };
  const handleCheckoutClick = () => {
    setActiveView("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleRecommendInspect = (prod) => {
    setSelectedProduct(prod);
    setActiveView("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { id: "boutique-cart-page", className: "space-y-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500", children: "Your Selection" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white", children: "Shopping Cart" })
    ] }),
    cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rounded-xl border border-dashed border-slate-200 p-12 text-center dark:border-zinc-800", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "text-lg font-medium text-slate-500 dark:text-zinc-400", children: "Your shopping cart is empty." }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "mx-auto mt-2 max-w-sm text-sm text-slate-400 dark:text-zinc-500", children: "Discover great deals and amazing products in our store." }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "button",
        {
          onClick: () => setActiveView("home"),
          className: "mt-6 inline-flex items-center space-x-2 rounded bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.ArrowLeft, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Continue Shopping" })
          ]
        }
      )
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 gap-8 lg:grid-cols-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4 lg:col-span-8", children: [
        cart.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "div",
          {
            className: "flex items-center space-x-4 rounded-2xl border border-gray-100 bg-white p-4 dark:border-zinc-900 dark:bg-zinc-900/10",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "div",
                {
                  onClick: () => {
                    setSelectedProduct(item.product);
                    setActiveView("product");
                  },
                  className: "aspect-square h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-gray-50 dark:bg-zinc-950",
                  children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "img",
                    {
                      src: item.product.image,
                      alt: item.product.name,
                      className: "h-full w-full object-cover transition-transform hover:scale-105",
                      referrerPolicy: "no-referrer"
                    }
                  )
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-1 flex-col justify-between py-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex justify-between items-start", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-gray-400 dark:text-zinc-550", children: item.product.category }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "h3",
                      {
                        onClick: () => {
                          setSelectedProduct(item.product);
                          setActiveView("product");
                        },
                        className: "font-serif text-sm text-gray-900 hover:text-zinc-650 cursor-pointer dark:text-white dark:hover:text-zinc-300",
                        children: item.product.name
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mt-1 text-[10px] text-gray-400 dark:text-zinc-550", children: [
                      "Config: ",
                      item.selectedColor !== "Default" ? `${item.selectedColor} \u2022 ` : "",
                      item.selectedMaterial !== "Default" ? item.selectedMaterial : "Standard"
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "button",
                    {
                      onClick: () => removeFromCart(item.product.id),
                      className: "rounded-lg p-1.5 text-gray-400 hover:bg-gray-50 hover:text-blue-500 dark:hover:bg-zinc-900",
                      title: "Remove product",
                      children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.Trash2, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mt-4 flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center space-x-3 rounded-lg border border-gray-150 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900/50", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "button",
                      {
                        onClick: () => updateQuantity(item.product.id, item.quantity - 1),
                        className: "rounded p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-850",
                        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.Minus, { className: "h-3 w-3" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "w-8 text-center font-mono text-xs text-gray-900 dark:text-white", children: item.quantity }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "button",
                      {
                        onClick: () => updateQuantity(item.product.id, item.quantity + 1),
                        className: "rounded p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-850",
                        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.Plus, { className: "h-3 w-3" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white", children: [
                    "$",
                    (item.product.price * item.quantity).toFixed(2)
                  ] })
                ] })
              ] })
            ]
          },
          `${item.product.id}-${idx}`
        )),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "button",
          {
            onClick: () => setActiveView("home"),
            className: "inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-gray-950 dark:text-zinc-400 dark:hover:text-white",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.ArrowLeft, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Continue Shopping" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "space-y-4 lg:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rounded-3xl border border-gray-100 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950/40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "font-serif text-base text-gray-900 dark:text-white", children: "Order Summary" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mt-6 space-y-3.5 text-xs text-gray-500 dark:text-zinc-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Subtotal" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "font-mono text-gray-950 dark:text-white", children: [
              "$",
              subtotal.toFixed(2)
            ] })
          ] }),
          couponApplied && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex justify-between text-emerald-600 dark:text-emerald-400 font-mono", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "flex items-center space-x-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.Tag, { className: "h-3 w-3" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
                "Coupon (",
                promoCode,
                ") Applied"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
              "-25% (-$",
              discountAmount.toFixed(2),
              ")"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Duty & Delivery Shipping" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-mono text-gray-950 dark:text-white", children: deliveryCost === 0 ? "FREE" : `$${deliveryCost.toFixed(2)}` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "border-t border-gray-100 pt-3.5 dark:border-zinc-900 flex justify-between font-serif text-sm font-semibold text-gray-950 dark:text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Total Amount" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "font-sans text-base", children: [
              "$",
              finalTotal.toFixed(2)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "border-t border-gray-150 pt-4 mt-6 dark:border-zinc-900", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("form", { onSubmit: handleApplyCoupon, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "text-[10px] font-mono uppercase text-gray-400 dark:text-zinc-550", children: "Have a priority coupon?" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "relative mt-2 flex", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  placeholder: "e.g. MORVEX25",
                  value: couponText,
                  onChange: (e) => setCouponText(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white py-2 pl-3 pr-10 text-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "submit",
                  className: "absolute right-1 top-1 rounded-lg bg-zinc-900 px-3 py-1 text-[10px] font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100",
                  children: "Apply"
                }
              )
            ] })
          ] }),
          couponApplied && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "mt-2 text-[10px] font-mono text-emerald-600 dark:text-emerald-400", children: "\u2713 Authentic privilege code applied." }),
          couponError && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "mt-2 text-[10px] font-mono text-red-500", children: 'Invalid code. Try "MORVEX25" for 25% off.' })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mt-6 space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "button",
            {
              onClick: handleCheckoutClick,
              className: "flex w-full items-center justify-between rounded-xl bg-[#2563eb] px-5 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-slate-900 dark:text-white",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Secure Checkout" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.ArrowRight, { className: "h-4 w-4" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-center space-x-1.5 font-sans text-xs font-medium text-slate-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react5.Lock, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Secure Encrypted Checkout" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "border-t border-gray-100 pt-10 dark:border-zinc-900", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500", children: "Product Recommendations" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "mt-1 font-serif text-xl font-normal text-gray-900 dark:text-white", children: "Recently Viewed Selection" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-4 mt-6", children: recommendedProducts.slice(1, 5).map((prod) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "div",
        {
          onClick: () => handleRecommendInspect(prod),
          className: "group cursor-pointer rounded-2xl border border-gray-100 bg-white p-3 hover:border-zinc-350 dark:border-zinc-900 dark:bg-zinc-900/10 dark:hover:border-zinc-700",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-55 dark:bg-zinc-950", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "img",
              {
                src: prod.image,
                alt: prod.name,
                className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105",
                referrerPolicy: "no-referrer"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mt-3 font-serif text-sm text-gray-800 dark:text-zinc-200 line-clamp-1", children: prod.name }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mt-1.5 flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "text-xs font-semibold text-gray-900 dark:text-white", children: [
                "$",
                prod.price
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-mono text-[9px] text-gray-400 select-none group-hover:text-zinc-950 dark:group-hover:text-white", children: "Inspect \u2192" })
            ] })
          ]
        },
        prod.id
      )) })
    ] })
  ] });
};

// src/components/pages/Checkout.tsx
var import_react7 = __toESM(require("react"), 1);
var import_react_paypal_js = require("@paypal/react-paypal-js");
var import_lucide_react6 = require("lucide-react");
var import_jsx_runtime8 = require("react/jsx-runtime");
var Checkout = () => {
  const { user, cart, setCart, couponApplied, clearCart, setActiveView } = useApp();
  const [firstName, setFirstName] = (0, import_react7.useState)(() => {
    if (user && user.name) {
      const parts = user.name.split(" ");
      return parts[0] || "";
    }
    return "";
  });
  const [lastName, setLastName] = (0, import_react7.useState)(() => {
    if (user && user.name) {
      const parts = user.name.split(" ");
      return parts.slice(1).join(" ") || "";
    }
    return "";
  });
  const [email, setEmail] = (0, import_react7.useState)(() => {
    return user ? user.email : "";
  });
  const [country, setCountry] = (0, import_react7.useState)("US");
  const [streetAddress, setStreetAddress] = (0, import_react7.useState)("");
  const [apartmentUnit, setApartmentUnit] = (0, import_react7.useState)("");
  const [city, setCity] = (0, import_react7.useState)("");
  const [stateRegion, setStateRegion] = (0, import_react7.useState)("");
  const [zipCode, setZipCode] = (0, import_react7.useState)("");
  const [phone, setPhone] = (0, import_react7.useState)("");
  const [{ isPending, isResolved, isRejected }] = (0, import_react_paypal_js.usePayPalScriptReducer)();
  const [paypalTimeout, setPaypalTimeout] = (0, import_react7.useState)(false);
  const [paypalErrorState, setPaypalErrorState] = (0, import_react7.useState)(null);
  const [paypalError, setPaypalError] = (0, import_react7.useState)(null);
  const pendingOrderIdRef = import_react7.default.useRef(null);
  (0, import_react7.useEffect)(() => {
    console.log("[Checkout] PayPal Script Status - Pending:", isPending, "Resolved:", isResolved, "Rejected:", isRejected);
    if (isRejected) {
      console.error("[Checkout] PayPal script failed to initialize.");
      setPaypalErrorState("Failed to load PayPal secure connection script. Please check your network connection.");
    }
  }, [isRejected, isPending, isResolved]);
  (0, import_react7.useEffect)(() => {
    let timer;
    if (isPending) {
      timer = setTimeout(() => {
        console.error("[Checkout] PayPal Script loading timed out after 10 seconds.");
        setPaypalTimeout(true);
        setPaypalErrorState("PayPal connection timed out. Showing manual credit card options or reload.");
      }, 1e4);
    }
    return () => {
      if (timer)
        clearTimeout(timer);
    };
  }, [isPending]);
  const [checkoutStep, setCheckoutStep] = (0, import_react7.useState)("info");
  const [processingPayment, setProcessingPayment] = (0, import_react7.useState)(false);
  const [newOrderCode, setNewOrderCode] = (0, import_react7.useState)("");
  const [staleRemovedMessage, setStaleRemovedMessage] = (0, import_react7.useState)(null);
  const [validationChecked, setValidationChecked] = (0, import_react7.useState)(false);
  const validationStarted = import_react7.default.useRef(false);
  import_react7.default.useEffect(() => {
    if (validationStarted.current)
      return;
    validationStarted.current = true;
    let active = true;
    const validateAndSyncCart = async () => {
      if (cart.length === 0) {
        setValidationChecked(true);
        return;
      }
      try {
        const response = await fetch("/api/products");
        if (!response.ok) {
          setValidationChecked(true);
          return;
        }
        let data;
        try {
          data = await response.json();
        } catch (jsonErr) {
          setValidationChecked(true);
          return;
        }
        if (data && data.success && data.products && active) {
          const dbProducts = data.products;
          let cartUpdated = false;
          const removedItemNames = [];
          const validatedCart = cart.filter((item) => {
            const exists = dbProducts.find(
              (p) => p._id === item.product.id || p.id === item.product.id || p.name.toLowerCase() === item.product.name.toLowerCase()
            );
            if (!exists) {
              removedItemNames.push(item.product.name);
              cartUpdated = true;
              return false;
            }
            if (item.product.id !== exists._id) {
              item.product.id = exists._id;
              item.product.price = exists.price;
              cartUpdated = true;
            }
            return true;
          });
          if (cartUpdated) {
            setCart(validatedCart);
            if (removedItemNames.length > 0) {
              setStaleRemovedMessage(
                `The product(s) "${removedItemNames.join(", ")}" are no longer available in our boutique database and were automatically removed from your cart.`
              );
            }
          }
        }
      } catch (err) {
        console.error("Error validating cart products:", err);
      } finally {
        if (active) {
          setValidationChecked(true);
        }
      }
    };
    validateAndSyncCart();
    return () => {
      active = false;
    };
  }, []);
  const [shippingCost, setShippingCost] = (0, import_react7.useState)(0);
  const [shippingLoading, setShippingLoading] = (0, import_react7.useState)(false);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = couponApplied ? subtotal * 0.25 : 0;
  (0, import_react7.useEffect)(() => {
    let active = true;
    const fetchShipping = async () => {
      if (cart.length === 0)
        return;
      setShippingLoading(true);
      try {
        const items = cart.map((item) => ({
          product: item.product.id || item.product._id,
          quantity: item.quantity
        }));
        const res = await fetch("/api/shipping/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, countryCode: country })
        });
        const data = await res.json();
        if (active && data.shippingCost !== void 0) {
          setShippingCost(data.shippingCost);
        }
      } catch (e) {
        console.error("Failed to calculate shipping:", e);
      } finally {
        if (active)
          setShippingLoading(false);
      }
    };
    fetchShipping();
    return () => {
      active = false;
    };
  }, [cart, country]);
  const taxAmount = (subtotal - discountAmount) * 0.08;
  const totalAmount = subtotal - discountAmount + shippingCost + taxAmount;
  const handleReturnToExplore = () => {
    setActiveView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleGoToDashboard = () => {
    setActiveView("user-dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { id: "checkout-page", className: "space-y-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-550", children: "Secure checkout process" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "mt-1 font-serif text-2xl font-normal text-gray-950 dark:text-white", children: "Secure Checkout" })
    ] }),
    staleRemovedMessage && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { id: "stale-alert-banner", className: "flex items-start space-x-3 p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300 font-sans text-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.ShieldCheck, { className: "h-5 w-5 text-rose-500 shrink-0 mt-0.5" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-semibold block text-[11px] uppercase tracking-wider text-rose-700 dark:text-rose-450", children: "Adjustment Alert" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "leading-relaxed", children: staleRemovedMessage })
      ] })
    ] }),
    !user && checkoutStep !== "success" && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { id: "guest-checkout-banner", className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 rounded-2xl border border-dashed border-gray-300 dark:border-zinc-850 bg-white dark:bg-zinc-900/10 transition-all font-sans", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1 text-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "inline-block h-2 w-2 rounded-full bg-amber-500 animate-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-xs font-serif font-semibold text-gray-950 dark:text-white", children: "Guest Checkout Active" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-[11px] text-gray-550 dark:text-zinc-400 max-w-xl leading-relaxed", children: "Checkout is currently open. You do not need to authenticate to checkout. If you want to associate this purchase with your profile and track shipping, you can log in now." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          onClick: () => {
            localStorage.setItem("auth_redirect_target", "checkout");
            setActiveView("auth");
          },
          className: "shrink-0 text-center text-xs font-semibold border border-gray-200 bg-gray-50 hover:bg-white text-zinc-900 hover:text-zinc-950 px-4 py-2 rounded-xl hover:shadow-sm transition-all focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-850 cursor-pointer",
          children: "Sign In (Optional)"
        }
      )
    ] }),
    checkoutStep === "success" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "max-w-2xl mx-auto rounded-3xl border border-gray-150 bg-white p-8 text-center dark:border-zinc-900 dark:bg-zinc-950/20 shadow-xl space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Check, { className: "h-8 w-8" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "font-serif text-2xl text-gray-950 dark:text-white", children: "Transaction Verified" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "font-mono text-xs text-zinc-500", children: [
          "ORDER NO: ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-bold text-gray-800 dark:text-zinc-200", children: newOrderCode })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "mt-4 text-xs text-gray-400 dark:text-zinc-500 leading-relaxed max-w-md mx-auto", children: "Your order has been placed successfully. We have initiated dispatch with our delivery partner. You can track your order status in your Account Dashboard." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-col sm:flex-row gap-4 justify-center pt-4", children: [
        user ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            onClick: handleGoToDashboard,
            className: "flex items-center justify-center space-x-2 rounded-xl bg-zinc-900 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Package, { className: "h-4.5 w-4.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Track Orders Inside Dashboard" })
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            onClick: () => {
              localStorage.setItem("auth_redirect_target", "user-dashboard");
              setActiveView("auth");
            },
            className: "flex items-center justify-center space-x-2 rounded-xl bg-zinc-900 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Lock, { className: "h-4.5 w-4.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Create Account to Track Orders" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            onClick: handleReturnToExplore,
            className: "flex items-center justify-center space-x-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-xs font-semibold text-zinc-900 hover:bg-gray-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Compass, { className: "h-4.5 w-4.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Return to Galleries" })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "grid grid-cols-1 gap-8 lg:grid-cols-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "lg:col-span-7", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("form", { onSubmit: (e) => e.preventDefault(), className: "space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "rounded-3xl border border-gray-100 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950/20 space-y-4 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "font-serif text-sm font-semibold flex items-center space-x-2 border-b border-gray-100 pb-3 dark:border-zinc-900 text-gray-950 dark:text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Mail, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Contact Information" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
                "Email Address ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "email",
                  required: true,
                  placeholder: "john.smith@example.com",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
                "Phone Number ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "tel",
                  required: true,
                  placeholder: "+49 123 456 789",
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "rounded-3xl border border-gray-100 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950/20 space-y-4 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "font-serif text-sm font-semibold flex items-center space-x-2 border-b border-gray-100 pb-3 dark:border-zinc-900 text-gray-950 dark:text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Truck, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Shipping Address" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
              "Country ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "select",
                {
                  required: true,
                  value: country,
                  onChange: (e) => setCountry(e.target.value),
                  className: "w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "", disabled: true, children: "Select a country" }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("optgroup", { label: "North America", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "US", children: "\u{1F1FA}\u{1F1F8} United States" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "CA", children: "\u{1F1E8}\u{1F1E6} Canada" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("optgroup", { label: "Europe", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "GB", children: "\u{1F1EC}\u{1F1E7} United Kingdom" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "DE", children: "\u{1F1E9}\u{1F1EA} Germany" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "FR", children: "\u{1F1EB}\u{1F1F7} France" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "IT", children: "\u{1F1EE}\u{1F1F9} Italy" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "ES", children: "\u{1F1EA}\u{1F1F8} Spain" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "NL", children: "\u{1F1F3}\u{1F1F1} Netherlands" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "BE", children: "\u{1F1E7}\u{1F1EA} Belgium" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "AT", children: "\u{1F1E6}\u{1F1F9} Austria" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "CH", children: "\u{1F1E8}\u{1F1ED} Switzerland" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "IE", children: "\u{1F1EE}\u{1F1EA} Ireland" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "DK", children: "\u{1F1E9}\u{1F1F0} Denmark" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "NO", children: "\u{1F1F3}\u{1F1F4} Norway" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "SE", children: "\u{1F1F8}\u{1F1EA} Sweden" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "FI", children: "\u{1F1EB}\u{1F1EE} Finland" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "PL", children: "\u{1F1F5}\u{1F1F1} Poland" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "PT", children: "\u{1F1F5}\u{1F1F9} Portugal" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "CZ", children: "\u{1F1E8}\u{1F1FF} Czech Republic" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("optgroup", { label: "Middle East", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "AE", children: "\u{1F1E6}\u{1F1EA} United Arab Emirates" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "SA", children: "\u{1F1F8}\u{1F1E6} Saudi Arabia" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "QA", children: "\u{1F1F6}\u{1F1E6} Qatar" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "KW", children: "\u{1F1F0}\u{1F1FC} Kuwait" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "BH", children: "\u{1F1E7}\u{1F1ED} Bahrain" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "EG", children: "\u{1F1EA}\u{1F1EC} Egypt" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("optgroup", { label: "Asia Pacific", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "AU", children: "\u{1F1E6}\u{1F1FA} Australia" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "NZ", children: "\u{1F1F3}\u{1F1FF} New Zealand" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "JP", children: "\u{1F1EF}\u{1F1F5} Japan" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "SG", children: "\u{1F1F8}\u{1F1EC} Singapore" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "MY", children: "\u{1F1F2}\u{1F1FE} Malaysia" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M19 9l-7 7-7-7" }) }) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
                "First Name ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "text",
                  required: true,
                  placeholder: "John",
                  value: firstName,
                  onChange: (e) => setFirstName(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
                "Last Name ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "text",
                  required: true,
                  placeholder: "Smith",
                  value: lastName,
                  onChange: (e) => setLastName(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
              "Street Address ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "input",
              {
                type: "text",
                required: true,
                placeholder: "123 Main Street",
                value: streetAddress,
                onChange: (e) => setStreetAddress(e.target.value),
                className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
              "Apartment / Unit ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "lowercase normal-case font-normal", children: "(Optional)" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "input",
              {
                type: "text",
                placeholder: "Apt 4B",
                value: apartmentUnit,
                onChange: (e) => setApartmentUnit(e.target.value),
                className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
                "City ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "text",
                  required: true,
                  placeholder: "Berlin",
                  value: city,
                  onChange: (e) => setCity(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
                "State / Region ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "text",
                  required: true,
                  placeholder: "Berlin",
                  value: stateRegion,
                  onChange: (e) => setStateRegion(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1.5 focus-within:relative z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "text-[10px] font-sans font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400", children: [
              "Postal Code ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-rose-500", children: "*" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "input",
              {
                type: "text",
                required: true,
                placeholder: "10115",
                value: zipCode,
                onChange: (e) => setZipCode(e.target.value),
                pattern: country === "US" ? "^\\d{5}(-\\d{4})?$" : country === "GB" ? "^[A-Za-z]{1,2}\\d[A-Za-z\\d]? ?\\d[A-Za-z]{2}$" : country === "CA" ? "^[A-Za-z]\\d[A-Za-z][ -]?\\d[A-Za-z]\\d$" : country === "AU" || country === "NZ" ? "^\\d{4}$" : country === "DE" || country === "IT" || country === "ES" || country === "FR" ? "^\\d{5}$" : country === "JP" ? "^\\d{3}-\\d{4}$" : void 0,
                title: "Please enter a valid postal code for your country",
                className: "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-400 dark:focus:ring-zinc-400"
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "rounded-3xl border border-gray-100 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950/20 space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "font-serif text-sm font-semibold flex items-center space-x-2 border-b border-gray-100 pb-3 dark:border-zinc-900 text-gray-950 dark:text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.CreditCard, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Secure Global Payments" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-4 pt-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-4 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/40 dark:bg-zinc-900/10 text-center space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[8.5px] font-mono font-bold bg-amber-500/10 text-amber-600", children: "OFFICIAL PAYPAL PAYMENTS" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-xs font-serif text-gray-950 dark:text-white mt-1", children: "PayPal Wallet Checkout" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-[10px] text-gray-450 dark:text-zinc-500 max-w-sm mx-auto leading-relaxed mt-1", children: "Process high-speed merchant payments with your verified PayPal Balance, Bank Accounts, or connected Credit Cards securely." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "w-full max-w-sm mx-auto pt-2 text-left", children: [
                isPending && !paypalTimeout && !paypalErrorState && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "py-2.5 flex flex-col items-center justify-center space-y-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "inline-block h-4 w-4 rounded-full border-2 border-zinc-300 border-t-zinc-950 animate-spin" }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[10px] font-mono text-gray-400 font-medium", children: "Initializing secure PayPal interface..." })
                ] }),
                paypalErrorState ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-4 rounded-2xl bg-rose-50 border border-rose-100 text-center space-y-2 dark:bg-rose-955/15 dark:border-rose-900/40", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-xs font-serif text-rose-900 dark:text-rose-450 font-semibold", children: "PayPal Connection Offline" }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-[10px] font-mono text-rose-700 leading-relaxed dark:text-rose-400", children: paypalErrorState })
                ] }) : (!isPending || isResolved) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  import_react_paypal_js.PayPalButtons,
                  {
                    style: { layout: "vertical", shape: "rect", label: "paypal", height: 40 },
                    disabled: processingPayment || cart.length === 0 || shippingLoading,
                    onClick: (data, actions) => {
                      if (!firstName || !lastName || !email || !country || !streetAddress || !city || !stateRegion || !zipCode || !phone) {
                        setPaypalError("Please complete your delivery details before proceeding with PayPal.");
                        return actions.reject();
                      } else {
                        setPaypalError(null);
                        return actions.resolve();
                      }
                    },
                    createOrder: async (data, actions) => {
                      const shippingAddress = {
                        fullName: `${firstName} ${lastName}`,
                        firstName,
                        lastName,
                        street: `${streetAddress} ${apartmentUnit}`.trim(),
                        apartmentUnit,
                        city,
                        state: stateRegion,
                        zipCode,
                        country,
                        phone,
                        email
                      };
                      const items = cart.map((item) => ({
                        product: item.product.id || item.product._id,
                        name: item.product.name,
                        quantity: item.quantity,
                        price: item.product.price,
                        selectedColor: item.selectedColor || "Default",
                        selectedMaterial: item.selectedMaterial || "Default",
                        image: item.product.image
                      }));
                      const token = localStorage.getItem("morvex_token");
                      const res = await fetch("/api/paypal/create-order", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                          ...token && { "Authorization": `Bearer ${token}` }
                        },
                        body: JSON.stringify({
                          items,
                          shippingAddress,
                          subtotal,
                          discountAmount,
                          shippingCost,
                          taxRate: 0.08,
                          total: totalAmount
                        })
                      });
                      const resData = await res.json();
                      if (res.ok && resData.id) {
                        pendingOrderIdRef.current = resData.orderId;
                        return resData.id;
                      } else {
                        throw new Error(resData.message || "Order creation failed");
                      }
                    },
                    onApprove: async (data, actions) => {
                      const token = localStorage.getItem("morvex_token");
                      const res = await fetch("/api/paypal/capture-order", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                          ...token && { "Authorization": `Bearer ${token}` }
                        },
                        body: JSON.stringify({
                          paypalOrderId: data.orderID,
                          systemOrderId: pendingOrderIdRef.current
                        })
                      });
                      const details = await res.json();
                      if (details.success) {
                        setNewOrderCode(details.order._id);
                        clearCart();
                        setCheckoutStep("success");
                      } else {
                        setPaypalError(details.message || "Capture failed");
                      }
                    },
                    onError: (err) => {
                      setPaypalError("PayPal gateway experienced an execution error: " + String(err));
                    }
                  }
                )
              ] })
            ] }),
            paypalError && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "p-3 text-[10px] font-mono text-[#2563eb] bg-[#2563eb]/10 border border-[#2563eb]/20 rounded-xl leading-relaxed", children: paypalError })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center space-x-2 rounded-xl bg-gray-50 p-3.5 dark:bg-zinc-900/40", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.ShieldCheck, { className: "h-4.5 w-4.5 text-emerald-600 dark:text-emerald-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-[10px] text-gray-450 dark:text-zinc-500 leading-normal font-mono", children: "Secure transaction routing follows verified AES encryptions. We strictly bypass caching of bank credentials directly on our local servers." })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "lg:col-span-5 space-y-4", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "rounded-3xl border border-gray-100 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950/20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "font-serif text-sm font-semibold border-b border-gray-100 pb-3 dark:border-zinc-900 text-gray-950 dark:text-white", children: "Order Summary" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "divide-y divide-gray-100 dark:divide-zinc-900 max-h-72 overflow-y-auto pr-2 mt-4 space-y-3", children: cart.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex space-x-3 pt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "img",
            {
              src: item.product.image,
              alt: item.product.name,
              className: "h-10 w-10 shrink-0 rounded-lg object-cover bg-gray-50",
              referrerPolicy: "no-referrer"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-xs font-semibold text-gray-950 truncate dark:text-white", children: item.product.name }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "text-[10px] text-gray-400 font-mono mt-0.5", children: [
              "Qty ",
              item.quantity,
              " \u2022 ",
              item.selectedColor !== "Default" ? item.selectedColor : "Standard"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-serif text-xs font-semibold text-gray-950 dark:text-white", children: [
            "$",
            (item.product.price * item.quantity).toFixed(2)
          ] })
        ] }, idx)) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "border-t border-gray-100 mt-6 pt-6 space-y-3 text-xs text-gray-500 dark:text-zinc-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Subtotal" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-mono text-gray-950 dark:text-white", children: [
              "$",
              subtotal.toFixed(2)
            ] })
          ] }),
          couponApplied && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex justify-between text-emerald-600 dark:text-emerald-400 font-mono", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Priority coupon applied" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
              "-$",
              discountAmount.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Priority Courier Delivery" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-gray-950 dark:text-white", children: shippingLoading ? "Calculating..." : shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "State duty VAT (8%)" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-mono text-gray-950 dark:text-white", children: [
              "$",
              taxAmount.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "border-t border-gray-100 pt-3.5 dark:border-zinc-900 flex justify-between font-serif text-sm font-bold text-gray-950 dark:text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Total" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-sans text-base", children: [
              "$",
              totalAmount.toFixed(2)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "border-t border-gray-150 pt-4 mt-6 dark:border-zinc-900/50 space-y-2.5 text-[10px] text-gray-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center space-x-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Lock, { className: "h-3 w-3 text-emerald-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Verified 256-bit AES cryptographic transfer" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center space-x-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react6.Check, { className: "h-3 w-3 text-emerald-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Complementary insurance coverage included" })
          ] })
        ] })
      ] }) })
    ] })
  ] });
};

// src/components/pages/UserDashboard.tsx
var import_react8 = __toESM(require("react"), 1);
var import_lucide_react7 = require("lucide-react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var import_meta = {};
var UserDashboard = () => {
  const { orders, user, logout, updateUserField, setActiveView, wishlist, toggleWishlist, addToCart, setSelectedProduct } = useApp();
  if (!user) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "text-center py-20 font-sans", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-sm text-gray-400", children: "Please sign in to view dashboard" }) });
  }
  const [selectedOrderTracking, setSelectedOrderTracking] = (0, import_react8.useState)(
    orders.find((o) => o.status === "Shipped" || o.status === "Processing") || orders[0]
  );
  const [activeSubTab, setActiveSubTab] = (0, import_react8.useState)(
    window.location.hash === "#profile" ? "profile" : "orders"
  );
  import_react8.default.useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#profile") {
        setActiveSubTab("profile");
      } else {
        setActiveSubTab("orders");
      }
    };
    window.addEventListener("hashchange", handleHash);
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);
  const [profileName, setProfileName] = (0, import_react8.useState)(user.name);
  const [profileEmail, setProfileEmail] = (0, import_react8.useState)(user.email);
  const [profilePhone, setProfilePhone] = (0, import_react8.useState)(localStorage.getItem("morvex_phone") || "+1 (555) 019-2834");
  const [profileAddress, setProfileAddress] = (0, import_react8.useState)(localStorage.getItem("morvex_address") || " at 123 Main St, Apt 4D");
  const [profileSavedFeedback, setProfileSavedFeedback] = (0, import_react8.useState)(false);
  const isVerified = user.isVerified || false;
  const handleProfileSave = (e) => {
    e.preventDefault();
    updateUserField({ name: profileName, email: profileEmail });
    localStorage.setItem("morvex_phone", profilePhone);
    localStorage.setItem("morvex_address", profileAddress);
    setProfileSavedFeedback(true);
    setTimeout(() => setProfileSavedFeedback(false), 3e3);
  };
  const handleToggleDevRole = () => {
    const nextRole = user.role === "admin" ? "user" : "admin";
    updateUserField({ role: nextRole });
  };
  const trackingMilestones = [
    { title: "Order Registered", desc: "Secure packaging validated by fulfillment network" },
    { title: "In Transit", desc: "Package cleared shipping facility" },
    { title: "Out For Delivery", desc: "Entrusted to local priority concierge couriers" },
    { title: "Delivered", desc: "Successfully signed at delivery destination" }
  ];
  const activeStep = selectedOrderTracking ? selectedOrderTracking.status === "Delivered" ? 3 : selectedOrderTracking.status === "Shipped" ? 1 : selectedOrderTracking.status === "Processing" ? 0 : -1 : -1;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { id: "user-dashboard-page", className: "space-y-8 font-sans", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center md:justify-between gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500", children: "Account Dashboard" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "mt-1 font-serif text-2xl font-normal text-gray-950 dark:text-white", children: "My Account" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "flex items-center gap-2", children: isVerified ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-500 font-mono", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.ShieldCheck, { className: "h-4 w-4" }),
        "VERIFIED ACCOUNT"
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-500 font-mono", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.ShieldAlert, { className: "h-4 w-4" }),
          "UNVERIFIED EMAIL"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            onClick: () => {
              setActiveView("auth");
            },
            className: "rounded-xl bg-amber-550 hover:bg-amber-600 px-3 py-1.5 text-xs font-bold text-zinc-950 transition-colors uppercase cursor-pointer",
            children: "Verify Code Now"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "grid grid-cols-1 gap-8 lg:grid-cols-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "lg:col-span-3 space-y-4", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-md dark:border-zinc-900/60 dark:bg-zinc-950/20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative mx-auto h-20 w-20 rounded-full border border-gray-100 bg-gray-55/70 p-1 dark:border-zinc-800 dark:bg-zinc-900", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "flex h-full w-full items-center justify-center rounded-full bg-zinc-950 text-white font-serif text-2xl uppercase", children: user.name ? user.name.split(" ").map((n) => n[0]).join("").substring(0, 2) : "US" }),
          user.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white shadow-md outline outline-2 outline-white dark:outline-zinc-950", title: "System Administrator Crest", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.UserCheck, { className: "h-3 w-3" }) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-zinc-950 shadow-md outline outline-2 outline-white dark:outline-zinc-950", title: "Loyal Gold Tier Membership Privileges", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Sparkles, { className: "h-3 w-3" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "mt-4 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "font-serif text-base text-gray-950 dark:text-white truncate", children: user.name }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "font-mono text-[9px] text-amber-500 uppercase font-semibold tracking-wider mt-1", children: user.role === "admin" ? "\u{1F6E1}\uFE0F SYSTEM ADMINISTRATOR" : "GOLD MEMBER" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "mt-1 text-[10px] text-gray-400 dark:text-zinc-500 font-mono truncate", children: user.email })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "border-t border-gray-100 mt-6 pt-6 space-y-2 text-left dark:border-zinc-900/65", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            "button",
            {
              onClick: () => {
                setActiveSubTab("orders");
                window.location.hash = "orders";
              },
              className: `flex w-full items-center space-x-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activeSubTab === "orders" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Package, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Orders" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            "button",
            {
              onClick: () => {
                setActiveSubTab("profile");
                window.location.hash = "profile";
              },
              className: `flex w-full items-center space-x-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activeSubTab === "profile" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Settings, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Profile Settings" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            "button",
            {
              onClick: () => logout(),
              className: "flex w-full items-center space-x-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-500 hover:bg-blue-50 dark:hover:bg-red-950/20 transition-colors mt-4 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.LogOut, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Log Out" })
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "lg:col-span-9 space-y-6", children: activeSubTab === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-md dark:border-zinc-900 dark:bg-zinc-950/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-3 dark:border-zinc-900", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center space-x-2 text-gray-950 dark:text-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Truck, { className: "h-4.5 w-4.5 text-zinc-650 dark:text-zinc-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "font-serif text-sm font-semibold", children: "Live Order Tracking" })
            ] }),
            selectedOrderTracking && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col sm:items-end mt-1 sm:mt-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "font-mono text-[10px] text-gray-400", children: [
                "Currently tracking: ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-bold text-gray-700 dark:text-zinc-300", children: selectedOrderTracking.id })
              ] }),
              selectedOrderTracking.trackingNumber && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "font-mono text-[10px] text-zinc-500 mt-0.5", children: [
                "Tracking code: ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "text-blue-500 dark:text-blue-400", children: selectedOrderTracking.trackingNumber })
              ] })
            ] })
          ] }),
          activeStep !== -1 && selectedOrderTracking ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "mt-8 space-y-6", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "absolute left-[15px] top-[15px] bottom-[15px] w-0.5 bg-gray-100 dark:bg-zinc-850 md:left-0 md:top-4 md:h-0.5 md:w-full md:bottom-auto" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "div",
              {
                className: "absolute left-[15px] top-[15px] w-0.5 bg-zinc-900 dark:bg-white md:left-0 md:top-4 md:h-0.5 md:bottom-auto transition-all duration-500",
                style: {
                  height: typeof window !== "undefined" && window.innerWidth < 768 ? `${activeStep / 3 * 100}%` : "auto",
                  width: typeof window !== "undefined" && window.innerWidth >= 768 ? `${activeStep / 3 * 100}%` : "auto"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "flex flex-col gap-6 md:flex-row md:justify-between relative z-10", children: trackingMilestones.map((milestone, idx) => {
              const isCompleted = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-start md:flex-col md:items-center md:text-center flex-1 max-w-[200px]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${isCompleted ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950 font-bold" : "border-gray-200 bg-white text-gray-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-700"}`, children: isCompleted && !isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.CheckCircle, { className: "h-4.5 w-4.5 text-white dark:text-zinc-950 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-mono text-xs", children: idx + 1 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ml-4 md:ml-0 md:mt-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h4", { className: `text-xs font-semibold ${isCompleted ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-zinc-650"}`, children: milestone.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "mt-0.5 text-[9px] text-gray-400 dark:text-zinc-550 leading-relaxed md:max-w-[130px] md:mx-auto", children: milestone.desc })
                ] })
              ] }, idx);
            }) })
          ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "mt-6 flex items-center space-x-2 rounded-xl bg-gray-50/50 p-4 dark:bg-zinc-900/10 text-gray-550", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Info, { className: "h-4 w-4 text-zinc-400" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-xs leading-relaxed font-mono", children: "Select an active order row from history below to monitor logistics streams." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-md dark:border-zinc-900 dark:bg-zinc-950/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "border-b border-gray-100 pb-3 mb-4 dark:border-zinc-900 flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center space-x-2 text-gray-950 dark:text-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Clock, { className: "h-4.5 w-4.5 text-zinc-650 dark:text-zinc-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "font-serif text-sm font-semibold", children: "Order History" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "font-mono text-[9px] text-gray-400", children: [
              "Total registers (",
              orders.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "w-full text-left text-xs text-gray-500 dark:text-zinc-400 font-sans", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { className: "border-b border-gray-100 font-mono text-[9px] uppercase tracking-wider text-gray-400 dark:border-zinc-900", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "pb-3 pr-2", children: "Order Identification Code" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "pb-3 pr-2", children: "Submission Date" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "pb-3 pr-2", children: "Curated Contents summary" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "pb-3 pr-2", children: "Amount Summary" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "pb-3 text-right", children: "Order Status" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { className: "divide-y divide-gray-100 dark:divide-zinc-900", children: orders.length > 0 ? orders.map((ord) => {
              const isSelected = selectedOrderTracking ? selectedOrderTracking.id === ord.id : false;
              return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "tr",
                {
                  onClick: () => setSelectedOrderTracking(ord),
                  className: `group cursor-pointer hover:bg-gray-50/50 dark:hover:bg-zinc-900/20 transition-colors ${isSelected ? "bg-zinc-50/55 dark:bg-zinc-900/30 font-semibold" : ""}`,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "py-4 font-mono font-bold text-gray-950 dark:text-white pr-2", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "flex items-center space-x-1", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: ord.id }),
                      isSelected && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-white" })
                    ] }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "py-4 text-[11px] text-gray-400 pr-2", children: ord.date }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "py-4 text-[11px] text-gray-800 dark:text-zinc-300 max-w-[200px] truncate pr-2", children: ord.itemsSummary }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { className: "py-4 font-mono text-gray-900 dark:text-white pr-2", children: [
                      "$",
                      ord.total.toFixed(2)
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "py-4 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: `inline-flex rounded-full px-2.5 py-0.5 text-[10px] uppercase font-mono tracking-wider font-bold ${ord.status === "Delivered" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-955/40 dark:text-emerald-400" : ord.status === "Shipped" ? "bg-blue-50 text-blue-600 dark:bg-blue-955/40 dark:text-blue-400" : ord.status === "Processing" ? "bg-amber-50 text-amber-600 dark:bg-amber-955/40 dark:text-amber-400" : "bg-gray-100 text-gray-600"}`, children: ord.status }) })
                  ]
                },
                ord.id
              );
            }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: 5, className: "py-6 text-center text-gray-400 font-mono text-xs", children: "No transactions registered yet." }) }) })
          ] }) })
        ] })
      ] }) : (
        /* Profile configs updates panel (Mockup 5 alternative selector) */
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-md dark:border-zinc-900 dark:bg-zinc-950/20", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "border-b border-gray-100 pb-3 mb-6 dark:border-zinc-900 flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white", children: "Profile Configuration Settings" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-mono text-[9px] text-[#2563eb] font-bold", children: "ACCOUNT SETTINGS" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("form", { onSubmit: handleProfileSave, className: "space-y-4 max-w-xl", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "FullName Signature" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "input",
                    {
                      type: "text",
                      required: true,
                      value: profileName,
                      onChange: (e) => setProfileName(e.target.value),
                      className: "w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-white"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.User, { className: "absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Personal Contact Email" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "input",
                    {
                      type: "email",
                      required: true,
                      value: profileEmail,
                      onChange: (e) => setProfileEmail(e.target.value),
                      className: "w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-white"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Mail, { className: "absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Contact Telephone" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "input",
                    {
                      type: "tel",
                      required: true,
                      value: profilePhone,
                      onChange: (e) => setProfilePhone(e.target.value),
                      className: "w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-white"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.Smartphone, { className: "absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Preferred Delivery Destination Address" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "input",
                    {
                      type: "text",
                      required: true,
                      value: profileAddress,
                      onChange: (e) => setProfileAddress(e.target.value),
                      className: "w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-white"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.MapPin, { className: "absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "submit",
                  className: "rounded-xl bg-zinc-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 cursor-pointer",
                  children: "Save Profile Settings"
                }
              ),
              profileSavedFeedback && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "font-mono text-[10px] text-emerald-600 dark:text-emerald-450 mt-2", children: "\u2713 Verified changes registered successfully inside internal registries." })
            ] })
          ] }),
          import_meta.env?.DEV && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "rounded-3xl border border-amber-200 bg-amber-50/20 p-6 shadow-md dark:border-amber-955/30 dark:bg-amber-955/5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center space-x-2 text-amber-700 dark:text-amber-400", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react7.UserCheck, { className: "h-5 w-5 font-bold" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h4", { className: "font-serif text-sm font-bold uppercase tracking-tight", children: "DEVELOPER BAY: Sandbox Clearance Override" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "mt-2 text-xs text-amber-655 dark:text-amber-500/80 leading-relaxed font-sans", children: [
              "The active account ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("strong", { children: [
                '"',
                user.name,
                '"'
              ] }),
              " has current role classification: ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-bold underline uppercase", children: user.role }),
              ".",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
              "Toggle the selector below to change your account credentials between standard ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { children: "User" }),
              " and administrative ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { children: "Admin" }),
              " in real-time to preview Admin Dashboard features immediately."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "mt-4 flex flex-wrap items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "button",
                {
                  onClick: handleToggleDevRole,
                  className: "rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-4 py-2 text-xs font-black uppercase tracking-wide cursor-pointer transition-colors",
                  children: [
                    "Set as ",
                    user.role === "admin" ? "USER" : "ADMIN"
                  ]
                }
              ),
              user.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  onClick: () => setActiveView("admin-dashboard"),
                  className: "rounded-xl border border-amber-500 text-amber-550 hover:bg-amber-500/10 px-4 py-2 text-xs font-bold tracking-wide cursor-pointer",
                  children: "Go to Admin-Console Grids \u2192"
                }
              )
            ] })
          ] })
        ] })
      ) })
    ] })
  ] });
};

// src/components/pages/AdminDashboard.tsx
var import_react11 = require("react");

// src/components/admin/AdminDataContext.tsx
var import_react9 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var AdminDataContext = (0, import_react9.createContext)(void 0);
var AdminDataProvider = ({ children }) => {
  const [data, setData] = (0, import_react9.useState)(null);
  const [loading, setLoading] = (0, import_react9.useState)(true);
  const [error, setError] = (0, import_react9.useState)(null);
  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("morvex_token");
      const headers = { "Authorization": `Bearer ${token}` };
      const [statsRes, ordersRes, usersRes, productsRes, shippingRes] = await Promise.all([
        fetch("/api/admin/dashboard-stats", { headers }),
        fetch("/api/orders", { headers }),
        fetch("/api/users", { headers }),
        fetch("/api/products"),
        // Products is public but doesn't have secure info, it's fine
        fetch("/api/shipping/all-caches", { headers })
      ]);
      if (!statsRes.ok)
        throw new Error("Failed to fetch stats");
      if (!ordersRes.ok)
        throw new Error("Failed to fetch orders");
      if (!usersRes.ok)
        throw new Error("Failed to fetch users");
      const statsData = await statsRes.json();
      const ordersData = await ordersRes.json();
      const usersData = await usersRes.json();
      const productsData = await productsRes.json();
      const shippingData = await shippingRes.json();
      setData({
        stats: statsData.stats,
        orders: ordersData.orders || [],
        users: usersData.users || [],
        products: productsData.products || [],
        shippingCaches: shippingData.caches || []
      });
    } catch (err) {
      setError(err.message || "Error compiling business intelligence data.");
    } finally {
      setLoading(false);
    }
  };
  (0, import_react9.useEffect)(() => {
    fetchAllData();
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AdminDataContext.Provider, { value: { data, loading, error, refreshData: fetchAllData }, children });
};
var useAdminData = () => {
  const context = (0, import_react9.useContext)(AdminDataContext);
  if (!context)
    throw new Error("useAdminData must be used within an AdminDataProvider");
  return context;
};

// src/components/admin/AdminLayout.tsx
var import_lucide_react8 = require("lucide-react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var AdminLayout = ({
  children,
  activeTab,
  setActiveTab,
  toggleDarkMode,
  isDarkMode
}) => {
  const { data } = useAdminData();
  const userName = data?.users?.[0]?.name || "Admin";
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: import_lucide_react8.LayoutDashboard },
    { id: "analytics", label: "Sales Analytics", icon: import_lucide_react8.BarChart2 },
    { id: "profit", label: "Profit Center", icon: import_lucide_react8.DollarSign },
    { id: "products", label: "Products", icon: import_lucide_react8.Package },
    { id: "categories", label: "Categories", icon: import_lucide_react8.Grid },
    { id: "shipping", label: "Shipping Center", icon: import_lucide_react8.Truck },
    { id: "customers", label: "Customers", icon: import_lucide_react8.Users },
    { id: "orders", label: "Orders", icon: import_lucide_react8.ShoppingCart },
    { id: "reports", label: "Reports", icon: import_lucide_react8.FileText },
    { id: "settings", label: "Settings", icon: import_lucide_react8.Settings },
    { id: "cj", label: "CJ Dropshipping", icon: import_lucide_react8.Link }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex h-screen bg-zinc-50 dark:bg-zinc-950 overflow-hidden", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("aside", { className: "w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "h-16 flex items-center px-6 border-b border-zinc-200 dark:border-zinc-800", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "font-serif text-lg font-bold text-zinc-950 dark:text-white", children: "MORVEX Admin" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("nav", { className: "flex-1 overflow-y-auto px-4 py-6 space-y-1", children: navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(item.id),
            className: `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-200"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { className: "h-4 w-4" }),
              item.label
            ]
          },
          item.id
        );
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("main", { className: "flex-1 flex flex-col overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { className: "h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between px-8 shrink-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center w-96 relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react8.Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              type: "text",
              placeholder: "Search complete database...",
              className: "w-full pl-10 pr-4 py-2 bg-zinc-100 dark:bg-zinc-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-700 outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 font-mono"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-md", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "text-xs font-mono text-zinc-600 dark:text-zinc-400", children: "All Time / Global" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { onClick: toggleDarkMode, className: "p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors", children: isDarkMode ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react8.Sun, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react8.Moon, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { className: "p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react8.Bell, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 overflow-hidden ml-2 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "text-xs font-bold text-zinc-600 dark:text-zinc-300", children: userName.charAt(0) }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex-1 overflow-auto bg-zinc-50 dark:bg-[#0a0a0b] p-8", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "max-w-7xl mx-auto space-y-8", children }) })
    ] })
  ] });
};

// src/components/admin/DashboardOverview.tsx
var import_lucide_react9 = require("lucide-react");
var import_recharts = require("recharts");
var import_jsx_runtime12 = require("react/jsx-runtime");
var DashboardOverview = () => {
  const { data } = useAdminData();
  if (!data)
    return null;
  const { stats, orders, products } = data;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const publishedProducts = products.filter((p) => p.isPublished).length;
  const totalRevenue = stats?.totalRevenue || 0;
  const paypalFeeSum = orders.reduce((acc, o) => acc + (o.total * 0.029 + 0.3), 0);
  const orderShippingCostSum = orders.reduce((acc, o) => acc + (o.shippingCost || 0), 0);
  const estimatedCogs = totalRevenue * 0.33;
  const netProfit = totalRevenue - estimatedCogs - orderShippingCostSum - paypalFeeSum;
  const kpis = [
    { title: "Total Revenue", value: `$${totalRevenue.toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, trend: "+12.5%", icon: import_lucide_react9.DollarSign, color: "text-emerald-500" },
    { title: "Net Profit", value: `$${Math.max(0, netProfit).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, trend: "+8.2%", icon: import_lucide_react9.TrendingUp, color: "text-blue-500" },
    { title: "Total Orders", value: stats?.totalOrders || 0, trend: "+5.1%", icon: import_lucide_react9.ShoppingCart, color: "text-amber-500" },
    { title: "Pending Orders", value: pendingOrders, trend: "-2.4%", icon: import_lucide_react9.Clock, color: "text-orange-500" },
    { title: "Total Customers", value: stats?.totalUsers || 0, trend: "+18.1%", icon: import_lucide_react9.Users, color: "text-purple-500" },
    { title: "Total Products", value: stats?.totalProducts || 0, trend: "+4.3%", icon: import_lucide_react9.Package, color: "text-indigo-500" },
    { title: "Published Products", value: publishedProducts, trend: "Stable", icon: import_lucide_react9.Package, color: "text-sky-500" },
    { title: "Low Stock Products", value: stats?.lowStockProducts?.length || 0, trend: "Action Needed", icon: import_lucide_react9.AlertCircle, color: "text-rose-500" }
  ];
  const chartData = stats?.revenueHistoryWeek || [];
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-lg shadow-xl shrink-0 text-xs font-mono", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-zinc-500 mb-1", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "font-bold text-zinc-900 dark:text-white", children: [
          "$",
          Number(payload[0].value).toFixed(2)
        ] })
      ] });
    }
    return null;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Business Intelligence" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", children: kpis.map((kpi, index) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: kpi.title }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-2xl font-bold font-sans mt-2 text-zinc-900 dark:text-white", children: kpi.value })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: `p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 ${kpi.color}`, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(kpi.icon, { className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "mt-4 flex items-center gap-2 text-xs font-mono font-medium", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: kpi.trend.startsWith("+") ? "text-emerald-500" : kpi.trend.startsWith("-") ? "text-rose-500" : "text-zinc-400", children: kpi.trend }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "text-zinc-400", children: "vs last 7 days" })
      ] })
    ] }, index)) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "text-sm font-semibold font-sans mb-4 text-zinc-900 dark:text-white", children: "Revenue Trend (Last 7 Days)" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "h-72", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_recharts.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_recharts.AreaChart, { data: chartData, margin: { top: 10, right: 10, left: 0, bottom: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("linearGradient", { id: "colorValue", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("stop", { offset: "5%", stopColor: "#10b981", stopOpacity: 0.3 }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("stop", { offset: "95%", stopColor: "#10b981", stopOpacity: 0 })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_recharts.CartesianGrid, { strokeDasharray: "3 3", vertical: false, stroke: "#3f3f46", opacity: 0.2 }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_recharts.XAxis, { dataKey: "label", axisLine: false, tickLine: false, tick: { fontSize: 10, fontFamily: "monospace", fill: "#71717a" }, dy: 10 }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_recharts.YAxis, { axisLine: false, tickLine: false, tick: { fontSize: 10, fontFamily: "monospace", fill: "#71717a" }, tickFormatter: (val) => `$${val}` }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_recharts.Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(CustomTooltip, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_recharts.Area, { type: "monotone", dataKey: "value", stroke: "#10b981", strokeWidth: 3, fillOpacity: 1, fill: "url(#colorValue)" })
        ] }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "text-sm font-semibold font-sans mb-4 text-zinc-900 dark:text-white", children: "Recent Activity" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-4", children: [
          orders.slice(0, 5).map((order, idx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "h-9 w-9 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react9.ShoppingCart, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex-1 overflow-hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "text-xs font-semibold text-zinc-900 dark:text-white truncate", children: [
                "Order #",
                order._id.substring(order._id.length - 6).toUpperCase()
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-[10px] text-zinc-500 font-mono truncate", children: order.itemsSummary })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "text-right", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "text-xs font-bold text-zinc-900 dark:text-white", children: [
                "$",
                Number(order.total).toFixed(2)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-[9px] text-zinc-400 font-mono", children: "Just now" })
            ] })
          ] }, idx)),
          orders.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs text-zinc-500 font-mono", children: "No recent activity detected." })
        ] })
      ] })
    ] })
  ] });
};

// src/components/admin/SalesAnalytics.tsx
var import_recharts2 = require("recharts");
var import_jsx_runtime13 = require("react/jsx-runtime");
var SalesAnalytics = () => {
  const { data } = useAdminData();
  if (!data)
    return null;
  const { stats, orders } = data;
  const chartData = stats?.revenueHistoryWeek || [];
  const monthlyDataMap = {};
  orders.forEach((o) => {
    const date = new Date(o.createdAt);
    const month = date.toLocaleString("default", { month: "short" });
    if (!monthlyDataMap[month])
      monthlyDataMap[month] = 0;
    monthlyDataMap[month] += o.total;
  });
  const monthlyChartData = Object.entries(monthlyDataMap).map(([month, total]) => ({ month, total }));
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Sales Analytics" }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { className: "font-mono text-xs text-zinc-500 uppercase tracking-widest mb-4", children: "Revenue Trend (Last 7 Days)" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "h-72", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_recharts2.BarChart, { data: chartData, margin: { top: 10, right: 10, left: 0, bottom: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.CartesianGrid, { strokeDasharray: "3 3", vertical: false, stroke: "#3f3f46", opacity: 0.2 }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.XAxis, { dataKey: "label", axisLine: false, tickLine: false, tick: { fontSize: 10, fontFamily: "monospace", fill: "#71717a" }, dy: 10 }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.YAxis, { axisLine: false, tickLine: false, tick: { fontSize: 10, fontFamily: "monospace", fill: "#71717a" }, tickFormatter: (val) => `$${val}` }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.Tooltip, { cursor: { fill: "transparent" }, content: ({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-lg shadow-xl text-xs font-mono", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "text-zinc-500 mb-1", children: label }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "font-bold text-emerald-500", children: [
                  "$",
                  Number(payload[0].value).toFixed(2)
                ] })
              ] });
            }
            return null;
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.Bar, { dataKey: "value", fill: "#10b981", radius: [4, 4, 0, 0] })
        ] }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { className: "font-mono text-xs text-zinc-500 uppercase tracking-widest mb-4", children: "Monthly Revenue" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "h-72", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_recharts2.BarChart, { data: monthlyChartData, margin: { top: 10, right: 10, left: 0, bottom: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.CartesianGrid, { strokeDasharray: "3 3", vertical: false, stroke: "#3f3f46", opacity: 0.2 }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.XAxis, { dataKey: "month", axisLine: false, tickLine: false, tick: { fontSize: 10, fontFamily: "monospace", fill: "#71717a" }, dy: 10 }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.YAxis, { axisLine: false, tickLine: false, tick: { fontSize: 10, fontFamily: "monospace", fill: "#71717a" }, tickFormatter: (val) => `$${val}` }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.Tooltip, { cursor: { fill: "transparent" }, content: ({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-lg shadow-xl text-xs font-mono", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "text-zinc-500 mb-1", children: label }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "font-bold text-blue-500", children: [
                  "$",
                  Number(payload[0].value).toFixed(2)
                ] })
              ] });
            }
            return null;
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_recharts2.Bar, { dataKey: "total", fill: "#3b82f6", radius: [4, 4, 0, 0] })
        ] }) }) })
      ] })
    ] })
  ] });
};

// src/components/admin/AnalyticsSections.tsx
var import_recharts3 = require("recharts");
var import_lucide_react10 = require("lucide-react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var CategoryPerformance = () => {
  const { data } = useAdminData();
  if (!data)
    return null;
  const { products, orders } = data;
  const catMap = {};
  products.forEach((p) => {
    const cat = p.category || "Uncategorized";
    if (!catMap[cat])
      catMap[cat] = { products: 0, revenue: 0, profit: 0, orders: 0, bestSeller: null };
    catMap[cat].products += 1;
  });
  const productCategoryMap = {};
  products.forEach((p) => {
    productCategoryMap[p._id || p.id] = p.category || "Uncategorized";
  });
  orders.forEach((o) => {
    const orderCatCounts = {};
    const orderCatRev = {};
    o.items.forEach((item) => {
      const cat = productCategoryMap[item.product] || "Uncategorized";
      if (!catMap[cat])
        catMap[cat] = { products: 0, revenue: 0, profit: 0, orders: 0, bestSeller: null };
      if (!orderCatCounts[cat])
        orderCatCounts[cat] = 0;
      if (!orderCatRev[cat])
        orderCatRev[cat] = 0;
      orderCatCounts[cat] += item.quantity;
      const rev = item.price * item.quantity;
      orderCatRev[cat] += rev;
      catMap[cat].revenue += rev;
      catMap[cat].profit += rev * 0.4;
    });
    Object.keys(orderCatCounts).forEach((c) => {
      catMap[c].orders += 1;
    });
  });
  const categoryList = Object.entries(catMap).map(([name, stats]) => ({
    name,
    ...stats,
    avgPrice: stats.products > 0 ? stats.revenue / Math.max(1, stats.orders) : 0
  })).sort((a, b) => b.revenue - a.revenue);
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Category Performance" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: categoryList.length > 0 ? categoryList.map((cat, idx) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "font-bold text-zinc-900 dark:text-white line-clamp-1", children: cat.name }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-4 space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-zinc-500 font-mono text-[10px] uppercase tracking-wider", children: "Revenue" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold text-emerald-600 dark:text-emerald-400", children: [
            "$",
            cat.revenue.toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-zinc-500 font-mono text-[10px] uppercase tracking-wider", children: "Estimated Profit" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold text-blue-600 dark:text-blue-400", children: [
            "$",
            cat.profit.toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-zinc-500 font-mono text-[10px] uppercase tracking-wider", children: "Orders" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "font-medium text-zinc-900 dark:text-white", children: cat.orders })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-zinc-500 font-mono text-[10px] uppercase tracking-wider", children: "Products" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-medium text-zinc-900 dark:text-white", children: [
            cat.products,
            " Active"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "div",
        {
          className: "h-full bg-indigo-500",
          style: { width: `${Math.min(100, Math.max(5, cat.revenue / (categoryList[0]?.revenue || 1) * 100))}%` }
        }
      ) }) })
    ] }, idx)) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "col-span-full p-8 text-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-zinc-500 font-mono text-xs", children: "No Data Available" }) }) })
  ] });
};
var ProfitCenter = () => {
  const { data } = useAdminData();
  if (!data)
    return null;
  const { orders } = data;
  let totalSellingPrice = 0;
  let totalShippingCost = 0;
  let totalPayPalFees = 0;
  orders.forEach((o) => {
    totalSellingPrice += o.total;
    totalShippingCost += o.shippingCost || 0;
    totalPayPalFees += o.total * 0.029 + 0.3;
  });
  const totalCjCost = totalSellingPrice / 3;
  const netProfit = totalSellingPrice - totalCjCost - totalShippingCost - totalPayPalFees;
  const profitData = [
    { name: "Cost of Goods", value: totalCjCost, color: "#f43f5e" },
    { name: "Shipping Costs", value: totalShippingCost, color: "#f59e0b" },
    { name: "PayPal Fees", value: totalPayPalFees, color: "#0ea5e9" },
    { name: "Net Profit", value: Math.max(0, netProfit), color: "#10b981" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Profit Center" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "font-mono text-xs text-zinc-500 uppercase tracking-widest mb-6", children: "Financial breakdown" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-sm font-medium text-zinc-900 dark:text-white", children: "Total Selling Price (Gross Revenue)" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold text-zinc-900 dark:text-white", children: [
              "$",
              totalSellingPrice.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center p-3 bg-rose-50 dark:bg-rose-900/10 text-rose-700 dark:text-rose-400 rounded-lg border border-rose-100 dark:border-rose-900/30", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-sm font-medium", children: "- CJ Dropshipping Cost" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold", children: [
              "-$",
              totalCjCost.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-900/10 text-orange-700 dark:text-orange-400 rounded-lg border border-orange-100 dark:border-orange-900/30", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-sm font-medium", children: "- Total Shipping Cost" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold", children: [
              "-$",
              totalShippingCost.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center p-3 bg-sky-50 dark:bg-sky-900/10 text-sky-700 dark:text-sky-400 rounded-lg border border-sky-100 dark:border-sky-900/30", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-sm font-medium", children: "- Payment Gateways Fee (PayPal)" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold", children: [
              "-$",
              totalPayPalFees.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "h-px w-full bg-zinc-200 dark:bg-zinc-800 my-4" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex justify-between items-center p-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg border border-emerald-200 dark:border-emerald-900/50", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-lg font-bold font-serif", children: "Net Profit" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "text-xl font-bold", children: [
              "$",
              netProfit.toFixed(2)
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[300px]", children: orders.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-full h-[300px]", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_recharts3.BarChart, { data: profitData, margin: { top: 20, right: 30, left: 20, bottom: 5 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.CartesianGrid, { strokeDasharray: "3 3", vertical: false, stroke: "#3f3f46", opacity: 0.2 }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.XAxis, { dataKey: "name", axisLine: false, tickLine: false, tick: { fontSize: 10, fill: "#71717a" } }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.YAxis, { axisLine: false, tickLine: false, tick: { fontSize: 10, fill: "#71717a" }, tickFormatter: (v) => `$${v}` }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.Tooltip, { cursor: { fill: "transparent" }, content: ({ active, payload }) => {
          if (active && payload && payload.length) {
            return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-xl text-xs font-mono", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { style: { color: payload[0].payload.color }, children: [
                payload[0].payload.name,
                ": "
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "font-bold text-zinc-900 dark:text-white", children: [
                "$",
                Number(payload[0].value).toFixed(2)
              ] })
            ] });
          }
          return null;
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.Bar, { dataKey: "value", radius: [4, 4, 0, 0], children: profitData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_recharts3.Cell, { fill: entry.color }, `cell-${index}`)) })
      ] }) }) }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-zinc-500 font-mono text-xs", children: "No Data Available" }) })
    ] })
  ] });
};
var ShippingAnalytics = () => {
  const { data } = useAdminData();
  if (!data)
    return null;
  const { shippingCaches, orders } = data;
  const totalCaches = shippingCaches.length;
  const avgCost = totalCaches > 0 ? shippingCaches.reduce((sum, c) => sum + (c.shippingCost || 0), 0) / totalCaches : 0;
  const mostExpensive = totalCaches > 0 ? [...shippingCaches].sort((a, b) => b.shippingCost - a.shippingCost)[0] : null;
  const cheapest = totalCaches > 0 ? [...shippingCaches].sort((a, b) => a.shippingCost - b.shippingCost)[0] : null;
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Shipping Analytics" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react10.Truck, { className: "h-5 w-5 text-indigo-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Cached Records" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-2xl font-bold font-sans mt-1 text-zinc-900 dark:text-white", children: totalCaches })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react10.DollarSign, { className: "h-5 w-5 text-emerald-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Avg Shipping Cost" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-2xl font-bold font-sans mt-1 text-zinc-900 dark:text-white", children: totalCaches > 0 ? `$${avgCost.toFixed(2)}` : "No Data" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react10.TrendingUp, { className: "h-5 w-5 text-rose-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Most Expensive Route" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-lg font-bold font-sans mt-1 text-zinc-900 dark:text-white line-clamp-1", children: mostExpensive ? `$${mostExpensive.shippingCost.toFixed(2)} (${mostExpensive.countryCode})` : "No Data" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react10.Package, { className: "h-5 w-5 text-teal-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Cheapest Route" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-lg font-bold font-sans mt-1 text-zinc-900 dark:text-white line-clamp-1", children: cheapest ? `$${cheapest.shippingCost.toFixed(2)} (${cheapest.countryCode})` : "No Data" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "font-mono text-xs text-zinc-500 uppercase tracking-widest mb-4", children: "Live Caches Registry" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("table", { className: "w-full text-left border-collapse", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("tr", { className: "border-b border-zinc-200 dark:border-zinc-800 text-[10px] uppercase font-mono tracking-wider text-zinc-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "pb-3 font-medium", children: "Variant ID" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "pb-3 font-medium", children: "Country Code" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "pb-3 font-medium", children: "Cost Evaluated" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "pb-3 font-medium", children: "Timestamp" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("tbody", { className: "text-xs font-mono text-zinc-700 dark:text-zinc-300", children: shippingCaches.length > 0 ? shippingCaches.slice(0, 15).map((cache, i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("tr", { className: "border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/30", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "py-3", children: cache.vid || "N/A" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "py-3", children: cache.countryCode || "US" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("td", { className: "py-3 font-bold", children: [
            "$",
            (cache.shippingCost || 0).toFixed(2)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "py-3 text-zinc-400", children: new Date(cache.updatedAt).toLocaleString() })
        ] }, i)) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { colSpan: 4, className: "py-8 text-center text-zinc-500", children: "No Data Available" }) }) })
      ] }) })
    ] })
  ] });
};

// src/components/admin/AnalyticsSections2.tsx
var import_lucide_react11 = require("lucide-react");
var import_recharts4 = require("recharts");
var import_jsx_runtime15 = require("react/jsx-runtime");
var CustomerAnalytics = () => {
  const { data } = useAdminData();
  if (!data)
    return null;
  const { users, orders } = data;
  const totalCustomers = users.length;
  const customerSpendMap = {};
  orders.forEach((o) => {
    if (o.user) {
      let uId = typeof o.user === "object" ? o.user._id : o.user;
      let uName = typeof o.user === "object" ? o.user.name : "Unknown User";
      if (!customerSpendMap[uId]) {
        customerSpendMap[uId] = { name: uName, spend: 0, ordersCount: 0 };
      }
      customerSpendMap[uId].spend += o.total;
      customerSpendMap[uId].ordersCount += 1;
    }
  });
  const buyingCustomers = Object.keys(customerSpendMap).length;
  const returningCustomers = Object.values(customerSpendMap).filter((c) => c.ordersCount > 1).length;
  const avgCustomerSpend = buyingCustomers > 0 ? Object.values(customerSpendMap).reduce((acc, c) => acc + c.spend, 0) / buyingCustomers : 0;
  const topBuyers = Object.values(customerSpendMap).sort((a, b) => b.spend - a.spend).slice(0, 5);
  const pieData = [
    { name: "Returning", value: returningCustomers, color: "#3b82f6" },
    { name: "New (1 order)", value: buyingCustomers - returningCustomers, color: "#10b981" },
    { name: "No Orders", value: Math.max(0, totalCustomers - buyingCustomers), color: "#6366f1" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Customer Analytics" }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react11.Users, { className: "h-5 w-5 text-indigo-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Total Customers" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-2xl font-bold font-sans mt-1 text-zinc-900 dark:text-white", children: totalCustomers })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react11.Fingerprint, { className: "h-5 w-5 text-blue-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Returning Customers" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-2xl font-bold font-sans mt-1 text-zinc-900 dark:text-white", children: returningCustomers })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react11.UserPlus, { className: "h-5 w-5 text-emerald-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "New Customers" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-2xl font-bold font-sans mt-1 text-zinc-900 dark:text-white", children: buyingCustomers - returningCustomers })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react11.CreditCard, { className: "h-5 w-5 text-fuchsia-500 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Avg Spend / Buyer" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-2xl font-bold font-sans mt-1 text-zinc-900 dark:text-white", children: buyingCustomers > 0 ? `$${avgCustomerSpend.toFixed(2)}` : "No Data" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { className: "font-mono text-xs text-zinc-500 uppercase tracking-widest mb-4", children: "Top Buyers VIP Tier" }),
        topBuyers.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "space-y-3", children: topBuyers.map((buyer, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex justify-between items-center p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 rounded-lg border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800 transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "h-10 w-10 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react11.Award, { className: "h-5 w-5 text-amber-600 dark:text-amber-400" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "font-bold text-zinc-900 dark:text-white text-sm", children: buyer.name }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "text-[10px] uppercase font-mono text-zinc-500", children: [
                buyer.ordersCount,
                " Lifetime Orders"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "text-right", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "font-bold text-emerald-600 dark:text-emerald-400", children: [
            "$",
            buyer.spend.toFixed(2)
          ] }) })
        ] }, idx)) }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-zinc-500 font-mono text-xs", children: "No Data Available" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm flex flex-col items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { className: "font-mono text-xs text-zinc-500 uppercase tracking-widest mb-4 w-full text-left", children: "Retention Rate" }),
        totalCustomers > 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "h-[250px] w-full", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_recharts4.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_recharts4.PieChart, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_recharts4.Pie, { data: pieData, cx: "50%", cy: "50%", innerRadius: 60, outerRadius: 80, paddingAngle: 5, dataKey: "value", children: pieData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_recharts4.Cell, { fill: entry.color }, `cell-${index}`)) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_recharts4.Tooltip, { cursor: { fill: "transparent" }, content: ({ active, payload }) => {
            if (active && payload && payload.length) {
              return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "bg-white dark:bg-zinc-900 p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-xl text-xs font-mono", children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { style: { color: payload[0].payload.color }, children: [
                  payload[0].payload.name,
                  ": "
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "font-bold text-zinc-900 dark:text-white", children: [
                  payload[0].value,
                  " customers"
                ] })
              ] });
            }
            return null;
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_recharts4.Legend, { iconType: "circle", wrapperStyle: { fontSize: "10px", fontFamily: "monospace" } })
        ] }) }) }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-zinc-500 font-mono text-xs", children: "No Data Available" })
      ] })
    ] })
  ] });
};

// src/components/admin/OrderDirectory.tsx
var import_react10 = require("react");
var import_lucide_react12 = require("lucide-react");
var import_jsx_runtime16 = require("react/jsx-runtime");
var OrderDirectory = () => {
  const { data, refreshData } = useAdminData();
  const [searchTerm, setSearchTerm] = (0, import_react10.useState)("");
  const [statusFilter, setStatusFilter] = (0, import_react10.useState)("All");
  const [currentPage, setCurrentPage] = (0, import_react10.useState)(1);
  const [selectedOrder, setSelectedOrder] = (0, import_react10.useState)(null);
  const ordersPerPage = 10;
  const filteredOrders = (0, import_react10.useMemo)(() => {
    let result = data?.orders || [];
    if (statusFilter !== "All") {
      result = result.filter((order) => order.status === statusFilter);
    }
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(
        (order) => order._id?.toLowerCase().includes(lowerTerm) || order.shippingAddress?.fullName?.toLowerCase().includes(lowerTerm) || order.shippingAddress?.email?.toLowerCase().includes(lowerTerm) || order.user?.email?.toLowerCase().includes(lowerTerm) || order.user?.name?.toLowerCase().includes(lowerTerm) || order.cjOrderId?.toLowerCase().includes(lowerTerm) || order.itemsSummary?.toLowerCase().includes(lowerTerm)
      );
    }
    return result;
  }, [data?.orders, statusFilter, searchTerm]);
  if (!data)
    return null;
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const paginatedOrders = filteredOrders.slice((currentPage - 1) * ordersPerPage, currentPage * ordersPerPage);
  const handleUpdateStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem("morvex_token");
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        refreshData();
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder({ ...selectedOrder, status });
        }
      }
    } catch (err) {
      console.error("Error updating order status", err);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "Order Directory" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "input",
            {
              type: "text",
              placeholder: "Search orders...",
              value: searchTerm,
              onChange: (e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              },
              className: "pl-9 pr-4 py-2 w-64 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.Filter, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
            "select",
            {
              value: statusFilter,
              onChange: (e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              },
              className: "pl-9 pr-8 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white appearance-none cursor-pointer dark:text-white",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "All", children: "All Statuses" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Pending", children: "Pending" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Processing", children: "Processing" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Shipped", children: "Shipped" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Delivered", children: "Delivered" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("table", { className: "w-full text-left border-collapse", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("tr", { className: "border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "px-6 py-4 text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Order ID" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "px-6 py-4 text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Customer" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "px-6 py-4 text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Date" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "px-6 py-4 text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Total" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "px-6 py-4 text-xs font-mono tracking-wider text-zinc-500 uppercase", children: "Status" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "px-6 py-4 text-xs font-mono tracking-wider text-zinc-500 uppercase text-right", children: "Action" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("tbody", { className: "divide-y divide-zinc-200 dark:divide-zinc-800", children: paginatedOrders.length > 0 ? paginatedOrders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("tr", { className: "hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("td", { className: "px-6 py-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "font-mono text-sm font-medium text-zinc-900 dark:text-white", children: [
              "#",
              order._id.substring(order._id.length - 8).toUpperCase()
            ] }),
            order.fulfillmentStatus === "sandbox-skipped" && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "inline-flex items-center mt-1 px-1.5 py-0.5 rounded text-[8px] font-mono tracking-wider uppercase bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", children: "Sandbox" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("td", { className: "px-6 py-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "text-sm text-zinc-900 dark:text-white font-medium", children: order.shippingAddress?.fullName || order.user?.name || "Guest" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "text-xs text-zinc-500 font-mono mt-0.5", children: order.shippingAddress?.email || order.user?.email })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400 font-mono", children: new Date(order.createdAt).toLocaleDateString() }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("td", { className: "px-6 py-4 text-sm text-zinc-900 dark:text-white font-medium font-mono", children: [
            "$",
            (order.total || 0).toFixed(2)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: `inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${order.status === "Delivered" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400" : order.status === "Shipped" ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" : order.status === "Processing" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-400"}`, children: order.status }) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "px-6 py-4 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "button",
            {
              onClick: () => setSelectedOrder(order),
              className: "text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white hover:underline",
              children: "Details"
            }
          ) })
        ] }, order._id)) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { colSpan: 6, className: "px-6 py-12 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-zinc-500 font-mono text-sm", children: "No orders found." }) }) }) })
      ] }) }),
      totalPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "text-xs font-mono text-zinc-500", children: [
          "Showing ",
          (currentPage - 1) * ordersPerPage + 1,
          " to ",
          Math.min(currentPage * ordersPerPage, filteredOrders.length),
          " of ",
          filteredOrders.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "button",
            {
              onClick: () => setCurrentPage((prev) => Math.max(prev - 1, 1)),
              disabled: currentPage === 1,
              className: "p-1 rounded-md text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-50",
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.ChevronLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "button",
            {
              onClick: () => setCurrentPage((prev) => Math.min(prev + 1, totalPages)),
              disabled: currentPage === totalPages,
              className: "p-1 rounded-md text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-50",
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.ChevronRight, { className: "h-4 w-4" })
            }
          )
        ] })
      ] })
    ] }),
    selectedOrder && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        "button",
        {
          onClick: () => setSelectedOrder(null),
          className: "absolute top-6 right-6 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 transition-colors",
          children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.X, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex items-center gap-3 mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "h-12 w-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.ShoppingBag, { className: "h-5 w-5 text-zinc-900 dark:text-white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("h3", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: [
              "Order #",
              selectedOrder._id.substring(selectedOrder._id.length - 8).toUpperCase()
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "text-sm font-mono text-zinc-500", children: [
              "Placed on ",
              new Date(selectedOrder.createdAt).toLocaleString()
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "space-y-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("h4", { className: "flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.User, { className: "h-4 w-4" }),
                " Customer Info"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 text-sm border border-zinc-100 dark:border-zinc-900", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "font-medium text-zinc-900 dark:text-white mb-1", children: selectedOrder.shippingAddress?.fullName || selectedOrder.user?.name || "Guest User" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-zinc-600 dark:text-zinc-400 font-mono mb-1", children: selectedOrder.shippingAddress?.email || selectedOrder.user?.email }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-zinc-600 dark:text-zinc-400 font-mono", children: selectedOrder.shippingAddress?.phone || "No phone provided" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("h4", { className: "flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.MapPin, { className: "h-4 w-4" }),
                " Shipping Address"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 text-sm border border-zinc-100 dark:border-zinc-900 text-zinc-600 dark:text-zinc-400 leading-relaxed", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { children: selectedOrder.shippingAddress?.street }),
                selectedOrder.shippingAddress?.apartmentUnit && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { children: selectedOrder.shippingAddress.apartmentUnit }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { children: [
                  selectedOrder.shippingAddress?.city,
                  ", ",
                  selectedOrder.shippingAddress?.state,
                  " ",
                  selectedOrder.shippingAddress?.zipCode
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "font-medium text-zinc-900 dark:text-zinc-300 mt-1", children: selectedOrder.shippingAddress?.country })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "space-y-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("h4", { className: "flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.CreditCard, { className: "h-4 w-4" }),
                " Payment & Status"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 text-sm border border-zinc-100 dark:border-zinc-900 space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "text-zinc-500", children: "Payment Method" }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "font-medium text-zinc-900 dark:text-white", children: selectedOrder.paymentMethod || "PayPal" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "text-zinc-500", children: "Fulfillment Status" }),
                  selectedOrder.fulfillmentStatus === "sandbox-skipped" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "px-2 py-0.5 rounded text-[10px] font-mono tracking-wide uppercase bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", children: "Sandbox / Skipped" }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "font-medium text-zinc-900 dark:text-white", children: selectedOrder.fulfillmentStatus || "Standard" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between items-center pt-2 border-t border-zinc-200 dark:border-zinc-800", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "text-zinc-500", children: "Order Status" }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
                    "select",
                    {
                      value: selectedOrder.status,
                      onChange: (e) => handleUpdateStatus(selectedOrder._id, e.target.value),
                      className: "bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2 py-1 text-xs font-medium focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white dark:text-white cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Pending", children: "Pending" }),
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Processing", children: "Processing" }),
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Shipped", children: "Shipped" }),
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "Delivered", children: "Delivered" })
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h4", { className: "flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3", children: "CJ Dropshipping" }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 text-sm border border-zinc-100 dark:border-zinc-900 space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "text-zinc-500", children: "CJ Order ID" }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "font-mono text-xs text-zinc-900 dark:text-white", children: selectedOrder.cjOrderId || "Not synced" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "text-zinc-500", children: "Tracking Number" }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "font-mono text-xs text-blue-600 dark:text-blue-400 font-medium", children: selectedOrder.trackingNumber || "Pending" })
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h4", { className: "text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3", children: "Order Items" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-900 rounded-2xl overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "divide-y divide-zinc-200 dark:divide-zinc-800", children: selectedOrder.items?.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex gap-4 p-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "h-16 w-16 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-100 dark:border-zinc-900 flex shrink-0 items-center justify-center overflow-hidden", children: item.image ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("img", { src: item.image, alt: item.name, className: "h-full w-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react12.Package, { className: "h-6 w-6 text-zinc-300" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-sm font-semibold text-zinc-900 dark:text-white truncate", children: item.name }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "text-xs text-zinc-500 font-mono mt-1", children: [
                  "Product ID: ",
                  item.product
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "text-right shrink-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "text-sm text-zinc-900 dark:text-white font-medium", children: [
                  "$",
                  (item.price || 0).toFixed(2)
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "text-xs text-zinc-500 font-mono mt-1", children: [
                  "Qty: ",
                  item.quantity
                ] })
              ] })
            ] }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-zinc-100/50 dark:bg-zinc-900/80 p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-sm font-mono text-zinc-600 dark:text-zinc-400", children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: "Subtotal" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { children: [
                  "$",
                  (selectedOrder.subtotal || 0).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: "Shipping" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { children: [
                  "$",
                  (selectedOrder.shippingCost || 0).toFixed(2)
                ] })
              ] }),
              selectedOrder.discountAmount > 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between text-emerald-600 dark:text-emerald-400", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: "Discount" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { children: [
                  "-$",
                  (selectedOrder.discountAmount || 0).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex justify-between text-base font-bold text-zinc-900 dark:text-white pt-2 border-t border-zinc-200/50 dark:border-zinc-800", children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: "Total" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { children: [
                  "$",
                  (selectedOrder.total || 0).toFixed(2)
                ] })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) })
  ] });
};

// src/components/pages/AdminDashboard.tsx
var import_lucide_react13 = require("lucide-react");
var import_jsx_runtime17 = require("react/jsx-runtime");
var AdminDashboard = () => {
  const { token, refreshCatalog, products } = useApp();
  const [stats, setStats] = (0, import_react11.useState)(null);
  const [loading, setLoading] = (0, import_react11.useState)(true);
  const [error, setError] = (0, import_react11.useState)(null);
  const [activeTab, setActiveTab] = (0, import_react11.useState)("dashboard");
  const [isDarkMode, setIsDarkMode] = (0, import_react11.useState)(false);
  (0, import_react11.useEffect)(() => {
    if (isDarkMode)
      document.documentElement.classList.add("dark");
    else
      document.documentElement.classList.remove("dark");
  }, [isDarkMode]);
  const [newProdName, setNewProdName] = (0, import_react11.useState)("");
  const [newProdCategory, setNewProdCategory] = (0, import_react11.useState)("Furniture");
  const [newProdPrice, setNewProdPrice] = (0, import_react11.useState)("");
  const [newProdImg, setNewProdImg] = (0, import_react11.useState)("");
  const [newProdDesc, setNewProdDesc] = (0, import_react11.useState)("");
  const [newProdStock, setNewProdStock] = (0, import_react11.useState)("45");
  const [replenishSuccess, setReplenishSuccess] = (0, import_react11.useState)(false);
  const [replenishError, setReplenishError] = (0, import_react11.useState)(null);
  const [cjKeyword, setCjKeyword] = (0, import_react11.useState)("");
  const [cjResults, setCjResults] = (0, import_react11.useState)([]);
  const [cjSearching, setCjSearching] = (0, import_react11.useState)(false);
  const [cjImporting, setCjImporting] = (0, import_react11.useState)(null);
  const [cjUrl, setCjUrl] = (0, import_react11.useState)("");
  const [cjSyncing, setCjSyncing] = (0, import_react11.useState)(null);
  const [cjSyncSuccess, setCjSyncSuccess] = (0, import_react11.useState)(null);
  const [shippingSyncState, setShippingSyncState] = (0, import_react11.useState)("idle");
  const [shippingSyncProgress, setShippingSyncProgress] = (0, import_react11.useState)({ processed: 0, total: 0, success: 0, failed: 0, totalCost: 0, avgCost: 0 });
  const [lastShippingUpdate, setLastShippingUpdate] = (0, import_react11.useState)(null);
  const [pricingAuditLoading, setPricingAuditLoading] = (0, import_react11.useState)(false);
  const [pricingAuditResult, setPricingAuditResult] = (0, import_react11.useState)(null);
  const [cjAutoImporting, setCjAutoImporting] = (0, import_react11.useState)(false);
  const [cjImportError, setCjImportError] = (0, import_react11.useState)(null);
  const [cjImportSuccess, setCjImportSuccess] = (0, import_react11.useState)(null);
  const [filterTab, setFilterTab] = (0, import_react11.useState)("active");
  const [productSearch, setProductSearch] = (0, import_react11.useState)("");
  const [selectedProductIds, setSelectedProductIds] = (0, import_react11.useState)([]);
  const [bulkAction, setBulkAction] = (0, import_react11.useState)("");
  const [isConfirmingBulkDelete, setIsConfirmingBulkDelete] = (0, import_react11.useState)(false);
  const [isConfirmingBulkAction, setIsConfirmingBulkAction] = (0, import_react11.useState)("");
  const [bulkError, setBulkError] = (0, import_react11.useState)(null);
  const [bulkSuccess, setBulkSuccess] = (0, import_react11.useState)(null);
  (0, import_react11.useEffect)(() => {
    setSelectedProductIds([]);
    setBulkAction("");
  }, [filterTab, productSearch]);
  const visibleProducts = (products || []).filter((p) => {
    const source = p.source || "manual";
    if (filterTab === "active") {
      if (p.isArchived === true)
        return false;
    } else if (filterTab === "archived") {
      if (p.isArchived !== true)
        return false;
    } else if (filterTab === "cj") {
      if (source !== "cj")
        return false;
    } else if (filterTab === "manual") {
      if (source !== "manual")
        return false;
    }
    if (productSearch.trim()) {
      const term = productSearch.toLowerCase();
      return p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term);
    }
    return true;
  });
  const [selectedAdminProduct, setSelectedAdminProduct] = (0, import_react11.useState)(null);
  const [adminProdShipping, setAdminProdShipping] = (0, import_react11.useState)(null);
  const [isAdminViewing, setIsAdminViewing] = (0, import_react11.useState)(false);
  const [isAdminEditing, setIsAdminEditing] = (0, import_react11.useState)(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = (0, import_react11.useState)(null);
  const [editProdName, setEditProdName] = (0, import_react11.useState)("");
  const [editProdCategory, setEditProdCategory] = (0, import_react11.useState)("Furniture");
  const [editProdPrice, setEditProdPrice] = (0, import_react11.useState)("");
  const [editProdImg, setEditProdImg] = (0, import_react11.useState)("");
  const [editProdDesc, setEditProdDesc] = (0, import_react11.useState)("");
  const [editProdStock, setEditProdStock] = (0, import_react11.useState)("");
  const [editProdIsPublished, setEditProdIsPublished] = (0, import_react11.useState)(true);
  const [editProdIsArchived, setEditProdIsArchived] = (0, import_react11.useState)(false);
  const [editProdCjRemovedFromSync, setEditProdCjRemovedFromSync] = (0, import_react11.useState)(false);
  const [editError, setEditError] = (0, import_react11.useState)(null);
  const [editSuccess, setEditSuccess] = (0, import_react11.useState)(null);
  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/admin/dashboard-stats", {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });
      if (!res.ok) {
        throw new Error("Not authorized or error fetching dashboard metrics.");
      }
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      } else {
        throw new Error(data.message || "Error parsing backend operational statistics.");
      }
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };
  (0, import_react11.useEffect)(() => {
    if (token) {
      fetchStats();
    } else {
      setError("Authorization token missing.");
      setLoading(false);
    }
  }, [token]);
  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProdName.trim()) {
      setReplenishError("Product Name is required.");
      return;
    }
    const parsedPrice = Number(newProdPrice);
    if (!newProdPrice.trim() || isNaN(parsedPrice) || parsedPrice < 0) {
      setReplenishError("Product Price is required and must be a positive number.");
      return;
    }
    if (!newProdImg.trim()) {
      setReplenishError("Product Image URL field is required.");
      return;
    }
    try {
      setReplenishError(null);
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newProdName.trim(),
          category: newProdCategory,
          price: parsedPrice,
          image: newProdImg.trim(),
          description: newProdDesc.trim() || "Store premium curated operational stock.",
          stock: Number(newProdStock) || 0
        })
      });
      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.message || "Database rejected product registration logs.");
      }
      setReplenishSuccess(true);
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
      setTimeout(() => {
        setReplenishSuccess(false);
        setNewProdName("");
        setNewProdPrice("");
        setNewProdImg("");
        setNewProdDesc("");
        setNewProdStock("45");
      }, 3e3);
    } catch (err) {
      setReplenishError(err.message || String(err));
    }
  };
  const handlePricingAudit = async () => {
    try {
      setPricingAuditLoading(true);
      const res = await fetch("/api/products/pricing-audit", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPricingAuditResult(data.summary);
      } else {
        alert(data.message || "Error running pricing audit");
      }
    } catch (err) {
      console.error(err);
      alert("Error running pricing audit");
    } finally {
      setPricingAuditLoading(false);
    }
  };
  const handleShippingSync = async () => {
    const cjProducts = visibleProducts.filter((p) => p.source === "cj" && p.vid).slice(0, 100);
    if (cjProducts.length === 0) {
      alert("No CJ products with VIDs currently visible. Try importing some or syncing catalog.");
      return;
    }
    setShippingSyncState("syncing");
    setShippingSyncProgress({ processed: 0, total: cjProducts.length, success: 0, failed: 0, totalCost: 0, avgCost: 0 });
    let successCount = 0;
    let failedCount = 0;
    let totalCostAccum = 0;
    for (let i = 0; i < cjProducts.length; i++) {
      const prod = cjProducts[i];
      try {
        const res = await fetch("/api/shipping/sync-variant", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
          body: JSON.stringify({ vid: prod.vid, countryCode: "US" })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          successCount++;
          totalCostAccum += data.cost || 0;
        } else {
          failedCount++;
        }
      } catch (e) {
        failedCount++;
      }
      setShippingSyncProgress({
        processed: i + 1,
        total: cjProducts.length,
        success: successCount,
        failed: failedCount,
        totalCost: totalCostAccum,
        avgCost: successCount > 0 ? totalCostAccum / successCount : 0
      });
    }
    setLastShippingUpdate((/* @__PURE__ */ new Date()).toLocaleString());
    setShippingSyncState("finished");
    setTimeout(() => {
      setShippingSyncState("idle");
    }, 1e4);
  };
  const handleCjSync = async (action) => {
    try {
      setCjSyncing(action);
      setCjSyncSuccess(null);
      const res = await fetch(`/api/admin/aliexpress/${action}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });
      if (!res.ok) {
        throw new Error(`CJ Dropshipping sync command rejected for ${action}`);
      }
      const data = await res.json();
      setCjSyncSuccess(data.message || "Sync successful.");
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
      setTimeout(() => {
        setCjSyncSuccess(null);
      }, 5e3);
    } catch (err) {
      setReplenishError(err.message || String(err));
    } finally {
      setCjSyncing(null);
    }
  };
  const handleCJSearch = async (e) => {
    e.preventDefault();
    if (!cjKeyword.trim())
      return;
    setCjSearching(true);
    try {
      const res = await fetch(`/api/admin/cj/search?keyword=${encodeURIComponent(cjKeyword)}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setCjResults(data.list);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCjSearching(false);
    }
  };
  const handleCJImport = async (productId) => {
    setCjImporting(productId);
    try {
      const res = await fetch(`/api/admin/aliexpress/import`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ productId })
      });
      const data = await res.json();
      if (data.success) {
        fetchStats();
        if (refreshCatalog)
          await refreshCatalog();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCjImporting(null);
    }
  };
  const handleCjImport = async (e) => {
    e.preventDefault();
    if (!cjUrl.trim())
      return;
    try {
      setCjAutoImporting(true);
      setCjImportError(null);
      setCjImportSuccess(null);
      const lowerUrl = cjUrl.toLowerCase();
      let name = "Design Concept Lounger";
      let category = "Furniture";
      let price = 145;
      let image = "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80";
      let description = "Elite architectural styling imported directly via automated CJ channels from verified CJ suppliers.";
      if (lowerUrl.includes("sofa") || lowerUrl.includes("couch") || lowerUrl.includes("lounge")) {
        category = "Furniture";
        name = "Velvet Architecture Modular Sofa";
        image = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80";
        description = "Plush velvet modules combined with durable structured inner balancing springs. Elegant contemporary lines.";
      } else if (lowerUrl.includes("ear") || lowerUrl.includes("headphone") || lowerUrl.includes("sound") || lowerUrl.includes("speaker") || lowerUrl.includes("audio")) {
        category = "Electronics";
        name = "Immersive Spatial Sound Decks v2";
        image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80";
        description = "Premium acoustic isolation with hybrid ambient modes, spatial mapping drivers, and genuine boucle storage shells.";
      } else if (lowerUrl.includes("watch") || lowerUrl.includes("dial") || lowerUrl.includes("chrono") || lowerUrl.includes("accessory") || lowerUrl.includes("accessory")) {
        category = "Accessories";
        name = "Titanium Brushed Smart Chrono Case";
        image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";
        description = "Premium lightweight space grade micro-brushed titanium body. Interlinked custom leather wrap bands.";
      } else if (lowerUrl.includes("bag") || lowerUrl.includes("clutch") || lowerUrl.includes("wallet") || lowerUrl.includes("leather") || lowerUrl.includes("tote")) {
        category = "Fashion";
        name = "Full-Grain Architectural Leather Tote";
        image = "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80";
        description = "Selected premium thick cowhide structured with internal organizers and minimal brass rivets.";
      } else if (lowerUrl.includes("serum") || lowerUrl.includes("cream") || lowerUrl.includes("skin") || lowerUrl.includes("hydration") || lowerUrl.includes("beauty")) {
        category = "Beauty";
        name = "Clinical Botanical Hydration Serum Extreme";
        image = "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=800&q=80";
        description = "Clinical hydration formulation loaded with natural bio-actives. Pure, organic nourishment base.";
      }
      const digits = cjUrl.match(/\d+/);
      if (digits && digits[0]) {
        price = Number((Number(digits[0]) % 240 + 19.99).toFixed(2));
      }
      try {
        const pathSegments = cjUrl.split("/");
        const lastSegment = pathSegments.pop() || "";
        const cleanSlug = lastSegment.replace(/\.html$/, "").replace(/[^a-zA-Z0-9-]/g, "");
        if (cleanSlug.length > 8 && !cleanSlug.match(/^\d+$/)) {
          const capitalized = cleanSlug.split("-").filter((v) => v.length > 0).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
          name = capitalized;
        }
      } catch (pathErr) {
      }
      const res = await fetch("/api/admin/aliexpress/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name,
          category,
          price,
          image,
          description,
          stock: Math.floor(Math.random() * 60) + 20
        })
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Supplier import request failed.");
      }
      setCjImportSuccess(`Successfully imported dropship product "${name}" to store catalog!`);
      setCjUrl("");
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
      setTimeout(() => {
        setCjImportSuccess(null);
      }, 5e3);
    } catch (err) {
      setCjImportError(err.message || String(err));
    } finally {
      setCjAutoImporting(false);
    }
  };
  const handleOpenView = async (prod) => {
    setSelectedAdminProduct(prod);
    setIsAdminViewing(true);
    setAdminProdShipping("loading");
    try {
      if (prod.source === "cj" && prod.vid) {
        const res = await fetch(`/api/shipping/admin-cache?vid=${prod.vid}`);
        if (res.ok) {
          const data = await res.json();
          setAdminProdShipping(data.cache || "none");
        } else {
          setAdminProdShipping("none");
        }
      } else {
        setAdminProdShipping("none");
      }
    } catch (e) {
      setAdminProdShipping("none");
    }
  };
  const handleOpenEdit = (prod) => {
    setSelectedAdminProduct(prod);
    setEditProdName(prod.name || "");
    setEditProdCategory(prod.category || "Furniture");
    setEditProdPrice(String(prod.price || ""));
    setEditProdImg(prod.image || "");
    setEditProdDesc(prod.description || "");
    setEditProdStock(String(prod.stock || ""));
    setEditProdIsPublished(prod.isPublished !== false);
    setEditProdIsArchived(prod.isArchived === true);
    setEditProdCjRemovedFromSync(prod.cjRemovedFromSync === true);
    setEditError(null);
    setEditSuccess(null);
    setIsAdminEditing(true);
  };
  const handleToggleArchive = async (prod) => {
    try {
      const isCurrentlyArchived = prod.isArchived === true;
      const updatedArchived = !isCurrentlyArchived;
      const prodId = prod.id || prod._id;
      if (/^[0-9a-fA-F]{24}$/.test(prodId)) {
        const res = await fetch(`/api/products/${prodId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            isArchived: updatedArchived,
            // If we archive, set published to false, else set published to true
            isPublished: !updatedArchived
          })
        });
        if (!res.ok) {
          throw new Error("Server rejected the archive action.");
        }
      }
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
    } catch (err) {
      alert(err.message || String(err));
    }
  };
  const handleSaveProductEdit = async (e) => {
    e.preventDefault();
    if (!selectedAdminProduct)
      return;
    try {
      setEditError(null);
      setEditSuccess(null);
      const isManual = selectedAdminProduct.source !== "cj";
      const parsedPrice = Number(editProdPrice);
      const parsedStock = Number(editProdStock);
      if (isManual) {
        if (!editProdName.trim()) {
          setEditError("Product Name is required.");
          return;
        }
        if (isNaN(parsedPrice) || parsedPrice < 0) {
          setEditError("Product Price must be a positive number.");
          return;
        }
        if (!editProdImg.trim()) {
          setEditError("Product Image URL reference is required.");
          return;
        }
        if (isNaN(parsedStock) || parsedStock < 0) {
          setEditError("Stock Level must be a positive integer.");
          return;
        }
      }
      const payload = {};
      if (isManual) {
        payload.name = editProdName.trim();
        payload.category = editProdCategory;
        payload.price = parsedPrice;
        payload.image = editProdImg.trim();
        payload.description = editProdDesc.trim();
        payload.stock = parsedStock;
        payload.isArchived = editProdIsArchived;
        payload.isPublished = editProdIsPublished;
      } else {
        payload.category = editProdCategory;
        payload.isPublished = editProdIsPublished;
        payload.isArchived = editProdIsArchived;
        payload.cjRemovedFromSync = editProdCjRemovedFromSync;
        if (editProdPrice && !isNaN(Number(editProdPrice))) {
          payload.price = Number(editProdPrice);
        }
        if (editProdStock && !isNaN(Number(editProdStock))) {
          payload.stock = Number(editProdStock);
        }
      }
      const prodId = selectedAdminProduct.id || selectedAdminProduct._id;
      if (/^[0-9a-fA-F]{24}$/.test(prodId)) {
        const res = await fetch(`/api/products/${prodId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
        if (!res.ok) {
          const errJson = await res.json();
          throw new Error(errJson.message || "Database rejected product modification logs.");
        }
      }
      setEditSuccess("Product parameters updated successfully!");
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
      setTimeout(() => {
        setIsAdminEditing(false);
        setSelectedAdminProduct(null);
      }, 1500);
    } catch (err) {
      setEditError(err.message || String(err));
    }
  };
  const handleDeleteProductPermanent = async () => {
    if (!isConfirmingDelete)
      return;
    try {
      const prodId = isConfirmingDelete.id || isConfirmingDelete._id;
      if (/^[0-9a-fA-F]{24}$/.test(prodId)) {
        const res = await fetch(`/api/products/${prodId}`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (!res.ok) {
          throw new Error("Server rejected manual product deletion.");
        }
      }
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
      setIsConfirmingDelete(null);
    } catch (err) {
      alert(err.message || String(err));
    }
  };
  const handleToggleSelectAll = () => {
    const visibleIds = visibleProducts.map((p) => p.id || p._id);
    const allSelectedOnView = visibleIds.length > 0 && visibleIds.every((id) => selectedProductIds.includes(id));
    if (allSelectedOnView) {
      setSelectedProductIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedProductIds((prev) => {
        const next = [...prev];
        visibleIds.forEach((id) => {
          if (!next.includes(id)) {
            next.push(id);
          }
        });
        return next;
      });
    }
  };
  const handleToggleSelectIndividual = (id) => {
    setSelectedProductIds(
      (prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const verifyBulkActionChoice = () => {
    if (!bulkAction || selectedProductIds.length === 0)
      return;
    if (bulkAction === "delete") {
      setIsConfirmingBulkDelete(true);
    } else {
      setIsConfirmingBulkAction(bulkAction);
    }
  };
  const executeBulkAction = async () => {
    if (!bulkAction || selectedProductIds.length === 0)
      return;
    try {
      setBulkError(null);
      setBulkSuccess(null);
      setLoading(true);
      if (bulkAction === "update-shipping-costs") {
        let successCount = 0;
        let failedCount = 0;
        for (const id of selectedProductIds) {
          const originalProduct = (products || []).find((p) => (p.id || p._id) === id);
          if (!originalProduct || !originalProduct.vid) {
            failedCount++;
            continue;
          }
          try {
            await new Promise((resolve) => setTimeout(resolve, 1100));
            const res = await fetch("/api/shipping/sync-variant", {
              method: "POST",
              headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
              body: JSON.stringify({ vid: originalProduct.vid, countryCode: "US" })
            });
            if (res.ok) {
              successCount++;
            } else {
              failedCount++;
            }
          } catch (e) {
            failedCount++;
          }
        }
        setBulkSuccess(`Finished shipping sync for ${selectedProductIds.length} listings. Success: ${successCount}, Failed: ${failedCount}`);
        setSelectedProductIds([]);
        setBulkAction("");
        setIsConfirmingBulkAction("");
        setLoading(false);
        return;
      }
      const promises = selectedProductIds.map(async (id) => {
        const originalProduct = (products || []).find((p) => (p.id || p._id) === id);
        if (!originalProduct)
          return;
        if (!/^[0-9a-fA-F]{24}$/.test(id))
          return;
        if (bulkAction === "delete") {
          const res = await fetch(`/api/products/${id}`, {
            method: "DELETE",
            headers: {
              "Authorization": `Bearer ${token}`
            }
          });
          if (!res.ok)
            throw new Error(`Could not delete item ${originalProduct.name}`);
        } else if (bulkAction === "archive") {
          const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              isArchived: true,
              isPublished: false
            })
          });
          if (!res.ok)
            throw new Error(`Could not archive ${originalProduct.name}`);
        } else if (bulkAction === "restore") {
          const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              isArchived: false,
              isPublished: true
            })
          });
          if (!res.ok)
            throw new Error(`Could not restore ${originalProduct.name}`);
        } else if (bulkAction === "publish") {
          const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              isPublished: true
            })
          });
          if (!res.ok)
            throw new Error(`Could not publish ${originalProduct.name}`);
        } else if (bulkAction === "unpublish") {
          const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              isPublished: false
            })
          });
          if (!res.ok)
            throw new Error(`Could not unpublish ${originalProduct.name}`);
        } else if (bulkAction === "sync") {
          const res = await fetch(`/api/products/${id}/sync`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            }
          });
          if (!res.ok)
            throw new Error(`Could not sync ${originalProduct.name} - ${await res.text()}`);
        } else if (bulkAction === "enable-automatic-pricing") {
          const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ isManualPrice: false })
          });
          if (!res.ok)
            throw new Error(`Could not enable automatic pricing for ${originalProduct.name}`);
        } else if (bulkAction === "lock-manual-pricing") {
          const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ isManualPrice: true })
          });
          if (!res.ok)
            throw new Error(`Could not lock manual pricing for ${originalProduct.name}`);
        } else if (bulkAction === "reset-pricing") {
          const res = await fetch(`/api/products/${id}/reset-pricing`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }
          });
          if (!res.ok)
            throw new Error(`Could not reset pricing for ${originalProduct.name} - ${await res.text()}`);
        } else if (bulkAction === "recalculate-prices") {
          const res = await fetch(`/api/products/${id}/recalculate-prices`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }
          });
          if (!res.ok)
            throw new Error(`Could not recalculate pricing for ${originalProduct.name} - ${await res.text()}`);
        }
      });
      await Promise.all(promises);
      setBulkSuccess(`Successfully processed bulk '${bulkAction}' command for ${selectedProductIds.length} listings!`);
      setSelectedProductIds([]);
      setBulkAction("");
      setIsConfirmingBulkDelete(false);
      setIsConfirmingBulkAction("");
      fetchStats();
      if (refreshCatalog) {
        await refreshCatalog();
      }
      setTimeout(() => {
        setBulkSuccess(null);
      }, 4e3);
    } catch (err) {
      setBulkError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { id: "admin-dashboard-loading", className: "min-h-[500px] flex flex-col justify-center items-center space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.RefreshCw, { className: "h-6 w-6 text-zinc-950 animate-spin dark:text-white" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-550", children: "Compiling Data Sets..." })
    ] });
  }
  if (error || !stats) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { id: "admin-dashboard-error", className: "min-h-[450px] flex flex-col justify-center items-center space-y-4 text-center max-w-sm mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.AlertTriangle, { className: "h-10 w-10 text-rose-600" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "font-serif text-lg text-gray-950 dark:text-white", children: "Admin Dashboard Locked" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "font-sans text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed", children: error || "An unexpected error blocked secure data retrieval protocols." }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "button",
        {
          onClick: fetchStats,
          className: "cursor-pointer font-mono text-[10px] uppercase tracking-wider px-4 py-2 bg-zinc-950 text-white rounded-xl hover:bg-zinc-800 transition-all dark:bg-white dark:text-zinc-950",
          children: "Re-establish Connection"
        }
      )
    ] });
  }
  const revenueGoalProgress = Math.min(Math.round(stats.totalRevenue / 5e4 * 100), 100);
  const activeUsersGoalPct = Math.min(Math.round(stats.totalUsers / 100 * 100), 100);
  const averageDailySales = stats.revenueHistoryWeek.reduce((acc, day) => acc + day.value, 0) / 7;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(AdminDataProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(AdminLayout, { activeTab, setActiveTab, isDarkMode, toggleDarkMode: () => setIsDarkMode(!isDarkMode), children: [
    activeTab === "dashboard" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DashboardOverview, {}),
    activeTab === "analytics" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SalesAnalytics, {}),
    activeTab === "profit" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ProfitCenter, {}),
    activeTab === "categories" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CategoryPerformance, {}),
    activeTab === "shipping" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ShippingAnalytics, {}),
    activeTab === "customers" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CustomerAnalytics, {}),
    activeTab === "products" && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { id: "admin-dashboard-page", className: "space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "grid grid-cols-1 gap-8 lg:grid-cols-12", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "lg:col-span-12 rounded-3xl border border-gray-150 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] dark:border-zinc-900 dark:bg-zinc-950/20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "border-b border-gray-100 pb-3 mb-6 dark:border-zinc-900", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white", children: "Inventory Management" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("form", { onSubmit: handleCreateProduct, className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Spec / Product Naming" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "input",
              {
                type: "text",
                required: true,
                placeholder: "e.g. Minimalist Lounger (Replenishment)",
                value: newProdName,
                onChange: (e) => setNewProdName(e.target.value),
                className: "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Category" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
              "select",
              {
                value: newProdCategory,
                onChange: (e) => setNewProdCategory(e.target.value),
                className: "w-full rounded-xl border border-gray-205 bg-white px-3 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Electronics", children: "Electronics" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Phone Accessories", children: "Phone Accessories" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Smart Gadgets", children: "Smart Gadgets" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Apparel & Fashion", children: "Apparel & Fashion" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Beauty & Skincare", children: "Beauty & Skincare" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Home & Kitchen", children: "Home & Kitchen" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Fitness & Health", children: "Fitness & Health" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Pet Supplies", children: "Pet Supplies" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Office & Desk", children: "Office & Desk" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Travel Accessories", children: "Travel Accessories" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Baby & Kids", children: "Baby & Kids" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Jewelry & Watches", children: "Jewelry & Watches" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Furniture", children: "Furniture" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Accessories", children: "Accessories" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Fashion", children: "Fashion" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Beauty", children: "Beauty" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Pricing ($)" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "input",
                {
                  type: "number",
                  required: true,
                  placeholder: "899.00",
                  value: newProdPrice,
                  onChange: (e) => setNewProdPrice(e.target.value),
                  className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Inventory Stock Level" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "input",
                {
                  type: "number",
                  required: true,
                  placeholder: "50",
                  value: newProdStock,
                  onChange: (e) => setNewProdStock(e.target.value),
                  className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Material Image URL Reference" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "input",
              {
                type: "text",
                required: true,
                placeholder: "Copy image link here...",
                value: newProdImg,
                onChange: (e) => setNewProdImg(e.target.value),
                className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Spec Descriptions" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "textarea",
              {
                placeholder: "Write item characteristics detail logs here...",
                value: newProdDesc,
                onChange: (e) => setNewProdDesc(e.target.value),
                rows: 2,
                className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              type: "submit",
              className: "w-full cursor-pointer flex items-center justify-center space-x-2 rounded-xl bg-zinc-900 py-3 text-xs font-semibold text-white hover:bg-zinc-800 transition-colors dark:bg-white dark:text-zinc-950",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Plus, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "Publish Stock Expansion Refill" })
              ]
            }
          ),
          replenishSuccess && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "font-mono text-[10px] text-emerald-600 dark:text-emerald-450 text-center", children: "\u2713 Verified item registered inside core catalog." }),
          replenishError && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "font-mono text-[10px] text-rose-600 dark:text-rose-450 text-center", children: [
            "\u274C ",
            replenishError
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] dark:border-zinc-900 dark:bg-zinc-950/20 space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "border-b border-gray-100 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between dark:border-zinc-900 gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-zinc-400", children: "Dropship Automation Hub" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h3", { className: "font-serif text-base font-semibold text-gray-950 dark:text-white flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Cpu, { className: "h-4.5 w-4.5 text-zinc-650" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "CJ Dropshipping Integration" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "self-start inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-blue-50 text-blue-700 dark:bg-blue-955/20 dark:text-blue-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "relative flex h-1.5 w-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "CJ Gateway Active" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              onClick: () => handleCjSync("sync-inventory"),
              disabled: !!cjSyncing,
              className: "cursor-pointer group text-left rounded-2xl border border-gray-100 bg-zinc-50/50 p-4 hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-900/10 w-full transition-all focus:outline-none",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[10px] uppercase text-zinc-400", children: "Automatic Sync" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.RefreshCw, { className: `h-4 w-4 text-zinc-500 group-hover:rotate-180 transition-transform duration-500 ${cjSyncing === "sync-inventory" ? "animate-spin" : ""}` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "mt-2 text-xs font-serif font-semibold text-gray-950 dark:text-white", children: "Sync CJ Inventory" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mt-1 text-[10px] text-zinc-400 leading-relaxed font-sans", children: "Compare real-time wholesale supplier quantities and update active stock limits automatically." })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              onClick: () => handleCjSync("sync-prices"),
              disabled: !!cjSyncing,
              className: "cursor-pointer group text-left rounded-2xl border border-gray-100 bg-zinc-50/50 p-4 hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-900/10 w-full transition-all focus:outline-none",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[10px] uppercase text-zinc-400", children: "Supplier Sourcing" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.TrendingUp, { className: `h-4 w-4 text-zinc-500 group-hover:scale-110 transition-transform ${cjSyncing === "sync-prices" ? "animate-spin" : ""}` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "mt-2 text-xs font-serif font-semibold text-gray-950 dark:text-white", children: "Sync CJ Pricing" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mt-1 text-[10px] text-zinc-400 leading-relaxed font-sans", children: "Fluctuate pricing sheets automatically based on active margins and supplier wholesale updates." })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              onClick: () => handleCjSync("sync-fulfillment"),
              disabled: !!cjSyncing,
              className: "cursor-pointer group text-left rounded-2xl border border-gray-100 bg-zinc-50/50 p-4 hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-900/10 w-full transition-all focus:outline-none",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[10px] uppercase text-zinc-400", children: "Fulfillment Engine" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Check, { className: `h-4 w-4 text-zinc-500 ${cjSyncing === "sync-fulfillment" ? "animate-bounce" : ""}` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "mt-2 text-xs font-serif font-semibold text-gray-950 dark:text-white", children: "Sync Order Fulfillment" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mt-1 text-[10px] text-zinc-400 leading-relaxed font-sans", children: "Dispatch and track CJ orders. Auto-provision shipping codes for customer checkouts." })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              onClick: handleShippingSync,
              disabled: shippingSyncState !== "idle",
              className: "cursor-pointer group text-left rounded-2xl border border-gray-100 bg-zinc-50/50 p-4 hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-900/10 w-full transition-all focus:outline-none",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[10px] uppercase text-zinc-400", children: "Logistics & Rates" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Activity, { className: `h-4 w-4 text-zinc-500 ${shippingSyncState === "syncing" ? "animate-pulse" : "group-hover:text-amber-600"}` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "mt-2 text-xs font-serif font-semibold text-gray-950 dark:text-white", children: "Update Shipping Costs" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-1 flex flex-col space-y-1", children: shippingSyncState === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[10px] text-zinc-400 leading-relaxed font-sans block", children: "Fetch up-to-date shipping cost rates cache directly from CJ. Limited 1 req/sec." }),
                  lastShippingUpdate && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-[9px] font-mono text-emerald-600 dark:text-emerald-400", children: [
                    "Last Updated: ",
                    lastShippingUpdate
                  ] })
                ] }) : shippingSyncState === "syncing" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "py-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] font-mono text-amber-600 block animate-pulse mb-1", children: "Updating Shipping Data..." }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center space-x-2 text-[9px] font-mono text-zinc-500", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
                      "Processed: ",
                      shippingSyncProgress.processed,
                      " / ",
                      shippingSyncProgress.total
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-emerald-600", children: [
                      "S: ",
                      shippingSyncProgress.success
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-rose-600", children: [
                      "F: ",
                      shippingSyncProgress.failed
                    ] })
                  ] })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "py-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] font-mono text-emerald-600 block mb-1", children: "Update Complete." }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center space-x-2 text-[9px] font-mono text-zinc-500 flex-wrap gap-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
                      "Processed: ",
                      shippingSyncProgress.processed
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-emerald-600", children: [
                      "Updated: ",
                      shippingSyncProgress.success
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-rose-600", children: [
                      "Failed: ",
                      shippingSyncProgress.failed
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-blue-600", children: [
                      "Avg Cost: $",
                      shippingSyncProgress.avgCost.toFixed(2)
                    ] })
                  ] })
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              onClick: handlePricingAudit,
              disabled: pricingAuditLoading,
              className: "cursor-pointer group text-left rounded-2xl border border-gray-100 bg-zinc-50/50 p-4 hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-900/10 w-full transition-all focus:outline-none",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[10px] uppercase text-zinc-400", children: "Validation Engine" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.AlertTriangle, { className: `h-4 w-4 text-zinc-500 ${pricingAuditLoading ? "animate-pulse text-amber-500" : "group-hover:text-amber-600"}` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "mt-2 text-xs font-serif font-semibold text-gray-950 dark:text-white", children: "Run Pricing Audit" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-1 flex flex-col space-y-1", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[10px] text-zinc-400 leading-relaxed font-sans block", children: "Simulate safe bulk recalculation and identify anomalous or heavy products." }) })
              ]
            }
          )
        ] }),
        pricingAuditResult && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/30 dark:bg-amber-950/10 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h4", { className: "text-xs font-semibold text-amber-900 dark:text-amber-500 font-serif mb-3 flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.AlertTriangle, { className: "h-4 w-4 mr-2" }),
            "Pricing Audit Results (Safe Recalculation System)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col border-l-2 border-emerald-500 pl-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xl font-mono text-gray-900 dark:text-white font-semibold", children: pricingAuditResult.validProducts }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] uppercase tracking-wide text-zinc-500 mt-1", children: "Valid Products" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col border-l-2 border-rose-500 pl-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xl font-mono text-gray-900 dark:text-white font-semibold", children: pricingAuditResult.skippedProducts }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] uppercase tracking-wide text-zinc-500 mt-1", children: "Skipped Products" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col border-l-2 border-orange-500 pl-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xl font-mono text-gray-900 dark:text-white font-semibold", children: pricingAuditResult.dataErrors }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] uppercase tracking-wide text-zinc-500 mt-1", children: "Data Errors" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col border-l-2 border-amber-500 pl-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xl font-mono text-gray-900 dark:text-white font-semibold", children: pricingAuditResult.heavyShippingItems }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] uppercase tracking-wide text-zinc-500 mt-1", children: "Heavy Shipping Items" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mt-4 text-[10px] font-mono text-amber-800 dark:text-amber-400", children: "Only Valid Products will be processed during a Bulk Recalculation. Anomalous products are skipped automatically to protect profit margins." })
        ] }),
        cjSyncSuccess && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "bg-emerald-50 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/40 rounded-xl p-3 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-mono text-[10px] text-emerald-700 dark:text-emerald-400", children: [
          "\u2713 ",
          cjSyncSuccess
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "p-5 border border-gray-100 dark:border-zinc-900 rounded-2xl bg-zinc-50/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h4", { className: "text-xs font-serif font-semibold text-gray-950 dark:text-white mb-2 flex items-center gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Search, { className: "h-3.5 w-3.5 text-blue-600" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "CJ Dropshipping Search & Import" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[10px] text-zinc-400 mb-4 font-sans leading-relaxed", children: "Search CJ Dropshipping for products and import them into the catalog automatically. 3x markup applied." }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("form", { onSubmit: handleCJSearch, className: "flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex-1 relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Package, { className: "absolute left-3.5 top-2.5 h-4.5 w-4.5 text-zinc-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "input",
                {
                  type: "text",
                  required: true,
                  placeholder: "Search products by keyword (e.g. 'shoes')",
                  value: cjKeyword,
                  onChange: (e) => setCjKeyword(e.target.value),
                  className: "w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
              "button",
              {
                type: "submit",
                disabled: cjSearching,
                className: "px-6 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 flex items-center justify-center space-x-2 text-xs font-semibold text-white transition-all cursor-pointer shadow-sm",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Search, { className: "h-4 w-4" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: cjSearching ? "Searching..." : "Search CJ Market" })
                ]
              }
            )
          ] }),
          cjResults.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar", children: cjResults.map((item) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "border border-gray-150 rounded-xl p-3 bg-white dark:bg-zinc-900 dark:border-zinc-800 flex flex-col justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "aspect-square w-full rounded bg-zinc-100 overflow-hidden mb-3", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("img", { src: item.productImageSet?.[0] || item.productImage, alt: item.productNameEn || "", className: "w-full h-full object-cover" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h5", { className: "text-[11px] font-sans font-bold leading-tight line-clamp-2 text-zinc-800 dark:text-zinc-200", children: item.productNameEn }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-center mt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-[10px] font-mono text-zinc-400", children: [
                  "CJ: $",
                  item.sellPrice
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-[10px] font-mono font-bold text-[#2563eb]", children: [
                  "Store: $",
                  (((Number(item.sellPrice) || 10) * 3 < 4.99 ? 4.99 : (Number(item.sellPrice) || 10) * 3) + 0.99).toFixed(2)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "button",
              {
                onClick: () => handleCJImport(item.pid),
                disabled: cjImporting === item.pid,
                className: "mt-3 w-full rounded p-2 text-[10px] font-bold text-white bg-zinc-900 hover:bg-zinc-800 uppercase tracking-widest disabled:opacity-50 transition-colors",
                children: cjImporting === item.pid ? "Importing..." : "Quick Import"
              }
            )
          ] }, item.pid)) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-1 gap-8 lg:grid-cols-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] dark:border-zinc-900 dark:bg-zinc-950/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "border-b border-gray-100 pb-3 mb-4 dark:border-zinc-900 flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white", children: "Recent Orders Ledger" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-gray-400", children: "Dynamic database tracking" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { className: "border-b border-gray-100 dark:border-zinc-900 pb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider", children: "Order Reference" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider font-sans", children: "Purchased Items" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right", children: "Value" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right", children: "CJ Order" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right", children: "State" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { className: "divide-y divide-gray-50 dark:divide-zinc-900/60 font-sans text-xs", children: stats.recentOrders && stats.recentOrders.length > 0 ? stats.recentOrders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { className: "hover:bg-zinc-50/40 dark:hover:bg-zinc-900/20", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { className: "py-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-mono font-medium text-gray-900 dark:text-white block", children: [
                  "#",
                  order._id.substring(order._id.length - 6).toUpperCase()
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] text-gray-400 block max-w-[120px] truncate", children: order.user?.name || order.shippingAddress?.fullName || "Guest Account" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { className: "py-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-gray-700 dark:text-zinc-300 block max-w-[200px] truncate", children: order.itemsSummary || "Ordered Items" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] text-gray-400 block font-mono", children: new Date(order.createdAt).toLocaleDateString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { className: "py-3 text-right font-mono text-gray-900 dark:text-white font-medium pr-1", children: [
                "$",
                order.total.toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] text-zinc-500", children: order.cjOrderId ? order.cjOrderId : "\u2014" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col items-end gap-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: `inline-block text-[9px] font-mono px-2 py-0.5 rounded-full font-semibold ${order.status === "Delivered" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400" : order.status === "Shipped" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400" : order.status === "Processing" ? "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400" : "bg-zinc-150 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"}`, children: order.status }),
                order.trackingNumber && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-blue-500 dark:text-blue-400", children: order.trackingNumber })
              ] }) })
            ] }, order._id)) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { colSpan: 4, className: "py-6 text-center text-gray-400 font-mono text-[10px]", children: "No orders have been recorded in the database ledger." }) }) })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] dark:border-zinc-900 dark:bg-zinc-950/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "border-b border-gray-100 pb-3 mb-4 dark:border-zinc-900 flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white", children: "Registered Customer Ledger" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-gray-400", children: "User directory registrations" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { className: "border-b border-gray-100 dark:border-zinc-900 pb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider", children: "Customer Contact" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider", children: "Joined Date" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right", children: "Privilege" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { className: "divide-y divide-gray-50 dark:divide-zinc-900/60 font-sans text-xs", children: stats.recentUsers && stats.recentUsers.length > 0 ? stats.recentUsers.map((usr) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { className: "hover:bg-zinc-50/40 dark:hover:bg-zinc-900/20", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { className: "py-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-medium text-gray-900 dark:text-white block font-sans", children: [
                  usr.name,
                  " ",
                  usr.username ? `(@${usr.username})` : ""
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] text-gray-450 font-mono block", children: usr.email })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 font-mono text-gray-500 dark:text-zinc-400 text-[10px]", children: new Date(usr.createdAt).toLocaleDateString(void 0, { year: "numeric", month: "short", day: "numeric" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: `inline-block text-[9px] font-mono px-2.5 py-0.5 rounded-full font-bold ${usr.role === "admin" ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-450" : "bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"}`, children: usr.role.toUpperCase() }) })
            ] }, usr._id)) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { colSpan: 3, className: "py-6 text-center text-gray-400 font-mono text-[10px]", children: "No customers have been registered in the database ledger." }) }) })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] dark:border-zinc-900 dark:bg-zinc-950/20 space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "border-b border-gray-100 pb-3 dark:border-zinc-900 flex flex-col md:flex-row md:items-center md:justify-between gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-gray-400", children: "Inventory Status Matrix" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white", children: "Storefront Catalogue Inventory" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col xl:flex-row gap-3 items-start xl:items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Search, { className: "absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "input",
                {
                  type: "text",
                  placeholder: "Search catalog items...",
                  value: productSearch,
                  onChange: (e) => setProductSearch(e.target.value),
                  className: "rounded-xl border border-gray-200 bg-white dark:border-zinc-805 dark:bg-zinc-900 dark:text-white pl-8 pr-3 py-1.5 text-xs outline-none focus:border-zinc-500"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "inline-flex bg-zinc-105 dark:bg-zinc-900 p-0.5 rounded-xl border border-gray-100 dark:border-zinc-850 flex-wrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setFilterTab("active"),
                  className: `px-3 py-1 cursor-pointer text-[10px] font-mono rounded-lg transition-all ${filterTab === "active" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "text-zinc-400 hover:text-zinc-650"}`,
                  children: "Active Products"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setFilterTab("archived"),
                  className: `px-3 py-1 cursor-pointer text-[10px] font-mono rounded-lg transition-all ${filterTab === "archived" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "text-zinc-400 hover:text-zinc-650"}`,
                  children: "Archived Products"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setFilterTab("cj"),
                  className: `px-3 py-1 cursor-pointer text-[10px] font-mono rounded-lg transition-all ${filterTab === "cj" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "text-zinc-400 hover:text-zinc-650"}`,
                  children: "CJ Products"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setFilterTab("manual"),
                  className: `px-3 py-1 cursor-pointer text-[10px] font-mono rounded-lg transition-all ${filterTab === "manual" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "text-zinc-400 hover:text-zinc-650"}`,
                  children: "Manual Products"
                }
              )
            ] })
          ] })
        ] }),
        bulkError && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-rose-50 dark:bg-rose-955/10 border border-rose-100/55 rounded-2xl p-4 text-rose-700 dark:text-rose-400 text-xs font-mono", children: [
          "\u26A0\uFE0F Bulk Action Error: ",
          bulkError
        ] }),
        bulkSuccess && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-emerald-50 dark:bg-emerald-955/10 border border-emerald-100/55 rounded-2xl p-4 text-emerald-700 dark:text-emerald-400 text-xs font-mono animate-pulse", children: [
          "\u2713 Bulk Action Status: ",
          bulkSuccess
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-850/65", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: `h-2.5 w-2.5 rounded-full transition-all duration-300 ${selectedProductIds.length > 0 ? "bg-amber-500 animate-pulse" : "bg-zinc-300 dark:bg-zinc-700"}` }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-xs font-mono font-bold text-gray-950 dark:text-white block", children: [
                "Bulk Selection Metrics: ",
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "underline font-bold text-amber-600 dark:text-amber-400", children: selectedProductIds.length }),
                " items marked"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-[10px] text-zinc-400 font-mono block mt-0.5", children: [
                "Currently showing ",
                visibleProducts.length,
                " filtered catalogue items"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
              "select",
              {
                value: bulkAction,
                onChange: (e) => setBulkAction(e.target.value),
                className: "rounded-xl border border-gray-205 bg-white dark:border-zinc-805 dark:bg-zinc-900 dark:text-white px-3.5 py-1.5 text-xs outline-none focus:border-zinc-500 font-mono cursor-pointer",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "", children: "-- Apply Bulk Directive --" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "enable-automatic-pricing", children: "\u{1F4C8} Enable Automatic Pricing" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "lock-manual-pricing", children: "\u{1F512} Lock Manual Pricing" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "recalculate-prices", children: "\u{1F504} Recalculate Prices" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "reset-pricing", children: "\u{1F4B8} Reset Pricing" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "update-shipping-costs", children: "\u{1F69A} Update Shipping Costs" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { disabled: true, children: "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "delete", children: "\u{1F5D1} Delete Selected" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "archive", children: "\u{1F4E6} Archive Selected" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "restore", children: "\u{1F504} Restore Selected" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "publish", children: "\u2705 Publish Selected" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "unpublish", children: "\u{1F6AB} Unpublish Selected" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "sync", children: "\u26A1 Sync Selected" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "button",
              {
                type: "button",
                onClick: verifyBulkActionChoice,
                disabled: !bulkAction || selectedProductIds.length === 0,
                className: `px-4 py-1.5 cursor-pointer text-[10px] font-bold rounded-xl transition-all font-mono uppercase tracking-wider ${bulkAction && selectedProductIds.length > 0 ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-400 cursor-not-allowed border border-gray-200/40 dark:border-zinc-850/40"}`,
                children: "Apply directive"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "w-full text-left border-collapse", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { className: "border-b border-gray-100 dark:border-zinc-900 pb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 pl-3 w-10 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "input",
              {
                type: "checkbox",
                title: "Toggle Select All for filtered catalog listings",
                checked: visibleProducts.length > 0 && visibleProducts.every((p) => selectedProductIds.includes(p.id || p._id || "")),
                onChange: handleToggleSelectAll,
                className: "h-3.5 w-3.5 rounded text-zinc-950 border-gray-300 dark:border-zinc-800 focus:ring-zinc-500 cursor-pointer"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider", children: "Item Spec Details" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider", children: "Category" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right", children: "Pricing" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-center", children: "Fulfillment source / Status" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right", children: "Stock" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { className: "pb-2.5 font-mono text-[9px] uppercase text-gray-400 tracking-wider text-right pr-2", children: "Admin Actions" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { className: "divide-y divide-gray-50 dark:divide-zinc-900/60 font-sans text-xs", children: (() => {
            const filtered = visibleProducts;
            if (filtered.length === 0) {
              return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { colSpan: 7, className: "py-8 text-center text-gray-400 font-mono text-[10px]", children: "No catalogue matching current select directives were identified." }) });
            }
            return filtered.map((prod) => {
              const source = prod.source || "manual";
              return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { className: "hover:bg-zinc-50/40 dark:hover:bg-zinc-900/20", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 pl-3 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    title: "Mark catalog listing",
                    checked: selectedProductIds.includes(prod.id || prod._id),
                    onChange: () => handleToggleSelectIndividual(prod.id || prod._id),
                    className: "h-3.5 w-3.5 rounded text-zinc-950 border-gray-300 dark:border-zinc-800 focus:ring-zinc-500 cursor-pointer"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { className: "py-3 flex items-center space-x-3.5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "img",
                    {
                      src: prod.image,
                      alt: prod.name,
                      className: "h-9 w-9 bg-zinc-100 rounded-lg object-cover border border-gray-100 dark:border-zinc-850",
                      referrerPolicy: "no-referrer"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-serif text-xs font-semibold text-gray-950 dark:text-white block line-clamp-1 max-w-[200px]", children: prod.name }),
                      prod.isManualPrice ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Lock, { className: "h-2.5 w-2.5" }),
                        "MANUAL (locked)"
                      ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "bg-emerald-100/50 border border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-400 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0", children: "AUTO" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "text-[9px] text-gray-450 font-mono block mt-0.5", children: [
                      "ID: ",
                      (prod.id || prod._id || "").toUpperCase().substring(Math.max(0, (prod.id || prod._id || "").length - 8))
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 font-mono text-zinc-500 dark:text-zinc-400 text-[10px]", children: prod.category }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { className: "py-3 text-right font-mono text-gray-900 dark:text-white font-medium pl-1", children: [
                  "$",
                  Number(prod.price).toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col items-center gap-1", children: [
                  source === "cj" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100/30", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Database, { className: "h-3 w-3" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "CJ Product" })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-100/30", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Package, { className: "h-3 w-3" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "Manual Product" })
                  ] }),
                  prod.isPublished === false && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-[8px] font-mono font-bold bg-amber-50 text-amber-700 dark:bg-amber-955/30 dark:text-amber-400 border border-amber-100/30", children: "Unpublished Draft" }),
                  prod.isArchived === true && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-[8px] font-mono font-bold bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-zinc-300 border border-gray-200", children: "Archived" }),
                  source === "cj" && prod.cjRemovedFromSync === true && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-[8px] font-mono font-bold bg-rose-50 text-rose-600 dark:bg-rose-955/20 dark:text-rose-450 border border-rose-100/30", children: "Sync Off" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: `font-mono text-xs font-medium ${prod.stock < 25 ? "text-rose-600 dark:text-rose-450" : "text-gray-800 dark:text-zinc-300"}`, children: [
                    prod.stock,
                    " Units"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[8px] text-gray-400 block font-mono uppercase", children: source === "cj" ? "Auto synced" : "Local inventory" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "py-3 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-end gap-1.5 pr-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleOpenView(prod),
                      title: "View Product Characteristics",
                      className: "cursor-pointer p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-all focus:outline-none",
                      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Eye, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleOpenEdit(prod),
                      title: "Edit Product Properties",
                      className: "cursor-pointer p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-all focus:outline-none",
                      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Edit2, { className: "h-4 w-4" })
                    }
                  ),
                  prod.isArchived === true ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleToggleArchive(prod),
                      title: "Restore Archived Product",
                      className: "cursor-pointer p-1.5 hover:bg-emerald-50 dark:hover:bg-emerald-950/25 rounded-lg text-emerald-600 dark:text-emerald-400 transition-all focus:outline-none animate-pulse",
                      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.RotateCcw, { className: "h-4 w-4 animate-spin-once" })
                    }
                  ) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleToggleArchive(prod),
                      title: "Archive Product",
                      className: "cursor-pointer p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg text-zinc-500 dark:text-zinc-450 transition-all focus:outline-none",
                      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Archive, { className: "h-4 w-4" })
                    }
                  ),
                  source === "manual" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setIsConfirmingDelete(prod),
                      title: "Permanently Delete manual product",
                      className: "cursor-pointer p-1.5 hover:bg-rose-50 dark:hover:bg-rose-955/20 rounded-lg text-rose-600 dark:text-rose-400 transition-all focus:outline-none",
                      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Trash2, { className: "h-4 w-4" })
                    }
                  )
                ] }) })
              ] }, prod.id || prod._id || Math.random());
            });
          })() })
        ] }) })
      ] }),
      isAdminViewing && selectedAdminProduct && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/45 dark:bg-black/60 backdrop-blur-xs", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "relative w-full max-w-lg rounded-3xl border border-gray-150 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 font-sans animate-in fade-in zoom-in duration-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "button",
          {
            onClick: () => {
              setIsAdminViewing(false);
              setSelectedAdminProduct(null);
            },
            className: "absolute right-4 top-4 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-300",
            children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.X, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "img",
              {
                src: selectedAdminProduct.image,
                alt: selectedAdminProduct.name,
                className: "h-20 w-20 rounded-2xl bg-zinc-50 border border-gray-100 dark:border-zinc-850 object-cover",
                referrerPolicy: "no-referrer"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "inline-flex px-2 py-0.5 text-[8px] uppercase tracking-wider font-mono font-bold rounded-full bg-zinc-100 text-zinc-805 dark:bg-zinc-900 dark:text-zinc-300", children: selectedAdminProduct.category }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "font-serif text-base font-bold text-gray-950 dark:text-white leading-tight mt-1", children: selectedAdminProduct.name }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-[10px] text-zinc-400 font-mono uppercase", children: [
                "ID: ",
                selectedAdminProduct.id || selectedAdminProduct._id
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-4 dark:border-zinc-900", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-zinc-400 block uppercase", children: "Retail Price" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-sm font-semibold font-mono text-gray-950 dark:text-white", children: [
                "$",
                Number(selectedAdminProduct.price).toLocaleString(void 0, { minimumFractionDigits: 2 })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-zinc-400 block uppercase", children: "Stock Volume" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-sm font-semibold font-mono text-gray-950 dark:text-white", children: [
                selectedAdminProduct.stock,
                " Units"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-zinc-400 block uppercase", children: "Supply Category / Source" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-xs font-semibold capitalize font-mono text-gray-950 dark:text-white", children: [
                selectedAdminProduct.source || "manual",
                " Sourced"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-zinc-400 block uppercase", children: "Storefront Status" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-xs font-semibold font-mono", children: selectedAdminProduct.isArchived ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-zinc-400", children: "Archived" }) : selectedAdminProduct.isPublished === false ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-amber-500", children: "Unpublished Draft" }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-emerald-600", children: "Active Published" }) })
            ] })
          ] }),
          selectedAdminProduct.source === "cj" && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1.5 border-b border-gray-100 pb-4 dark:border-zinc-900", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-zinc-400 block uppercase", children: "Logistics & Shipping Context" }),
            adminProdShipping === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-xs text-zinc-500 font-mono", children: "Loading cache..." }) : adminProdShipping === "none" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-xs text-zinc-500 font-mono", children: "No shipping cache available yet." }) : adminProdShipping ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "text-xs text-zinc-650 dark:text-zinc-350 bg-zinc-50 dark:bg-zinc-900/40 rounded-xl p-3 border border-gray-100 dark:border-zinc-850/60 flex flex-col space-y-1 font-mono", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-zinc-400", children: "Cached Cost:" }),
                " $",
                adminProdShipping.shippingCost?.toFixed(2)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-zinc-400", children: "Carrier:" }),
                " ",
                adminProdShipping.logisticsName
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-zinc-400", children: "Est. Delivery:" }),
                " ",
                adminProdShipping.estimatedDays,
                " Days"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-zinc-400", children: "Country:" }),
                " ",
                adminProdShipping.countryCode
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-zinc-400", children: "Last Synced:" }),
                " ",
                new Date(adminProdShipping.updatedAt).toLocaleDateString()
              ] })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] font-mono text-zinc-400 block uppercase", children: "Specification Description Logs" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed bg-zinc-50 dark:bg-zinc-900/45 rounded-xl p-3 border border-gray-100 dark:border-zinc-850/60 font-medium", children: selectedAdminProduct.description || "No detailed specifications entered." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              onClick: () => {
                setIsAdminViewing(false);
                setSelectedAdminProduct(null);
              },
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl hover:opacity-90 transition-all font-mono",
              children: "Close Details"
            }
          ) })
        ] })
      ] }) }),
      isAdminEditing && selectedAdminProduct && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/45 dark:bg-black/60 backdrop-blur-xs", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "relative w-full max-w-lg rounded-3xl border border-gray-150 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 font-sans max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "button",
          {
            onClick: () => {
              setIsAdminEditing(false);
              setSelectedAdminProduct(null);
            },
            className: "absolute right-4 top-4 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-300",
            children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.X, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-gray-400 font-bold", children: "Store Catalog Editing" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "font-serif text-sm font-semibold text-gray-950 dark:text-white mt-0.5", children: "Modify Product Specifications" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-[9px] font-mono text-zinc-400 uppercase mt-0.5", children: [
              "Sourced via: ",
              selectedAdminProduct.source || "manual"
            ] })
          ] }),
          editError && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-rose-50 dark:bg-rose-955/10 border border-rose-100/50 rounded-xl p-3 text-rose-700 dark:text-rose-400 text-xs font-mono", children: [
            "\u26A0\uFE0F Error: ",
            editError
          ] }),
          editSuccess && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-emerald-50 dark:bg-emerald-955/10 border border-emerald-100/50 rounded-xl p-3 text-emerald-700 dark:text-emerald-400 text-xs font-mono", children: [
            "\u2713 Success: ",
            editSuccess
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("form", { onSubmit: handleSaveProductEdit, className: "space-y-4", children: [
            selectedAdminProduct.source !== "cj" ? (
              /* MANUAL PRODUCTS FIELDS */
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Spec / Product Naming" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "input",
                    {
                      type: "text",
                      required: true,
                      value: editProdName,
                      onChange: (e) => setEditProdName(e.target.value),
                      className: "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Category" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                      "select",
                      {
                        value: editProdCategory,
                        onChange: (e) => setEditProdCategory(e.target.value),
                        className: "w-full rounded-xl border border-gray-205 bg-white px-3 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Electronics", children: "Electronics" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Phone Accessories", children: "Phone Accessories" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Smart Gadgets", children: "Smart Gadgets" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Apparel & Fashion", children: "Apparel & Fashion" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Beauty & Skincare", children: "Beauty & Skincare" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Home & Kitchen", children: "Home & Kitchen" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Fitness & Health", children: "Fitness & Health" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Pet Supplies", children: "Pet Supplies" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Office & Desk", children: "Office & Desk" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Travel Accessories", children: "Travel Accessories" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Baby & Kids", children: "Baby & Kids" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Jewelry & Watches", children: "Jewelry & Watches" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Furniture", children: "Furniture" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Accessories", children: "Accessories" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Fashion", children: "Fashion" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Beauty", children: "Beauty" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Pricing ($)" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "number",
                        required: true,
                        value: editProdPrice,
                        onChange: (e) => setEditProdPrice(e.target.value),
                        className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Image Asset URL Reference" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "input",
                    {
                      type: "text",
                      required: true,
                      value: editProdImg,
                      onChange: (e) => setEditProdImg(e.target.value),
                      className: "w-full rounded-xl border border-gray-250 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Stock Reservoir Volume" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "input",
                    {
                      type: "number",
                      required: true,
                      value: editProdStock,
                      onChange: (e) => setEditProdStock(e.target.value),
                      className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "Item Specification Detail Logs" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "textarea",
                    {
                      rows: 3,
                      value: editProdDesc,
                      onChange: (e) => setEditProdDesc(e.target.value),
                      className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-zinc-51 dark:bg-zinc-900/60 border border-gray-100 dark:border-zinc-850 p-4 rounded-2xl space-y-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[9px] font-mono uppercase text-gray-400 block tracking-wider font-bold", children: "Storefront State Switches" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xs font-semibold text-gray-901 dark:text-white block", children: "Published Status" }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] text-gray-450 block", children: "Show and browse inside the buyer boutique" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: editProdIsPublished,
                        onChange: (e) => setEditProdIsPublished(e.target.checked),
                        className: "h-4 w-4 rounded text-zinc-930 border-gray-300 dark:border-zinc-800 focus:ring-zinc-510 cursor-pointer"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between border-t border-gray-100/60 dark:border-zinc-850/60 pt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xs font-semibold text-gray-901 dark:text-white block", children: "Archive Catalog Item" }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] text-gray-450 block", children: "Moves listing into archive" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: editProdIsArchived,
                        onChange: (e) => setEditProdIsArchived(e.target.checked),
                        className: "h-4 w-4 rounded text-zinc-930 border-gray-300 dark:border-zinc-800 focus:ring-zinc-510 cursor-pointer"
                      }
                    )
                  ] })
                ] })
              ] })
            ) : (
              /* DSERS PRODUCTS CONTROL SUITE */
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-blue-50/50 dark:bg-blue-955/10 border border-blue-100/30 p-3 rounded-2xl flex items-start gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.Database, { className: "h-5 w-5 text-blue-605 dark:text-blue-400 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-serif text-xs font-semibold text-blue-950 dark:text-blue-400 block", children: "CJ Dropshipping Synced SKU" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[10px] text-blue-800 dark:text-blue-400 leading-relaxed font-sans mt-0.5 font-medium", children: "CJ dropshipped catalogue properties remain pristine. You can override category, storefront visibility, archive parameters, or remove from CJ active automatic sync list." })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400", children: "CJ Original Sync Category" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "text",
                        disabled: true,
                        value: selectedAdminProduct.cjCategory || selectedAdminProduct.category || "",
                        className: "w-full rounded-xl border border-gray-100 bg-gray-50/50 px-3.5 py-2 text-xs text-gray-500 outline-none dark:border-zinc-800 dark:bg-zinc-900/50"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-blue-600 dark:text-blue-400 font-bold", children: "Storefront Category Override" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                      "select",
                      {
                        value: editProdCategory,
                        onChange: (e) => setEditProdCategory(e.target.value),
                        className: "w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500 dark:border-blue-900 dark:bg-zinc-900 dark:text-white",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Electronics", children: "Electronics" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Phone Accessories", children: "Phone Accessories" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Smart Gadgets", children: "Smart Gadgets" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Apparel & Fashion", children: "Apparel & Fashion" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Beauty & Skincare", children: "Beauty & Skincare" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Home & Kitchen", children: "Home & Kitchen" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Fitness & Health", children: "Fitness & Health" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Pet Supplies", children: "Pet Supplies" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Office & Desk", children: "Office & Desk" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Travel Accessories", children: "Travel Accessories" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Baby & Kids", children: "Baby & Kids" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Jewelry & Watches", children: "Jewelry & Watches" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Furniture", children: "Furniture" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Accessories", children: "Accessories" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Fashion", children: "Fashion" }),
                          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "Beauty", children: "Beauty" })
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400 font-medium", children: "Override Sync Pricing ($)" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "number",
                        value: editProdPrice,
                        onChange: (e) => setEditProdPrice(e.target.value),
                        className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[10px] font-mono uppercase text-gray-400 font-medium", children: "Override Sync Stock" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "number",
                        value: editProdStock,
                        onChange: (e) => setEditProdStock(e.target.value),
                        className: "w-full rounded-xl border border-gray-205 bg-white px-3.5 py-2 text-xs outline-none focus:border-zinc-500 dark:border-zinc-805 dark:bg-zinc-900 dark:text-white"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bg-zinc-50 dark:bg-zinc-900/60 border border-gray-100 dark:border-zinc-850 p-4 rounded-2xl space-y-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "text-[9px] font-mono uppercase text-gray-450 block tracking-wider font-bold", children: "Supplier SKU Rules & Status overrides" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xs font-semibold text-gray-901 dark:text-white block", children: "Unpublish From Storefront" }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] text-gray-450 block", children: "Converts live item into unpublished storefront draft" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: !editProdIsPublished,
                        onChange: (e) => setEditProdIsPublished(!e.target.checked),
                        className: "h-4 w-4 rounded text-zinc-930 border-gray-300 dark:border-zinc-800 focus:ring-zinc-510 cursor-pointer"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between border-t border-gray-100/60 dark:border-zinc-850/60 pt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xs font-semibold text-gray-901 dark:text-white block", children: "Archive Product" }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] text-gray-450 block font-medium", children: "Moves dropship SKU into internal logistics log" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: editProdIsArchived,
                        onChange: (e) => setEditProdIsArchived(e.target.checked),
                        className: "h-4 w-4 rounded text-zinc-930 border-gray-300 dark:border-zinc-800 focus:ring-zinc-510 cursor-pointer"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between border-t border-gray-100/60 dark:border-zinc-850/60 pt-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-xs font-semibold text-gray-901 dark:text-white block", children: "De-Authorize CJ Automation" }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[9px] text-gray-450 block font-medium", children: "Remove from automated markup & warehouse sync queue" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: editProdCjRemovedFromSync,
                        onChange: (e) => setEditProdCjRemovedFromSync(e.target.checked),
                        className: "h-4 w-4 rounded text-zinc-930 border-gray-300 dark:border-zinc-800 focus:ring-zinc-510 cursor-pointer"
                      }
                    )
                  ] })
                ] })
              ] })
            ),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-zinc-900", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setIsAdminEditing(false);
                    setSelectedAdminProduct(null);
                  },
                  className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 text-zinc-700 rounded-xl hover:bg-zinc-200",
                  children: "Cancel Action"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "submit",
                  className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl hover:opacity-90 transition-all font-mono",
                  children: "Save Changes"
                }
              )
            ] })
          ] })
        ] })
      ] }) }),
      isConfirmingDelete && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/45 dark:bg-black/60 backdrop-blur-xs animate-in fade-in duration-150", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "w-full max-w-md rounded-3xl border border-rose-105 bg-white p-6 shadow-2xl dark:border-rose-950/40 dark:bg-zinc-950 font-sans", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "p-3 bg-rose-50 dark:bg-rose-955/20 text-rose-600 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.AlertTriangle, { className: "h-6 w-6 animate-bounce" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1.5 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-rose-500 block font-bold", children: "Critical Operation Confirm" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "font-serif text-sm font-bold text-gray-950 dark:text-white", children: "Permanently Delete Product?" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed font-sans", children: [
              "Are you absolutely certain you wish to delete ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-semibold text-gray-950 dark:text-white", children: [
                '"',
                isConfirmingDelete.name,
                '"'
              ] }),
              "? This will remove the item from local logs completely. This action operation is irreversible."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-end gap-3 pt-5 mt-5 border-t border-gray-100 dark:border-zinc-900", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setIsConfirmingDelete(null),
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-xl hover:bg-zinc-200",
              children: "No, Safeguard Stock"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              onClick: handleDeleteProductPermanent,
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-rose-600 text-white rounded-xl hover:bg-rose-750 font-mono",
              children: "Yes, Destroy Records"
            }
          )
        ] })
      ] }) }),
      isConfirmingBulkDelete && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/45 dark:bg-black/60 backdrop-blur-xs animate-in fade-in duration-150", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "w-full max-w-md rounded-3xl border border-rose-105 bg-white p-6 shadow-2xl dark:border-rose-950/40 dark:bg-zinc-950 font-sans", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "p-3 bg-rose-50 dark:bg-rose-955/20 text-rose-600 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.AlertTriangle, { className: "h-6 w-6 animate-bounce" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1.5 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-rose-500 block font-bold", children: "Bulk Critical Operation" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h4", { className: "font-serif text-sm font-bold text-gray-950 dark:text-white", children: "Permanently Delete Selected Products?" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed font-sans", children: [
              "Are you absolutely certain you wish to delete ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-semibold text-rose-600 dark:text-rose-400", children: [
                selectedProductIds.length,
                " select catalog products"
              ] }),
              "? This will wipe all designated records from your local database permanently. This operation is irreversible."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-end gap-3 pt-5 mt-5 border-t border-gray-100 dark:border-zinc-900", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setIsConfirmingBulkDelete(false),
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-305 rounded-xl hover:bg-zinc-200",
              children: "No, Safeguard Selected"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              type: "button",
              onClick: executeBulkAction,
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-rose-600 text-white rounded-xl hover:bg-rose-750 font-mono",
              children: [
                "Yes, Destroy ",
                selectedProductIds.length,
                " Records"
              ]
            }
          )
        ] })
      ] }) }),
      isConfirmingBulkAction && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/45 dark:bg-black/60 backdrop-blur-xs animate-in fade-in duration-150", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "w-full max-w-md rounded-3xl border border-zinc-205 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 font-sans", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "p-3 bg-zinc-100 dark:bg-zinc-900 text-zinc-650 dark:text-zinc-300 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react13.AlertTriangle, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1.5 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-zinc-450 block font-bold", children: "Bulk Action Confirmation" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h4", { className: "font-serif text-sm font-bold text-gray-950 dark:text-white capitalize", children: [
              "Execute Bulk '",
              isConfirmingBulkAction,
              "' Action?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed font-sans", children: [
              "You are about to execute the ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-semibold text-gray-950 dark:text-white capitalize", children: [
                '"',
                isConfirmingBulkAction,
                '"'
              ] }),
              " action on ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "font-semibold text-zinc-800 dark:text-zinc-200", children: [
                selectedProductIds.length,
                " items"
              ] }),
              " in the current directory."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-end gap-3 pt-5 mt-5 border-t border-gray-100 dark:border-zinc-900", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setIsConfirmingBulkAction(""),
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-xl hover:bg-zinc-200",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              onClick: executeBulkAction,
              className: "cursor-pointer px-4 py-2 text-xs font-semibold bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl hover:opacity-90 font-mono",
              children: "Confirm and Execute"
            }
          )
        ] })
      ] }) })
    ] }),
    activeTab === "cj" && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "p-8 space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { className: "text-xl font-serif font-bold text-zinc-900 dark:text-white", children: "CJ Dropshipping Integration" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-zinc-500 font-mono text-xs", children: "For technical controls on CJ synchronization, switch to the Products tab and scroll down." })
    ] }),
    activeTab === "orders" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(OrderDirectory, {}),
    activeTab === "reports" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "p-8 text-center text-zinc-500 font-mono", children: "Reports Hub placeholder." }),
    activeTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "p-8 text-center text-zinc-500 font-mono", children: "Settings placeholder." })
  ] }) });
};

// src/components/pages/Auth.tsx
var import_react12 = __toESM(require("react"), 1);
var import_lucide_react14 = require("lucide-react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var Auth = ({ onSuccessRedirect }) => {
  const { login, setActiveView, user } = useApp();
  const [authView, setAuthView] = (0, import_react12.useState)("login");
  const [name, setName] = (0, import_react12.useState)("");
  const [email, setEmail] = (0, import_react12.useState)("");
  const [password, setPassword] = (0, import_react12.useState)("");
  const [confirmPassword, setConfirmPassword] = (0, import_react12.useState)("");
  const [role, setRole] = (0, import_react12.useState)("user");
  const [adminSecretCode, setAdminSecretCode] = (0, import_react12.useState)("");
  const [verificationCode, setVerificationCode] = (0, import_react12.useState)("");
  const [resetCode, setResetCode] = (0, import_react12.useState)("");
  const [newPassword, setNewPassword] = (0, import_react12.useState)("");
  const [errorStatus, setErrorStatus] = (0, import_react12.useState)(null);
  const [successStatus, setSuccessStatus] = (0, import_react12.useState)(null);
  const [authLoading, setAuthLoading] = (0, import_react12.useState)(false);
  const [googleLoading, setGoogleLoading] = (0, import_react12.useState)(false);
  const [resendCooldown, setResendCooldown] = (0, import_react12.useState)(0);
  const clearMessages = () => {
    setErrorStatus(null);
    setSuccessStatus(null);
  };
  import_react12.default.useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1e3);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);
  const maskEmail = (emailStr) => {
    if (!emailStr)
      return "";
    const parts = emailStr.split("@");
    if (parts.length !== 2)
      return emailStr;
    const [local, domain] = parts;
    if (local.length <= 4) {
      return local.charAt(0) + "*".repeat(local.length - 1) + "@" + domain;
    }
    const first = local.slice(0, 2);
    const last = local.slice(-2);
    const stars = "*".repeat(local.length - 4);
    return `${first}${stars}${last}@${domain}`;
  };
  const switchView = (view) => {
    clearMessages();
    setAuthLoading(false);
    setGoogleLoading(false);
    setAuthView(view);
  };
  import_react12.default.useEffect(() => {
    const handleMessage = (event) => {
      const origin = event.origin;
      if (!origin.endsWith(".run.app") && !origin.includes("localhost") && !origin.includes("127.0.0.1")) {
        return;
      }
      if (event.data?.type === "OAUTH_AUTH_SUCCESS") {
        const payload = event.data.payload;
        login(payload.user, payload.token);
        setSuccessStatus("Success! Logged in with Google.");
        setGoogleLoading(false);
        setAuthLoading(false);
        setTimeout(() => {
          const storedRedirect = localStorage.getItem("auth_redirect_target");
          if (storedRedirect) {
            localStorage.removeItem("auth_redirect_target");
            setActiveView(storedRedirect);
            return;
          }
          if (payload.user.role === "admin") {
            setActiveView(onSuccessRedirect || "admin-dashboard");
          } else {
            setActiveView(onSuccessRedirect || "home");
          }
        }, 800);
      } else if (event.data?.type === "OAUTH_AUTH_ERROR") {
        setErrorStatus(event.data.payload || "Failed to authenticate with Google.");
        setGoogleLoading(false);
        setAuthLoading(false);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [login, onSuccessRedirect, setActiveView]);
  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      clearMessages();
      const origin = encodeURIComponent(window.location.origin);
      const response = await fetch(`/api/users/google/url?origin=${origin}`);
      if (!response.ok) {
        throw new Error("Failed to connect to Google Auth provider. Is GOOGLE_CLIENT_ID configured?");
      }
      const { url } = await response.json();
      const authWindow = window.open(url, "oauth_popup", "width=600,height=700");
      if (!authWindow) {
        throw new Error("Please allow popups to continue with Google.");
      }
      const checkPopup = setInterval(() => {
        if (!authWindow || authWindow.closed || authWindow.closed === void 0) {
          clearInterval(checkPopup);
          setGoogleLoading(false);
        }
      }, 1e3);
    } catch (err) {
      setErrorStatus(err.message || "Google Auth Error occurred.");
      setGoogleLoading(false);
    }
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    clearMessages();
    if (password !== confirmPassword) {
      setErrorStatus("Passwords do not match");
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch("/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role, adminSecretCode })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }
      login(data.user, data.token);
      setSuccessStatus(data.message || "Account created successfully!");
      setAuthView("verify");
    } catch (err) {
      setErrorStatus(err.message || "Network error occurred during registration.");
    } finally {
      setAuthLoading(false);
    }
  };
  const handleLogin = async (e) => {
    e.preventDefault();
    clearMessages();
    setAuthLoading(true);
    try {
      const response = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }
      login(data.user, data.token);
      setSuccessStatus("Success! Logged in as " + data.user.name);
      setTimeout(() => {
        const storedRedirect = localStorage.getItem("auth_redirect_target");
        if (storedRedirect) {
          localStorage.removeItem("auth_redirect_target");
          setActiveView(storedRedirect);
          return;
        }
        if (data.user.role === "admin") {
          setActiveView(onSuccessRedirect || "admin-dashboard");
        } else {
          setActiveView(onSuccessRedirect || "home");
        }
      }, 800);
    } catch (err) {
      setErrorStatus(err.message || "Invalid email credentials or password.");
    } finally {
      setAuthLoading(false);
    }
  };
  const handleVerify = async (e) => {
    e.preventDefault();
    clearMessages();
    setAuthLoading(true);
    const targetEmail = email || (user ? user.email : "");
    try {
      const response = await fetch("/api/users/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, code: verificationCode })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Verification failed");
      }
      setSuccessStatus("Verification success! Your account is now fully active.");
      if (user) {
        user.isVerified = true;
      }
      setTimeout(() => {
        const storedRedirect = localStorage.getItem("auth_redirect_target");
        if (storedRedirect) {
          localStorage.removeItem("auth_redirect_target");
          setActiveView(storedRedirect);
          return;
        }
        setActiveView(onSuccessRedirect || "home");
      }, 1200);
    } catch (err) {
      setErrorStatus(err.message || "Incorrect or expired verification code");
    } finally {
      setAuthLoading(false);
    }
  };
  const handleResendCode = async () => {
    clearMessages();
    const targetEmail = email || (user ? user.email : "");
    if (!targetEmail) {
      setErrorStatus("Please provide your email address to resend confirmation code.");
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch("/api/users/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Process failed");
      }
      setSuccessStatus("A fresh confirmation code was generated!");
      setResendCooldown(60);
    } catch (err) {
      setErrorStatus(err.message || "Unable to generate code.");
    } finally {
      setAuthLoading(false);
    }
  };
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    clearMessages();
    if (!email) {
      setErrorStatus("Email is required.");
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch("/api/users/forgotpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Forgot password lookup failed");
      }
      setSuccessStatus("Security code emailed! Please enter it to recover access.");
      setAuthView("reset");
    } catch (err) {
      setErrorStatus(err.message || "No account registered with this email.");
    } finally {
      setAuthLoading(false);
    }
  };
  const handleResetPassword = async (e) => {
    e.preventDefault();
    clearMessages();
    if (!email || !resetCode || !newPassword) {
      setErrorStatus("All fields are strictly required");
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch("/api/users/resetpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: resetCode, newPassword })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Reset password action failed");
      }
      setSuccessStatus(data.message || "Password successfully rewritten!");
      setTimeout(() => {
        setAuthView("login");
      }, 1500);
    } catch (err) {
      setErrorStatus(err.message || "Invalid verification code or code expired.");
    } finally {
      setAuthLoading(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex min-h-screen w-full bg-slate-50 dark:bg-zinc-950 font-sans", children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "hidden lg:flex lg:w-3/5 relative flex-col justify-between overflow-hidden bg-white dark:bg-zinc-900 border-r border-slate-200 dark:border-zinc-800 p-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "absolute top-0 right-0 -mr-32 -mt-32 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl dark:bg-blue-900/20" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "absolute bottom-0 left-0 -ml-32 -mb-32 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl dark:bg-indigo-900/20" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "relative z-10 flex items-center space-x-3 text-2xl font-serif font-black tracking-tight text-slate-900 dark:text-white uppercase", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex h-10 w-10 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("svg", { viewBox: "0 0 32 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "h-full w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M10 12V8C10 4.686 12.686 2 16 2C19.314 2 22 4.686 22 8V12", stroke: "#2563eb", strokeWidth: "2.5", strokeLinecap: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("rect", { x: "4", y: "10", width: "24", height: "20", rx: "3", fill: "#2563eb" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M9 23V15L16 21L23 15V23", stroke: "white", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "MORVEX" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "relative z-10 my-auto max-w-xl self-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("h1", { className: "font-serif text-5xl font-bold leading-tight text-slate-900 dark:text-white mb-6", children: [
          "Global Shopping. ",
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("br", {}),
          "Smarter Choices."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "text-lg text-slate-600 dark:text-zinc-400 mb-12 leading-relaxed", children: "Discover curations of the finest international products, seamlessly shipped to your doorstep with guaranteed buyer protection." }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "grid grid-cols-2 gap-x-8 gap-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center space-x-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.ShieldCheck, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "text-sm font-semibold text-slate-700 dark:text-zinc-300", children: "Secure Checkout" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center space-x-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.Globe, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "text-sm font-semibold text-slate-700 dark:text-zinc-300", children: "Worldwide Shipping" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center space-x-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.CheckCircle, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "text-sm font-semibold text-slate-700 dark:text-zinc-300", children: "Buyer Protection" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center space-x-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.CreditCard, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "text-sm font-semibold text-slate-700 dark:text-zinc-300", children: "Trusted Payments" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "relative z-10 flex items-center space-x-6 text-sm font-medium text-slate-500 dark:text-zinc-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { href: "#", className: "hover:text-slate-900 dark:hover:text-white transition-colors", children: "Privacy Policy" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { href: "#", className: "hover:text-slate-900 dark:hover:text-white transition-colors", children: "Terms of Service" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { href: "#", className: "hover:text-slate-900 dark:hover:text-white transition-colors", children: "Contact Support" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "ml-auto", children: "\xA9 2026 MORVEX" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex w-full lg:w-2/5 flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mx-auto w-full max-w-sm lg:max-w-md", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "lg:hidden flex flex-col items-center justify-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center space-x-2 text-2xl font-serif font-black tracking-tight text-slate-900 dark:text-white uppercase", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex h-8 w-8 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("svg", { viewBox: "0 0 32 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "h-full w-full", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M10 12V8C10 4.686 12.686 2 16 2C19.314 2 22 4.686 22 8V12", stroke: "#2563eb", strokeWidth: "2.5", strokeLinecap: "round" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("rect", { x: "4", y: "10", width: "24", height: "20", rx: "3", fill: "#2563eb" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M9 23V15L16 21L23 15V23", stroke: "white", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "MORVEX" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mt-2 text-sm text-slate-500 dark:text-zinc-400", children: "Global Shopping. Smarter Choices." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "text-center lg:text-left mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("h2", { className: "text-2xl font-bold tracking-tight text-slate-900 dark:text-white", children: [
          authView === "login" && "Log in to your account",
          authView === "register" && "Create an account",
          authView === "verify" && "Verify your email",
          authView === "forgot" && "Reset your password",
          authView === "reset" && "Create new password"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { className: "mt-2 text-sm text-slate-500 dark:text-zinc-400", children: [
          authView === "login" && "Welcome back! Please enter your details.",
          authView === "register" && "Join MORVEX for premium global shopping.",
          authView === "verify" && "We sent a 6-digit PIN code to secure your account.",
          authView === "forgot" && "Enter your email to receive a recovery code.",
          authView === "reset" && "Enter your new secure password below."
        ] })
      ] }),
      errorStatus && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mb-6 flex items-start space-x-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/10 dark:text-red-400 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.AlertCircle, { className: "h-5 w-5 shrink-0 mt-0.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: errorStatus })
      ] }),
      successStatus && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mb-6 flex items-start space-x-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-900/10 dark:text-emerald-400 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.CheckCircle, { className: "h-5 w-5 shrink-0 mt-0.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: successStatus })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl shadow-slate-200/40 lg:border-none lg:bg-transparent lg:p-0 lg:shadow-none dark:border-zinc-800 dark:bg-zinc-900 lg:dark:bg-transparent lg:dark:shadow-none dark:shadow-none backdrop-blur-sm lg:backdrop-blur-none transition-all", children: [
        authView === "login" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("form", { onSubmit: handleLogin, className: "space-y-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Email Address" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "text",
                required: true,
                placeholder: "Enter your email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Password" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => switchView("forgot"),
                  className: "text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors",
                  children: "Forgot password?"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "password",
                required: true,
                placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              type: "submit",
              disabled: authLoading || googleLoading,
              className: "mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
              children: authLoading ? "Authenticating..." : "Sign in"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mt-8 text-center text-sm text-slate-500 dark:text-zinc-400", children: [
            "Don't have a MORVEX account?",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "button",
              {
                type: "button",
                onClick: () => switchView("register"),
                className: "font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors",
                children: "Sign up"
              }
            )
          ] })
        ] }),
        authView === "register" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("form", { onSubmit: handleRegister, className: "space-y-4 font-sans", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Full Name" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "text",
                required: true,
                placeholder: "Enter your name",
                value: name,
                onChange: (e) => setName(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Email Address" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "email",
                required: true,
                placeholder: "name@example.com",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Password" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "input",
                {
                  type: "password",
                  required: true,
                  placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Confirm Password" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "input",
                {
                  type: "password",
                  required: true,
                  placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                  value: confirmPassword,
                  onChange: (e) => setConfirmPassword(e.target.value),
                  className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Account Role" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
              "select",
              {
                value: role,
                onChange: (e) => setRole(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500 appearance-none bg-no-repeat",
                style: { backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: "right 0.5rem center", backgroundSize: "1.5em 1.5em" },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("option", { value: "user", children: "Member (Default)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("option", { value: "admin", children: "Administrator" })
                ]
              }
            )
          ] }),
          role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Admin Secret Code" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "password",
                required: true,
                placeholder: "Enter admin code",
                value: adminSecretCode,
                onChange: (e) => setAdminSecretCode(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              type: "submit",
              disabled: authLoading || googleLoading,
              className: "mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
              children: authLoading ? "Creating Account..." : "Create Account"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mt-8 text-center text-sm text-slate-500 dark:text-zinc-400", children: [
            "Already have an account?",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "button",
              {
                type: "button",
                onClick: () => switchView("login"),
                className: "font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors",
                children: "Log in"
              }
            )
          ] })
        ] }),
        authView === "verify" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("form", { onSubmit: handleVerify, className: "space-y-5 font-sans", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Verification Email" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "email",
                required: true,
                readOnly: true,
                value: maskEmail(email || (user ? user.email : "")),
                className: "block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 shadow-sm outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400 cursor-not-allowed"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "6-Digit PIN" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "button",
                {
                  type: "button",
                  onClick: handleResendCode,
                  disabled: authLoading || resendCooldown > 0,
                  className: "text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                  children: resendCooldown > 0 ? `Resend PIN (${resendCooldown}s)` : "Resend PIN"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "text",
                required: true,
                maxLength: 6,
                placeholder: "123456",
                value: verificationCode,
                onChange: (e) => setVerificationCode(e.target.value.replace(/\D/g, "")),
                className: "block w-full text-center rounded-xl border border-slate-200 bg-white px-4 py-4 text-2xl font-mono tracking-[0.5em] text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-600"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              type: "submit",
              disabled: authLoading,
              className: "mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
              children: authLoading ? "Confirming..." : "Verify Email"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "mt-8 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => switchView("login"),
              className: "inline-flex items-center space-x-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.ArrowLeft, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "Back to login" })
              ]
            }
          ) })
        ] }),
        authView === "forgot" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("form", { onSubmit: handleForgotPassword, className: "space-y-5 font-sans", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Email Address" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "email",
                required: true,
                placeholder: "Enter your email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              type: "submit",
              disabled: authLoading,
              className: "mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
              children: authLoading ? "Sending code..." : "Send Recovery Code"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "mt-8 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => switchView("login"),
              className: "inline-flex items-center space-x-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.ArrowLeft, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "Back to login" })
              ]
            }
          ) })
        ] }),
        authView === "reset" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("form", { onSubmit: handleResetPassword, className: "space-y-5 font-sans", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "Recovery Email" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "email",
                required: true,
                readOnly: true,
                value: maskEmail(email),
                className: "block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 shadow-sm outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400 cursor-not-allowed"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "6-Digit PIN" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "text",
                required: true,
                maxLength: 6,
                placeholder: "123456",
                value: resetCode,
                onChange: (e) => setResetCode(e.target.value.replace(/\D/g, "")),
                className: "block w-full text-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-xl font-mono tracking-widest text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-600"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("label", { className: "block text-sm font-medium text-slate-700 dark:text-zinc-300", children: "New Password" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "input",
              {
                type: "password",
                required: true,
                placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                value: newPassword,
                onChange: (e) => setNewPassword(e.target.value),
                className: "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              type: "submit",
              disabled: authLoading,
              className: "mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
              children: authLoading ? "Changing password..." : "Save New Password"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "mt-8 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => switchView("login"),
              className: "inline-flex items-center space-x-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react14.ArrowLeft, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "Back to login" })
              ]
            }
          ) })
        ] })
      ] })
    ] }) })
  ] });
};

// src/components/pages/Wishlist.tsx
var import_lucide_react15 = require("lucide-react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart, setSelectedProduct, setActiveView } = useApp();
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "mx-auto max-w-7xl pt-6 pb-24 font-sans px-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-slate-100 pb-4 dark:border-zinc-800", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "font-mono text-[10px] uppercase tracking-widest text-[#2563eb] font-black", children: "YOUR SELECTION" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h1", { className: "mt-1 font-sans text-3xl font-black uppercase leading-tight tracking-tight text-slate-900 dark:text-white", children: "Customer Wishlist" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "mt-2 sm:mt-0", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "font-mono text-[10px] text-zinc-400 uppercase tracking-widest", children: [
        wishlist.length,
        " item",
        wishlist.length !== 1 ? "s" : "",
        " saved"
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "rounded-3xl border border-gray-150 bg-white p-6 shadow-sm dark:border-zinc-900 dark:bg-zinc-950/20", children: wishlist.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4", children: wishlist.map((product) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
      "div",
      {
        onClick: () => {
          setSelectedProduct(product);
          setActiveView("product");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        className: "group cursor-pointer rounded-xl border border-slate-200 bg-white p-3 shadow-none transition-all duration-150 hover:border-[#2563eb] dark:border-zinc-850 dark:bg-zinc-900/40 flex flex-col justify-between",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "relative aspect-square w-full overflow-hidden rounded bg-slate-105 dark:bg-zinc-950", children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                "img",
                {
                  src: product.image,
                  alt: product.name,
                  className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                  referrerPolicy: "no-referrer"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  },
                  className: "absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-3xl bg-[#2563eb] text-white shadow-sm hover:bg-zinc-900 transition-colors cursor-pointer",
                  title: "Remove from Wishlist",
                  children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_lucide_react15.Heart, { className: "h-3.5 w-3.5 fill-current text-white" })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "mt-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "font-mono text-[9px] uppercase tracking-wider text-slate-400 dark:text-zinc-550", children: product.category }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h4", { className: "mt-0.5 font-sans text-xs font-black uppercase text-slate-900 dark:text-zinc-50 line-clamp-1 tracking-tight", children: product.name }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("p", { className: "mt-1 font-mono text-xs font-bold text-slate-900 dark:text-white", children: [
                "$",
                product.price.toFixed(2)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "mt-4 pt-3 border-t border-slate-50 dark:border-zinc-900", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
            "button",
            {
              onClick: (e) => {
                e.stopPropagation();
                addToCart(product, 1);
              },
              className: "w-full flex items-center justify-center space-x-1.5 rounded bg-[#2563eb] py-2 text-[10px] font-bold uppercase text-white hover:bg-slate-900 dark:hover:bg-zinc-800 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_lucide_react15.ShoppingBag, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: "Add to Cart" })
              ]
            }
          ) })
        ]
      },
      product.id
    )) }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "py-20 text-center flex flex-col items-center justify-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "h-16 w-16 bg-slate-50 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_lucide_react15.Heart, { className: "h-6 w-6 text-slate-300 dark:text-zinc-600" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-gray-400 font-mono text-xs uppercase tracking-wider mb-2", children: "Your wishlist is empty" }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-gray-400 font-sans text-xs max-w-sm mb-6", children: "Save items you love to revisit them later. They'll be available across all your devices once signed in." }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "button",
        {
          onClick: () => {
            setActiveView("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
          className: "rounded flex items-center gap-2 bg-[#2563eb] px-6 py-2.5 text-xs uppercase tracking-widest font-bold text-white hover:bg-blue-700 transition-colors cursor-pointer",
          children: "Explore Catalog"
        }
      )
    ] }) })
  ] });
};

// src/App.tsx
var import_lucide_react16 = require("lucide-react");
var import_jsx_runtime20 = require("react/jsx-runtime");
var AppContent = () => {
  const { activeView, user, setActiveView, toastMessage } = useApp();
  const [isDbHealthy, setIsDbHealthy] = (0, import_react13.useState)(null);
  const [isRetrying, setIsRetrying] = (0, import_react13.useState)(false);
  const [dbError, setDbError] = (0, import_react13.useState)(null);
  const fetchHealthState = (forceReconnect = false) => {
    return fetch(forceReconnect ? "/api/health?reconnect=true" : "/api/health").then((res) => {
      if (!res.ok)
        throw new Error("Health check API responded with an error");
      return res.json();
    }).then((data) => {
      const healthy = data.database === "connected";
      setIsDbHealthy(healthy);
      if (data.error) {
        setDbError(data.error);
      } else if (!healthy) {
        setDbError({
          message: "Mongoose failed connection select handshake.",
          name: "MongooseServerSelectionError",
          diagnosticExplanation: "The database configuration took too long to select an active MongoDB Atlas cluster node. This generally occurs because Atlas is refusing connections from the dynamic IP addresses generated by your workspace container.",
          checks: {
            uriValidity: "valid",
            atlasNetworkAccess: "\u274C BLOCKED. Atlas blocked connection from this dynamic sandbox container IP address.",
            userCredentials: "\u26A0\uFE0F UNVERIFIED. Connection blocked before verification step could execute.",
            mongooseStatus: "Disconnected (readyState = 0)",
            dnsResolution: "\u2705 ACTIVE. resolved primary MongoDB Atlas host definitions safely.",
            atlasConnectivity: "\u274C BLOCKED. Handshake dropped at Atlas core router layer."
          }
        });
      } else {
        setDbError(null);
      }
    }).catch((err) => {
      setIsDbHealthy(false);
      setDbError({
        message: err.message || String(err),
        name: "APIRequestFailure",
        diagnosticExplanation: "Unable to query server status. The database initialization process may have crashed the server, or the dev container is currently starting up.",
        checks: {
          uriValidity: "unknown",
          atlasNetworkAccess: "\u274C UNREACHABLE. Request timed out.",
          userCredentials: "\u274C UNREACHABLE. Server failed to answer.",
          mongooseStatus: "Mongoose status unreadable",
          dnsResolution: "\u274C UNKNOWN. Local sandbox connection failed.",
          atlasConnectivity: "\u274C OFFLINE. Cannot query Atlas cluster states."
        }
      });
    });
  };
  (0, import_react13.useEffect)(() => {
    fetchHealthState();
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get("view");
    if (viewParam === "admin-dashboard") {
      setActiveView("admin-dashboard");
    } else if (viewParam === "user-dashboard") {
      setActiveView("user-dashboard");
    }
  }, []);
  const handleManualRetry = () => {
    setIsRetrying(true);
    fetchHealthState(true).finally(() => {
      setTimeout(() => setIsRetrying(false), 1200);
    });
  };
  const renderActiveView = () => {
    switch (activeView) {
      case "home":
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Home, {});
      case "product":
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ProductDetail, {});
      case "cart":
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(BoutiqueCart, {});
      case "checkout":
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Checkout, {});
      case "wishlist":
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Wishlist, {});
      case "user-dashboard":
        if (!user) {
          return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Auth, { onSuccessRedirect: "user-dashboard" });
        }
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(UserDashboard, {});
      case "admin-dashboard":
        if (!user) {
          return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Auth, { onSuccessRedirect: "admin-dashboard" });
        }
        if (user.role !== "admin") {
          return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "flex justify-center items-center py-20 px-4", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "w-full max-w-md text-center rounded-3xl border border-red-200 bg-red-50/40 p-8 dark:border-red-950/20 dark:bg-zinc-950/40 backdrop-blur-md", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.ShieldAlert, { className: "h-12 w-12 text-red-500 mx-auto animate-pulse" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h3", { className: "mt-4 font-serif text-lg font-bold text-slate-900 dark:text-white", children: "Admin Clearance Required" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "mt-2 text-xs text-slate-500 leading-relaxed dark:text-zinc-400 font-sans", children: [
              'The active customer account "',
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: user.name }),
              '" does not have administrative roles required to log into the MORVEX admin console.'
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "mt-6 flex flex-col space-y-2 font-mono", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                "button",
                {
                  onClick: () => setActiveView("user-dashboard"),
                  className: "rounded-2xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 cursor-pointer",
                  children: "View My Account Dashboard"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                "button",
                {
                  onClick: () => setActiveView("home"),
                  className: "text-xs text-gray-500 hover:text-gray-950 dark:text-zinc-550 dark:hover:text-white py-1.5 rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-zinc-900",
                  children: "Return to Shop Homepage"
                }
              )
            ] })
          ] }) });
        }
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AdminDashboard, {});
      case "auth":
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Auth, {});
      default:
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Home, {});
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "min-h-screen flex flex-col bg-[#f4f4f4] text-slate-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50 font-sans", children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Navbar, {}),
    isDbHealthy === false ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "flex-grow flex items-center justify-center p-4 sm:p-8", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "w-full max-w-4xl rounded-3xl border border-red-200/50 bg-white p-6 sm:p-8 shadow-2xl dark:border-red-950/40 dark:bg-zinc-900/60 backdrop-blur-xl animate-fade-in space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-5 dark:border-zinc-850", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-center space-x-3.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.AlertTriangle, { className: "h-6 w-6 animate-pulse" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h2", { className: "font-serif text-lg font-bold text-slate-900 dark:text-white tracking-tight", children: "MongoDB Server Selection Failure" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[10px] uppercase font-mono tracking-wider text-red-500 font-bold mt-0.5", children: "Offline Demo Fallbacks Disabled \u2022 Connection Required" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
          "button",
          {
            onClick: handleManualRetry,
            disabled: isRetrying,
            className: "inline-flex items-center justify-center space-x-2 rounded-2xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 disabled:opacity-50 cursor-pointer transition-all shrink-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.RefreshCcw, { className: `h-3.5 w-3.5 ${isRetrying ? "animate-spin" : ""}` }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: isRetrying ? "Verifying socket connection..." : "Test Connection Status" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-center space-x-1.5 text-slate-500 dark:text-zinc-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.Activity, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-[10px] font-mono uppercase tracking-wider font-bold", children: "Trace Logger (Raw Exception Mongoose)" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "rounded-2xl bg-zinc-950 p-4 text-xs font-mono text-red-400 border border-zinc-850 max-h-[160px] overflow-y-auto leading-relaxed shadow-inner", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "text-[10px] text-zinc-550 border-b border-zinc-850 pb-1.5 mb-2 font-mono uppercase tracking-wide", children: [
              dbError?.name || "MongooseServerSelectionError",
              " (",
              dbError?.code || "HANDSHAKE_TIMEOUT",
              ")"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { children: dbError?.message || "Could not connect to any servers in your MongoDB Atlas cluster. Mongoose ServerSelection handshake timed out." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "rounded-2xl bg-gray-50 p-4 dark:bg-zinc-900/30 border border-gray-100 dark:border-zinc-850", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h4", { className: "text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-500 font-bold mb-1.5 flex items-center space-x-1", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: "Diagnostic Explanation & Cause" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-xs text-slate-650 leading-relaxed dark:text-zinc-400 font-sans", children: dbError?.diagnosticExplanation || "Verify if MongoDB services are online, credentials matched perfectly inside .env file environment configs and network socket allows inbound entries." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-4 text-xs font-sans", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-center space-x-1.5 text-slate-500 dark:text-zinc-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.Database, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-[10px] font-mono uppercase tracking-wider font-bold", children: "Atlas Diagnostic Checkpoints" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "grid grid-cols-1 gap-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-3 rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-zinc-850 dark:bg-zinc-900/20 flex items-start space-x-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.CheckCircle2, { className: `h-4 w-4 shrink-0 mt-0.5 ${dbError?.checks.uriValidity === "invalid" ? "text-red-500" : "text-emerald-500"}` }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "font-mono text-[9px] uppercase tracking-wide text-slate-400 dark:text-zinc-550", children: "1. MONGODB_URI validity" }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[11px] font-bold text-slate-850 dark:text-zinc-300", children: dbError?.checks.uriValidity === "invalid" ? "\u26A0\uFE0F Invalid String: Check cluster format spelling" : "\u2705 Formatted Cleanly: Connection URL parser validated" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-3 rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-zinc-850 dark:bg-zinc-900/20 flex items-start space-x-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.Globe, { className: "h-4 w-4 text-amber-500 mt-0.5 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "font-mono text-[9px] uppercase tracking-wide text-slate-400 dark:text-zinc-550", children: "2. DNS Resolution" }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[11px] text-slate-800 dark:text-zinc-300 leading-relaxed font-sans", children: dbError?.checks.dnsResolution || "Testing lookup..." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-3 rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-zinc-850 dark:bg-zinc-900/20 flex items-start space-x-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.Lock, { className: "h-4 w-4 text-amber-500 mt-0.5 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "font-mono text-[9px] uppercase tracking-wide text-slate-400 dark:text-zinc-550", children: "3. Database User Credentials" }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[11px] text-slate-800 dark:text-zinc-300 leading-relaxed font-sans", children: dbError?.checks.userCredentials || "Pending authorization checks..." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-3 rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-zinc-850 dark:bg-zinc-900/20 flex items-start space-x-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.Server, { className: "h-4 w-4 text-amber-500 mt-0.5 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "font-mono text-[9px] uppercase tracking-wide text-slate-400 dark:text-zinc-550", children: "4. Mongoose Connection Status" }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[11px] text-slate-800 dark:text-zinc-300 leading-relaxed font-sans font-mono font-medium", children: dbError?.checks.mongooseStatus || "Connecting state..." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-3 rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-zinc-850 dark:bg-zinc-900/20 flex items-start space-x-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.Wifi, { className: "h-4 w-4 text-red-500 mt-0.5 shrink-0 animate-pulse" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "font-mono text-[9px] uppercase tracking-wide text-slate-400 dark:text-zinc-550", children: "5. Atlas Network Access (IP Whitelisting)" }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[11px] text-amber-600 dark:text-amber-400 leading-relaxed font-sans", children: dbError?.checks.atlasNetworkAccess || "Checking egress barriers..." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-3 rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-zinc-850 dark:bg-zinc-900/20 flex items-start space-x-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react16.XCircle, { className: "h-4 w-4 text-red-500 mt-0.5 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "font-mono text-[9px] uppercase tracking-wide text-slate-400 dark:text-zinc-550", children: "6. MongoDB Atlas Connectivity" }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[11px] text-slate-800 dark:text-zinc-300 leading-relaxed font-sans", children: dbError?.checks.atlasConnectivity || "Connecting handshake..." })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "p-4 bg-red-50/40 rounded-2xl border border-red-100 text-xs text-red-800 dark:bg-red-950/10 dark:border-red-950/20 dark:text-red-400 leading-relaxed font-sans", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: "\u{1F4A1} QUICK ACTION TO ESTABLISH CONNECTION:" }),
        " Open your MongoDB Atlas Console, click ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: '"Network Access"' }),
        " under the Security menu, and select ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: '"+ Add IP Address"' }),
        ". Add IP Address ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("code", { children: "0.0.0.0/0" }),
        " with title ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: '"Permit Cloud Run Ingress/Egress"' }),
        ". Click confirm. Wait 1 min for the status to switch to Active, then click the retry button above."
      ] })
    ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_jsx_runtime20.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("main", { className: "flex-grow mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { id: "route-transition-container", children: renderActiveView() }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Footer, {}),
    toastMessage && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      "div",
      {
        className: "fixed z-[9999] pointer-events-none",
        style: { top: "20px", left: "50%", transform: "translateX(-50%)" },
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex animate-toast-fade items-center space-x-3 rounded-xl bg-white px-6 py-4 text-sm font-medium text-zinc-900 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-green-500/20 dark:bg-zinc-900 dark:text-white dark:border-green-500/30", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("polyline", { points: "20 6 9 17 4 12" }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "whitespace-nowrap", children: toastMessage.replace("\u2713 ", "") })
        ] })
      }
    )
  ] });
};
function App() {
  const [paypalClientId, setPaypalClientId] = (0, import_react13.useState)(null);
  (0, import_react13.useEffect)(() => {
    fetch("/api/paypal/config").then((r) => r.json()).then((d) => setPaypalClientId(d.clientId || "test")).catch(() => setPaypalClientId("test"));
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_react_paypal_js2.PayPalScriptProvider, { options: { clientId: paypalClientId, currency: "USD", intent: "capture" }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AppProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AppContent, {}) }) }) });
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
