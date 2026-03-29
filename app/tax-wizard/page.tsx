'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { CurrencyInput, ToggleInput } from '@/components/InputForm';
import { TaxComparisonChart, ChartContainer } from '@/components/ChartComponent';
import { AIAdvisor } from '@/components/AIAdvisor';
import { PageTransition, SectionTransition, AnimatedCardGrid, AnimatedCardItem } from '@/components/PageTransition';
import { 
  Calculator, 
  IndianRupee,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  FileText,
  Building2,
  Heart,
  Landmark,
  Home,
  Sparkles
} from 'lucide-react';
import type { TaxResult } from '@/lib/tax';

interface FormData {
  annualSalary: number;
  section80C: number;
  section80D: number;
  hra: number;
  rentPaid: number;
  isMetroCity: boolean;
  nps80CCD: number;
  homeLoanInterest: number;
  otherDeductions: number;
}

const initialFormData: FormData = {
  annualSalary: 1500000,
  section80C: 150000,
  section80D: 25000,
  hra: 300000,
  rentPaid: 240000,
  isMetroCity: true,
  nps80CCD: 50000,
  homeLoanInterest: 0,
  otherDeductions: 0,
};

export default function TaxWizardPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [result, setResult] = useState<TaxResult | null>(null);
  const [loading, setLoading] = useState(false);

  const updateFormData = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const calculateTax = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/tax-wizard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data.data);
      }
    } catch (error) {
      console.error('Error calculating tax:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <PageTransition>
      <div className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <SectionTransition className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Calculator className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">Tax Wizard</h1>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Compare Old vs New tax regimes for FY 2024-25 and find the best option to minimize your tax liability. 
              Get personalized suggestions to maximize your tax savings.
            </p>
          </SectionTransition>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Enter Your Tax Details</CardTitle>
                <CardDescription>
                  Fill in your salary and deduction details for accurate tax comparison.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Salary Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Income</h3>
                  </div>
                  <CurrencyInput
                    id="annualSalary"
                    label="Annual Gross Salary (CTC)"
                    value={formData.annualSalary}
                    onChange={(v) => updateFormData('annualSalary', v)}
                    description="Your total annual CTC before any deductions"
                  />
                </div>

                {/* Section 80C */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Section 80C Investments</h3>
                  </div>
                  <CurrencyInput
                    id="section80C"
                    label="80C Investments"
                    value={formData.section80C}
                    onChange={(v) => updateFormData('section80C', v)}
                    max={150000}
                    description="PPF, ELSS, EPF, Life Insurance Premium, etc. (Max: ₹1,50,000)"
                  />
                  <Progress 
                    value={(formData.section80C / 150000) * 100} 
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    {formatCurrency(150000 - formData.section80C)} remaining of ₹1,50,000 limit
                  </p>
                </div>

                {/* Section 80D */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Section 80D - Health Insurance</h3>
                  </div>
                  <CurrencyInput
                    id="section80D"
                    label="Health Insurance Premium"
                    value={formData.section80D}
                    onChange={(v) => updateFormData('section80D', v)}
                    max={50000}
                    description="Self + Family: ₹25K, Parents: ₹25K (or ₹50K if senior)"
                  />
                </div>

                {/* HRA Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">HRA Details</h3>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <CurrencyInput
                      id="hra"
                      label="HRA Received (Annual)"
                      value={formData.hra}
                      onChange={(v) => updateFormData('hra', v)}
                      description="Total HRA component in your salary"
                    />
                    <CurrencyInput
                      id="rentPaid"
                      label="Rent Paid (Annual)"
                      value={formData.rentPaid}
                      onChange={(v) => updateFormData('rentPaid', v)}
                      description="Total rent paid during the year"
                    />
                  </div>
                  <ToggleInput
                    id="isMetroCity"
                    label="Metro City"
                    checked={formData.isMetroCity}
                    onCheckedChange={(v) => updateFormData('isMetroCity', v)}
                    description="Delhi, Mumbai, Chennai, Kolkata (50% of basic vs 40%)"
                  />
                </div>

                {/* Additional Deductions */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Additional Deductions</h3>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <CurrencyInput
                      id="nps80CCD"
                      label="NPS Contribution (80CCD)"
                      value={formData.nps80CCD}
                      onChange={(v) => updateFormData('nps80CCD', v)}
                      max={50000}
                      description="Additional ₹50,000 beyond 80C limit"
                    />
                    <CurrencyInput
                      id="homeLoanInterest"
                      label="Home Loan Interest"
                      value={formData.homeLoanInterest}
                      onChange={(v) => updateFormData('homeLoanInterest', v)}
                      max={200000}
                      description="Section 24 - Max ₹2,00,000 for self-occupied"
                    />
                  </div>
                  <CurrencyInput
                    id="otherDeductions"
                    label="Other Deductions"
                    value={formData.otherDeductions}
                    onChange={(v) => updateFormData('otherDeductions', v)}
                    description="80E (Education Loan), 80G (Donations), etc."
                  />
                </div>

                <div className="flex justify-end">
                  <Button size="lg" onClick={calculateTax} disabled={loading}>
                    {loading ? (
                      <>
                        <Calculator className="mr-2 h-4 w-4 animate-spin" />
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Compare Tax Regimes
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Old vs New Regime</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Old Regime</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>- Multiple deductions available</li>
                    <li>- 80C, 80D, HRA, Home Loan</li>
                    <li>- Higher tax slabs</li>
                    <li>- Best if high deductions</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">New Regime</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>- No deductions (except std)</li>
                    <li>- ₹75,000 standard deduction</li>
                    <li>- Lower tax slabs</li>
                    <li>- Simpler, better if low deductions</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">FY 2024-25 Tax Slabs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">New Regime</p>
                    <div className="text-xs space-y-1">
                      <p>0-3L: Nil</p>
                      <p>3-7L: 5%</p>
                      <p>7-10L: 10%</p>
                      <p>10-12L: 15%</p>
                      <p>12-15L: 20%</p>
                      <p>Above 15L: 30%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <SectionTransition className="mt-12 space-y-8">
            <div className="flex items-center gap-3">
              <IndianRupee className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Tax Comparison Results</h2>
            </div>

            {/* Recommendation Alert */}
            <Alert className="border-primary">
              <CheckCircle className="h-4 w-4 text-primary" />
              <AlertTitle>Recommendation: {result.recommendation === 'old' ? 'Old Regime' : 'New Regime'}</AlertTitle>
              <AlertDescription>
                You can save {formatCurrency(result.savings)} by choosing the {result.recommendation === 'old' ? 'Old' : 'New'} tax regime.
              </AlertDescription>
            </Alert>

            {/* Comparison Cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Old Regime Card */}
              <Card className={result.recommendation === 'old' ? 'border-primary border-2' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Old Regime</CardTitle>
                    {result.recommendation === 'old' && (
                      <Badge className="bg-primary">Recommended</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center py-4 bg-secondary/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Total Tax Payable</p>
                    <p className="text-3xl font-bold text-foreground">
                      {formatCurrency(result.oldRegime.totalTax)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Effective Rate: {result.oldRegime.effectiveRate.toFixed(2)}%
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Gross Income</span>
                      <span className="font-medium">{formatCurrency(result.oldRegime.grossIncome)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Deductions</span>
                      <span className="font-medium text-chart-1">-{formatCurrency(result.oldRegime.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between text-sm border-t border-border pt-2">
                      <span className="text-muted-foreground">Taxable Income</span>
                      <span className="font-medium">{formatCurrency(result.oldRegime.taxableIncome)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax Before Cess</span>
                      <span className="font-medium">{formatCurrency(result.oldRegime.taxBeforeCess)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Health & Education Cess (4%)</span>
                      <span className="font-medium">{formatCurrency(result.oldRegime.cess)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase">Deduction Breakdown</p>
                    {result.oldRegime.deductionBreakdown.map((item) => (
                      <div key={item.name} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{item.name}</span>
                        <span>{formatCurrency(item.amount)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* New Regime Card */}
              <Card className={result.recommendation === 'new' ? 'border-primary border-2' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>New Regime</CardTitle>
                    {result.recommendation === 'new' && (
                      <Badge className="bg-primary">Recommended</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center py-4 bg-secondary/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Total Tax Payable</p>
                    <p className="text-3xl font-bold text-foreground">
                      {formatCurrency(result.newRegime.totalTax)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Effective Rate: {result.newRegime.effectiveRate.toFixed(2)}%
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Gross Income</span>
                      <span className="font-medium">{formatCurrency(result.newRegime.grossIncome)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Standard Deduction</span>
                      <span className="font-medium text-chart-1">-{formatCurrency(result.newRegime.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between text-sm border-t border-border pt-2">
                      <span className="text-muted-foreground">Taxable Income</span>
                      <span className="font-medium">{formatCurrency(result.newRegime.taxableIncome)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax Before Cess</span>
                      <span className="font-medium">{formatCurrency(result.newRegime.taxBeforeCess)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Health & Education Cess (4%)</span>
                      <span className="font-medium">{formatCurrency(result.newRegime.cess)}</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-xs text-muted-foreground">
                      New regime offers lower tax slabs but no deductions except standard deduction of ₹75,000
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Visual Comparison */}
            <ChartContainer
              title="Tax Comparison"
              description="Visual comparison of tax payable under both regimes"
            >
              <TaxComparisonChart
                oldRegime={result.oldRegime.totalTax}
                newRegime={result.newRegime.totalTax}
                height={250}
              />
            </ChartContainer>

            {/* Savings Summary */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <p className="text-sm text-muted-foreground mb-1">By choosing {result.recommendation === 'old' ? 'Old' : 'New'} Regime, you save</p>
                    <p className="text-4xl font-bold text-primary">{formatCurrency(result.savings)}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{result.recommendation === 'old' ? 'New Regime' : 'Old Regime'}</span>
                    <ArrowRight className="h-4 w-4" />
                    <span className="font-bold text-primary">{result.recommendation === 'old' ? 'Old Regime' : 'New Regime'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Suggestions */}
            {result.suggestions.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-chart-3" />
                    <CardTitle>Tax Saving Suggestions</CardTitle>
                  </div>
                  <CardDescription>Maximize your tax savings with these recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-3 rounded-lg bg-secondary/50 p-4">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {index + 1}
                        </span>
                        <p className="text-sm text-foreground">{suggestion}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* AI Advisor */}
            <AIAdvisor
              data={{
                taxSavingsPotential: result.savings,
                monthlyIncome: formData.annualSalary / 12,
              }}
            />
          </SectionTransition>
        )}
        </div>
      </div>
    </PageTransition>
  );
}
