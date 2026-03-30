import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { BoostItem, CraftingParams } from '../utils/calculator';

interface ParameterInputProps {
  params: CraftingParams;
  onChange: (params: CraftingParams) => void;
}

export function ParameterInput({ params, onChange }: ParameterInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Allow empty string for better typing experience
    const numValue = value === '' ? 0 : parseFloat(value);
    onChange({
      ...params,
      [name]: numValue
    });
  };

  const handleBoostChange = (id: string, field: keyof BoostItem, value: string) => {
    const newBoosts = params.boosts.map(b => {
      if (b.id === id) {
        const val = field === 'name' ? value : (value === '' ? 0 : parseFloat(value));
        return {
          ...b,
          [field]: val
        };
      }
      return b;
    });
    onChange({ ...params, boosts: newBoosts });
  };

  const addBoost = () => {
    const newBoost: BoostItem = {
      id: Date.now().toString(),
      name: `新加成道具`,
      addRate: 0,
      cost: 0
    };
    onChange({ ...params, boosts: [...params.boosts, newBoost] });
  };

  const removeBoost = (id: string) => {
    onChange({ ...params, boosts: params.boosts.filter(b => b.id !== id) });
  };

  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        參數設定
      </h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              基礎成功機率 (%)
            </label>
            <input
              type="number"
              name="baseRate"
              value={params.baseRate || ''}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              基礎製作費用 (億)
            </label>
            <input
              type="number"
              name="baseCost"
              value={params.baseCost || ''}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              免費製作次數
            </label>
            <input
              type="number"
              name="freeAttempts"
              value={params.freeAttempts || ''}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              step="1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              扣除卷費用 (億)
            </label>
            <input
              type="number"
              name="scrollCost"
              value={params.scrollCost || ''}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              step="0.1"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white">機率加成道具</h3>
            <button
              onClick={addBoost}
              className="flex items-center gap-1 text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus size={16} />
              新增道具
            </button>
          </div>
          
          <div className="space-y-3">
            {params.boosts.map((boost) => (
              <div key={boost.id} className="flex flex-wrap md:flex-nowrap items-end gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                <div className="flex-1 min-w-[120px]">
                  <label className="block text-xs text-slate-400 mb-1">名稱</label>
                  <input
                    type="text"
                    value={boost.name}
                    onChange={(e) => handleBoostChange(boost.id, 'name', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="w-24">
                  <label className="block text-xs text-slate-400 mb-1">加成 (%)</label>
                  <input
                    type="number"
                    value={boost.addRate || ''}
                    onChange={(e) => handleBoostChange(boost.id, 'addRate', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    step="0.1"
                  />
                </div>
                <div className="w-24">
                  <label className="block text-xs text-slate-400 mb-1">花費 (億)</label>
                  <input
                    type="number"
                    value={boost.cost || ''}
                    onChange={(e) => handleBoostChange(boost.id, 'cost', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    step="0.1"
                  />
                </div>
                <button
                  onClick={() => removeBoost(boost.id)}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  title="移除"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            {params.boosts.length === 0 && (
              <p className="text-slate-500 text-sm text-center py-4">目前沒有設定任何加成道具</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
