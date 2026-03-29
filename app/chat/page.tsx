'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChatBubble } from '@/components/ChatBubble';
import { ChatInput } from '@/components/ChatInput';
import { CurrencyInput } from '@/components/InputForm';
import { PageTransition } from '@/components/PageTransition';
import { Bot, Settings, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChatMessage, UserFinancialData } from '@/lib/chat';

const QUICK_PROMPTS = [
  'How should I start investing?',
  'How can I save more money?',
  'What are the best tax-saving options?',
  'Should I pay off loans or invest?',
  'How much emergency fund do I need?',
];

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hey! I'm your Money Mentor. I'm here to help you with all things personal finance - investments, savings, taxes, or planning for the future. What's on your mind today?",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [financialData, setFinancialData] = useState<UserFinancialData>({
    income: 75000,
    expenses: 45000,
    savings: 15000,
    loans: 0,
    riskProfile: 'moderate',
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          userFinancialData: financialData,
          conversationHistory: messages.slice(-5),
        }),
      });

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply || "I'm having trouble processing that. Could you try rephrasing?",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Sorry, I'm having connection issues. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-4rem)] bg-background">
        <div className="mx-auto max-w-4xl h-[calc(100vh-4rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Money Mentor</h1>
              <p className="text-xs text-muted-foreground">Your AI Financial Advisor</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(!showSettings)}
            className={cn(showSettings && 'bg-muted')}
          >
            {showSettings ? <X className="h-5 w-5" /> : <Settings className="h-5 w-5" />}
          </Button>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <Card className="mx-4 mt-4 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Your Financial Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <CurrencyInput
                  label="Monthly Income"
                  value={financialData.income}
                  onChange={(v) => setFinancialData({ ...financialData, income: v })}
                />
                <CurrencyInput
                  label="Monthly Expenses"
                  value={financialData.expenses}
                  onChange={(v) => setFinancialData({ ...financialData, expenses: v })}
                />
                <CurrencyInput
                  label="Monthly Savings"
                  value={financialData.savings}
                  onChange={(v) => setFinancialData({ ...financialData, savings: v })}
                />
                <CurrencyInput
                  label="Outstanding Loans"
                  value={financialData.loans}
                  onChange={(v) => setFinancialData({ ...financialData, loans: v })}
                />
              </div>
              <div className="space-y-2">
                <Label>Risk Profile</Label>
                <Select
                  value={financialData.riskProfile}
                  onValueChange={(v) =>
                    setFinancialData({
                      ...financialData,
                      riskProfile: v as 'conservative' | 'moderate' | 'aggressive',
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conservative">Conservative</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="aggressive">Aggressive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Messages */}
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4 pb-4">
            {messages.map((message, idx) => (
              <ChatBubble
                key={message.id}
                message={message.content}
                role={message.role}
                timestamp={message.timestamp}
                delay={idx * 0.05}
              />
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChatBubble
                  message=""
                  role="assistant"
                  isLoading
                />
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Quick Prompts */}
        {messages.length <= 2 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="px-4 pb-2"
          >
            <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt, idx) => (
                <motion.div
                  key={prompt}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + idx * 0.05 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => sendMessage(prompt)}
                    className="text-xs h-8"
                  >
                    {prompt}
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input */}
        <ChatInput
          onSend={sendMessage}
          disabled={isLoading}
          placeholder="Ask about investments, savings, taxes..."
        />
        </div>
      </div>
    </PageTransition>
  );
}
