'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CurrencyInput, ToggleInput } from '@/components/InputForm';
import { HealthScoreCircle, ScoreCard } from '@/components/ScoreCard';
import { ScoreBreakdownChart, AllocationPieChart, ChartContainer } from '@/components/ChartComponent';
import { AIAdvisor } from '@/components/AIAdvisor';
import { Gamification } from '@/components/Gamification';

import { 
  Heart, 
  Shield, 
  TrendingUp, 
  Wallet, 
  PiggyBank,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Calculator
} from 'lucide-react';
import type { HealthScoreResult } from '@/lib/finance';

interface FormData {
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

const initialFormData: FormData = {
  monthlyIncome: 100000,
  monthlyExpenses: 60000,
  monthlySavings: 25000,
  totalLoans: 500000,
  emergencyFund: 200000,
  hasHealthInsurance: true,
  hasLifeInsurance: false,
  investments: {
    equity: 300000,
    debt: 150000,
    gold: 50000,
    realEstate: 0,
    fd: 100000,
  },
};

export default function HealthScorePage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [result, setResult] = useState<HealthScoreResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [gamificationData, setGamificationData] = useState<{
    streak: number;
    longestStreak: number;
    level: number;
    xp: number;
    xpToNextLevel: number;
    badges: Array<{
      id: string;
      name: string;
      description: string;
      icon: string;
      earnedAt?: Date;
      progress: number;
      requirement: string;
    }>;
    earnedBadges: number;
    totalBadges: number;
    overallProgress: number;
    motivationalMessage: string;
  } | null>(null);

  const updateFormData = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const updateInvestment = (key: keyof FormData['investments'], value: number) => {
    setFormData((prev) => ({
      ...prev,
      investments: { ...prev.investments, [key]: value },
    }));
  };

