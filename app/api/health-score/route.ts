import { NextRequest, NextResponse } from 'next/server';
import { calculateHealthScore, type FinancialData } from '@/lib/finance';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      'monthlyIncome',
      'monthlyExpenses',
      'monthlySavings',
      'totalLoans',
      'emergencyFund',
    ];

    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate numeric fields
    const numericFields = [
      'monthlyIncome',
      'monthlyExpenses',
      'monthlySavings',
      'totalLoans',
      'emergencyFund',
    ];

    for (const field of numericFields) {
      if (typeof body[field] !== 'number' || body[field] < 0) {
        return NextResponse.json(
          { error: `Invalid value for ${field}: must be a non-negative number` },
          { status: 400 }
        );
      }
    }

    const financialData: FinancialData = {
      monthlyIncome: body.monthlyIncome,
      monthlyExpenses: body.monthlyExpenses,
      monthlySavings: body.monthlySavings,
      totalLoans: body.totalLoans,
      emergencyFund: body.emergencyFund,
      hasHealthInsurance: body.hasHealthInsurance ?? false,
      hasLifeInsurance: body.hasLifeInsurance ?? false,
      investments: {
        equity: body.investments?.equity ?? 0,
        debt: body.investments?.debt ?? 0,
        gold: body.investments?.gold ?? 0,
        realEstate: body.investments?.realEstate ?? 0,
        fd: body.investments?.fd ?? 0,
      },
    };

    const result = calculateHealthScore(financialData);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Health score calculation error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate health score' },
      { status: 500 }
    );
  }
}
