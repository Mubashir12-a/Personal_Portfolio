import { type ReactNode } from 'react';
import { ALPINE_THEME, ThemeContext } from './theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={ALPINE_THEME}>
      {children}
    </ThemeContext.Provider>
  );
}
