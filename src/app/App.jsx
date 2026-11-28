import { useState, useCallback, useEffect } from 'react';
import { useHashRoute } from '../hooks/useHashRoute';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';
import { buscarSeccion } from '../config/secciones';
import { Navbar } from '../layouts/Navbar';
import { Sidebar } from '../layouts/Sidebar';
import { SearchModal } from '../layouts/SearchModal';
import { PageNav } from '../layouts/PageNav';
import { Footer } from '../layouts/Footer';
import { PreferenciasProvider } from './PreferenciasProvider';
import { RutaActual } from './RutaActual';
import styles from './App.module.css';

export default function App() {
  const { seccion, parametro, navegar } = useHashRoute();
  const [buscando, setBuscando] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const actual = buscarSeccion(seccion);

  const abrirBuscador = useCallback(() => setBuscando(true), []);
  useKeyboardShortcut('k', abrirBuscador, { ctrlOrMeta: true });

  // Cada cambio de ruta empieza arriba del todo
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [seccion, parametro]);

  const irA = (ruta) => {
    navegar(ruta);
    setMenuAbierto(false);
  };

  return (
    <PreferenciasProvider>
      <Navbar
        seccion={seccion}
        menuAbierto={menuAbierto}
        onNavegar={irA}
        onBuscar={abrirBuscador}
        onMenu={() => setMenuAbierto((v) => !v)}
      />
      <div className={styles.layout}>
        <Sidebar
          seccion={seccion}
          parametro={parametro}
          abierto={menuAbierto}
          onNavegar={irA}
          onCerrar={() => setMenuAbierto(false)}
        />
        <main className={styles.main} data-color={actual?.color ?? 'marca'}>
          <RutaActual
            key={`${seccion}/${parametro}`}
            seccion={seccion}
            parametro={parametro}
            onNavegar={irA}
          />
          {actual && <PageNav seccion={seccion} onNavegar={irA} />}
        </main>
      </div>
      <Footer onNavegar={irA} />
      {buscando && <SearchModal onCerrar={() => setBuscando(false)} onNavegar={irA} />}
    </PreferenciasProvider>
  );
}
