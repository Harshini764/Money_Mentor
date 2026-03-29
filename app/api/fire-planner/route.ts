import { NextRequest, NextResponse } from 'next/server';
import { calculateFIRE, type FIREInput } from '@/lib/fire';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      'currentAge',
      'retirementAge',
      'currentSavings',
      'monthlyInvestment',
      'monthlyExpenses',
    ];

    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate age range
    if (body.currentAge < 18 || body.currentAge > 80) {
      return NextResponse.json(
        { error: 'Current age must be between 18 and 80' },
        { status: 400 }
      );
    }

    if (body.retirementAge <= body.currentAge) {
      return NextResponse.json(
        { error: 'Retirement age must be greater than current age' },
        { status: 400 }
      );
    }

    if (body.retirementAge > 100) {
      return NextResponse.json(
        { error: 'Retirement age must be 100 or less' },
        { status: 400 }
      );
    }

    // Validate risk profile
    const validRiskProfiles = ['conservative', 'moderate', 'aggressive'];
    const riskProfile = body.riskProfile || 'moderate';
    if (!validRiskProfiles.includes(riskProfile)) {
      return NextResponse.json(
        { error: 'Invalid risk profile. Must be: conservative, moderate, or aggressive' },
        { status: 400 }
      );
    }

    const fireInput: FIREInput = {
      currentAge: body.currentAge,
      retirementAge: body.retirementAge,
      currentSavings: body.currentSavings,
      monthlyInvestment: body.monthlyInvestment,
      monthlyExpenses: body.monthlyExpenses,
      expectedReturn: body.expectedReturn ?? 12,
      inflationRate: body.inflationRate ?? 6,
      riskProfile: riskProfile as 'conservative' | 'moderate' | 'aggressive',
    };

    const result = calculateFIRE(fireInput);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('FIRE calculation error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate FIRE projections' },
      { status: 500 }
    );
  }
}
