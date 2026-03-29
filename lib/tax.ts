// Indian Tax Calculator - Old vs New Regime Comparison (FY 2024-25)

export interface TaxInput {
  annualSalary: number;
  section80C: number; // PPF, ELSS, EPF, etc. (max 1.5L)
  section80D: number; // Health Insurance Premium (max 25K self, 25K parents)
  hra: number; // HRA received
  rentPaid: number; // Annual rent paid
  isMetroCity: boolean;
  nps80CCD: number; // Additional NPS contribution (max 50K)
  homeLoanInterest: number; // Section 24 (max 2L for self-occupied)
  otherDeductions: number;
}

export interface TaxResult {
  oldRegime: TaxBreakdown;
  newRegime: TaxBreakdown;
  recommendation: 'old' | 'new';
  savings: number;
  suggestions: string[];
}

export interface TaxBreakdown {
  grossIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  taxBeforeCess: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  deductionBreakdown: DeductionItem[];
}

export interface DeductionItem {
  name: string;
  amount: number;
  maxLimit: number;
}

// Old Regime Tax Slabs (FY 2024-25)
function calculateOldRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 250000) return 0;
  if (taxableIncome <= 500000) return (taxableIncome - 250000) * 0.05;
  if (taxableIncome <= 1000000)
    return 12500 + (taxableIncome - 500000) * 0.2;
  return 12500 + 100000 + (taxableIncome - 1000000) * 0.3;
}

// New Regime Tax Slabs (FY 2024-25) with standard deduction
function calculateNewRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 300000) return 0;
  if (taxableIncome <= 700000) return (taxableIncome - 300000) * 0.05;
  if (taxableIncome <= 1000000)
    return 20000 + (taxableIncome - 700000) * 0.1;
  if (taxableIncome <= 1200000)
    return 20000 + 30000 + (taxableIncome - 1000000) * 0.15;
  if (taxableIncome <= 1500000)
    return 20000 + 30000 + 30000 + (taxableIncome - 1200000) * 0.2;
  return 20000 + 30000 + 30000 + 60000 + (taxableIncome - 1500000) * 0.3;
}

// HRA Exemption Calculation
function calculateHRAExemption(
  hra: number,
  rentPaid: number,
  basicSalary: number,
  isMetro: boolean
): number {
  if (rentPaid === 0) return 0;

  const hraReceived = hra;
  const rentMinusBasic = rentPaid - 0.1 * basicSalary * 12;
  const percentOfBasic = isMetro ? 0.5 * basicSalary * 12 : 0.4 * basicSalary * 12;

  return Math.max(0, Math.min(hraReceived, rentMinusBasic, percentOfBasic));
}

export function calculateTax(input: TaxInput): TaxResult {
  const suggestions: string[] = [];

  // Assume basic salary is 40% of CTC for HRA calculation
  const basicSalary = input.annualSalary * 0.4 / 12;

  // OLD REGIME CALCULATIONS
  const deductions80C = Math.min(input.section80C, 150000);
  const deductions80D = Math.min(input.section80D, 50000);
  const hraExemption = calculateHRAExemption(
    input.hra,
    input.rentPaid,
    basicSalary,
    input.isMetroCity
  );
  const npsDeduction = Math.min(input.nps80CCD, 50000);
  const homeLoanDeduction = Math.min(input.homeLoanInterest, 200000);
  const standardDeductionOld = 50000;

  const totalDeductionsOld =
    deductions80C +
    deductions80D +
    hraExemption +
    npsDeduction +
    homeLoanDeduction +
    standardDeductionOld +
    input.otherDeductions;

  const taxableIncomeOld = Math.max(0, input.annualSalary - totalDeductionsOld);
  let taxOld = calculateOldRegimeTax(taxableIncomeOld);

  // Rebate u/s 87A for old regime (if taxable income <= 5L)
  if (taxableIncomeOld <= 500000) {
    taxOld = Math.max(0, taxOld - 12500);
  }

  const cessOld = taxOld * 0.04;
  const totalTaxOld = taxOld + cessOld;

  const oldRegimeDeductions: DeductionItem[] = [
    { name: 'Section 80C', amount: deductions80C, maxLimit: 150000 },
    { name: 'Section 80D', amount: deductions80D, maxLimit: 50000 },
    { name: 'HRA Exemption', amount: hraExemption, maxLimit: input.hra },
    { name: 'NPS 80CCD(1B)', amount: npsDeduction, maxLimit: 50000 },
    { name: 'Home Loan Interest', amount: homeLoanDeduction, maxLimit: 200000 },
    { name: 'Standard Deduction', amount: standardDeductionOld, maxLimit: 50000 },
  ];

  // NEW REGIME CALCULATIONS
  const standardDeductionNew = 75000; // Increased in FY 2024-25
  const taxableIncomeNew = Math.max(0, input.annualSalary - standardDeductionNew);
  let taxNew = calculateNewRegimeTax(taxableIncomeNew);

  // Rebate u/s 87A for new regime (if taxable income <= 7L)
  if (taxableIncomeNew <= 700000) {
    taxNew = 0;
  }

  const cessNew = taxNew * 0.04;
  const totalTaxNew = taxNew + cessNew;

  const newRegimeDeductions: DeductionItem[] = [
    { name: 'Standard Deduction', amount: standardDeductionNew, maxLimit: 75000 },
  ];

  // RECOMMENDATIONS
  const recommendation: 'old' | 'new' = totalTaxOld < totalTaxNew ? 'old' : 'new';
  const savings = Math.abs(totalTaxOld - totalTaxNew);

  // Generate suggestions
  if (deductions80C < 150000) {
    suggestions.push(
      `You can save more tax by investing ₹${(150000 - deductions80C).toLocaleString('en-IN')} more in 80C instruments like ELSS, PPF, or EPF.`
    );
  }

  if (input.section80D < 25000 && input.annualSalary > 500000) {
    suggestions.push(
      'Consider getting health insurance. You can claim up to ₹25,000 under Section 80D.'
    );
  }

  if (input.nps80CCD < 50000) {
    suggestions.push(
      `Invest in NPS to claim additional ₹${(50000 - input.nps80CCD).toLocaleString('en-IN')} deduction under 80CCD(1B).`
    );
  }

  if (recommendation === 'new' && totalDeductionsOld > standardDeductionNew) {
    suggestions.push(
      'New regime is still better for you despite higher deductions in old regime. Consider simplifying your tax planning.'
    );
  }

  return {
    oldRegime: {
      grossIncome: input.annualSalary,
      totalDeductions: totalDeductionsOld,
      taxableIncome: taxableIncomeOld,
      taxBeforeCess: taxOld,
      cess: cessOld,
      totalTax: Math.round(totalTaxOld),
      effectiveRate: (totalTaxOld / input.annualSalary) * 100,
      deductionBreakdown: oldRegimeDeductions,
    },
    newRegime: {
      grossIncome: input.annualSalary,
      totalDeductions: standardDeductionNew,
      taxableIncome: taxableIncomeNew,
      taxBeforeCess: taxNew,
      cess: cessNew,
      totalTax: Math.round(totalTaxNew),
      effectiveRate: (totalTaxNew / input.annualSalary) * 100,
      deductionBreakdown: newRegimeDeductions,
    },
    recommendation,
    savings: Math.round(savings),
    suggestions,
  };
}

export function formatTaxAmount(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
