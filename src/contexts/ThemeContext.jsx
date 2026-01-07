import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';

const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      document.documentElement.classList.add(savedTheme);
      return savedTheme;
    }
    document.documentElement.classList.add('light');
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const newTheme = theme;
    const oldTheme = newTheme === 'light' ? 'dark' : 'light';
    
    root.classList.remove(oldTheme);
    root.classList.add(newTheme);
    
    localStorage.setItem('theme', newTheme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const themeContextValue = useMemo(() => {
    return {
      theme,
      toggleTheme,
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext);
}