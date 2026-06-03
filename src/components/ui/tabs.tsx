'use client';

import { useState, createContext, useContext, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TabsContextType {
  value: string;
  onChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | null>(null);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs components must be used within <Tabs>');
  return ctx;
}

export function Tabs({ children, defaultValue }: { children: ReactNode; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ value, onChange: setValue }}>
      {children}
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('inline-flex h-10 items-center justify-center rounded-lg bg-slate-100 p-1 text-slate-500', className)}>{children}</div>;
}

export function TabsTrigger({ children, value, className }: { children: ReactNode; value: string; className?: string }) {
  const { value: selected, onChange } = useTabs();
  const isActive = selected === value;
  return (
    <button
      onClick={() => onChange(value)}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all',
        isActive ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-900',
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ children, value, className }: { children: ReactNode; value: string; className?: string }) {
  const { value: selected } = useTabs();
  if (selected !== value) return null;
  return <div className={cn('mt-2', className)}>{children}</div>;
}
