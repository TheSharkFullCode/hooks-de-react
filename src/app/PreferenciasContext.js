import { createContext } from 'react';

// Tema (claro/oscuro) y color de marca, disponibles en toda la app.
export const PreferenciasContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  brand: null,
  setBrand: () => {},
});
