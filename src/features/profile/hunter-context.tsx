import { createContext, useContext, type PropsWithChildren } from 'react';
import type { HunterData } from '@/data/hunter-store';

type HunterContextValue = {
  data: HunterData;
  update: (update: Partial<HunterData>) => Promise<boolean>;
};

const HunterContext = createContext<HunterContextValue | null>(null);

export function HunterProvider({ value, children }: PropsWithChildren<{ value: HunterContextValue }>) {
  return <HunterContext.Provider value={value}>{children}</HunterContext.Provider>;
}

export function useHunter() {
  const value = useContext(HunterContext);
  if (!value) throw new Error('Falta HunterProvider');
  return value;
}
