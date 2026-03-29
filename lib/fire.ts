// FIRE (Financial Independence, Retire Early) Calculator

export interface FIREInput {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyInvestment: number;
  monthlyExpenses: number;
  expectedReturn: number; // Annual return in percentage
  inflationRate: number; // Annual inflation in percentage
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
}

export interface FIREResult {
  corpusRequired: number;
  corpusAtRetirement: number;
  yearsToGoal: number;
  sipRequired: number;
  isOnTrack: boolean;
  shortfall: number;
  projections: YearlyProjection[];
  summary: string;
}

export interface YearlyProjection {
  year: number;
  age: number;
  corpus: number;
  contribution: number;
  growth: number;
}

export function calculateFIRE(input: FIREInput): FIREResult {
  const yearsToRetirement = input.retirementAge - input.currentAge;

  // Adjust expected return based on risk profile
  let adjustedReturn = input.expectedReturn;
  switch (input.riskProfile) {
    case 'conservative':
      adjustedReturn = Math.min(input.expectedReturn, 8);
      break;
    case 'moderate':
      adjustedReturn = Math.min(input.expectedReturn, 12);
      break;
    case 'aggressive':
      adjustedReturn = Math.min(input.expectedReturn, 15);
      break;
  }

  // Calculate inflation-adjusted monthly expenses at retirement
  const inflationMultiplier = Math.pow(
    1 + input.inflationRate / 100,
    yearsToRetirement
  );
  const futureMonthlyExpenses = input.monthlyExpenses * inflationMultiplier;

  // Corpus required using 25x rule (4% safe withdrawal rate)
  const corpusRequired = futureMonthlyExpenses * 12 * 25;

  // Calculate corpus at retirement with current plan
  const monthlyRate = adjustedReturn / 100 / 12;
  const totalMonths = yearsToRetirement * 12;

  // Future value of current savings
  const fvCurrentSavings =
    input.currentSavings * Math.pow(1 + adjustedReturn / 100, yearsToRetirement);

  // Future value of monthly SIP
  const fvSIP =
    input.monthlyInvestment *
    ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) *
    (1 + monthlyRate);

  const corpusAtRetirement = fvCurrentSavings + fvSIP;

  // Calculate SIP required to reach goal
  const targetAfterCurrentSavings = corpusRequired - fvCurrentSavings;
  const sipRequired =
    targetAfterCurrentSavings > 0
      ? targetAfterCurrentSavings /
        (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) *
          (1 + monthlyRate))
      : 0;

  // Calculate years to reach goal with current SIP
  let yearsToGoal = yearsToRetirement;
  if (corpusAtRetirement >= corpusRequired) {
    // Binary search for exact year
    for (let years = 1; years <= yearsToRetirement; years++) {
      const months = years * 12;
      const fvSavings =
        input.currentSavings * Math.pow(1 + adjustedReturn / 100, years);
      const fvMonthly =
        input.monthlyInvestment *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate);
      if (fvSavings + fvMonthly >= corpusRequired) {
        yearsToGoal = years;
        break;
      }
    }
  }

  // Generate yearly projections
  const projections: YearlyProjection[] = [];
  let runningCorpus = input.currentSavings;

  for (let year = 1; year <= yearsToRetirement; year++) {
    const contribution = input.monthlyInvestment * 12;
    const growth = runningCorpus * (adjustedReturn / 100);
    runningCorpus = runningCorpus + contribution + growth;

    projections.push({
      year,
      age: input.currentAge + year,
      corpus: Math.round(runningCorpus),
      contribution: Math.round(contribution),
      growth: Math.round(growth),
    });
  }

  const isOnTrack = corpusAtRetirement >= corpusRequired;
  const shortfall = isOnTrack ? 0 : corpusRequired - corpusAtRetirement;

  // Generate summary
  let summary = '';
  if (isOnTrack) {
    summary = `Great news! You're on track to achieve financial independence by age ${input.retirementAge}. Your projected corpus of ₹${formatLakhs(corpusAtRetirement)} exceeds your requirement of ₹${formatLakhs(corpusRequired)}.`;
  } else {
    summary = `You need to increase your monthly investment to ₹${Math.round(sipRequired).toLocaleString('en-IN')} to reach your FIRE goal. Current shortfall: ₹${formatLakhs(shortfall)}.`;
  }

  return {
    corpusRequired: Math.round(corpusRequired),
    corpusAtRetirement: Math.round(corpusAtRetirement),
    yearsToGoal,
    sipRequired: Math.max(0, Math.round(sipRequired)),
    isOnTrack,
    shortfall: Math.round(shortfall),
    projections,
    summary,
  };
}

export function formatLakhs(amount: number): string {
  if (amount >= 10000000) {
    return `${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `${(amount / 100000).toFixed(2)} L`;
  }
  return amount.toLocaleString('en-IN');
}

export function getRiskProfileReturns(profile: 'conservative' | 'moderate' | 'aggressive'): {
  equity: number;
  debt: number;
  expectedReturn: number;
} {
  switch (profile) {
    case 'conservative':
      return { equity: 30, debt: 70, expectedReturn: 8 };
    case 'moderate':
      return { equity: 60, debt: 40, expectedReturn: 12 };
    case 'aggressive':
      return { equity: 80, debt: 20, expectedReturn: 15 };
  }
}
