'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  Flame, 
  Calculator, 
  TrendingUp, 
  Shield, 
  Target,
  ArrowRight,
  Sparkles,
  IndianRupee,
  PiggyBank,
  MessageCircle,
  Brain,
  Trophy,
} from 'lucide-react';
import { 
  PageTransition, 
  SectionTransition, 
  HeroTextAnimation, 
  AnimatedButton 
} from '@/components/PageTransition';
import { AnimatedCardGrid, AnimatedCardItem } from '@/components/AnimatedCard';

// Lazy load 3D component for performance
const Finance3D = dynamic(() => import('@/components/Finance3D'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  ),
});

const features = [
  {
    title: 'Money Health Score',
    description: 'Get a comprehensive score out of 100 based on your savings, investments, debt, and insurance coverage.',
    icon: Heart,
    href: '/health-score',
    color: 'text-chart-4',
    bgColor: 'bg-chart-4/10',
    glowColor: 'rgba(234, 88, 12, 0.3)',
  },
  {
    title: 'FIRE Planner',
    description: 'Plan your path to Financial Independence and Early Retirement with personalized projections.',
    icon: Flame,
    href: '/fire-planner',
    color: 'text-chart-3',
    bgColor: 'bg-chart-3/10',
    glowColor: 'rgba(202, 138, 4, 0.3)',
  },
  {
    title: 'Tax Wizard',
    description: 'Compare Old vs New tax regimes and find the best strategy to minimize your tax liability.',
    icon: Calculator,
    href: '/tax-wizard',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    glowColor: 'rgba(22, 163, 74, 0.3)',
  },
  {
    title: 'Chat Advisor',
    description: 'Get instant financial advice from your AI-powered personal money mentor, WhatsApp-style.',
    icon: MessageCircle,
    href: '/chat',
    color: 'text-chart-2',
    bgColor: 'bg-chart-2/10',
    glowColor: 'rgba(14, 165, 233, 0.3)',
  },
  {
    title: 'Regret Minimization AI',
    description: 'Make smarter investment decisions by analyzing potential outcomes and minimizing future regret.',
    icon: Brain,
    href: '/regret-analysis',
    color: 'text-chart-5',
    bgColor: 'bg-chart-5/10',
    glowColor: 'rgba(139, 92, 246, 0.3)',
  },
];

const benefits = [
  {
    icon: Shield,
    title: 'India-Specific',
    description: 'Tailored for Indian tax laws, investment options, and financial goals.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description: 'Get intelligent financial advice based on your unique situation.',
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'Track progress towards FIRE and other financial milestones.',
  },
  {
    icon: PiggyBank,
    title: 'Tax Optimized',
    description: 'Maximize savings with smart 80C, 80D, and NPS recommendations.',
  },
  {
    icon: Trophy,
    title: 'Gamified Progress',
    description: 'Earn badges and track streaks as you build better financial habits.',
  },
];

