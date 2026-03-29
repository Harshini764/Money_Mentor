// Gamification system for tracking user progress and rewards

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: Date;
  progress: number; // 0-100
  requirement: string;
}

export interface GamificationData {
  streak: number;
  longestStreak: number;
  totalSavingsDays: number;
  healthScoreHistory: number[];
  badges: Badge[];
  level: number;
  xp: number;
  xpToNextLevel: number;
}

export interface GamificationInput {
  currentHealthScore: number;
  previousHealthScore?: number;
  monthlySavingsConsistency: number; // 0-12 months
  hasFirstInvestment: boolean;
  taxSavingsUsed: number;
  emergencyFundMonths: number;
  savingsRate: number;
  debtRatio: number;
}

export const BADGES: Omit<Badge, 'earnedAt' | 'progress'>[] = [
  {
    id: 'first-step',
    name: 'First Step',
    description: 'Complete your first health score assessment',
    icon: 'footprints',
    requirement: 'Complete health score assessment',
  },
  {
    id: 'first-investment',
    name: 'First Investment',
    description: 'Make your first investment',
    icon: 'trending-up',
    requirement: 'Start investing',
  },
  {
    id: 'consistent-saver',
    name: 'Consistent Saver',
    description: 'Save money for 3 consecutive months',
    icon: 'piggy-bank',
    requirement: '3 months of consistent savings',
  },
  {
    id: 'savings-champion',
    name: 'Savings Champion',
    description: 'Achieve 20%+ savings rate',
    icon: 'trophy',
    requirement: '20% or higher savings rate',
  },
  {
    id: 'tax-saver-pro',
    name: 'Tax Saver Pro',
    description: 'Utilize full 80C tax deduction limit',
    icon: 'calculator',
    requirement: 'Max out 80C deductions',
  },
  {
    id: 'debt-crusher',
    name: 'Debt Crusher',
    description: 'Maintain debt ratio below 20%',
    icon: 'shield-check',
    requirement: 'Debt ratio under 20%',
  },
  {
    id: 'emergency-ready',
    name: 'Emergency Ready',
    description: 'Build 6 months emergency fund',
    icon: 'umbrella',
    requirement: '6 months of expenses saved',
  },
  {
    id: 'health-improver',
    name: 'Health Improver',
    description: 'Improve your health score by 10 points',
    icon: 'heart-pulse',
    requirement: '+10 health score improvement',
  },
  {
    id: 'streak-warrior',
    name: 'Streak Warrior',
    description: 'Maintain a 7-day saving streak',
    icon: 'flame',
    requirement: '7 consecutive days of savings',
  },
  {
    id: 'financial-master',
    name: 'Financial Master',
    description: 'Achieve health score of 80+',
    icon: 'crown',
    requirement: 'Health score 80 or above',
  },
];

