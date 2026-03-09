import React from 'react';
import { TrendingDown, Info, ArrowRight } from 'lucide-react';
import { CalculationResult } from '../utils/calculator';

interface StrategyResultProps {
  result: CalculationResult;
}

export function StrategyResult({ result }: StrategyResultProps) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          最佳策略結果
        </h2>
      </div>

      <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 border border-emerald-500/30 rounded-2xl p-6 mb-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50"></div>
        <p className="text-emerald-400 text-sm font-medium mb-2 tracking-wider">預期總花費 (最佳化)</p>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-5xl font-bold text-white tracking-tight">
            {result.expectedTotalCost.toFixed(2)}
          </span>
          <span className="text-emerald-400 font-medium">億</span>
        </div>
      </div>

      <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
        <TrendingDown size={20} className="text-indigo-400" />
        各階段最佳選擇
      </h3>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {result.strategy.map((step, index) => (
          <div 
            key={index} 
            className="bg-slate-900/80 rounded-xl p-4 border border-slate-700 hover:border-indigo-500/50 transition-colors group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-sm">
                  {step.attempt}
                </span>
                <span className="text-slate-300 font-medium">
                  第 {step.attempt} 次製作
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-sm font-medium border border-emerald-500/20">
                {step.action.name}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pl-11">
              <div className="flex gap-4">
                <span>成功率: {(step.action.rate * 100).toFixed(1)}%</span>
                <span>單次花費: {step.action.cost.toFixed(1)} 億</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400 group-hover:text-indigo-300 transition-colors">
                <span>預期剩餘花費: {step.expectedCostFromHere.toFixed(2)} 億</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 flex gap-3 text-sm text-slate-400">
        <Info size={18} className="text-indigo-400 shrink-0 mt-0.5" />
        <p>
          此策略是基於動態規劃 (Dynamic Programming) 計算出的數學期望值最佳解。
          當剩餘次數不同時，最佳的加成道具選擇也會改變。
        </p>
      </div>
    </div>
  );
}
