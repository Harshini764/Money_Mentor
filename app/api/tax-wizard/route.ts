import { NextRequest, NextResponse } from 'next/server';
import { calculateTax, type TaxInput } from '@/lib/tax';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required field
    if (body.annualSalary === undefined || body.annualSalary === null) {
      return NextResponse.json(
        { error: 'Missing required field: annualSalary' },
        { status: 400 }
      );
    }

    if (typeof body.annualSalary !== 'number' || body.annualSalary < 0) {
      return NextResponse.json(
        { error: 'Annual salary must be a non-negative number' },
        { status: 400 }
      );
    }

    const taxInput: TaxInput = {
      annualSalary: body.annualSalary,
      section80C: Math.max(0, body.section80C ?? 0),
      section80D: Math.max(0, body.section80D ?? 0),
      hra: Math.max(0, body.hra ?? 0),
      rentPaid: Math.max(0, body.rentPaid ?? 0),
      isMetroCity: body.isMetroCity ?? false,
      nps80CCD: Math.max(0, body.nps80CCD ?? 0),
      homeLoanInterest: Math.max(0, body.homeLoanInterest ?? 0),
      otherDeductions: Math.max(0, body.otherDeductions ?? 0),
    };

    const result = calculateTax(taxInput);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Tax calculation error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate tax' },
      { status: 500 }
    );
  }
}
