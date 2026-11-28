import { Callout } from '../../components/ui/Callout';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { DemoBox } from '../../components/ui/DemoBox';
import { PageHeader } from '../../components/ui/PageHeader';
import { Toc } from '../../components/ui/Toc';
import { DemoArrays } from './DemoArrays';
import { DemoStrings } from './DemoStrings';
import { DemoVariablesCss } from './DemoVariablesCss';
import { CODIGO_MAP, METODOS_ARRAY } from './contenido';
import pagina from '../../layouts/Pagina.module.css';

const INDICE = [
  { id: 'arrays', label: 'Arrays' },
  { id: 'strings', label: 'Strings' },
  { id: 'variables', label: 'Variables CSS' },
];

export function JsEsencialPage() {
  return (
    <article className={pagina.page}>
      <PageHeader
        migas="JavaScript esencial"
        titulo="JavaScript esencial para React"
        entradilla="No necesitas todo JavaScript para empezar con React, pero sí dominar los arrays sin mutarlos, los strings y las variables CSS."
        ilustracion="js"
      />
      <Toc items={INDICE} />

      <section id="arrays" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>1. Arrays: de datos a JSX</h2>
        <p className={pagina.texto}>
          En React pintamos listas transformando un array en elementos JSX con <code>.map()</code>.
          Cada elemento necesita una <code>key</code> única y estable.
        </p>
        <CodeBlock title="ListaUsuarios.jsx" code={CODIGO_MAP} />
        <Callout type="info" title="Los 5 métodos que usarás todos los días">
          <ul>
            {METODOS_ARRAY.map((m) => (
              <li key={m.metodo}>
                <code>{m.metodo}</code>: {m.uso}
              </li>
            ))}
          </ul>
        </Callout>
        <DemoBox title="filter() + sort() + map() + reduce()">
          <DemoArrays />
        </DemoBox>
      </section>

      <section id="strings" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>2. Métodos de strings</h2>
        <p className={pagina.texto}>
          Para limpiar formularios y búsquedas: <code>.trim()</code>, <code>.toLowerCase()</code>,{' '}
          <code>.includes()</code> y <code>.split()</code>.
        </p>
        <DemoBox title="Transforma un texto">
          <DemoStrings />
        </DemoBox>
      </section>

      <section id="variables" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>3. Variables CSS dinámicas</h2>
        <p className={pagina.texto}>
          Pasar una variable CSS en <code>style</code> cambia colores o tamaños sin crear una clase
          por cada valor. Es el único <code>style</code> en línea que tiene sentido en esta web.
        </p>
        <DemoBox title="La variable --card-accent">
          <DemoVariablesCss />
        </DemoBox>
      </section>
    </article>
  );
}
