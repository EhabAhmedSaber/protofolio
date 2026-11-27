import React, { createContext, useContext, useState, useEffect } from 'react';

export type ColorTheme = 'cyber' | 'emerald' | 'sunset';

interface ThemeContextType {
  theme: ColorTheme;
  setTheme: (t: ColorTheme) => void;
  themeConfig: {
    name: string;
    nameAr: string;
    primaryGradient: string;
    accentColor: string;
    glowColor: string;
    particleColors: string[];
    borderGlow: string;
  };
}

const THEMES: Record<ColorTheme, ThemeContextType['themeConfig']> = {
  cyber: {
    name: 'Cyber Neon',
    nameAr: 'سايبر نيون',
    primaryGradient: 'from-cyan-400 via-sky-500 to-fuchsia-500',
    accentColor: '#00F0FF',
    glowColor: 'rgba(0, 240, 255, 0.35)',
    particleColors: ['#00F0FF', '#7000FF', '#00b4d8', '#a855f7', '#ec4899'],
    borderGlow: 'hover:border-cyan-400 shadow-cyan-900/30'
  },
  emerald: {
    name: 'Emerald Matrix',
    nameAr: 'ماتريكس زمردي',
    primaryGradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    particleColors: ['#10B981', '#14B8A6', '#06B6D4', '#34D399', '#A7F3D0'],
    borderGlow: 'hover:border-emerald-400 shadow-emerald-900/30'
  },
  sunset: {
    name: 'Hyper Sunset',
    nameAr: 'غروب الشمس الفاخر',
    primaryGradient: 'from-amber-400 via-rose-500 to-purple-600',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.35)',
    particleColors: ['#F59E0B', '#F43F5E', '#8B5CF6', '#FB7185', '#FBBF24'],
    borderGlow: 'hover:border-rose-400 shadow-rose-900/30'
  }
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ColorTheme>(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return (localStorage.getItem('preferred_color_theme') as ColorTheme) || 'cyber';
      }
    } catch {}
    return 'cyber';
  });

  const setTheme = (newTheme: ColorTheme) => {
    setThemeState(newTheme);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('preferred_color_theme', newTheme);
      }
    } catch {}
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeConfig: THEMES[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
