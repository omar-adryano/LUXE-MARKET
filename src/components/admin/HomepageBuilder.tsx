import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, Plus, GripVertical, Settings, Eye, EyeOff, LayoutTemplate, Copy, Trash2, CheckCircle2, Monitor, Smartphone, ZoomIn, ZoomOut, RefreshCcw } from 'lucide-react';

const DEFAULT_LAYOUT = [
  { id: 'hero', type: 'HeroSlider', label: 'Hero Slider', enabled: true },
  { id: 'promoCards', type: 'PromoCards', label: 'Promo Cards', enabled: true },
  { id: 'categoriesNav', type: 'CategoriesNav', label: 'Category Navigation', enabled: true },
  { id: 'todayDeals', type: 'ProductSlider', collection: "Today's Deals", title: "Today's Deals", subtitle: "", label: "Today's Deals", enabled: true, limit: 16, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'megaDeals', type: 'MegaDeals', label: 'Mega Deals Grid', enabled: true },
  { id: 'featuredBanners', type: 'FeaturedBanners', label: 'In Focus Banners', enabled: true },
  { id: 'rotatingBanners1', type: 'RotatingBanners', layoutId:'rotatingBanners1', label: 'Promotional Banner 1', enabled: true },
  { id: 'categoryBlocks', type: 'DynamicCategories', label: 'Category Rows', enabled: true, limit: 20 },
  { id: 'brandStores', type: 'BrandStores', label: 'Brand Stores', enabled: true },
  { id: 'rotatingBanners2', type: 'RotatingBanners', layoutId:'rotatingBanners2', label: 'Promotional Banner 2', enabled: true },
  { id: 'recommended', type: 'ProductSlider', collection: "Recommended", title: "Recommended For You", subtitle: "", label: 'Recommended For You', enabled: true, limit: 12, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'trendingProducts', type: 'ProductSlider', collection: "Trending Products", title: "Trending Products", subtitle: "", label: 'Trending Products', enabled: true, limit: 12, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'featuredProducts', type: 'ProductSlider', collection: "Featured Products", title: "Featured Products", subtitle: "", label: 'Featured Products', enabled: true, limit: 12, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'bestSellers', type: 'ProductSlider', collection: "Best Sellers", title: "Best Sellers", subtitle: "", label: 'Best Sellers', enabled: true, limit: 24, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 },
  { id: 'newArrivals', type: 'ProductSlider', collection: "New Arrivals", title: "New Arrivals", subtitle: "", label: 'New Arrivals', enabled: true, limit: 24, bg: 'white', spacingTop: 'normal', spacingBottom: 'normal', mobileColumns: 2, desktopColumns: 4 }
];