  const calculateScore = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/health-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data.data);

        const savingsRate = formData.monthlyIncome > 0 
          ? (formData.monthlySavings / formData.monthlyIncome) * 100 
          : 0;
        const emergencyFundMonths = formData.monthlyExpenses > 0 
          ? formData.emergencyFund / formData.monthlyExpenses 
          : 0;
        const debtRatio = formData.monthlyIncome > 0
          ? (formData.totalLoans / (formData.monthlyIncome * 12)) * 100
          : 0;
        const totalInvestments = Object.values(formData.investments).reduce((a, b) => a + b, 0);

        const gamificationResponse = await fetch('/api/gamification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            currentHealthScore: data.data.totalScore,
            monthlySavingsConsistency: Math.min(12, Math.floor(savingsRate / 5)),
            hasFirstInvestment: totalInvestments > 0,
            taxSavingsUsed: Math.min(150000, totalInvestments * 0.3),
            emergencyFundMonths,
            savingsRate,
            debtRatio,
          }),
        });

        if (gamificationResponse.ok) {
          const gamificationResult = await gamificationResponse.json();
          setGamificationData(gamificationResult);
        }
      }
    } catch (error) {
      console.error('Error calculating score:', error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreVariant = (score: number): 'success' | 'warning' | 'danger' => {
    if (score >= 75) return 'success';
    if (score >= 50) return 'warning';
    return 'danger';
  };

  const breakdownData = result
    ? [
        { category: 'Emergency Fund', score: result.breakdown.emergencyFundScore, maxScore: 20 },
        { category: 'Savings Rate', score: result.breakdown.savingsRateScore, maxScore: 25 },
        { category: 'Debt Ratio', score: result.breakdown.debtRatioScore, maxScore: 20 },
        { category: 'Insurance', score: result.breakdown.insuranceScore, maxScore: 15 },
        { category: 'Diversification', score: result.breakdown.diversificationScore, maxScore: 20 },
      ]
    : [];

  const investmentData = [
    { name: 'Equity', value: formData.investments.equity },
    { name: 'Debt', value: formData.investments.debt },
    { name: 'Gold', value: formData.investments.gold },
    { name: 'Real Estate', value: formData.investments.realEstate },
    { name: 'FD', value: formData.investments.fd },
  ];

  const savingsRate = formData.monthlyIncome > 0 
    ? (formData.monthlySavings / formData.monthlyIncome) * 100 
    : 0;
  
  const emergencyFundMonths = formData.monthlyExpenses > 0 
    ? formData.emergencyFund / formData.monthlyExpenses 
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid gap-12 lg:grid-cols-2 items-center py-16 sm:py-24">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-chart-4/10 text-sm font-medium text-chart-4 w-fit">
                <Heart className="h-4 w-4" />
                Financial Wellness
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground">
                Your Money,
                <span className="block bg-gradient-to-r from-chart-4 to-chart-1 bg-clip-text text-transparent">
                  Decoded
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Get instant insights into your financial health with our AI-powered analysis. 
                Understand your strengths and discover opportunities to improve.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              <Button size="lg" className="gap-2">
                Start Analysis
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 lg:h-full min-h-96 hidden lg:block">
            <div className="absolute inset-0 glass-panel rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-40 h-40 rounded-full bg-gradient-to-br from-chart-4/20 to-chart-1/20 mb-4">
                  <Heart className="w-20 h-20 text-chart-4 opacity-50" />
                </div>
                <p className="text-sm text-muted-foreground">Health Check</p>
              </div>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="py-12">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="glass-card border-0 shadow-2xl">
                <CardHeader className="pb-8">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">Calculate Your Score</CardTitle>
                    <CardDescription>
                      Provide your financial details to get personalized insights and recommendations
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="income" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="income">Income & Expenses</TabsTrigger>
                      <TabsTrigger value="insurance">Insurance</TabsTrigger>
                      <TabsTrigger value="investments">Investments</TabsTrigger>
                    </TabsList>

                    <TabsContent value="income" className="space-y-6 pt-6">
                      <div className="grid gap-6 sm:grid-cols-2">
                        <CurrencyInput
                          id="monthlyIncome"
                          label="Monthly Income"
                          value={formData.monthlyIncome}
                          onChange={(v) => updateFormData('monthlyIncome', v)}
                          description="Your total monthly take-home salary"
                        />
                        <CurrencyInput
                          id="monthlyExpenses"
                          label="Monthly Expenses"
                          value={formData.monthlyExpenses}
                          onChange={(v) => updateFormData('monthlyExpenses', v)}
                          description="Total monthly spending including EMIs"
                        />
                        <CurrencyInput
                          id="monthlySavings"
                          label="Monthly Savings"
                          value={formData.monthlySavings}
                          onChange={(v) => updateFormData('monthlySavings', v)}
                          description="Amount you save/invest each month"
                        />
                        <CurrencyInput
                          id="totalLoans"
                          label="Total Outstanding Loans"
                          value={formData.totalLoans}
                          onChange={(v) => updateFormData('totalLoans', v)}
                          description="Home loan, car loan, personal loans, etc."
                        />
                        <CurrencyInput
                          id="emergencyFund"
                          label="Emergency Fund"
                          value={formData.emergencyFund}
                          onChange={(v) => updateFormData('emergencyFund', v)}
                          description="Liquid savings for emergencies"
                          className="sm:col-span-2"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="insurance" className="space-y-6 pt-6">
                      <div className="space-y-6">
                        <ToggleInput
                          id="healthInsurance"
                          label="Health Insurance"
                          checked={formData.hasHealthInsurance}
                          onCheckedChange={(v) => updateFormData('hasHealthInsurance', v)}
                          description="Do you have health insurance coverage?"
                        />
                        <ToggleInput
                          id="lifeInsurance"
                          label="Life Insurance (Term)"
                          checked={formData.hasLifeInsurance}
                          onCheckedChange={(v) => updateFormData('hasLifeInsurance', v)}
                          description="Do you have term life insurance?"
                        />
                      </div>
                      <Alert>
                        <Shield className="h-4 w-4" />
                        <AlertTitle>Insurance is Essential</AlertTitle>
                        <AlertDescription>
                          Health insurance protects your savings from medical emergencies. 
                          Term life insurance secures your family&apos;s financial future.
                        </AlertDescription>
                      </Alert>
                    </TabsContent>

                    <TabsContent value="investments" className="space-y-6 pt-6">
                      <div className="grid gap-6 sm:grid-cols-2">
                        <CurrencyInput
                          id="equity"
                          label="Equity (Stocks/MF)"
                          value={formData.investments.equity}
                          onChange={(v) => updateInvestment('equity', v)}
                          description="Stocks, ELSS, equity mutual funds"
                        />
                        <CurrencyInput
                          id="debt"
                          label="Debt Funds"
                          value={formData.investments.debt}
                          onChange={(v) => updateInvestment('debt', v)}
                          description="Debt mutual funds, bonds"
                        />
                        <CurrencyInput
                          id="gold"
                          label="Gold"
                          value={formData.investments.gold}
                          onChange={(v) => updateInvestment('gold', v)}
                          description="Physical gold, SGBs, gold ETFs"
                        />
                        <CurrencyInput
                          id="fd"
                          label="Fixed Deposits"
                          value={formData.investments.fd}
                          onChange={(v) => updateInvestment('fd', v)}
                          description="Bank FDs, company deposits"
                        />
                        <CurrencyInput
                          id="realEstate"
                          label="Real Estate"
                          value={formData.investments.realEstate}
                          onChange={(v) => updateInvestment('realEstate', v)}
                          description="Investment property (not primary home)"
                          className="sm:col-span-2"
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-8 flex justify-end">
                    <Button size="lg" onClick={calculateScore} disabled={loading}>
                      {loading ? (
                        <>
                          <Calculator className="mr-2 h-4 w-4 animate-spin" />
                          Calculating...
                        </>
                      ) : (
                        <>
                          <Calculator className="mr-2 h-4 w-4" />
                          Calculate My Score
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <PiggyBank className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Savings Rate</span>
                    </div>
                    <span className="font-semibold text-foreground">{savingsRate.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Emergency Fund</span>
                    </div>
                    <span className="font-semibold text-foreground">{emergencyFundMonths.toFixed(1)} months</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wallet className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Debt-to-Income</span>
                    </div>
                    <span className="font-semibold text-foreground">
                      {((formData.totalLoans / (formData.monthlyIncome * 12)) || 0).toFixed(1)}x
                    </span>
                  </div>
                </CardContent>
              </Card>

              <ChartContainer title="Investment Allocation" description="Your current portfolio mix">
                <AllocationPieChart data={investmentData} height={200} />
              </ChartContainer>
            </div>
          </div>

        {/* Results Section */}
        {result && (
          <div className="py-16 space-y-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-sm font-medium text-primary w-fit">
                <TrendingUp className="h-4 w-4" />
                Your Analysis
              </div>
              <h2 className="text-4xl font-bold text-foreground">Financial Health Snapshot</h2>
              <p className="text-lg text-muted-foreground">Here's your comprehensive financial assessment</p>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid gap-6 lg:grid-cols-4 auto-rows-max">
              {/* Main Score - Featured */}
              <Card className="lg:col-span-2 lg:row-span-2 glass-card border-0 shadow-xl">
                  <CardContent className="flex flex-col items-center justify-center py-8">
                    <HealthScoreCircle 
                      score={result.totalScore} 
                      size="lg" 
                      label="Money Health Score" 
                    />
                    <div className="mt-4 flex items-center gap-2">
                      {result.riskLevel === 'low' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-chart-1/10 px-3 py-1 text-sm font-medium text-chart-1">
                          <CheckCircle className="h-4 w-4" />
                          Low Risk
                        </span>
                      )}
                      {result.riskLevel === 'medium' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-chart-3/10 px-3 py-1 text-sm font-medium text-chart-3">
                          <AlertTriangle className="h-4 w-4" />
                          Medium Risk
                        </span>
                      )}
                      {result.riskLevel === 'high' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive">
                          <AlertTriangle className="h-4 w-4" />
                          High Risk
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>

              {/* Score Breakdown - Full Width */}
              <Card className="lg:col-span-4 glass-card border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle>Score Breakdown</CardTitle>
                    <CardDescription>How each category contributes to your total score</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScoreBreakdownChart data={breakdownData} height={250} />
                  </CardContent>
                </Card>
              </div>

              {/* Score Cards Grid */}
              <div className="lg:col-span-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div className="glass-light rounded-xl p-4 transition-all hover:shadow-lg">
                  <ScoreCard
                    title="Emergency Fund"
                    score={result.breakdown.emergencyFundScore}
                    maxScore={20}
                    icon={Shield}
                    variant={getScoreVariant(result.breakdown.emergencyFundScore * 5)}
                  />
                </div>
                <div className="glass-light rounded-xl p-4 transition-all hover:shadow-lg">
                  <ScoreCard
                    title="Savings Rate"
                    score={result.breakdown.savingsRateScore}
                    maxScore={25}
                    icon={PiggyBank}
                    variant={getScoreVariant(result.breakdown.savingsRateScore * 4)}
                  />
                </div>
                <div className="glass-light rounded-xl p-4 transition-all hover:shadow-lg">
                  <ScoreCard
                    title="Debt Ratio"
                    score={result.breakdown.debtRatioScore}
                    maxScore={20}
                    icon={Wallet}
                    variant={getScoreVariant(result.breakdown.debtRatioScore * 5)}
                  />
                </div>
                <div className="glass-light rounded-xl p-4 transition-all hover:shadow-lg">
                  <ScoreCard
                    title="Insurance"
                    score={result.breakdown.insuranceScore}
                    maxScore={15}
                    icon={Heart}
                    variant={getScoreVariant((result.breakdown.insuranceScore / 15) * 100)}
                  />
                </div>
                <div className="glass-light rounded-xl p-4 transition-all hover:shadow-lg">
                  <ScoreCard
                    title="Diversification"
                    score={result.breakdown.diversificationScore}
                    maxScore={20}
                    icon={TrendingUp}
                    variant={getScoreVariant(result.breakdown.diversificationScore * 5)}
                  />
                </div>
              </div>

              {/* Suggestions */}
              {result.suggestions.length > 0 && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-chart-3" />
                      <CardTitle>Recommendations</CardTitle>
                    </div>
                    <CardDescription>Personalized suggestions to improve your financial health</CardDescription>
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
                  healthScore: result.totalScore,
                  age: 35,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
