import { NextRequest, NextResponse } from 'next/server';
import { generateChatPrompt, generateMockChatResponse, type UserFinancialData, type ChatMessage } from '@/lib/chat';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, userFinancialData, conversationHistory } = body as {
      message: string;
      userFinancialData: UserFinancialData;
      conversationHistory?: ChatMessage[];
    };

    // Validate input
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (!userFinancialData || typeof userFinancialData.income !== 'number') {
      return NextResponse.json(
        { error: 'Valid financial data is required' },
        { status: 400 }
      );
    }

    // Check if OpenAI API key is available
    const openaiKey = process.env.OPENAI_API_KEY;

    let reply: string;

    if (openaiKey) {
      // Use OpenAI API
      try {
        const prompt = generateChatPrompt(message, userFinancialData, conversationHistory);
        
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              { role: 'system', content: prompt },
              { role: 'user', content: message },
            ],
            temperature: 0.7,
            max_tokens: 300,
          }),
        });

        if (!response.ok) {
          throw new Error('OpenAI API error');
        }

        const data = await response.json();
        reply = data.choices[0]?.message?.content || generateMockChatResponse(message, userFinancialData);
      } catch {
        // Fallback to mock response
        reply = generateMockChatResponse(message, userFinancialData);
      }
    } else {
      // Use mock response
      reply = generateMockChatResponse(message, userFinancialData);
    }

    return NextResponse.json({
      reply,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    );
  }
}