export const HomepageBuilder: React.FC = () => {
  const { token } = useApp();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [config, setConfig] = useState<any>(null);
  
  const [layout, setLayout] = useState<any[]>([]);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  // Drag and Drop State
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  // Preview State
  const [previewMode, setPreviewMode] = useState<'draft' | 'published'>('draft');
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    fetchStorefrontConfig();
  }, [token]);

  const fetchStorefrontConfig = async () => {
    try {
      setLoading(true);
      console.log('[Builder Diagnostic] Starting layout loading from server...');
      const res = await fetch('/api/admin/storefront', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success && data.config) {
        setConfig(data.config);
        console.log('[Builder Diagnostic] Layout loaded successfully.', data.config.settings);
        // Load draft layout if exists, else load published layout, else DEFAULT_LAYOUT
        const activeLayout = data.config.settings?.draftLayout?.length ? data.config.settings.draftLayout : (data.config.settings?.layout?.length ? data.config.settings.layout : DEFAULT_LAYOUT);
        setLayout(activeLayout);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const saveConfigState = async (updates: any, isPublish: boolean) => {
    try {
      if (isPublish) {
        console.log('[Builder Diagnostic] Initiating publish synchronization...');
        setPublishing(true);
      } else {
        console.log('[Builder Diagnostic] Initiating draft synchronization...');
        setSaving(true);
      }

      const res = await fetch('/api/admin/storefront', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      if (data.success) {
        setConfig(data.config);
        console.log('[Builder Diagnostic] Publish or Draft synchronization completed successfully.');
      }
    } catch (e) {
      console.error('[Builder Diagnostic] Synchronization error:', e);
      alert('Error updating config');
    } finally {
      setPublishing(false);
      setSaving(false);
    }
  };

  const handleSaveDraft = async () => {
    const newConfig = { ...config, settings: { ...config.settings, draftLayout: layout } };
    await saveConfigState(newConfig, false);
  };

  const handlePublish = async () => {
    const newConfig = { ...config, settings: { ...config.settings, draftLayout: layout, layout: layout } };
    await saveConfigState(newConfig, true);
    alert('Layout published successfully! The homepage is now updated.');
  };

  const syncPreview = (newLayout: any[], mode: 'draft' | 'published' = previewMode) => {
    setLayout([...newLayout]);
    
    if (iframeRef.current && iframeRef.current.contentWindow) {
      console.log('[Builder Diagnostic] Syncing preview panel. Mode:', mode, 'Layout blocks:', newLayout.length);
      const layoutToRender = mode === 'draft' ? newLayout : (config?.settings?.layout || DEFAULT_LAYOUT);
      
      iframeRef.current.contentWindow.postMessage({
        type: 'UPDATE_CMS_CONFIG',
        settings: {
          ...config?.settings,
          layout: layoutToRender, // Pass the active layout straight over
          draftLayout: layoutToRender // Treat draft as active in preview to override everything
        }
      }, '*');
    }
  };

  // Listen for PREVIEW_READY to seed the initial layout
  useEffect(() => {
    if (iframeRef.current) {
        console.log('[IFRAME_SRC]', iframeRef.current.src);
    }
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === 'PREVIEW_READY') {
        console.log('[Builder] Received PREVIEW_READY, sending current layout.');
        syncPreview(layout, previewMode);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [layout, previewMode, config]);

  // Sync when preview mode changes
  useEffect(() => {
    syncPreview(layout, previewMode);
  }, [previewMode]);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIdx(index);
    e.dataTransfer.effectAllowed = 'move';
    e.currentTarget.classList.add('opacity-50');
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === index) return;
    
    const newLayout = [...layout];
    const draggedItem = newLayout[draggedIdx];
    
    // Remove element
    newLayout.splice(draggedIdx, 1);
    // Insert at new index
    newLayout.splice(index, 0, draggedItem);
    
    setDraggedIdx(index);
    syncPreview(newLayout);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedIdx(null);
    e.currentTarget.classList.remove('opacity-50');
  };

  const toggleVisibility = (idx: number) => {
    const newLayout = [...layout];
    newLayout[idx].enabled = !newLayout[idx].enabled;
    syncPreview(newLayout);
  };

  const duplicateSection = (idx: number) => {
    const newLayout = [...layout];
    const itemToDuplicate = { ...newLayout[idx] };
    itemToDuplicate.id = itemToDuplicate.id + '_' + Date.now();
    itemToDuplicate.label = itemToDuplicate.label + ' (Copy)';
    if (itemToDuplicate.title) itemToDuplicate.title += ' (Copy)';
    
    newLayout.splice(idx + 1, 0, itemToDuplicate);
    syncPreview(newLayout);
  };

  const deleteSection = (idx: number) => {
    if (window.confirm("Are you sure you want to delete this section?")) {
      const newLayout = [...layout];
      const deletedId = newLayout[idx].id;
      newLayout.splice(idx, 1);
      if (selectedBlockId === deletedId) {
        setSelectedBlockId(null);
      }
      syncPreview(newLayout);
    }
  };

  const updateBlockSetting = (id: string, field: string, value: any) => {
    const newLayout = layout.map(b => b.id === id ? { ...b, [field]: value } : b);
    syncPreview(newLayout);
  };

  const selectedBlock = layout.find(b => b.id === selectedBlockId);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading Homepage Builder...</div>;
  }

  return (
    <div className="flex h-[calc(100vh-80px)] -m-4 sm:-m-6 bg-gray-100 dark:bg-zinc-950">
      {/* LEFT: Builder Panel */}
      <div className="w-[400px] flex-shrink-0 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 flex flex-col h-full z-10 shadow-xl overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-zinc-800 flex justify-between items-center bg-gray-50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="h-5 w-5 text-blue-600" />
            <h2 className="font-bold text-gray-900 dark:text-white">Storefront Layout</h2>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleSaveDraft}
              disabled={saving || publishing}
              className="bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-zinc-300 dark:hover:bg-zinc-700 transition"
            >
              {saving ? 'Saving...' : 'Save Draft'}
            </button>
            <button 
              onClick={handlePublish}
              disabled={saving || publishing}
              className="bg-black text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-700 transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              {publishing ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {layout.map((block, idx) => (
            <div 
              key={block.id}
              draggable
              onDragStart={(e) => handleDragStart(e, idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDragEnd={handleDragEnd}
              className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-grab active:cursor-grabbing ${
                selectedBlockId === block.id 
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-gray-300 dark:hover:border-zinc-700'
              } ${!block.enabled && 'opacity-60 grayscale'}`}
              onClick={() => setSelectedBlockId(block.id)}
            >
              <div className="flex items-center gap-3">
                <GripVertical className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{block.label || block.type}</div>
                  <div className="text-[10px] uppercase font-mono text-gray-400">{block.type}</div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); duplicateSection(idx); }}
                  className={`p-1.5 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 transition text-gray-400`}
                  title="Duplicate Section"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteSection(idx); }}
                  className={`p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition text-red-400 hover:text-red-500`}
                  title="Delete Section"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <div className="w-px h-4 bg-gray-200 dark:bg-zinc-700 mx-1"></div>
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleVisibility(idx); }}
                  className={`p-1.5 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 transition ${block.enabled ? 'text-blue-600' : 'text-gray-400'}`}
                  title="Toggle Visibility"
                >
                  {block.enabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
                <Settings className={`h-4 w-4 ml-1 ${selectedBlockId === block.id ? 'text-blue-500' : 'text-gray-300'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MIDDLE: Block Settings (if selected) */}
      {selectedBlock && (
        <div className="w-[350px] flex-shrink-0 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 flex flex-col h-full overflow-y-auto">
          <div className="p-4 border-b border-gray-200 dark:border-zinc-800 flex justify-between items-center sticky top-0 bg-white dark:bg-zinc-900 z-10">
            <h3 className="font-bold text-gray-900 dark:text-white">Section Settings</h3>
            <button onClick={() => setSelectedBlockId(null)} className="text-xs font-semibold text-gray-500">Close</button>
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              {['title', 'subtitle', 'label', 'bg', 'spacingTop', 'spacingBottom', 'limit', 'columns', 'desktopColumns', 'mobileColumns'].map(field => {
                // Determine if this block has this field
                if (!selectedBlock.hasOwnProperty(field) && !['title', 'subtitle', 'bg', 'spacingTop', 'spacingBottom'].includes(field)) return null;

                if (field === 'bg') {
                  return (
                    <div key={field}>
                      <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Background Style</label>
                      <select 
                        value={selectedBlock[field] || 'white'}
                        onChange={(e) => updateBlockSetting(selectedBlock.id, field, e.target.value)}
                        className="w-full text-sm p-2 border border-gray-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 dark:text-white outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                      >
                        <option value="white">White</option>
                        <option value="gray">Light Gray</option>
                        <option value="transparent">Transparent</option>
                      </select>
                    </div>
                  );
                }
                
                if (field === 'spacingTop' || field === 'spacingBottom') {
                  return (
                    <div key={field}>
                      <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">{field === 'spacingTop' ? 'Padding Top' : 'Padding Bottom'}</label>
                      <select 
                        value={selectedBlock[field] || 'normal'}
                        onChange={(e) => updateBlockSetting(selectedBlock.id, field, e.target.value)}
                        className="w-full text-sm p-2 border border-gray-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 dark:text-white outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                      >
                        <option value="none">None (0px)</option>
                        <option value="tight">Tight (16px)</option>
                        <option value="normal">Normal (32px)</option>
                        <option value="loose">Loose (64px)</option>
                      </select>
                    </div>
                  );
                }

                if (['limit', 'columns', 'desktopColumns', 'mobileColumns'].includes(field)) {
                  // Only show these for relevant block types
                  if (!['ProductSlider', 'DynamicCategories', 'MegaDeals'].includes(selectedBlock.type)) return null;
                  
                  return (
                    <div key={field}>
                      <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">{
                        field === 'limit' ? 'Product Limit' :
                        field === 'columns' ? 'Columns' :
                        field === 'desktopColumns' ? 'Desktop Columns' :
                        'Mobile Columns'
                      }</label>
                      <input 
                        type="number"
                        value={selectedBlock[field] || ''}
                        onChange={(e) => updateBlockSetting(selectedBlock.id, field, Number(e.target.value))}
                        className="w-full text-sm p-2 border border-gray-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 dark:text-white outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                      />
                    </div>
                  );
                }

                if (field === 'subtitle') {
                  return (
                    <div key={field}>
                      <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Subtitle</label>
                      <textarea 
                        value={selectedBlock[field] || ''}
                        rows={2}
                        placeholder="Optional subtitle text..."
                        onChange={(e) => updateBlockSetting(selectedBlock.id, field, e.target.value)}
                        className="w-full text-sm p-2 border border-gray-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 dark:text-white outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                      />
                    </div>
                  );
                }

                // Simple Strings (title, label)
                return (
                  <div key={field}>
                    <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">{field === 'label' ? 'Admin Label' : 'Display Title'}</label>
                    <input 
                      type="text"
                      value={selectedBlock[field] || ''}
                      onChange={(e) => updateBlockSetting(selectedBlock.id, field, e.target.value)}
                      className="w-full text-sm p-2 border border-gray-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 dark:text-white outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                    />
                  </div>
                );
              })}
            </div>
            
            <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
               <p className="text-[10px] font-mono text-gray-400">Settings autosave to Draft.</p>
               <p className="text-[10px] font-mono text-gray-400 mt-1">Section ID: <span className="font-semibold">{selectedBlock.id}</span></p>
               <p className="text-[10px] font-mono text-gray-400">Type: <span className="font-semibold">{selectedBlock.type}</span></p>
            </div>
          </div>
        </div>
      )}

      {/* RIGHT: Live Preview Frame */}
      <div className="flex-1 bg-gray-100 dark:bg-zinc-950 flex flex-col items-center overflow-hidden border-l border-gray-200 dark:border-zinc-800">
         <div className="w-full h-full flex flex-col">
            <div className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 p-3 flex flex-col sm:flex-row justify-between items-center gap-3">
               <div className="flex items-center gap-3">
                 <div className="flex gap-1.5 ml-2"><div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-yellow-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div></div>
                 <div className="flex bg-gray-100 dark:bg-zinc-800 p-1 rounded-lg">
                    <button 
                       onClick={() => setPreviewMode('draft')}
                       className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${previewMode === 'draft' ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                       Draft View
                    </button>
                    <button 
                       onClick={() => setPreviewMode('published')}
                       className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${previewMode === 'published' ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                       Published View
                    </button>
                 </div>
               </div>
               
               <div className="flex items-center gap-4 mr-2">
                 <div className="flex bg-gray-100 dark:bg-zinc-800 p-1 rounded-lg">
                    <button 
                       onClick={() => setDeviceView('desktop')}
                       className={`p-1.5 rounded-md transition-colors ${deviceView === 'desktop' ? 'bg-white dark:bg-zinc-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                       title="Desktop View"
                    >
                       <Monitor className="w-4 h-4" />
                    </button>
                    <button 
                       onClick={() => setDeviceView('mobile')}
                       className={`p-1.5 rounded-md transition-colors ${deviceView === 'mobile' ? 'bg-white dark:bg-zinc-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                       title="Mobile View"
                    >
                       <Smartphone className="w-4 h-4" />
                    </button>
                 </div>

                 <div className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-800 p-1 rounded-lg px-2">
                    <button onClick={() => setZoomLevel(z => Math.max(50, z - 25))} className="p-1 hover:text-blue-500 disabled:opacity-50 text-gray-500" disabled={zoomLevel <= 50}><ZoomOut className="w-3.5 h-3.5" /></button>
                    <span className="text-xs font-mono font-bold w-12 text-center text-gray-600 dark:text-gray-300">{zoomLevel}%</span>
                    <button onClick={() => setZoomLevel(z => Math.min(100, z + 25))} className="p-1 hover:text-blue-500 disabled:opacity-50 text-gray-500" disabled={zoomLevel >= 100}><ZoomIn className="w-3.5 h-3.5" /></button>
                 </div>
                 
                 <button onClick={() => syncPreview(layout, previewMode)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Force Reload Preview">
                    <RefreshCcw className="w-4 h-4" />
                 </button>
               </div>
            </div>
            
            <div className="flex-1 overflow-auto bg-gray-100/50 dark:bg-zinc-950/50 relative p-4 flex justify-center pb-20 custom-scrollbar">
               <div 
                 className={`relative transition-all duration-300 ease-in-out shadow-2xl bg-white overflow-hidden origin-top ${
                   deviceView === 'mobile' 
                     ? 'w-[375px] h-[812px] rounded-[2.5rem] border-[12px] border-gray-900 ring-1 ring-gray-200' 
                     : 'w-full h-full rounded-xl border border-gray-200/80 shadow-sm'
                 }`}
                 style={{ 
                   transform: `scale(${zoomLevel / 100})`, 
                   transformOrigin: 'top center',
                   marginBottom: `calc(100% * ${(1 - zoomLevel / 100)})` // compensate for scale reduction
                 }}
               >
                 <iframe 
                   ref={iframeRef}
                   src="/?preview=true" 
                   className="w-full h-full border-none bg-gray-50" 
                   title="Storefront Preview"
                 />
                 {/* Only disabled interaction if we are dragging a block to avoid iframe stealing pointer events */}
                 {draggedIdx !== null && <div className="absolute inset-0 bg-transparent z-50"></div>}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
