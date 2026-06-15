import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, Loader2, HardDrive } from 'lucide-react';

export const PricingSettings = () => {
  const { token } = useApp();
  const [tier1, setTier1] = useState<number>(1);
  const [tier2, setTier2] = useState<number>(5);
  const [tier3, setTier3] = useState<number>(10);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchConfig = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/admin/storefront', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success && data.config) {
          if (data.config.profitTier1 != null) setTier1(data.config.profitTier1);
          if (data.config.profitTier2 != null) setTier2(data.config.profitTier2);
          if (data.config.profitTier3 != null) setTier3(data.config.profitTier3);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchConfig();
  }, [token]);

  const handleSave = async () => {
    setSaving(true);
    setSuccess('');
    try {
      const res = await fetch('/api/admin/storefront', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          profitTier1: Number(tier1),
          profitTier2: Number(tier2),
          profitTier3: Number(tier3)
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess('Pricing engine rules saved successfully');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-zinc-500 font-mono"><Loader2 className="w-5 h-5 animate-spin mx-auto"/></div>;
  }

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 flex items-center justify-center">
           <HardDrive className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-white">Pricing Engine</h2>
          <p className="text-sm text-zinc-500 font-mono">Configure global static markup bounds based on supplier base costs.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm">
         <div className="p-6 space-y-6">
           <div className="grid grid-cols-2 gap-4 items-center p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-lg border border-zinc-100 dark:border-zinc-800/80">
              <div>
                <label className="block text-sm font-semibold text-zinc-900 dark:text-white">Profit Tier 1</label>
                <div className="text-xs text-zinc-500 mt-1">For Base Cost (Item + Shipping) &lt;= $50</div>
              </div>
               <div className="relative">
                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 font-mono">$</span>
                 <input 
                   type="number"
                   value={tier1}
                   onChange={e => setTier1(Number(e.target.value))}
                   className="w-full pl-8 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white outline-none font-mono"
                 />
               </div>
           </div>

           <div className="grid grid-cols-2 gap-4 items-center p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-lg border border-zinc-100 dark:border-zinc-800/80">
              <div>
                <label className="block text-sm font-semibold text-zinc-900 dark:text-white">Profit Tier 2</label>
                <div className="text-xs text-zinc-500 mt-1">For Base Cost between $50 and $100</div>
              </div>
               <div className="relative">
                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 font-mono">$</span>
                 <input 
                   type="number"
                   value={tier2}
                   onChange={e => setTier2(Number(e.target.value))}
                   className="w-full pl-8 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white outline-none font-mono"
                 />
               </div>
           </div>

           <div className="grid grid-cols-2 gap-4 items-center p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-lg border border-zinc-100 dark:border-zinc-800/80">
              <div>
                <label className="block text-sm font-semibold text-zinc-900 dark:text-white">Profit Tier 3</label>
                <div className="text-xs text-zinc-500 mt-1">For Base Cost &gt; $100</div>
              </div>
               <div className="relative">
                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 font-mono">$</span>
                 <input 
                   type="number"
                   value={tier3}
                   onChange={e => setTier3(Number(e.target.value))}
                   className="w-full pl-8 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white outline-none font-mono"
                 />
               </div>
           </div>

           <div className="text-xs text-zinc-500 font-mono p-4 bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-400 rounded-lg border border-blue-100 dark:border-blue-900/30">
              <span className="font-bold">Formula Applied:</span> Final Price = Base Cost + Profit Tier + PayPal Est Fee (2.9% + $0.30).  All prices automatically round up to .99 exactly.
           </div>
         </div>

         <div className="p-4 bg-zinc-50 dark:bg-zinc-950/50 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <div className="text-emerald-500 text-sm font-semibold flex items-center">
              {success && <span className="animate-in fade-in">{success}</span>}
            </div>
            <button
               onClick={handleSave}
               disabled={saving}
               className="bg-black hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 px-6 py-2 rounded-lg font-semibold flex items-center shadow-sm disabled:opacity-50"
             >
               {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
               Save Configuration
             </button>
         </div>
      </div>
    </div>
  );
};
