'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge as BadgeUI } from '@/components/ui/badge';
import {
  Flame,
  Trophy,
  TrendingUp,
  PiggyBank,
  Calculator,
  ShieldCheck,
  Umbrella,
  HeartPulse,
  Crown,
  Footprints,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Badge } from '@/lib/gamification';

interface GamificationProps {
  streak: number;
  longestStreak: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  badges: Badge[];
  earnedBadges: number;
  totalBadges: number;
  overallProgress: number;
  motivationalMessage: string;
  className?: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  'footprints': Footprints,
  'trending-up': TrendingUp,
  'piggy-bank': PiggyBank,
  'trophy': Trophy,
  'calculator': Calculator,
  'shield-check': ShieldCheck,
  'umbrella': Umbrella,
  'heart-pulse': HeartPulse,
  'flame': Flame,
  'crown': Crown,
};

export function Gamification({
  streak,
  longestStreak,
  level,
  xp,
  xpToNextLevel,
  badges,
  earnedBadges,
  totalBadges,
  overallProgress,
  motivationalMessage,
  className,
}: GamificationProps) {
  const levelProgress = xpToNextLevel > 0 ? ((xp / (xp + xpToNextLevel)) * 100) : 100;

  return (
    <div className={cn('space-y-6', className)}>
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Streak Card */}
        <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <span className="text-2xl font-bold text-foreground">{streak}</span>
            </div>
            <p className="text-xs text-muted-foreground">Day Streak</p>
            <p className="text-xs text-muted-foreground mt-1">
              Best: {longestStreak} days
            </p>
          </CardContent>
        </Card>

        {/* Level Card */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold text-foreground">{level}</span>
            </div>
            <p className="text-xs text-muted-foreground">Level</p>
            <div className="mt-2">
              <Progress value={levelProgress} className="h-1.5" />
              <p className="text-xs text-muted-foreground mt-1">{xp} XP</p>
            </div>
          </CardContent>
        </Card>

        {/* Badges Card */}
        <Card className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border-amber-500/20">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              <span className="text-2xl font-bold text-foreground">
                {earnedBadges}/{totalBadges}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Badges Earned</p>
          </CardContent>
        </Card>

        {/* Progress Card */}
        <Card className="bg-gradient-to-br from-emerald-500/10 to-green-500/10 border-emerald-500/20">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <span className="text-2xl font-bold text-foreground">{overallProgress}%</span>
            </div>
            <p className="text-xs text-muted-foreground">Overall Progress</p>
          </CardContent>
        </Card>
      </div>

      {/* Motivational Message */}
      <Card className="bg-gradient-to-r from-primary/5 via-transparent to-primary/5 border-primary/20">
        <CardContent className="p-4">
          <p className="text-center text-sm font-medium text-foreground">
            {motivationalMessage}
          </p>
        </CardContent>
      </Card>

      {/* Badges Grid */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Achievement Badges</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {badges.map((badge) => {
              const Icon = ICON_MAP[badge.icon] || Trophy;
              const isEarned = !!badge.earnedAt;

              return (
                <div
                  key={badge.id}
                  className={cn(
                    'relative flex flex-col items-center p-4 rounded-xl border transition-all',
                    isEarned
                      ? 'bg-primary/10 border-primary/30'
                      : 'bg-muted/30 border-border opacity-60'
                  )}
                >
                  {/* Badge Icon */}
                  <div
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-full mb-2',
                      isEarned ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Badge Name */}
                  <span className="text-xs font-medium text-center mb-1">
                    {badge.name}
                  </span>

                  {/* Progress or Earned Badge */}
                  {isEarned ? (
                    <BadgeUI variant="secondary" className="text-xs bg-primary/20 text-primary">
                      Earned
                    </BadgeUI>
                  ) : (
                    <div className="w-full mt-1">
                      <Progress value={badge.progress} className="h-1" />
                      <span className="text-xs text-muted-foreground mt-0.5 block text-center">
                        {Math.round(badge.progress)}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Compact version for dashboard
export function GamificationCompact({
  streak,
  level,
  earnedBadges,
  totalBadges,
  className,
}: Pick<GamificationProps, 'streak' | 'level' | 'earnedBadges' | 'totalBadges' | 'className'>) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <div className="flex items-center gap-1.5 text-sm">
        <Flame className="h-4 w-4 text-orange-500" />
        <span className="font-medium">{streak} day streak</span>
      </div>
      <div className="flex items-center gap-1.5 text-sm">
        <Star className="h-4 w-4 text-primary" />
        <span className="font-medium">Level {level}</span>
      </div>
      <div className="flex items-center gap-1.5 text-sm">
        <Trophy className="h-4 w-4 text-amber-500" />
        <span className="font-medium">{earnedBadges}/{totalBadges} badges</span>
      </div>
    </div>
  );
}
