export interface BoostItem {
  id: string;
  name: string;
  addRate: number;
  cost: number;
}

export interface CraftingParams {
  baseRate: number;
  baseCost: number;
  freeAttempts: number;
  scrollCost: number;
  boosts: BoostItem[];
}

export interface Template {
  id: string;
  name: string;
  params: CraftingParams;
}

export interface Action {
  id: string;
  name: string;
  rate: number;
  cost: number;
}

export interface StrategyStep {
  attempt: number | string;
  action: Action;
  expectedCostFromHere: number;
}

export interface CalculationResult {
  expectedTotalCost: number;
  strategy: StrategyStep[];
  actions: Action[];
  e0: number;
  fixedStrategies: { name: string; expectedCost: number }[];
}

export function calculateOptimalStrategy(params: CraftingParams): CalculationResult {
  const { baseRate, baseCost, freeAttempts, scrollCost, boosts } = params;
  
  const actions: Action[] = [
    { id: 'none', name: '不使用加成', rate: baseRate / 100, cost: baseCost },
    ...boosts.map(b => ({
      id: b.id,
      name: b.name,
      rate: (baseRate + b.addRate) / 100,
      cost: baseCost + b.cost
    }))
  ];
  
  // Calculate E(0) for all actions
  let e0 = Infinity;
  let bestAction0: Action = actions[0];
  
  for (const action of actions) {
    if (action.rate <= 0) continue;
    
    // Cost per attempt when no free attempts left: action.cost + scrollCost
    const expectedCost = (action.cost + scrollCost) / action.rate;
    if (expectedCost < e0) {
      e0 = expectedCost;
      bestAction0 = action;
    }
  }
  
  const dp: number[] = [e0];
  const bestActions: Action[] = [bestAction0];
  
  for (let n = 1; n <= freeAttempts; n++) {
    let en = Infinity;
    let bestActionN: Action = actions[0];
    
    for (const action of actions) {
      if (action.rate <= 0) continue;
      
      const expectedCost = action.cost + (1 - action.rate) * dp[n - 1];
      if (expectedCost < en) {
        en = expectedCost;
        bestActionN = action;
      }
    }
    
    dp.push(en);
    bestActions.push(bestActionN);
  }
  
  const strategy: StrategyStep[] = [];
  for (let i = 1; i <= freeAttempts; i++) {
    const attemptsLeft = freeAttempts - i + 1;
    strategy.push({
      attempt: i,
      action: bestActions[attemptsLeft],
      expectedCostFromHere: dp[attemptsLeft]
    });
  }
  
  strategy.push({
    attempt: `${freeAttempts + 1}+`,
    action: bestActions[0],
    expectedCostFromHere: dp[0]
  });
  
  const fixedStrategies = actions.map(action => {
    if (action.rate <= 0) return { name: `全程 ${action.name}`, expectedCost: Infinity };
    
    const fixedE0 = (action.cost + scrollCost) / action.rate;
    let currentE = fixedE0;
    for (let n = 1; n <= freeAttempts; n++) {
      currentE = action.cost + (1 - action.rate) * currentE;
    }
    
    return {
      name: `全程 ${action.name}`,
      expectedCost: currentE
    };
  });
  
  return {
    expectedTotalCost: dp[freeAttempts],
    strategy,
    actions,
    e0,
    fixedStrategies
  };
}
