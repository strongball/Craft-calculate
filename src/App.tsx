import React, { useState, useMemo } from 'react';
import { Settings, Calculator, AlertCircle } from 'lucide-react';
import { ParameterInput } from './components/ParameterInput';
import { StrategyResult } from './components/StrategyResult';
import { Comparison } from './components/Comparison';
import { calculateOptimalStrategy, CraftingParams } from './utils/calculator';

export default function App() {
  const [params, setParams] = useState<CraftingParams>({
    baseRate: 12,
    baseCost: 12,
    freeAttempts: 5,
    scrollCost: 30,
    boosts: [
      { id: '1', name: '3% 加成道具', addRate: 3, cost: 7.3 },
      { id: '2', name: '5% 加成道具', addRate: 5, cost: 13.7 }
    ]
  });

  const result = useMemo(() => {
    try {
      return calculateOptimalStrategy(params);
    } catch (error) {
      console.error("Calculation error:", error);
      return null;
    }
  }, [params]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <header className="mb-10 text-center md:text-left">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-8">
            <ParameterInput params={params} onChange={setParams} />
            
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
