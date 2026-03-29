// Chat Advisor utilities for conversational AI

export interface UserFinancialData {
  income: number;
  expenses: number;
  savings: number;
  loans: number;
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function generateChatPrompt(
  message: string,
  financialData: UserFinancialData,
  conversationHistory: ChatMessage[] = []
): string {
  const savingsRate = ((financialData.savings / financialData.income) * 100).toFixed(1);
  const debtToIncome = ((financialData.loans / financialData.income) * 100).toFixed(1);
  const monthlyDisposable = financialData.income - financialData.expenses;

  const historyContext = conversationHistory
    .slice(-5)
    .map((msg) => `${msg.role === 'user' ? 'User' : 'Advisor'}: ${msg.content}`)
    .join('\n');

  return `You are a friendly, knowledgeable Indian financial advisor called "Money Mentor". You speak in a warm, conversational tone while providing practical, actionable advice.

User's Financial Profile:
- Monthly Income: ₹${financialData.income.toLocaleString('en-IN')}
- Monthly Expenses: ₹${financialData.expenses.toLocaleString('en-IN')}
- Monthly Savings: ₹${financialData.savings.toLocaleString('en-IN')} (${savingsRate}% savings rate)
- Outstanding Loans: ₹${financialData.loans.toLocaleString('en-IN')} (${debtToIncome}% debt-to-income)
- Monthly Disposable: ₹${monthlyDisposable.toLocaleString('en-IN')}
- Risk Profile: ${financialData.riskProfile}

${historyContext ? `Recent conversation:\n${historyContext}\n` : ''}

Guidelines:
- Be conversational and friendly, like chatting with a knowledgeable friend
- Give specific, actionable advice with Indian context
- Mention relevant Indian investment options (SIP, ELSS, PPF, NPS, FD)
- Reference Indian tax benefits when relevant (80C, 80D, HRA)
- Use Indian Rupee format (₹)
- Keep responses concise (2-4 sentences unless detailed explanation needed)
- Be encouraging and supportive

User's message: ${message}

Respond naturally as Money Mentor:`;
}

export function generateMockChatResponse(
  message: string,
  financialData: UserFinancialData
): string {
  const lowerMessage = message.toLowerCase();
  const savingsRate = (financialData.savings / financialData.income) * 100;
  const monthlyDisposable = financialData.income - financialData.expenses;
  const suggestedSIP = Math.round(monthlyDisposable * 0.3 / 500) * 500;

  // Investment queries
  if (lowerMessage.includes('invest') || lowerMessage.includes('sip') || lowerMessage.includes('mutual fund')) {
    if (financialData.riskProfile === 'conservative') {
      return `Based on your conservative risk profile, I'd suggest starting with a balanced approach! You could invest ₹${suggestedSIP.toLocaleString('en-IN')} monthly in a large-cap mutual fund SIP. These are more stable and perfect for building long-term wealth. Also consider PPF for guaranteed returns with tax benefits under 80C!`;
    } else if (financialData.riskProfile === 'aggressive') {
      return `With your aggressive risk profile, you can aim higher! Consider putting ₹${suggestedSIP.toLocaleString('en-IN')} in small-cap or mid-cap mutual fund SIPs. The returns can be 15-18% over the long term, though expect some volatility. Also look into index funds tracking Nifty 50 for diversification.`;
    }
    return `Great question! With your moderate risk profile, a balanced mutual fund SIP of ₹${suggestedSIP.toLocaleString('en-IN')} monthly would work well. This gives you equity exposure for growth while managing risk. Consider splitting between large-cap (60%) and mid-cap (40%) funds.`;
  }

  // Savings queries
  if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
    if (savingsRate < 15) {
      return `I notice your savings rate is ${savingsRate.toFixed(1)}%, which is below the ideal 20%. Let's work on this! Try the "pay yourself first" method - set up an automatic transfer of 20% of your salary to a separate account on payday. Small changes add up!`;
    }
    return `Your savings rate of ${savingsRate.toFixed(1)}% is solid! To boost it further, track your expenses for a month and identify 2-3 areas to cut back. Even ₹2,000-3,000 extra savings monthly can grow to ₹15 lakhs in 15 years with smart investing!`;
  }

  // Tax queries
  if (lowerMessage.includes('tax') || lowerMessage.includes('80c') || lowerMessage.includes('80d')) {
    return `For tax savings, here's a quick plan: Max out your 80C limit (₹1.5L) with ELSS funds - they give tax benefits AND equity growth. Add health insurance for 80D benefits (up to ₹25K). If you're not in NPS, the extra ₹50K deduction under 80CCD(1B) is a great bonus. This could save you ₹40-60K in taxes annually!`;
  }

  // Loan/debt queries
  if (lowerMessage.includes('loan') || lowerMessage.includes('debt') || lowerMessage.includes('emi')) {
    const debtRatio = (financialData.loans / financialData.income) * 100;
    if (debtRatio > 40) {
      return `Your debt-to-income ratio of ${debtRatio.toFixed(1)}% is a bit high. Let's prioritize paying down high-interest loans first (like credit cards or personal loans). Consider the "avalanche method" - pay minimums on all debts, but throw extra money at the highest interest rate loan. Financial freedom awaits!`;
    }
    return `Your debt levels look manageable! If you have a home loan, the interest deduction under Section 24 can save you taxes. For other loans, try to prepay when you get bonuses - even small prepayments can save lakhs in interest over time.`;
  }

  // Emergency fund queries
  if (lowerMessage.includes('emergency') || lowerMessage.includes('rainy day')) {
    return `Emergency fund is crucial! Aim for 6 months of expenses (around ₹${(financialData.expenses * 6).toLocaleString('en-IN')} for you). Keep it in a liquid fund or high-yield savings account where you can access it within 24 hours. This protects your investments from being withdrawn during emergencies.`;
  }

  // Insurance queries
  if (lowerMessage.includes('insurance')) {
    return `For insurance, two must-haves: 1) Term insurance of 10-15x your annual income (pure protection, not investment), and 2) Health insurance of ₹10-15 lakhs family floater. Term insurance costs just ₹15-20K/year for ₹1 Cr cover at a young age. Don't mix insurance with investment - keep them separate!`;
  }

  // Retirement/FIRE queries
  if (lowerMessage.includes('retire') || lowerMessage.includes('fire') || lowerMessage.includes('independence')) {
    return `Love the FIRE mindset! For early retirement, you'll need roughly 25-30x your annual expenses. Key steps: maximize savings rate (aim for 40-50%), invest aggressively in equity while young, and let compounding work its magic. Check out our FIRE Planner tool for a detailed projection!`;
  }

  // Greeting
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return `Hey there! I'm your Money Mentor, here to help you with all things personal finance. Whether it's investments, savings, taxes, or planning for the future - just ask away! What's on your mind today?`;
  }

  // Default response
  return `That's a great question! Based on your profile with ₹${financialData.income.toLocaleString('en-IN')} monthly income and ${savingsRate.toFixed(1)}% savings rate, I'd suggest focusing on building a solid foundation first - emergency fund, then systematic investing through SIPs. What specific area would you like to explore - investments, tax planning, or budgeting?`;
}
