import { Callout } from '../../components/ui/Callout';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { DemoBox } from '../../components/ui/DemoBox';
import { PageHeader } from '../../components/ui/PageHeader';
import { Toc } from '../../components/ui/Toc';
import { DemoBoton } from './DemoBoton';
import { CODIGO_CSS, CODIGO_JSX } from './codigoBoton';
import pagina from '../../layouts/Pagina.module.css';

const INDICE = [
  { id: 'por-que', label: '¿Por qué?' },
  { id: 'estilos', label: 'Boton.module.css' },
  { id: 'componente', label: 'Boton.jsx' },
  { id: 'demo', label: 'Demo' },
];

export function CssModulesPage() {
  return (
    <article className={pagina.page}>
      <PageHeader
        migas="Estilos › CSS Modules"
        titulo="Componentes con CSS Modules"
        entradilla="Escribes CSS normal en un archivo *.module.css y Vite convierte cada clase en un nombre único. Cero choques entre componentes."
        ilustracion="css"
      />
      <Toc items={INDICE} />

      <section id="por-que" className={pagina.seccion}>
        <Callout type="tip" title="¿Por qué usar CSS Modules en React?">
          <ul>
            <li>Cero colisiones: dos componentes pueden tener <code>.card</code> sin pisarse.</li>
            <li>Cero coste extra: es CSS puro que compila Vite.</li>
            <li>Se combina perfecto con variables CSS (<code>var(--accent)</code>) para temas claro y oscuro.</li>
          </ul>
        </Callout>
      </section>

      <section id="estilos" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>1. El archivo de estilos</h2>
        <CodeBlock title="Boton.module.css" code={CODIGO_CSS} />
      </section>

      <section id="componente" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>2. El componente</h2>
        <p className={pagina.texto}>
          Importas el archivo como un objeto <code>styles</code> y eliges la clase con{' '}
          <code>styles[variant]</code>. Así una prop decide el aspecto.
        </p>
        <CodeBlock title="Boton.jsx" code={CODIGO_JSX} />
      </section>

      <section id="demo" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>3. Pruébalo</h2>
        <DemoBox title="El Boton de arriba, funcionando">
          <DemoBoton />
        </DemoBox>
      </section>
    </article>
  );
}
