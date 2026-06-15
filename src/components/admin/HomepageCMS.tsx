import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, Plus, Trash2, GripVertical, Image as ImageIcon, Layout, MoveUp, MoveDown } from 'lucide-react';

export const HomepageCMS: React.FC = () => {
  const { token, refreshCatalog, products } = useApp();
  
  const [activeSubTab, setActiveSubTab] = useState<'sections' | 'banners' | 'categories' | 'placement'>('sections');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  
  const [config, setConfig] = useState<any>({
    heroSlides: [],
    promoCards: [],
    featuredBanners: [],
    megaDeals: [],
    categorySections: []
  });
  
  const displayLocationOptions = [
    "Electronics", "Today's Deals", "Best Sellers", "Recommended",
    "New Arrivals", "Featured Products", "Homepage Hero", "Promo Banner",
    "Sports Picks", "Gym Picks", "Medical Picks", "Home Picks"
  ];
  
  useEffect(() => {
    fetchStorefrontConfig();
  }, [token]);

  const fetchStorefrontConfig = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/storefront', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (data.success && data.config) {
        setConfig(data.config);
      }
      
      const catRes = await fetch('/api/categories');
      const catData = await catRes.json();
      if (catData.success) {
        setCategories(catData.categories || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const updateCategoryConfig = async (categoryId: string, updates: any) => {
    try {
      const res = await fetch(`/api/categories/${categoryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        setCategories(prev => prev.map(c => c._id === categoryId ? { ...c, ...updates } : c));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveConfig = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/storefront', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(config)
      });
      const data = await res.json();
      if (data.success) {
        alert('Config saved successfully!');
      }
    } catch (e) {
      console.error(e);
      alert('Error saving configuration');
    } finally {
      setSaving(false);
    }
  };

  const handleAddHeroSlide = () => {
    setConfig({
      ...config,
      heroSlides: [...config.heroSlides, { id: Date.now().toString(), title: 'New Slide', subtitle: '', image: '', link: '' }]
    });
  };

  const updateProductPlacement = async (productId: string, locations: string[]) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ displayLocations: locations })
      });
      if (res.ok) {
        if (refreshCatalog) await refreshCatalog();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading Content Management System...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-serif dark:text-white">Storefront CMS</h2>
        <button 
          onClick={handleSaveConfig}
          disabled={saving}
          className="flex items-center gap-2 bg-zinc-950 text-white px-4 py-2 rounded-lg hover:bg-zinc-800 transition disabled:opacity-50 dark:bg-white dark:text-zinc-950"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Configuration'}
        </button>
      </div>
      
      {/* CMS Sub Navigation */}
      <div className="flex border-b border-gray-200 dark:border-zinc-800">
        {[
          { id: 'sections', label: 'Homepage Sections' },
          { id: 'banners', label: 'Banner Manager' },
          { id: 'categories', label: 'Category Settings' },
          { id: 'placement', label: 'Product Placement' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition ${
              activeSubTab === tab.id 
                ? 'border-zinc-950 text-zinc-950 dark:border-white dark:text-white' 
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* TABS CONTENT */}
      <div className="mt-6">
        
        {/* HOMEPAGE SECTIONS */}
        {activeSubTab === 'sections' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 dark:text-white">Homepage Sections Configuration</h3>
              <p className="text-sm text-gray-500 mb-6 dark:text-zinc-400">Manage the visibility and product limits for the main collections shown on the homepage.</p>
              
              <div className="space-y-4">
                {[
                  { id: 'todayDeals', label: "Today's Deals" },
                  { id: 'bestSellers', label: "Best Sellers" },
                  { id: 'recommended', label: "Recommended" },
                  { id: 'newArrivals', label: "New Arrivals" },
                  { id: 'featuredProducts', label: "Featured Products" },
                  { id: 'trendingProducts', label: "Trending Products" }
                ].map(section => {
                  const sectionConfig = config.settings?.sections?.[section.id] || { enabled: true, limit: 12, mode: 'auto' };
                  
                  return (
                    <div key={section.id} className="grid grid-cols-12 gap-4 items-center bg-gray-50 dark:bg-zinc-800/50 p-4 rounded border border-gray-100 dark:border-zinc-800">
                      <div className="col-span-3">
                        <input 
                          type="text"
                          value={sectionConfig.title || section.label}
                          onChange={e => {
                            const newSections = { ...(config.settings?.sections || {}) };
                            newSections[section.id] = { ...sectionConfig, title: e.target.value };
                            setConfig({...config, settings: {...config.settings, sections: newSections}});
                          }}
                          className="font-semibold w-full bg-transparent border-b border-dashed border-gray-300 dark:border-zinc-700 text-gray-800 dark:text-white pb-1 focus:outline-none"
                        />
                      </div>
                      
                      <div className="col-span-3 flex items-center gap-2">
                        <label className="text-sm text-gray-500 dark:text-zinc-400">Enabled:</label>
                        <input 
                          type="checkbox"
                          checked={sectionConfig.enabled !== false}
                          onChange={e => {
                            const newSections = { ...(config.settings?.sections || {}) };
                            newSections[section.id] = { ...sectionConfig, enabled: e.target.checked };
                            setConfig({...config, settings: {...config.settings, sections: newSections}});
                          }}
                          className="h-4 w-4 bg-white dark:bg-zinc-900"
                        />
                      </div>
                      
                      <div className="col-span-3 flex items-center gap-2">
                        <label className="text-sm text-gray-500 dark:text-zinc-400">Limit:</label>
                        <input 
                          type="number"
                          value={sectionConfig.limit}
                          onChange={e => {
                            const newSections = { ...(config.settings?.sections || {}) };
                            newSections[section.id] = { ...sectionConfig, limit: Number(e.target.value) };
                            setConfig({...config, settings: {...config.settings, sections: newSections}});
                          }}
                          className="w-16 p-1 text-sm border rounded bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
                        />
                      </div>
                      
                      <div className="col-span-3 flex items-center gap-2">
                        <label className="text-sm text-gray-500 dark:text-zinc-400">Mode:</label>
                        <select 
                          value={sectionConfig.mode || 'auto'}
                          onChange={e => {
                            const newSections = { ...(config.settings?.sections || {}) };
                            newSections[section.id] = { ...sectionConfig, mode: e.target.value };
                            setConfig({...config, settings: {...config.settings, sections: newSections}});
                          }}
                          className="text-sm border rounded p-1 bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
                        >
                          <option value="auto">Auto-Fill</option>
                          <option value="manual">Manual Only</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* BANNER MANAGER */}
        {activeSubTab === 'banners' && (
          <div className="space-y-6">
            
            {/* HERO SLIDER */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg dark:text-white">Hero Slider Management</h3>
                <button onClick={handleAddHeroSlide} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded hover:bg-blue-100 flex items-center gap-1 dark:bg-zinc-800 dark:text-blue-400"><Plus className="h-3 w-3"/> Add Slide</button>
              </div>
              
              <div className="space-y-3">
                {config.heroSlides.map((slide: any, idx: number) => (
                  <div key={slide.id || idx} className="grid grid-cols-12 gap-3 items-center bg-gray-50 dark:bg-zinc-800/50 p-3 rounded border border-gray-100 dark:border-zinc-800">
                    <div className="col-span-1 flex justify-center text-gray-400"><GripVertical className="h-5 w-5"/></div>
                    <div className="col-span-3">
                      <input type="text" placeholder="Title" value={slide.title} onChange={e => {
                        const newSlides = [...config.heroSlides];
                        newSlides[idx].title = e.target.value;
                        setConfig({...config, heroSlides: newSlides});
                      }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                    </div>
                    <div className="col-span-3">
                      <input type="text" placeholder="Subtitle" value={slide.subtitle} onChange={e => {
                        const newSlides = [...config.heroSlides];
                        newSlides[idx].subtitle = e.target.value;
                        setConfig({...config, heroSlides: newSlides});
                      }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                    </div>
                    <div className="col-span-4">
                      <input type="text" placeholder="Image URL" value={slide.image} onChange={e => {
                        const newSlides = [...config.heroSlides];
                        newSlides[idx].image = e.target.value;
                        setConfig({...config, heroSlides: newSlides});
                      }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button onClick={() => {
                        const newSlides = [...config.heroSlides];
                        newSlides.splice(idx, 1);
                        setConfig({...config, heroSlides: newSlides});
                      }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="h-4 w-4"/></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECONDARY ROTATING BANNERS */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg dark:text-white">Secondary Carousel Banners</h3>
              </div>
              <p className="text-sm text-gray-500 mb-4 dark:text-zinc-400">Configure secondary promotion banners.</p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">Banner Group 1</h4>
                  <div className="space-y-2">
                    {(config.settings?.rotatingBanners1 || []).map((slide: any, idx: number) => (
                      <div key={idx} className="grid grid-cols-12 gap-3 items-center bg-gray-50 dark:bg-zinc-800/50 p-3 rounded border border-gray-100 dark:border-zinc-800">
                        <div className="col-span-3">
                          <input type="text" placeholder="Title" value={slide.title} onChange={e => {
                            const newSlides = [...(config.settings?.rotatingBanners1 || [])];
                            newSlides[idx].title = e.target.value;
                            setConfig({...config, settings: {...config.settings, rotatingBanners1: newSlides}});
                          }} className="w-full text-sm p-2 rounded border border-gray-200 bg-white dark:bg-zinc-900 dark:text-white dark:border-zinc-700"/>
                        </div>
                        <div className="col-span-8">
                          <input type="text" placeholder="Image URL" value={slide.image} onChange={e => {
                            const newSlides = [...(config.settings?.rotatingBanners1 || [])];
                            newSlides[idx].image = e.target.value;
                            setConfig({...config, settings: {...config.settings, rotatingBanners1: newSlides}});
                          }} className="w-full text-sm p-2 rounded border border-gray-200 bg-white dark:bg-zinc-900 dark:text-white dark:border-zinc-700"/>
                        </div>
                        <div className="col-span-1 flex justify-end">
                          <button onClick={() => {
                            const newSlides = [...(config.settings?.rotatingBanners1 || [])];
                            newSlides.splice(idx, 1);
                            setConfig({...config, settings: {...config.settings, rotatingBanners1: newSlides}});
                          }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="h-4 w-4"/></button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => {
                      const current = config.settings?.rotatingBanners1 || [];
                      setConfig({...config, settings: {...config.settings, rotatingBanners1: [...current, { title: 'New Banner', image: '' }]}});
                    }} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded dark:bg-zinc-800 dark:text-blue-400 mt-2">Add Banner Group 1</button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">Banner Group 2</h4>
                  <div className="space-y-2">
                    {(config.settings?.rotatingBanners2 || []).map((slide: any, idx: number) => (
                      <div key={idx} className="grid grid-cols-12 gap-3 items-center bg-gray-50 dark:bg-zinc-800/50 p-3 rounded border border-gray-100 dark:border-zinc-800">
                        <div className="col-span-3">
                          <input type="text" placeholder="Title" value={slide.title} onChange={e => {
                            const newSlides = [...(config.settings?.rotatingBanners2 || [])];
                            newSlides[idx].title = e.target.value;
                            setConfig({...config, settings: {...config.settings, rotatingBanners2: newSlides}});
                          }} className="w-full text-sm p-2 rounded border border-gray-200 bg-white dark:bg-zinc-900 dark:text-white dark:border-zinc-700"/>
                        </div>
                        <div className="col-span-8">
                          <input type="text" placeholder="Image URL" value={slide.image} onChange={e => {
                            const newSlides = [...(config.settings?.rotatingBanners2 || [])];
                            newSlides[idx].image = e.target.value;
                            setConfig({...config, settings: {...config.settings, rotatingBanners2: newSlides}});
                          }} className="w-full text-sm p-2 rounded border border-gray-200 bg-white dark:bg-zinc-900 dark:text-white dark:border-zinc-700"/>
                        </div>
                        <div className="col-span-1 flex justify-end">
                          <button onClick={() => {
                            const newSlides = [...(config.settings?.rotatingBanners2 || [])];
                            newSlides.splice(idx, 1);
                            setConfig({...config, settings: {...config.settings, rotatingBanners2: newSlides}});
                          }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="h-4 w-4"/></button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => {
                      const current = config.settings?.rotatingBanners2 || [];
                      setConfig({...config, settings: {...config.settings, rotatingBanners2: [...current, { title: 'New Banner', image: '' }]}});
                    }} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded dark:bg-zinc-800 dark:text-blue-400 mt-2">Add Banner Group 2</button>
                  </div>
                </div>

              </div>
            </div>

            {/* PROMO CARDS */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg dark:text-white">Promo Cards (Grid of 4)</h3>
              </div>
              <p className="text-sm text-gray-500 mb-4 dark:text-zinc-400">Fixed 4-card grid typically displaying categorical gateways.</p>
              
              <div className="grid grid-cols-2 gap-4">
                {[0, 1, 2, 3].map((idx) => {
                  const card = config.promoCards?.[idx] || { title: '', badge: '', image: '', link: '' };
                  return (
                    <div key={idx} className="bg-gray-50 dark:bg-zinc-800/50 p-4 rounded border border-gray-100 dark:border-zinc-800 space-y-3">
                      <span className="text-xs font-semibold text-gray-400 uppercase font-mono">Card {idx + 1}</span>
                      <input type="text" placeholder="Title" value={card.title} onChange={e => {
                        const newCards = [...(config.promoCards || Array(4).fill({}))];
                        newCards[idx] = { ...newCards[idx], title: e.target.value };
                        setConfig({...config, promoCards: newCards});
                      }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                      <input type="text" placeholder="Badge (optional)" value={card.badge || ''} onChange={e => {
                        const newCards = [...(config.promoCards || Array(4).fill({}))];
                        newCards[idx] = { ...newCards[idx], badge: e.target.value };
                        setConfig({...config, promoCards: newCards});
                      }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                      <input type="text" placeholder="Image URL" value={card.image} onChange={e => {
                        const newCards = [...(config.promoCards || Array(4).fill({}))];
                        newCards[idx] = { ...newCards[idx], image: e.target.value };
                        setConfig({...config, promoCards: newCards});
                      }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MEGA DEALS & IN FOCUS BANNERS */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg dark:text-white">Mega Deals (Grid of 4)</h3>
                </div>
                <div className="space-y-4">
                  {[0, 1, 2, 3].map((idx) => {
                    const deal = config.megaDeals?.[idx] || { title: '', image: '' };
                    return (
                      <div key={idx} className="bg-gray-50 dark:bg-zinc-800/50 p-3 rounded border border-gray-100 dark:border-zinc-800 space-y-2">
                        <span className="text-xs font-semibold text-gray-400 uppercase font-mono block">Deal {idx + 1}</span>
                        <input type="text" placeholder="Title" value={deal.title} onChange={e => {
                          const newDeals = [...(config.megaDeals || Array(4).fill({}))];
                          newDeals[idx] = { ...newDeals[idx], title: e.target.value };
                          setConfig({...config, megaDeals: newDeals});
                        }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                        <input type="text" placeholder="Image URL" value={deal.image} onChange={e => {
                          const newDeals = [...(config.megaDeals || Array(4).fill({}))];
                          newDeals[idx] = { ...newDeals[idx], image: e.target.value };
                          setConfig({...config, megaDeals: newDeals});
                        }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg dark:text-white">In Focus Banners (List of 3)</h3>
                </div>
                <div className="space-y-4">
                  {[0, 1, 2].map((idx) => {
                    const banner = config.featuredBanners?.[idx] || { title: '', image: '' };
                    return (
                      <div key={idx} className="bg-gray-50 dark:bg-zinc-800/50 p-3 rounded border border-gray-100 dark:border-zinc-800 space-y-2">
                        <span className="text-xs font-semibold text-gray-400 uppercase font-mono block">Banner {idx + 1}</span>
                        <input type="text" placeholder="Title" value={banner.title} onChange={e => {
                          const newBanners = [...(config.featuredBanners || Array(3).fill({}))];
                          newBanners[idx] = { ...newBanners[idx], title: e.target.value };
                          setConfig({...config, featuredBanners: newBanners});
                        }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                        <input type="text" placeholder="Image URL" value={banner.image} onChange={e => {
                          const newBanners = [...(config.featuredBanners || Array(3).fill({}))];
                          newBanners[idx] = { ...newBanners[idx], image: e.target.value };
                          setConfig({...config, featuredBanners: newBanners});
                        }} className="w-full text-sm p-2 rounded border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:text-white"/>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
          </div>
        )}

        {/* CATEGORY SECTION MANAGER */}
        {activeSubTab === 'categories' && (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-lg dark:text-white">Storefront Category Settings</h3>
            </div>
            <p className="text-sm text-gray-500 mb-6 dark:text-zinc-400">Configure visual appearances and product density limitations for automatically generated category pages.</p>
            
            <div className="space-y-4">
               {categories.map((cat: any) => (
                 <div key={cat._id} className="grid grid-cols-12 gap-4 items-start bg-gray-50 dark:bg-zinc-800/50 p-4 rounded border border-gray-100 dark:border-zinc-800">
                   <div className="col-span-3">
                     <span className="font-bold text-gray-800 dark:text-white block">{cat.name}</span>
                     <span className="text-[10px] uppercase text-gray-400 font-mono mt-1 block">ID: {cat._id}</span>
                   </div>

                   <div className="col-span-4 space-y-3">
                     <div>
                       <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Banner Image URL</label>
                       <input 
                         type="text"
                         value={cat.bannerImage || ''}
                         onChange={(e) => updateCategoryConfig(cat._id, { bannerImage: e.target.value })}
                         className="w-full text-xs p-1.5 border rounded bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
                         placeholder="https://..."
                       />
                     </div>
                     <div>
                       <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Banner Link URI</label>
                       <input 
                         type="text"
                         value={cat.bannerLink || ''}
                         onChange={(e) => updateCategoryConfig(cat._id, { bannerLink: e.target.value })}
                         className="w-full text-xs p-1.5 border rounded bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
                         placeholder="/category/..."
                       />
                     </div>
                   </div>

                   <div className="col-span-3 space-y-3">
                     <div>
                       <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Row Limit</label>
                       <input 
                         type="number"
                         value={cat.productLimit || 20}
                         onChange={(e) => updateCategoryConfig(cat._id, { productLimit: Number(e.target.value) })}
                         className="w-full text-xs p-1.5 border rounded bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
                       />
                     </div>
                     <div>
                       <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Sort Mode</label>
                       <select 
                         value={cat.sortMode || 'auto_newest'}
                         onChange={(e) => updateCategoryConfig(cat._id, { sortMode: e.target.value })}
                         className="w-full text-xs p-1.5 border rounded bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
                       >
                         <option value="auto_newest">Newest First</option>
                         <option value="auto_bestseller">Best Sellers First</option>
                         <option value="auto_price_low_high">Price: Low to High</option>
                         <option value="auto_price_high_low">Price: High to Low</option>
                         <option value="manual">Manual Merchandising</option>
                       </select>
                     </div>
                   </div>

                   <div className="col-span-2 flex items-center justify-end">
                     <label className="flex items-center gap-2 cursor-pointer">
                       <span className="text-xs font-semibold text-gray-600 dark:text-zinc-300">Visible</span>
                       <input 
                         type="checkbox"
                         checked={cat.isVisible !== false}
                         onChange={(e) => updateCategoryConfig(cat._id, { isVisible: e.target.checked })}
                         className="h-4 w-4"
                       />
                     </label>
                   </div>
                 </div>
               ))}
               {categories.length === 0 && (
                 <div className="text-center p-8 bg-gray-50 dark:bg-zinc-800/50 rounded text-gray-500 border border-dashed border-gray-300 dark:border-zinc-700">
                   No categories found. Create categories first.
                 </div>
               )}
            </div>
          </div>
        )}
        {activeSubTab === 'placement' && (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg dark:text-white">Product Collection Assigner</h3>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                 <thead className="bg-gray-50 dark:bg-zinc-800 text-gray-500 uppercase text-xs">
                   <tr>
                     <th className="px-4 py-3 rounded-tl">Product</th>
                     <th className="px-4 py-3">Category</th>
                     <th className="px-4 py-3">Display Locations (Smart Collections)</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                    {(products || []).slice(0, 50).map((prod: any) => (
                      <tr key={prod.id || prod._id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                        <td className="px-4 py-3 flex items-center gap-3">
                           <img src={prod.image} alt="" className="w-10 h-10 object-cover rounded bg-gray-100" />
                           <span className="font-medium truncate max-w-[200px] dark:text-white" title={prod.name}>{prod.name}</span>
                        </td>
                        <td className="px-4 py-3 text-gray-500">{prod.category}</td>
                        <td className="px-4 py-3">
                           <div className="flex flex-wrap gap-1">
                             {displayLocationOptions.map(loc => {
                               const selected = prod.displayLocations?.includes(loc);
                               return (
                                 <button 
                                   key={loc}
                                   onClick={() => {
                                      const newLocations = selected 
                                        ? (prod.displayLocations || []).filter((l:string) => l !== loc)
                                        : [...(prod.displayLocations || []), loc];
                                      
                                      // Optimistically update local array for instant response!
                                      prod.displayLocations = newLocations;
                                      // Force re-render of this specific element by changing object ref is omitted here but it'll update if we just call the API and refresh
                                      updateProductPlacement(prod.id || prod._id, newLocations);
                                   }}
                                   className={`px-2 py-0.5 text-[10px] rounded-full border border-gray-200 transition ${selected ? 'bg-blue-600 text-white border-blue-600 font-bold' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-zinc-800 dark:border-zinc-700'}`}
                                 >
                                   {loc}
                                 </button>
                               )
                             })}
                           </div>
                        </td>
                      </tr>
                    ))}
                 </tbody>
               </table>
               <div className="text-center p-4 text-xs text-gray-400">Showing up to 50 products for placement... Use global search above to find specific items.</div>
             </div>
          </div>
        )}

      </div>
    </div>
  );
};