export default function HomePage() {
  return (
    <PageTransition>
      <div className="relative">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
          {/* Background gradient */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-chart-2/10 blur-3xl" />
          </div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div className="max-w-2xl">
                <HeroTextAnimation delay={0}>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary glass-card">
                    <Sparkles className="h-4 w-4" />
                    Smart Financial Planning
                  </div>
                </HeroTextAnimation>
                
                <HeroTextAnimation delay={0.1}>
                  <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                    Your Personal
                    <span className="gradient-text"> AI Money Mentor</span>
                  </h1>
                </HeroTextAnimation>
                
                <HeroTextAnimation delay={0.2}>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                    Take control of your finances with India&apos;s smartest financial planning assistant. 
                    Get your Money Health Score, plan for FIRE, and optimize your taxes — all powered by AI.
                  </p>
                </HeroTextAnimation>
                
                <HeroTextAnimation delay={0.3}>
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <AnimatedButton>
                      <Button size="lg" className="glow-primary-hover transition-all" asChild>
                        <Link href="/health-score">
                          Get Started
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </AnimatedButton>
                    <AnimatedButton>
                      <Button variant="outline" size="lg" asChild>
                        <Link href="/fire-planner">
                          Plan Your FIRE
                        </Link>
                      </Button>
                    </AnimatedButton>
                  </div>
                </HeroTextAnimation>
              </div>
              
              {/* 3D Element + Stats Card */}
              <SectionTransition delay={0.4} className="relative">
                {/* 3D Floating coins */}
                <div className="absolute -top-20 right-0 h-64 w-64 hidden lg:block">
                  <Finance3D variant="coins" className="h-full w-full" />
                </div>
                
                <Card className="relative overflow-hidden border-2 border-primary/20 glass-card glow-primary">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-primary">
                          <IndianRupee className="h-5 w-5" />
                          <span className="text-3xl font-bold">25L+</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Average FIRE corpus planned</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-chart-3">
                          <TrendingUp className="h-5 w-5" />
                          <span className="text-3xl font-bold">20%</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Ideal savings rate target</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-chart-4">
                          <Heart className="h-5 w-5" />
                          <span className="text-3xl font-bold">75+</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Target health score</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-chart-2">
                          <Shield className="h-5 w-5" />
                          <span className="text-3xl font-bold">6 mo</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Emergency fund goal</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SectionTransition>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-card/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTransition className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Everything You Need for Financial Success
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Five powerful tools designed specifically for Indian professionals to build wealth and achieve financial independence.
              </p>
            </SectionTransition>

            <AnimatedCardGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <AnimatedCardItem key={feature.title}>
                    <Card 
                      className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl glass-card h-full"
                      style={{
                        ['--glow-color' as string]: feature.glowColor,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = `0 8px 30px ${feature.glowColor}`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <CardHeader>
                        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.bgColor} transition-transform duration-300 group-hover:scale-110`}>
                          <Icon className={`h-6 w-6 ${feature.color}`} />
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription className="text-base">
                          {feature.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="ghost" className="group/btn" asChild>
                          <Link href={feature.href}>
                            Explore
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </AnimatedCardItem>
                );
              })}
            </AnimatedCardGrid>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <SectionTransition>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
                  Built for the Indian Middle Class
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Whether you&apos;re just starting your career or planning for retirement, our tools understand 
                  the unique challenges and opportunities of financial planning in India.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon;
                    return (
                      <SectionTransition key={benefit.title} delay={index * 0.1}>
                        <div className="flex gap-4 group">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                            <p className="text-sm text-muted-foreground">{benefit.description}</p>
                          </div>
                        </div>
                      </SectionTransition>
                    );
                  })}
                </div>
              </SectionTransition>
              
              <SectionTransition delay={0.3}>
                <Card className="p-6 lg:p-8 glass-card">
                  <div className="space-y-6">
                    {[
                      { label: 'Section 80C', value: 'Up to 1.5L deduction' },
                      { label: 'Section 80D', value: 'Up to 50K deduction' },
                      { label: 'NPS 80CCD(1B)', value: 'Additional 50K deduction' },
                      { label: 'HRA Exemption', value: 'Metro vs Non-Metro rates' },
                      { label: 'Home Loan Interest', value: 'Up to 2L deduction' },
                    ].map((item, index) => (
                      <div key={item.label} className={`flex items-center justify-between pb-4 ${index < 4 ? 'border-b border-border' : ''}`}>
                        <span className="text-sm font-medium text-muted-foreground">{item.label}</span>
                        <span className="text-sm font-bold text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </SectionTransition>
            </div>
          </div>
        </section>

        {/* 3D Showcase Section */}
        <section className="py-16 sm:py-24 bg-card/50 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTransition className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Watch Your Wealth Grow
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Visualize your financial future with our interactive projections and simulations.
              </p>
            </SectionTransition>
            
            <div className="h-64 sm:h-80 lg:h-96">
              <Finance3D variant="chart" className="h-full w-full" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <SectionTransition>
          <section className="py-16 sm:py-24 gradient-primary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
                Start Your Financial Journey Today
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                No sign-up required. Get instant insights into your financial health and start planning for a better future.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row justify-center">
                <AnimatedButton>
                  <Button size="lg" variant="secondary" className="shadow-lg" asChild>
                    <Link href="/health-score">
                      Check Your Health Score
                      <Heart className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </AnimatedButton>
                <AnimatedButton>
                  <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
                    <Link href="/tax-wizard">
                      Optimize Your Taxes
                      <Calculator className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </AnimatedButton>
              </div>
            </div>
          </section>
        </SectionTransition>

        {/* Footer */}
        <footer className="border-t border-border py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary glow-primary">
                  <TrendingUp className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">AI Money Mentor</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Built for Indian professionals. Not financial advice.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
}
