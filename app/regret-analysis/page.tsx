'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { CurrencyInput } from '@/components/InputForm';
import { Spinner } from '@/components/ui/spinner';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import {
  Brain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Info,
  ArrowRight,
  Target,
  Shield,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RegretAnalysisResult, YearlyProjection } from '@/lib/regret';

type RiskLevel = 'low' | 'medium' | 'high';

const RISK_COLORS = {
  low: 'text-emerald-600',
  medium: 'text-amber-600',
  high: 'text-red-600',
};

const RISK_BG = {
  low: 'bg-emerald-500/10 border-emerald-500/20',
  medium: 'bg-amber-500/10 border-amber-500/20',
  high: 'bg-red-500/10 border-red-500/20',
};

export default function RegretAnalysisPage() {
  const [investmentAmount, setInvestmentAmount] = useState(100000);
  const [durationYears, setDurationYears] = useState(10);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('medium');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RegretAnalysisResult & { explanations: string[] } | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/regret-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          investmentAmount,
          durationYears,
          riskLevel,
        }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (value: number) =>
    `₹${value.toLocaleString('en-IN')}`;

  const getRegretColor = (score: number) => {
    if (score < 30) return 'text-emerald-600';
    if (score < 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getRegretBg = (score: number) => {
    if (score < 30) return 'bg-emerald-500';
    if (score < 60) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background py-8">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Regret Minimization AI</h1>
          </div>
          <p className="text-muted-foreground">
            Make better investment decisions by understanding potential outcomes and minimizing future regret.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">Investment Parameters</CardTitle>
              <CardDescription>
                Enter your investment details to analyze potential outcomes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <CurrencyInput
                label="Investment Amount"
                value={investmentAmount}
                onChange={setInvestmentAmount}
              />

              <div className="space-y-3">
                <Label>Investment Duration: {durationYears} years</Label>
                <Slider
                  value={[durationYears]}
                  onValueChange={(v) => setDurationYears(v[0])}
                  min={1}
                  max={30}
                  step={1}
                  className="py-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 year</span>
                  <span>30 years</span>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Risk Tolerance</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as RiskLevel[]).map((level) => (
                    <button
                      key={level}
                      onClick={() => setRiskLevel(level)}
                      className={cn(
                        'flex flex-col items-center gap-1 p-3 rounded-lg border-2 transition-all',
                        riskLevel === level
                          ? RISK_BG[level]
                          : 'border-border hover:border-muted-foreground/30'
                      )}
                    >
                      {level === 'low' && <Shield className={cn('h-5 w-5', RISK_COLORS[level])} />}
                      {level === 'medium' && <Target className={cn('h-5 w-5', RISK_COLORS[level])} />}
                      {level === 'high' && <Zap className={cn('h-5 w-5', RISK_COLORS[level])} />}
                      <span className="text-xs font-medium capitalize">{level}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Spinner className="mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Analyze Outcomes
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            {result ? (
              <>
                {/* Regret Score Card */}
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2">
                      {/* Score */}
                      <div className="p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border">
                        <p className="text-sm text-muted-foreground mb-2">Regret Score</p>
                        <div className="relative">
                          <svg className="w-32 h-32 transform -rotate-90">
                            <circle
                              cx="64"
                              cy="64"
                              r="56"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="8"
                              className="text-muted/30"
                            />
                            <circle
                              cx="64"
                              cy="64"
                              r="56"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="8"
                              strokeDasharray={`${(result.regretScore / 100) * 352} 352`}
                              className={getRegretBg(result.regretScore)}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className={cn('text-3xl font-bold', getRegretColor(result.regretScore))}>
                              {result.regretScore}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          {result.regretScore < 30 ? 'Low regret potential' :
                           result.regretScore < 60 ? 'Moderate regret potential' :
                           'High regret potential'}
                        </p>
                      </div>

                      {/* Key Metrics */}
                      <div className="p-6 space-y-4">
                        <div className="flex items-start gap-3">
                          <TrendingUp className="h-5 w-5 text-emerald-500 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Best Case</p>
                            <p className="text-lg font-bold text-emerald-600">
                              {formatCurrency(result.bestCase.finalValue)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              +{formatCurrency(result.bestCase.totalGain)} gain
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <TrendingDown className="h-5 w-5 text-red-500 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Worst Case</p>
                            <p className="text-lg font-bold text-amber-600">
                              {formatCurrency(result.worstCase.finalValue)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              +{formatCurrency(result.worstCase.totalGain)} gain
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-primary mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Expected Return</p>
                            <p className="text-lg font-bold text-primary">
                              {formatCurrency(result.expectedReturn.finalValue)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              +{formatCurrency(result.expectedReturn.totalGain)} gain
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendation */}
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-sm text-foreground leading-relaxed">
                        {result.recommendation}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Charts */}
                <Tabs defaultValue="projection" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="projection">Growth Projection</TabsTrigger>
                    <TabsTrigger value="comparison">Scenario Comparison</TabsTrigger>
                  </TabsList>

                  <TabsContent value="projection">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Projected Growth Over Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="h-[300px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={result.yearlyProjections}>
                              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                              <XAxis
                                dataKey="year"
                                tick={{ fontSize: 12 }}
                                tickFormatter={(v) => `Y${v}`}
                              />
                              <YAxis
                                tick={{ fontSize: 12 }}
                                tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                              />
                              <Tooltip
                                formatter={(value: number) => formatCurrency(value)}
                                labelFormatter={(label) => `Year ${label}`}
                              />
                              <Legend />
                              <Line
                                type="monotone"
                                dataKey="conservative"
                                stroke="#10b981"
                                strokeWidth={2}
                                dot={false}
                                name="Conservative"
                              />
                              <Line
                                type="monotone"
                                dataKey="moderate"
                                stroke="#f59e0b"
                                strokeWidth={2}
                                dot={false}
                                name="Moderate"
                              />
                              <Line
                                type="monotone"
                                dataKey="aggressive"
                                stroke="#ef4444"
                                strokeWidth={2}
                                dot={false}
                                name="Aggressive"
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="comparison">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Final Value Comparison</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="h-[300px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={[
                                {
                                  name: 'Conservative',
                                  value: result.scenarios.conservative.finalValue,
                                  gain: result.scenarios.conservative.totalGain,
                                },
                                {
                                  name: 'Moderate',
                                  value: result.scenarios.moderate.finalValue,
                                  gain: result.scenarios.moderate.totalGain,
                                },
                                {
                                  name: 'Aggressive',
                                  value: result.scenarios.aggressive.finalValue,
                                  gain: result.scenarios.aggressive.totalGain,
                                },
                              ]}
                              layout="vertical"
                            >
                              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                              <XAxis
                                type="number"
                                tick={{ fontSize: 12 }}
                                tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                              />
                              <YAxis
                                type="category"
                                dataKey="name"
                                tick={{ fontSize: 12 }}
                                width={100}
                              />
                              <Tooltip
                                formatter={(value: number) => formatCurrency(value)}
                              />
                              <Bar
                                dataKey="value"
                                fill="hsl(var(--primary))"
                                radius={[0, 4, 4, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>

                {/* Detailed Scenarios */}
                <div className="grid md:grid-cols-3 gap-4">
                  {Object.entries(result.scenarios).map(([key, scenario]) => (
                    <Card
                      key={key}
                      className={cn(
                        'transition-all',
                        key === 'conservative' && 'border-emerald-500/30 hover:border-emerald-500/50',
                        key === 'moderate' && 'border-amber-500/30 hover:border-amber-500/50',
                        key === 'aggressive' && 'border-red-500/30 hover:border-red-500/50'
                      )}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base capitalize">{key}</CardTitle>
                          <Badge
                            variant="secondary"
                            className={cn(
                              key === 'conservative' && 'bg-emerald-500/10 text-emerald-600',
                              key === 'moderate' && 'bg-amber-500/10 text-amber-600',
                              key === 'aggressive' && 'bg-red-500/10 text-red-600'
                            )}
                          >
                            {(scenario.returnRate * 100).toFixed(0)}% p.a.
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-foreground mb-1">
                          {formatCurrency(scenario.finalValue)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          +{formatCurrency(scenario.totalGain)} gain
                        </p>
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-xs text-muted-foreground">
                            ~{formatCurrency(scenario.monthlyEquivalent)}/month equivalent
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* AI Explanations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      AI Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {result.explanations.map((explanation, i) => (
                      <div key={i} className="flex gap-3">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1" />
                        <p className="text-sm text-muted-foreground">{explanation}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="lg:col-span-2 border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <Brain className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Run Your Analysis
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Enter your investment parameters and click "Analyze Outcomes" to see
                    potential scenarios and minimize future regret.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
