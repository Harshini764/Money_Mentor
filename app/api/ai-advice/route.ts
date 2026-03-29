import { NextRequest, NextResponse } from 'next/server';
import { generateFinancialPrompt, generateMockAdvice, type AIAdviceInput } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const adviceInput: AIAdviceInput = {
      healthScore: body.healthScore,
      savingsRate: body.savingsRate,
      debtRatio: body.debtRatio,
      emergencyFundMonths: body.emergencyFundMonths,
      hasInsurance: body.hasInsurance,
      fireProgress: body.fireProgress,
      taxSavingsPotential: body.taxSavingsPotential,
      age: body.age,
      monthlyIncome: body.monthlyIncome,
      monthlyExpenses: body.monthlyExpenses,
    };

    // Check if OpenAI API key is available
    const openaiKey = process.env.OPENAI_API_KEY;

    if (openaiKey) {
      try {
        // Use OpenAI for advice
        const prompt = generateFinancialPrompt(adviceInput);

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content:
                  'You are a helpful financial advisor specializing in Indian personal finance. Provide clear, actionable advice.',
              },
              {
                role: 'user',
                content: prompt,
              },
            ],
            max_tokens: 500,
            temperature: 0.7,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const aiAdvice = data.choices[0]?.message?.content;

          if (aiAdvice) {
            return NextResponse.json({
              success: true,
              data: {
                advice: aiAdvice,
                source: 'ai',
              },
            });
          }
        }
      } catch (aiError) {
        console.error('OpenAI API error:', aiError);
        // Fall through to mock advice
      }
    }

    // Use mock advice if no API key or API call failed
    const mockAdvice = generateMockAdvice(adviceInput);

    return NextResponse.json({
      success: true,
      data: {
        advice: mockAdvice,
        source: 'rules-based',
      },
    });
  } catch (error) {
    console.error('AI advice error:', error);
    return NextResponse.json(
      { error: 'Failed to generate advice' },
      { status: 500 }
    );
  }
}
