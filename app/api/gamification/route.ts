import { NextRequest, NextResponse } from 'next/server';
import {
  calculateBadgeProgress,
  calculateXP,
  calculateLevel,
  getMotivationalMessage,
  type GamificationInput,
} from '@/lib/gamification';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = body as GamificationInput & { streak?: number };

    // Validate input
    if (typeof input.currentHealthScore !== 'number') {
      return NextResponse.json(
        { error: 'Current health score is required' },
        { status: 400 }
      );
    }

    // Use provided streak or default to calculated based on consistency
    const streak = input.streak ?? Math.min(input.monthlySavingsConsistency * 2, 30);

    // Calculate badges
    const badges = calculateBadgeProgress(input);

    // Calculate XP and level
    const xp = calculateXP(input, streak);
    const { level, xpToNextLevel } = calculateLevel(xp);

    // Get motivational message
    const motivationalMessage = getMotivationalMessage(
      level,
      streak,
      input.currentHealthScore
    );

    // Count earned badges
    const earnedBadges = badges.filter((b) => b.earnedAt).length;
    const totalBadges = badges.length;

    // Calculate overall progress
    const overallProgress = Math.round(
      badges.reduce((sum, b) => sum + b.progress, 0) / badges.length
    );

    return NextResponse.json({
      streak,
      longestStreak: Math.max(streak, 7), // Simulated
      level,
      xp,
      xpToNextLevel,
      badges,
      earnedBadges,
      totalBadges,
      overallProgress,
      motivationalMessage,
      nextMilestone: getNextMilestone(badges),
    });
  } catch (error) {
    console.error('Gamification API error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate gamification data' },
      { status: 500 }
    );
  }
}

function getNextMilestone(badges: { name: string; progress: number; earnedAt?: Date }[]) {
  // Find the badge closest to completion that isn't earned yet
  const unearned = badges
    .filter((b) => !b.earnedAt)
    .sort((a, b) => b.progress - a.progress);

  if (unearned.length === 0) {
    return {
      name: 'All Badges Earned!',
      progress: 100,
      description: 'You have achieved financial mastery!',
    };
  }

  const next = unearned[0];
  return {
    name: next.name,
    progress: next.progress,
    description: `${Math.round(100 - next.progress)}% more to unlock`,
  };
}
