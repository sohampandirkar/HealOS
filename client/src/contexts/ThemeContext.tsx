import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, AccentColor } from '../types';

interface ThemeContextType {
  theme: Theme;
  setAccentColor: (color: AccentColor) => void;
  toggleDarkMode: () => void;
  getAccentColorValue: (color: AccentColor) => string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

const accentColors: Record<AccentColor, string> = {
  blue: '#007AFF',
  indigo: '#5856D6',
  purple: '#AF52DE',
  pink: '#FF2D92',
  red: '#FF3B30',
  orange: '#FF9500',
  yellow: '#FFCC00',
  green: '#34C759',
  teal: '#5AC8FA',
  cyan: '#32ADE6',
  mint: '#00C7BE',
  brown: '#A2845E',
  gray: '#8E8E93',
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>({
    primaryColor: '#22c55e', // Default green
    accentColor: 'green',
    isDark: false,
  });

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('healos-theme');
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme));
    }
  }, []);

  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('healos-theme', JSON.stringify(theme));
    
    // Apply theme to document
    document.documentElement.style.setProperty('--accent-color', accentColors[theme.accentColor as AccentColor]);
    document.documentElement.classList.toggle('dark', theme.isDark);
  }, [theme]);

  const setAccentColor = (color: AccentColor) => {
    setTheme(prev => ({
      ...prev,
      accentColor: color,
      primaryColor: accentColors[color],
    }));
  };

  const toggleDarkMode = () => {
    setTheme(prev => ({
      ...prev,
      isDark: !prev.isDark,
    }));
  };

  const getAccentColorValue = (color: AccentColor): string => {
    return accentColors[color];
  };

  const value = {
    theme,
    setAccentColor,
    toggleDarkMode,
    getAccentColorValue,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}; 