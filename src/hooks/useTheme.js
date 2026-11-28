import { useState, useEffect } from 'react';

const CLAVE = 'react-guide-theme';

// El script de index.html ya puso data-theme antes de pintar:
// aquí solo lo leemos, así no hay destello al cargar.
const temaInicial = () => {
  const actual = document.documentElement.getAttribute('data-theme');
  if (actual === 'light' || actual === 'dark') return actual;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export function useTheme() {
  const [theme, setTheme] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(CLAVE, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return { theme, toggleTheme };
}
