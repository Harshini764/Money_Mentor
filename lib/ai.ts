// AI Financial Advisor utilities

export interface AIAdviceInput {
  healthScore?: number;
  savingsRate?: number;
  debtRatio?: number;
  emergencyFundMonths?: number;
  hasInsurance?: boolean;
  fireProgress?: number;
  taxSavingsPotential?: number;
  age?: number;
  monthlyIncome?: number;
  monthlyExpenses?: number;
}

export function generateFinancialPrompt(data: AIAdviceInput): string {
  return `You are a certified financial planner specializing in Indian personal finance. Analyze this user's financial situation and provide 3-4 specific, actionable recommendations.

User Profile:
- Age: ${data.age || 'Not specified'}
- Monthly Income: ₹${data.monthlyIncome?.toLocaleString('en-IN') || 'Not specified'}
- Monthly Expenses: ₹${data.monthlyExpenses?.toLocaleString('en-IN') || 'Not specified'}
- Money Health Score: ${data.healthScore || 'Not calculated'}/100
- Savings Rate: ${data.savingsRate?.toFixed(1) || 'Not specified'}%
- Emergency Fund: ${data.emergencyFundMonths?.toFixed(1) || 'Not specified'} months of expenses
- Has Insurance: ${data.hasInsurance ? 'Yes' : 'No'}
- FIRE Progress: ${data.fireProgress?.toFixed(1) || 'Not specified'}%
- Potential Tax Savings: ₹${data.taxSavingsPotential?.toLocaleString('en-IN') || 'Not specified'}

Provide advice considering:
1. Indian tax laws (Section 80C, 80D, NPS)
2. Indian investment options (PPF, ELSS, NPS, MF, FD)
3. Emergency fund in Indian context
4. Insurance requirements for Indian families

Format your response as clear, numbered recommendations. Be specific with amounts and percentages. Use Indian Rupee format.`;
}

export function generateMockAdvice(data: AIAdviceInput): string {
  const advice: string[] = [];

  // Savings rate advice
  if (data.savingsRate !== undefined) {
    if (data.savingsRate < 15) {
      advice.push(
        `Your savings rate of ${data.savingsRate.toFixed(1)}% is below the recommended 20%. Consider cutting discretionary expenses by 10-15% and automating your savings through SIPs on salary day.`
      );
    } else if (data.savingsRate < 25) {
      advice.push(
        `Good savings rate of ${data.savingsRate.toFixed(1)}%! To accelerate wealth building, try the "50-30-20" rule: 50% needs, 30% wants, 20% savings.`
      );
    } else {
      advice.push(
        `Excellent savings rate of ${data.savingsRate.toFixed(1)}%! Ensure your investments are diversified across equity (for growth) and debt (for stability).`
      );
    }
  }

  // Emergency fund advice
  if (data.emergencyFundMonths !== undefined) {
    if (data.emergencyFundMonths < 3) {
      advice.push(
        `Critical: Your emergency fund covers only ${data.emergencyFundMonths.toFixed(1)} months. Prioritize building this to 6 months of expenses in a liquid fund or high-yield savings account before aggressive investing.`
      );
    } else if (data.emergencyFundMonths < 6) {
      advice.push(
        `Your emergency fund of ${data.emergencyFundMonths.toFixed(1)} months is a good start. Continue building until you reach 6 months of expenses for full financial security.`
      );
    }
  }

  // Insurance advice
  if (data.hasInsurance === false) {
    advice.push(
      'Get health insurance immediately - a family floater plan of ₹10-15 lakhs costs around ₹15,000-25,000 per year and protects your savings from medical emergencies. Also consider term insurance if you have dependents.'
    );
  }

  // Tax optimization advice
  if (data.taxSavingsPotential && data.taxSavingsPotential > 10000) {
    advice.push(
      `You can save approximately ₹${data.taxSavingsPotential.toLocaleString('en-IN')} in taxes. Maximize your 80C limit with ELSS funds (tax-saving + equity growth), contribute to NPS for additional ₹50,000 deduction, and ensure you have adequate health insurance for 80D benefits.`
    );
  }

  // Age-based advice
  if (data.age !== undefined) {
    if (data.age < 30) {
      advice.push(
        'At your age, time is your biggest asset. Consider an aggressive equity allocation (70-80%) through SIPs in diversified mutual funds. Even ₹10,000/month can grow to ₹1+ Cr in 20 years at 12% returns.'
      );
    } else if (data.age < 40) {
      advice.push(
        'This decade is crucial for wealth accumulation. Balance growth with stability - consider 60-70% equity allocation. Ensure you have adequate life insurance (10-15x annual income) to protect your family.'
      );
    } else if (data.age < 50) {
      advice.push(
        'Focus on consolidating your investments and reducing risk. Gradually shift from equity to debt (50-60% equity). Start planning for retirement corpus withdrawal strategy.'
      );
    }
  }

  // FIRE progress advice
  if (data.fireProgress !== undefined) {
    if (data.fireProgress < 25) {
      advice.push(
        `You're at ${data.fireProgress.toFixed(0)}% of your FIRE goal. Focus on increasing your SIP amount by at least ₹5,000 each year (step-up SIP) to accelerate your journey to financial independence.`
      );
    } else if (data.fireProgress >= 25 && data.fireProgress < 75) {
      advice.push(
        `Great progress at ${data.fireProgress.toFixed(0)}% of your FIRE goal! Stay consistent with your investments and avoid withdrawing for non-essential expenses. Consider adding international equity funds for diversification.`
      );
    }
  }

  // Default advice if nothing specific
  if (advice.length === 0) {
    advice.push(
      'Start with building an emergency fund of 6 months expenses, then systematically invest in a mix of PPF (safe), ELSS (tax-saving + growth), and index funds (diversified growth).'
    );
  }

  return advice.join('\n\n');
}
