import React from 'react';
import { BarChart3, TrendingDown } from 'lucide-react';
import { CalculationResult } from '../utils/calculator';

interface ComparisonProps {
  result: CalculationResult;
}

export function Comparison({ result }: ComparisonProps) {
  const sortedStrategies = [
    { name: '最佳動態策略', expectedCost: result.expectedTotalCost, isOptimal: true },
    ...result.fixedStrategies
  ].sort((a, b) => a.expectedCost - b.expectedCost);

  const validCosts = sortedStrategies.map(s => s.expectedCost).filter(c => c !== Infinity);
  const maxCost = validCosts.length > 0 ? Math.max(...validCosts) : 1;
  
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <BarChart3 className="text-indigo-400" />
        策略比較
      </h2>
      
      <div className="space-y-5">
        {sortedStrategies.map((strategy, index) => {
          const isOptimal = strategy.isOptimal;
          const isInfinity = strategy.expectedCost === Infinity;
          const percentage = isInfinity ? 100 : (strategy.expectedCost / maxCost) * 100;
          const diff = strategy.expectedCost - result.expectedTotalCost;
          
          return (
            <div key={index} className="relative">
              <div className="flex justify-between items-end mb-2">
                <span className={`font-medium ${isOptimal ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {strategy.name}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className={`text-lg font-bold ${isOptimal ? 'text-emerald-400' : 'text-white'}`}>
                    {isInfinity ? '無限' : strategy.expectedCost.toFixed(2)}
                  </span>
                  {!isInfinity && <span className="text-slate-400 text-sm">億</span>}
                </div>
              </div>
              
              <div className="h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    isOptimal 
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-400' 
                      : isInfinity 
                        ? 'bg-rose-500/50'
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-400'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              
              {!isOptimal && !isInfinity && diff > 0 && (
                <div className="absolute right-0 top-full mt-1 text-xs text-rose-400 flex items-center gap-1">
                  <TrendingDown size={12} className="rotate-180" />
                  多花 {diff.toFixed(2)} 億
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

