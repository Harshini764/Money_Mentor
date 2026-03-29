// Regret Minimization Analysis for investment decisions

export interface RegretAnalysisInput {
  investmentAmount: number;
  durationYears: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface Scenario {
  name: string;
  returnRate: number;
  finalValue: number;
  totalGain: number;
  monthlyEquivalent: number;
}

export interface RegretAnalysisResult {
  scenarios: {
    conservative: Scenario;
    moderate: Scenario;
    aggressive: Scenario;
  };
  bestCase: Scenario;
  worstCase: Scenario;
  expectedReturn: Scenario;
  regretScore: number;
  potentialMissedGain: number;
  potentialLoss: number;
  recommendation: string;
  riskAdjustedReturn: number;
  yearlyProjections: YearlyProjection[];
}

export interface YearlyProjection {
  year: number;
  conservative: number;
  moderate: number;
  aggressive: number;
}

// Return rates based on historical Indian market data
const RETURN_RATES = {
  low: {
    conservative: 0.06, // FD/Debt funds
    moderate: 0.08,     // Balanced funds
    aggressive: 0.10,   // Large-cap funds
  },
  medium: {
    conservative: 0.08,
    moderate: 0.12,
    aggressive: 0.15,
  },
  high: {
    conservative: 0.10,
    moderate: 0.15,
    aggressive: 0.20,
  },
};

// Volatility/Standard deviation for risk calculation
const VOLATILITY = {
  low: 0.05,
  medium: 0.12,
  high: 0.22,
};

export function calculateCompoundReturn(
  principal: number,
  rate: number,
  years: number
): number {
  return principal * Math.pow(1 + rate, years);
}

export function calculateSIPReturn(
  monthlyAmount: number,
  annualRate: number,
  years: number
): number {
  const monthlyRate = annualRate / 12;
  const months = years * 12;
  return (
    monthlyAmount *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
    (1 + monthlyRate)
  );
}

export function analyzeRegret(input: RegretAnalysisInput): RegretAnalysisResult {
  const { investmentAmount, durationYears, riskLevel } = input;
  const rates = RETURN_RATES[riskLevel];
  const volatility = VOLATILITY[riskLevel];

  // Calculate scenarios
  const createScenario = (name: string, rate: number): Scenario => {
    const finalValue = calculateCompoundReturn(investmentAmount, rate, durationYears);
    const totalGain = finalValue - investmentAmount;
    const monthlyEquivalent = totalGain / (durationYears * 12);
    return {
      name,
      returnRate: rate,
      finalValue: Math.round(finalValue),
      totalGain: Math.round(totalGain),
      monthlyEquivalent: Math.round(monthlyEquivalent),
    };
  };

  const scenarios = {
    conservative: createScenario('Conservative', rates.conservative),
    moderate: createScenario('Moderate', rates.moderate),
    aggressive: createScenario('Aggressive', rates.aggressive),
  };

  // Determine best, worst, and expected based on risk profile
  let bestCase: Scenario;
  let worstCase: Scenario;
  let expectedReturn: Scenario;

  switch (riskLevel) {
    case 'low':
      bestCase = scenarios.aggressive;
      worstCase = scenarios.conservative;
      expectedReturn = scenarios.moderate;
      break;
    case 'medium':
      bestCase = scenarios.aggressive;
      worstCase = scenarios.conservative;
      expectedReturn = scenarios.moderate;
      break;
    case 'high':
      bestCase = scenarios.aggressive;
      worstCase = scenarios.conservative;
      expectedReturn = scenarios.moderate;
      break;
  }

  // Calculate regret score (0-100)
  // Regret = potential missed opportunity + potential loss risk
  const maxPotentialGain = scenarios.aggressive.totalGain;
  const safestReturn = scenarios.conservative.totalGain;
  const chosenReturn = expectedReturn.totalGain;

  const potentialMissedGain = maxPotentialGain - chosenReturn;
  const potentialLoss = investmentAmount * volatility * Math.sqrt(durationYears);

  // Regret score formula: weighted combination of opportunity cost and downside risk
  const opportunityCostRatio = potentialMissedGain / maxPotentialGain;
  const riskRatio = potentialLoss / investmentAmount;

  // Lower regret score is better (means less potential regret)
  const regretScore = Math.round(
    (opportunityCostRatio * 40 + riskRatio * 60) * 100
  );

  // Risk-adjusted return (Sharpe-like ratio simplified)
  const excessReturn = (expectedReturn.returnRate - 0.05) * 100; // Over risk-free rate
  const riskAdjustedReturn = Math.round((excessReturn / (volatility * 100)) * 100) / 100;

  // Generate yearly projections
  const yearlyProjections: YearlyProjection[] = [];
  for (let year = 1; year <= durationYears; year++) {
    yearlyProjections.push({
      year,
      conservative: Math.round(
        calculateCompoundReturn(investmentAmount, rates.conservative, year)
      ),
      moderate: Math.round(
        calculateCompoundReturn(investmentAmount, rates.moderate, year)
      ),
      aggressive: Math.round(
        calculateCompoundReturn(investmentAmount, rates.aggressive, year)
      ),
    });
  }

  // Generate recommendation
  const recommendation = generateRecommendation(
    riskLevel,
    regretScore,
    durationYears,
    potentialMissedGain,
    potentialLoss
  );

  return {
    scenarios,
    bestCase,
    worstCase,
    expectedReturn,
    regretScore: Math.min(100, Math.max(0, regretScore)),
    potentialMissedGain: Math.round(potentialMissedGain),
    potentialLoss: Math.round(potentialLoss),
    recommendation,
    riskAdjustedReturn,
    yearlyProjections,
  };
}

function generateRecommendation(
  riskLevel: 'low' | 'medium' | 'high',
  regretScore: number,
  duration: number,
  missedGain: number,
  potentialLoss: number
): string {
  if (riskLevel === 'low') {
    if (duration >= 7) {
      return `With a ${duration}-year horizon, you could consider slightly higher risk for better returns. Your low-risk choice may cause regret of missing ₹${missedGain.toLocaleString('en-IN')} in potential gains. However, if capital preservation is your priority, this approach protects you from ₹${potentialLoss.toLocaleString('en-IN')} potential downside.`;
    }
    return `For a ${duration}-year horizon, low risk is sensible. You're protecting your capital while still earning returns above inflation. The opportunity cost of ₹${missedGain.toLocaleString('en-IN')} is the price of peace of mind.`;
  }

  if (riskLevel === 'medium') {
    return `Your balanced approach is well-suited for a ${duration}-year investment. You're capturing most of the market growth potential while limiting downside risk. The regret score of ${regretScore} suggests a good risk-reward balance. Consider reviewing annually.`;
  }

  if (riskLevel === 'high') {
    if (duration < 5) {
      return `Warning: High risk with only ${duration} years may lead to regret if markets decline. Consider lowering risk or extending your timeline. Potential downside of ₹${potentialLoss.toLocaleString('en-IN')} could significantly impact your goals.`;
    }
    return `Aggressive investing over ${duration} years can be rewarding if you can stomach volatility. Your potential upside is maximized, but be prepared for temporary losses of up to ₹${potentialLoss.toLocaleString('en-IN')}. Stay invested through market cycles.`;
  }

  return 'Consider your goals, timeline, and risk tolerance carefully before making a decision.';
}

export function generateRegretExplanation(result: RegretAnalysisResult): string[] {
  const explanations: string[] = [];

  // Best case explanation
  explanations.push(
    `Best Case: If you choose the aggressive option, your ₹${result.scenarios.conservative.finalValue.toLocaleString('en-IN')} could grow to ₹${result.bestCase.finalValue.toLocaleString('en-IN')} (${(result.bestCase.returnRate * 100).toFixed(0)}% annual return).`
  );

  // Worst case explanation
  explanations.push(
    `Worst Case: With a conservative approach, you'd have ₹${result.worstCase.finalValue.toLocaleString('en-IN')} guaranteed, but miss out on ₹${result.potentialMissedGain.toLocaleString('en-IN')} potential gains.`
  );

  // Regret score explanation
  if (result.regretScore < 30) {
    explanations.push(
      `Your regret score of ${result.regretScore}/100 is low - this means you're likely to be satisfied with your choice regardless of outcome.`
    );
  } else if (result.regretScore < 60) {
    explanations.push(
      `Your regret score of ${result.regretScore}/100 is moderate - there's a reasonable balance between risk and potential regret.`
    );
  } else {
    explanations.push(
      `Your regret score of ${result.regretScore}/100 is high - consider if you can emotionally handle the potential outcomes before deciding.`
    );
  }

  return explanations;
}
