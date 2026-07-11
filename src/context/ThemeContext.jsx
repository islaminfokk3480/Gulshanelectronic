import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const AVAILABLE = ['dark', 'light', 'orange', 'blue'];
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ge-theme');
    return AVAILABLE.includes(saved) ? saved : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    // remove all available theme classes first
    AVAILABLE.forEach(t => root.classList.remove(t));
    root.classList.add(theme);
    localStorage.setItem('ge-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const idx = AVAILABLE.indexOf(prev);
      return AVAILABLE[(idx + 1) % AVAILABLE.length];
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, isDark: theme === 'dark', AVAILABLE }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
