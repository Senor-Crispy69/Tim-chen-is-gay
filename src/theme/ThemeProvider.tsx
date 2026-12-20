import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  gateOpen: boolean;
  chooseExperience: (mode: ThemeMode) => void;
  reopenGate: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialThemeState(): { theme: ThemeMode; gateOpen: boolean } {
  if (typeof window === 'undefined') {
    return { theme: 'dark', gateOpen: true };
  }
  const param = new URLSearchParams(window.location.search).get('theme');
  if (param === 'light') {
    return { theme: 'light', gateOpen: false };
  }
  if (param === 'dark') {
    return { theme: 'dark', gateOpen: false };
  }
  return { theme: 'dark', gateOpen: true };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => readInitialThemeState(), []);
  const [theme, setThemeState] = useState<ThemeMode>(initial.theme);
  const [gateOpen, setGateOpen] = useState<boolean>(initial.gateOpen);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f5f1e8' : '#050505');
    }
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const chooseExperience = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    setGateOpen(false);
  }, []);

  const reopenGate = useCallback(() => {
    setGateOpen(true);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      gateOpen,
      chooseExperience,
      reopenGate,
    }),
    [theme, setTheme, toggleTheme, gateOpen, chooseExperience, reopenGate]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider.');
  }
  return ctx;
}
