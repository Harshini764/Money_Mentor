'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { CurrencyInput, NumberInput, SelectInput, SliderInput } from '@/components/InputForm';
import { MetricCard } from '@/components/ScoreCard';
import { CorpusGrowthChart, ChartContainer } from '@/components/ChartComponent';
import { AIAdvisor } from '@/components/AIAdvisor';
import { PageTransition, SectionTransition, AnimatedCardGrid, AnimatedCardItem } from '@/components/PageTransition';
import { 
  Flame, 
  Target,
  TrendingUp,
  Calendar,
  IndianRupee,
  CheckCircle,
  AlertTriangle,
  Calculator,
  Sparkles
} from 'lucide-react';
import { formatLakhs, getRiskProfileReturns, type FIREResult } from '@/lib/fire';

interface FormData {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyInvestment: number;
  monthlyExpenses: number;
  expectedReturn: number;
  inflationRate: number;
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
}

const initialFormData: FormData = {
  currentAge: 30,
  retirementAge: 50,
  currentSavings: 1000000,
  monthlyInvestment: 50000,
  monthlyExpenses: 60000,
  expectedReturn: 12,
  inflationRate: 6,
  riskProfile: 'moderate',
};

const riskProfiles = [
  { value: 'conservative', label: 'Conservative (8% return)' },
  { value: 'moderate', label: 'Moderate (12% return)' },
  { value: 'aggressive', label: 'Aggressive (15% return)' },
];

