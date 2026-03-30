import React, { useState, useMemo, useEffect } from 'react';
import { Calculator, AlertCircle } from 'lucide-react';
import { ParameterInput } from './components/ParameterInput';
import { StrategyResult } from './components/StrategyResult';
import { Comparison } from './components/Comparison';
import { TemplateTabs } from './components/TemplateTabs';
import { calculateOptimalStrategy, CraftingParams, Template } from './utils/calculator';

const defaultTemplates: Template[] = [
  {
    id: 'default-1',
    name: '設定檔 1 (12%)',
    params: {
      baseRate: 12,
      baseCost: 12,
      freeAttempts: 5,
      scrollCost: 30,
      boosts: [
        { id: '1', name: '3% 加成道具', addRate: 3, cost: 7.3 },
        { id: '2', name: '5% 加成道具', addRate: 5, cost: 13.7 }
      ]
    }
  },
  {
    id: 'default-2',
    name: '設定檔 2 (8%)',
    params: {
      baseRate: 8,
      baseCost: 1,
      freeAttempts: 5,
      scrollCost: 2,
      boosts: [
        { id: '3', name: '3% 幸運卷', addRate: 3, cost: 3 },
        { id: '4', name: '4% 幸運卷', addRate: 4, cost: 4 }
      ]
    }
  }
];

export default function App() {
  const [templates, setTemplates] = useState<Template[]>(() => {
    const saved = localStorage.getItem('crafting-templates');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse templates", e);
      }
    }
    return defaultTemplates;
  });

  const [activeId, setActiveId] = useState<string>(() => {
    const savedId = localStorage.getItem('crafting-active-id');
    // Ensure the saved ID actually exists in the templates
    // We'll check this again in an effect to be safe
    return savedId || defaultTemplates[0].id;
  });

  // Sync activeId if it becomes invalid (e.g. after a version update or deletion)
  useEffect(() => {
    const exists = templates.some(t => t.id === activeId);
    if (!exists && templates.length > 0) {
      setActiveId(templates[0].id);
    }
  }, [templates, activeId]);

  // Save to local storage whenever templates or activeId changes
  useEffect(() => {
    localStorage.setItem('crafting-templates', JSON.stringify(templates));
    localStorage.setItem('crafting-active-id', activeId);
  }, [templates, activeId]);

  const activeTemplate = templates.find(t => t.id === activeId) || templates[0];

  const handleParamsChange = (newParams: CraftingParams) => {
    // Use the ID of the template we are currently editing to avoid race conditions
    const currentEditingId = activeTemplate.id;
    setTemplates(prev => prev.map(t =>
      t.id === currentEditingId ? { ...t, params: newParams } : t
    ));
  };

  const handleAddTemplate = () => {
    const newId = Date.now().toString();
    const newTemplate: Template = {
      id: newId,
      name: `設定檔 ${templates.length + 1}`,
      params: activeTemplate.params // Copy current params
    };
    setTemplates(prev => [...prev, newTemplate]);
    setActiveId(newId);
  };

  const handleRemoveTemplate = (id: string) => {
    if (templates.length <= 1) return;
    const newTemplates = templates.filter(t => t.id !== id);
    setTemplates(newTemplates);
    if (activeId === id) {
      setActiveId(newTemplates[newTemplates.length - 1].id);
    }
  };

  const handleRenameTemplate = (id: string, newName: string) => {
    setTemplates(prev => prev.map(t =>
      t.id === id ? { ...t, name: newName } : t
    ));
  };

  const result = useMemo(() => {
    try {
      return calculateOptimalStrategy(activeTemplate.params);
    } catch (error) {
      console.error("Calculation error:", error);
      return null;
    }
  }, [activeTemplate.params]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <header className="mb-8 text-center md:text-left">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-4 border border-indigo-500/20">
            <Calculator className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
            裝備製作成本最佳化評估
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg">
            透過動態規劃計算，找出在不同製作階段中最省錢的加成道具使用策略。
          </p>
        </header>

        <TemplateTabs
          templates={templates}
          activeId={activeId}
          onSelect={setActiveId}
          onAdd={handleAddTemplate}
          onRemove={handleRemoveTemplate}
          onRename={handleRenameTemplate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-8">
            <ParameterInput params={activeTemplate.params} onChange={handleParamsChange} />
            
            {result && (
              <Comparison result={result} />
            )}
          </div>
          
          <div className="lg:col-span-7 h-full">
            {result ? (
              <StrategyResult result={result} />
            ) : (
              <div className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                <AlertCircle className="w-12 h-12 text-rose-400 mb-4" />
                <h3 className="text-xl font-medium text-white mb-2">無法計算最佳策略</h3>
                <p className="text-slate-400">請檢查輸入參數是否正確，例如成功機率必須大於 0。</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
