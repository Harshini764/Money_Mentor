import { NextRequest, NextResponse } from 'next/server';
import {
  analyzeRegret,
  generateRegretExplanation,
  type RegretAnalysisInput,
} from '@/lib/regret';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = body as RegretAnalysisInput;

    // Validate input
    if (typeof input.investmentAmount !== 'number' || input.investmentAmount <= 0) {
      return NextResponse.json(
        { error: 'Valid investment amount is required' },
        { status: 400 }
      );
    }

    if (typeof input.durationYears !== 'number' || input.durationYears < 1 || input.durationYears > 30) {
      return NextResponse.json(
        { error: 'Duration must be between 1 and 30 years' },
        { status: 400 }
      );
    }

    if (!['low', 'medium', 'high'].includes(input.riskLevel)) {
      return NextResponse.json(
        { error: 'Risk level must be low, medium, or high' },
        { status: 400 }
      );
    }

    // Calculate regret analysis
    const result = analyzeRegret(input);

    // Generate explanations
    const explanations = generateRegretExplanation(result);

    return NextResponse.json({
      ...result,
      explanations,
      input: {
        investmentAmount: input.investmentAmount,
        durationYears: input.durationYears,
        riskLevel: input.riskLevel,
      },
    });
  } catch (error) {
    console.error('Regret analysis API error:', error);
    return NextResponse.json(
      { error: 'Failed to perform regret analysis' },
      { status: 500 }
    );
  }
}