export default function FIREPlannerPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [result, setResult] = useState<FIREResult | null>(null);
  const [loading, setLoading] = useState(false);

  const updateFormData = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => {
      const newData = { ...prev, [key]: value };
      
      // Update expected return based on risk profile
      if (key === 'riskProfile') {
        const profile = getRiskProfileReturns(value as FormData['riskProfile']);
        newData.expectedReturn = profile.expectedReturn;
      }
      
      return newData;
    });
  };

  const calculateFIRE = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/fire-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data.data);
      }
    } catch (error) {
      console.error('Error calculating FIRE:', error);
    } finally {
      setLoading(false);
    }
  };

  const yearsToRetirement = formData.retirementAge - formData.currentAge;
  const riskInfo = getRiskProfileReturns(formData.riskProfile);

  return (
    <PageTransition>
      <div className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <SectionTransition className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-3/10">
                <Flame className="h-5 w-5 text-chart-3" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">FIRE Planner</h1>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Plan your path to Financial Independence and Early Retirement. Calculate your target corpus, 
              required SIP, and track your progress with detailed projections.
            </p>
          </SectionTransition>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Your FIRE Parameters</CardTitle>
                <CardDescription>
                  Enter your current age, savings, and investment details to calculate your FIRE journey.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Age Section */}
                <div className="space-y-6">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Age & Timeline</h3>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <SliderInput
                      id="currentAge"
                      label="Current Age"
                      value={formData.currentAge}
                      onValueChange={(v) => updateFormData('currentAge', v)}
                      min={18}
                      max={60}
                      formatValue={(v) => `${v} years`}
                    />
                    <SliderInput
                      id="retirementAge"
                      label="Target Retirement Age"
                      value={formData.retirementAge}
                      onValueChange={(v) => updateFormData('retirementAge', v)}
                      min={formData.currentAge + 5}
                      max={70}
                      formatValue={(v) => `${v} years`}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 rounded-lg bg-secondary/50 p-4">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      You have <span className="font-bold text-foreground">{yearsToRetirement} years</span> to reach your FIRE goal
                    </span>
                  </div>
                </div>

                {/* Financial Section */}
                <div className="space-y-6">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Financial Details</h3>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <CurrencyInput
                      id="currentSavings"
                      label="Current Savings/Investments"
                      value={formData.currentSavings}
                      onChange={(v) => updateFormData('currentSavings', v)}
                      description="Total value of all your investments"
                    />
                    <CurrencyInput
                      id="monthlyInvestment"
                      label="Monthly Investment (SIP)"
                      value={formData.monthlyInvestment}
                      onChange={(v) => updateFormData('monthlyInvestment', v)}
                      description="Amount you can invest each month"
                    />
                    <CurrencyInput
                      id="monthlyExpenses"
                      label="Monthly Expenses"
                      value={formData.monthlyExpenses}
                      onChange={(v) => updateFormData('monthlyExpenses', v)}
                      description="Current monthly expenses (will be adjusted for inflation)"
                      className="sm:col-span-2"
                    />
                  </div>
                </div>

                {/* Risk Profile Section */}
                <div className="space-y-6">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Investment Strategy</h3>
                  <SelectInput
                    id="riskProfile"
                    label="Risk Profile"
                    value={formData.riskProfile}
                    onValueChange={(v) => updateFormData('riskProfile', v as FormData['riskProfile'])}
                    options={riskProfiles}
                    description="Your risk tolerance affects expected returns"
                  />
                  
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg border border-border bg-card p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Equity Allocation</p>
                      <p className="text-lg font-bold text-foreground">{riskInfo.equity}%</p>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Debt Allocation</p>
                      <p className="text-lg font-bold text-foreground">{riskInfo.debt}%</p>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Expected Return</p>
                      <p className="text-lg font-bold text-primary">{riskInfo.expectedReturn}%</p>
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <SliderInput
                      id="inflationRate"
                      label="Expected Inflation"
                      value={formData.inflationRate}
                      onValueChange={(v) => updateFormData('inflationRate', v)}
                      min={4}
                      max={10}
                      step={0.5}
                      formatValue={(v) => `${v}%`}
                      description="Average inflation rate assumption"
                    />
                    <SliderInput
                      id="expectedReturn"
                      label="Expected Return"
                      value={formData.expectedReturn}
                      onValueChange={(v) => updateFormData('expectedReturn', v)}
                      min={6}
                      max={18}
                      step={0.5}
                      formatValue={(v) => `${v}%`}
                      description="Adjust based on your portfolio"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button size="lg" onClick={calculateFIRE} disabled={loading}>
                    {loading ? (
                      <>
                        <Calculator className="mr-2 h-4 w-4 animate-spin" />
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Calculate My FIRE Plan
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
                <CardTitle className="text-base">What is FIRE?</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-3">
                <p>
                  <strong className="text-foreground">FIRE</strong> stands for Financial Independence, Retire Early. 
                  It&apos;s a movement focused on aggressive saving and investing to achieve financial freedom.
                </p>
                <p>
                  The goal is to accumulate a corpus large enough that the returns can cover your expenses indefinitely, 
                  typically using the <strong className="text-foreground">4% safe withdrawal rate</strong>.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">The 25x Rule</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Your FIRE corpus should be 25 times your annual expenses. This ensures your money lasts 30+ years in retirement.
                </p>
                <div className="rounded-lg bg-primary/10 p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Your Current Target</p>
                  <p className="text-2xl font-bold text-primary">
                    {formatLakhs(formData.monthlyExpenses * 12 * 25)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">(before inflation adjustment)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <SectionTransition className="mt-12 space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Your FIRE Projection</h2>
              </div>
              {result.isOnTrack ? (
                <Badge className="bg-chart-1/10 text-chart-1 hover:bg-chart-1/20">
                  <CheckCircle className="mr-1 h-4 w-4" />
                  On Track
                </Badge>
              ) : (
                <Badge variant="destructive" className="bg-destructive/10 text-destructive hover:bg-destructive/20">
                  <AlertTriangle className="mr-1 h-4 w-4" />
                  Needs Adjustment
                </Badge>
              )}
            </div>

            {/* Summary Alert */}
            <Alert className={result.isOnTrack ? 'border-chart-1' : 'border-destructive'}>
              {result.isOnTrack ? (
                <CheckCircle className="h-4 w-4 text-chart-1" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-destructive" />
              )}
              <AlertTitle>{result.isOnTrack ? 'Great News!' : 'Action Needed'}</AlertTitle>
              <AlertDescription>{result.summary}</AlertDescription>
            </Alert>

            {/* Metrics Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Target Corpus"
                value={formatLakhs(result.corpusRequired)}
                subtitle="Required for FIRE"
                icon={Target}
              />
              <MetricCard
                title="Projected Corpus"
                value={formatLakhs(result.corpusAtRetirement)}
                subtitle={`At age ${formData.retirementAge}`}
                icon={IndianRupee}
                trend={result.isOnTrack ? 'up' : 'down'}
                trendValue={result.isOnTrack ? 'Sufficient' : 'Shortfall'}
              />
              <MetricCard
                title="Years to Goal"
                value={`${result.yearsToGoal} years`}
                subtitle={`Retire by age ${formData.currentAge + result.yearsToGoal}`}
                icon={Calendar}
              />
              <MetricCard
                title="Required SIP"
                value={`₹${result.sipRequired.toLocaleString('en-IN')}`}
                subtitle="Monthly investment needed"
                icon={TrendingUp}
                trend={formData.monthlyInvestment >= result.sipRequired ? 'up' : 'down'}
                trendValue={formData.monthlyInvestment >= result.sipRequired ? 'Covered' : 'Increase SIP'}
              />
            </div>

            {/* Shortfall Card */}
            {!result.isOnTrack && result.shortfall > 0 && (
              <Card className="border-destructive/50">
                <CardContent className="py-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <p className="text-sm text-muted-foreground">Projected Shortfall</p>
                      <p className="text-3xl font-bold text-destructive">{formatLakhs(result.shortfall)}</p>
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-sm text-muted-foreground">Increase SIP by</p>
                      <p className="text-3xl font-bold text-foreground">
                        ₹{(result.sipRequired - formData.monthlyInvestment).toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-muted-foreground">per month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Growth Chart */}
            <ChartContainer
              title="Corpus Growth Projection"
              description="Your investment growth over time vs. the target corpus"
            >
              <CorpusGrowthChart
                data={result.projections}
                targetCorpus={result.corpusRequired}
                height={400}
              />
            </ChartContainer>

            {/* Yearly Projections Table */}
            <Card>
              <CardHeader>
                <CardTitle>Year-by-Year Breakdown</CardTitle>
                <CardDescription>Detailed projection of your corpus growth</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-3 px-4 text-left font-medium text-muted-foreground">Year</th>
                        <th className="py-3 px-4 text-left font-medium text-muted-foreground">Age</th>
                        <th className="py-3 px-4 text-right font-medium text-muted-foreground">Contribution</th>
                        <th className="py-3 px-4 text-right font-medium text-muted-foreground">Growth</th>
                        <th className="py-3 px-4 text-right font-medium text-muted-foreground">Total Corpus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.projections.slice(0, 10).map((projection, index) => (
                        <tr key={index} className="border-b border-border last:border-0">
                          <td className="py-3 px-4 text-foreground">{projection.year}</td>
                          <td className="py-3 px-4 text-foreground">{projection.age}</td>
                          <td className="py-3 px-4 text-right text-muted-foreground">
                            ₹{projection.contribution.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-right text-chart-1">
                            +₹{projection.growth.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-right font-medium text-foreground">
                            {formatLakhs(projection.corpus)}
                          </td>
                        </tr>
                      ))}
                      {result.projections.length > 10 && (
                        <tr>
                          <td colSpan={5} className="py-3 px-4 text-center text-muted-foreground">
                            ... and {result.projections.length - 10} more years
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* AI Advisor */}
            <AIAdvisor
              data={{
                fireProgress: (result.corpusAtRetirement / result.corpusRequired) * 100,
                age: formData.currentAge,
                monthlyIncome: formData.monthlyInvestment * 2, // Approximate
                monthlyExpenses: formData.monthlyExpenses,
              }}
            />
          </SectionTransition>
        )}
        </div>
      </div>
    </PageTransition>
  );
}
