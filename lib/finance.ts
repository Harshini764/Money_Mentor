// Money Health Score calculation types and functions

export interface FinancialData {
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavings: number;
  totalLoans: number;
  emergencyFund: number;
  hasHealthInsurance: boolean;
  hasLifeInsurance: boolean;
  investments: {
    equity: number;
    debt: number;
    gold: number;
    realEstate: number;
    fd: number;
  };
}

export interface HealthScoreResult {
  totalScore: number;
  breakdown: {
    emergencyFundScore: number;
    savingsRateScore: number;
    debtRatioScore: number;
    insuranceScore: number;
    diversificationScore: number;
  };
  suggestions: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

export function calculateHealthScore(data: FinancialData): HealthScoreResult {
  const suggestions: string[] = [];

  // 1. Emergency Fund Score (0-20 points)
  // Ideal: 6 months of expenses
  const idealEmergencyFund = data.monthlyExpenses * 6;
  const emergencyFundRatio = data.emergencyFund / idealEmergencyFund;
  const emergencyFundScore = Math.min(20, Math.round(emergencyFundRatio * 20));

  if (emergencyFundRatio < 0.5) {
    suggestions.push(
      `Build your emergency fund to at least ₹${(idealEmergencyFund / 2).toLocaleString('en-IN')}. You currently have ${Math.round(data.emergencyFund / data.monthlyExpenses)} months of coverage.`
    );
  } else if (emergencyFundRatio < 1) {
    suggestions.push(
      `Increase your emergency fund to ₹${idealEmergencyFund.toLocaleString('en-IN')} for 6 months of coverage.`
    );
  }

  // 2. Savings Rate Score (0-25 points)
  // Ideal: 20% or more
  const savingsRate = (data.monthlySavings / data.monthlyIncome) * 100;
  const savingsRateScore = Math.min(25, Math.round((savingsRate / 20) * 25));

  if (savingsRate < 10) {
    suggestions.push(
      `Your savings rate is only ${savingsRate.toFixed(1)}%. Try to save at least 20% of your income for long-term financial security.`
    );
  } else if (savingsRate < 20) {
    suggestions.push(
      `Good start! Increase your savings rate from ${savingsRate.toFixed(1)}% to 20% to accelerate wealth building.`
    );
  }

  // 3. Debt Ratio Score (0-20 points)
  // Ideal: Total debt < 3x annual income
  const annualIncome = data.monthlyIncome * 12;
  const debtRatio = data.totalLoans / annualIncome;
  const debtRatioScore = Math.max(0, Math.min(20, Math.round((1 - debtRatio / 3) * 20)));

  if (debtRatio > 3) {
    suggestions.push(
      `Your debt is ${debtRatio.toFixed(1)}x your annual income. Focus on paying down high-interest loans first.`
    );
  } else if (debtRatio > 1.5) {
    suggestions.push(
      `Consider reducing your debt-to-income ratio. Current ratio: ${debtRatio.toFixed(1)}x annual income.`
    );
  }

  // 4. Insurance Score (0-15 points)
  let insuranceScore = 0;
  if (data.hasHealthInsurance) insuranceScore += 8;
  if (data.hasLifeInsurance) insuranceScore += 7;

  if (!data.hasHealthInsurance) {
    suggestions.push(
      'Get health insurance immediately. Medical emergencies can wipe out your savings.'
    );
  }
  if (!data.hasLifeInsurance && data.monthlyIncome > 30000) {
    suggestions.push(
      'Consider term life insurance to protect your family financially.'
    );
  }

  // 5. Diversification Score (0-20 points)
  const totalInvestments =
    data.investments.equity +
    data.investments.debt +
    data.investments.gold +
    data.investments.realEstate +
    data.investments.fd;

  let diversificationScore = 0;
  if (totalInvestments > 0) {
    const assetClasses = [
      data.investments.equity,
      data.investments.debt,
      data.investments.gold,
      data.investments.realEstate,
      data.investments.fd,
    ].filter((v) => v > 0).length;

    diversificationScore = Math.min(20, assetClasses * 4);

    // Check for over-concentration
    const maxAllocation = Math.max(
      data.investments.equity,
      data.investments.debt,
      data.investments.gold,
      data.investments.realEstate,
      data.investments.fd
    );
    const concentrationRatio = maxAllocation / totalInvestments;

    if (concentrationRatio > 0.7) {
      suggestions.push(
        'Your investments are concentrated in one asset class. Diversify to reduce risk.'
      );
      diversificationScore = Math.max(0, diversificationScore - 5);
    }
  } else {
    suggestions.push(
      'Start investing! Even small SIPs can grow significantly over time with compound interest.'
    );
  }

  const totalScore =
    emergencyFundScore +
    savingsRateScore +
    debtRatioScore +
    insuranceScore +
    diversificationScore;

  // Determine risk level
  let riskLevel: 'low' | 'medium' | 'high' = 'medium';
  if (totalScore >= 75) riskLevel = 'low';
  else if (totalScore < 50) riskLevel = 'high';

  return {
    totalScore,
    breakdown: {
      emergencyFundScore,
      savingsRateScore,
      debtRatioScore,
      insuranceScore,
      diversificationScore,
    },
    suggestions: suggestions.slice(0, 5), // Max 5 suggestions
    riskLevel,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
