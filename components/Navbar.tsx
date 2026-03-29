'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu, Coins, Heart, Flame, Calculator, Home, MessageCircle, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Health Score', href: '/health-score', icon: Heart },
  { name: 'FIRE Planner', href: '/fire-planner', icon: Flame },
  { name: 'Tax Wizard', href: '/tax-wizard', icon: Calculator },
  { name: 'Chat', href: '/chat', icon: MessageCircle },
  { name: 'Regret AI', href: '/regret-analysis', icon: Brain },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary animate-logo"
          >
            <Coins className="h-5 w-5 text-primary-foreground" />
          </motion.div>
          <motion.span
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.95 }}
            className="text-lg font-semibold text-foreground"
          >
            AI Money Mentor
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground cursor-pulse'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground cursor-pulse'
                )}
              >
                <motion.div
                  whileHover={{ scale: 1.05, x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[350px]">
            <div className="flex flex-col gap-4 pt-8">
              <Link href="/" className="flex items-center gap-2 mb-4" onClick={() => setOpen(false)}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary"
                >
                  <Coins className="h-5 w-5 text-primary-foreground" />
                </motion.div>
                <motion.span
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-lg font-semibold text-foreground"
                >
                  AI Money Mentor
                </motion.span>
              </Link>
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors cursor-pulse',
                      isActive
                        ? 'bg-primary text-primary-foreground cursor-pulse'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground cursor-pulse'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