export function calculateLevel(xp: number): { level: number; xpToNextLevel: number } {
  // Each level requires progressively more XP
  // Level 1: 0 XP, Level 2: 100 XP, Level 3: 250 XP, etc.
  const levels = [0, 100, 250, 500, 1000, 1750, 2750, 4000, 5500, 7500, 10000];
  
  let level = 1;
  for (let i = 1; i < levels.length; i++) {
    if (xp >= levels[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  
  const currentLevelXP = levels[level - 1] || 0;
  const nextLevelXP = levels[level] || levels[levels.length - 1] + 2500;
  const xpToNextLevel = nextLevelXP - xp;
  
  return { level, xpToNextLevel: Math.max(0, xpToNextLevel) };
}

export function calculateBadgeProgress(input: GamificationInput): Badge[] {
  const badges: Badge[] = [];
  
  // First Step - Complete health score
  badges.push({
    ...BADGES.find((b) => b.id === 'first-step')!,
    progress: input.currentHealthScore > 0 ? 100 : 0,
    earnedAt: input.currentHealthScore > 0 ? new Date() : undefined,
  });
  
  // First Investment
  badges.push({
    ...BADGES.find((b) => b.id === 'first-investment')!,
    progress: input.hasFirstInvestment ? 100 : 0,
    earnedAt: input.hasFirstInvestment ? new Date() : undefined,
  });
  
  // Consistent Saver - 3 months
  const saverProgress = Math.min(100, (input.monthlySavingsConsistency / 3) * 100);
  badges.push({
    ...BADGES.find((b) => b.id === 'consistent-saver')!,
    progress: saverProgress,
    earnedAt: saverProgress >= 100 ? new Date() : undefined,
  });
  
  // Savings Champion - 20% savings rate
  const savingsProgress = Math.min(100, (input.savingsRate / 20) * 100);
  badges.push({
    ...BADGES.find((b) => b.id === 'savings-champion')!,
    progress: savingsProgress,
    earnedAt: input.savingsRate >= 20 ? new Date() : undefined,
  });
  
  // Tax Saver Pro - Full 80C utilization (1.5L)
  const taxProgress = Math.min(100, (input.taxSavingsUsed / 150000) * 100);
  badges.push({
    ...BADGES.find((b) => b.id === 'tax-saver-pro')!,
    progress: taxProgress,
    earnedAt: input.taxSavingsUsed >= 150000 ? new Date() : undefined,
  });
  
  // Debt Crusher - Debt ratio under 20%
  const debtProgress = input.debtRatio <= 20 ? 100 : Math.max(0, 100 - ((input.debtRatio - 20) * 5));
  badges.push({
    ...BADGES.find((b) => b.id === 'debt-crusher')!,
    progress: debtProgress,
    earnedAt: input.debtRatio <= 20 ? new Date() : undefined,
  });
  
  // Emergency Ready - 6 months fund
  const emergencyProgress = Math.min(100, (input.emergencyFundMonths / 6) * 100);
  badges.push({
    ...BADGES.find((b) => b.id === 'emergency-ready')!,
    progress: emergencyProgress,
    earnedAt: input.emergencyFundMonths >= 6 ? new Date() : undefined,
  });
  
  // Health Improver - +10 points improvement
  const improvement = input.currentHealthScore - (input.previousHealthScore || input.currentHealthScore);
  const improvementProgress = Math.min(100, (improvement / 10) * 100);
  badges.push({
    ...BADGES.find((b) => b.id === 'health-improver')!,
    progress: Math.max(0, improvementProgress),
    earnedAt: improvement >= 10 ? new Date() : undefined,
  });
  
  // Financial Master - Health score 80+
  const masterProgress = Math.min(100, (input.currentHealthScore / 80) * 100);
  badges.push({
    ...BADGES.find((b) => b.id === 'financial-master')!,
    progress: masterProgress,
    earnedAt: input.currentHealthScore >= 80 ? new Date() : undefined,
  });
  
  return badges;
}

export function calculateXP(input: GamificationInput, streak: number): number {
  let xp = 0;
  
  // Base XP from health score
  xp += input.currentHealthScore * 5;
  
  // Streak bonus
  xp += streak * 10;
  
  // Savings rate bonus
  xp += Math.floor(input.savingsRate) * 3;
  
  // Emergency fund bonus
  xp += Math.min(input.emergencyFundMonths * 25, 150);
  
  // First investment bonus
  if (input.hasFirstInvestment) xp += 100;
  
  // Tax savings bonus
  xp += Math.floor(input.taxSavingsUsed / 10000) * 15;
  
  // Low debt bonus
  if (input.debtRatio < 20) xp += 50;
  if (input.debtRatio < 10) xp += 50;
  
  return xp;
}

export function getMotivationalMessage(
  level: number,
  streak: number,
  healthScore: number
): string {
  if (streak >= 7) {
    return "You're on fire! 7+ day streak - keep the momentum going!";
  }
  if (healthScore >= 80) {
    return "Financial Master status! You're in the top tier of financial health.";
  }
  if (healthScore >= 60) {
    return "Great progress! You're building a solid financial foundation.";
  }
  if (level >= 5) {
    return `Level ${level} achieved! Your dedication to financial wellness is paying off.`;
  }
  if (streak >= 3) {
    return `${streak} day streak! Small consistent actions lead to big results.`;
  }
  return "Every journey starts with a single step. Keep tracking your progress!";
}
