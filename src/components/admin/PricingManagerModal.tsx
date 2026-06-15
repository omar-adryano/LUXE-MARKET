import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Loader2, Calculator, Save, X, Activity } from 'lucide-react';

interface PricingManagerModalProps {
  onClose: () => void;
}

export const PricingManagerModal: React.FC<PricingManagerModalProps> = ({ onClose }) => {
  const { token } = useApp();
  const [tier1, setTier1] = useState<number>(1);
  const [tier2, setTier2] = useState<number>(5);
  const [tier3, setTier3] = useState<number>(10);
  const [loading, setLoading] = useState(false);
  const [previewData, setPreviewData] = useState<any>(null);
  const [applying, setApplying] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Fetch current storeconfig on mount
  useEffect(() => {
    const fetchConfig = async () => {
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
      }
    };
    if (token) fetchConfig();
  }, [token]);

  const handlePreview = async () => {
    setLoading(true);
    setError('');
    setPreviewData(null);
    try {
      const res = await fetch('/api/products/pricing-manager/preview', {
        method: 'POST',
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
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to generate preview');
      setPreviewData(data.preview);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    setApplying(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/products/pricing-manager/apply', {
        method: 'POST',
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
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to apply changes');
      
      setSuccess(`Successfully updated ${data.updatedCount} products!`);
      setTimeout(() => {
         onClose();
      }, 2500);
    } catch (err: any) {
      setError(err.message);
      setApplying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Bulk Pricing Engine</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="text-sm text-zinc-600 dark:text-zinc-400 font-mono bg-indigo-50 dark:bg-indigo-900/10 p-4 border border-indigo-100 dark:border-indigo-900/30 rounded-lg">
             <div className="font-bold text-indigo-700 dark:text-indigo-400 mb-1">Pricing Formula</div>
             <div>Final Price = totalCost + TierProfit</div>
             <div className="text-xs mt-2 text-indigo-600 dark:text-indigo-500">* Total Cost = (supplierCost + shippingCost)</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-zinc-50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Cost &lt;= $50</label>
                <div className="flex items-center text-lg font-bold text-zinc-900 dark:text-white">
                  <span className="text-zinc-400 mr-2">$</span>
                  <input 
                   type="number"
                   value={tier1}
                   onChange={e => setTier1(Number(e.target.value))}
                   className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 outline-none pb-1 font-mono"
                 />
                </div>
             </div>
             <div className="bg-zinc-50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Cost $51 - $100</label>
                <div className="flex items-center text-lg font-bold text-zinc-900 dark:text-white">
                  <span className="text-zinc-400 mr-2">$</span>
                  <input 
                   type="number"
                   value={tier2}
                   onChange={e => setTier2(Number(e.target.value))}
                   className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 outline-none pb-1 font-mono"
                 />
                </div>
             </div>
             <div className="bg-zinc-50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Cost &gt; $100</label>
                <div className="flex items-center text-lg font-bold text-zinc-900 dark:text-white">
                  <span className="text-zinc-400 mr-2">$</span>
                  <input 
                   type="number"
                   value={tier3}
                   onChange={e => setTier3(Number(e.target.value))}
                   className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 outline-none pb-1 font-mono"
                 />
                </div>
             </div>
          </div>
          
          <div className="flex justify-center">
             <button 
                 onClick={handlePreview}
                 disabled={loading}
                 className="px-6 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold rounded-lg hover:opacity-90 disabled:opacity-50 flex items-center shadow-sm"
             >
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Activity className="w-4 h-4 mr-2" />}
                Preview Changes
             </button>
          </div>

          {error && (
             <div className="text-red-500 text-sm font-semibold p-4 bg-red-50 border border-red-100 rounded-lg">
                Error: {error}
             </div>
          )}

          {success && (
             <div className="text-emerald-600 text-sm font-semibold p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                {success}
             </div>
          )}

          {previewData && (
             <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 animate-in fade-in">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-4">Preview Analysis</h3>
                <div className="grid grid-cols-3 gap-4 mb-6">
                   <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg text-center">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Affected Products</div>
                      <div className="text-2xl font-bold text-zinc-900 dark:text-white">{previewData.affectedCount}</div>
                   </div>
                   <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg text-center">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Average Old Price</div>
                      <div className="text-2xl font-bold text-zinc-900 dark:text-white">${previewData.avgOldPrice.toFixed(2)}</div>
                   </div>
                   <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg text-center">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Average New Price</div>
                      <div className="text-2xl font-bold text-emerald-500">${previewData.avgNewPrice.toFixed(2)}</div>
                   </div>
                </div>

                {previewData.samples && previewData.samples.length > 0 && (
                   <div className="space-y-2">
                       <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Sample Changes</h4>
                       <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                           <table className="w-full text-sm font-mono text-left">
                              <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                                 <tr>
                                    <th className="px-4 py-2 font-semibold text-zinc-500">Product</th>
                                    <th className="px-4 py-2 font-semibold text-zinc-500">Old</th>
                                    <th className="px-4 py-2 font-semibold text-emerald-500">New</th>
                                 </tr>
                              </thead>
                              <tbody>
                                 {previewData.samples.map((s: any, i: number) => (
                                    <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800/50 last:border-0">
                                       <td className="px-4 py-2 max-w-[200px] truncate text-zinc-800 dark:text-zinc-200">{s.name}</td>
                                       <td className="px-4 py-2 text-zinc-500 line-through">${s.oldPrice.toFixed(2)}</td>
                                       <td className="px-4 py-2 text-emerald-600 dark:text-emerald-400 font-bold">${s.newPrice.toFixed(2)}</td>
                                    </tr>
                                 ))}
                              </tbody>
                           </table>
                       </div>
                   </div>
                )}
             </div>
          )}
        </div>
        
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex justify-end space-x-3">
           <button onClick={onClose} className="px-4 py-2 text-zinc-600 dark:text-zinc-400 font-semibold hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg">
             Cancel
           </button>
           <button 
             onClick={handleApply}
             disabled={applying || !previewData}
             className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center shadow-sm"
           >
             {applying ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
             Apply To All Products
           </button>
        </div>
      </div>
    </div>
  );
};
