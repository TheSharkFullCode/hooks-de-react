import { Callout } from '../../components/ui/Callout';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { DemoBox } from '../../components/ui/DemoBox';
import { Toc } from '../../components/ui/Toc';
import { HeroPortada } from './HeroPortada';
import { DemoMeGusta } from './DemoMeGusta';
import { CODIGO_ME_GUSTA } from './codigoMeGusta';
import { ReglasHooks } from './ReglasHooks';
import { TarjetasSecciones } from './TarjetasSecciones';
import pagina from '../../layouts/Pagina.module.css';

const INDICE = [
  { id: 'que-es', label: '¿Qué es React?' },
  { id: 'hooks', label: '¿Qué son los Hooks?' },
  { id: 'primer-componente', label: 'Tu primer componente' },
  { id: 'explora', label: 'Explora la guía' },
];

export function AprendePage({ onNavegar }) {
  return (
    <article className={pagina.page}>
      <HeroPortada onNavegar={onNavegar} />
      <Toc items={INDICE} />

      <section id="que-es" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>¿Qué es React?</h2>
        <p className={pagina.texto}>
          React es una biblioteca de JavaScript para construir interfaces con <strong>componentes</strong>:
          piezas independientes y reutilizables que juntan lógica (JavaScript) y marcado (JSX). Cuando
          cambia el estado de un componente, React actualiza solo la parte del DOM que hace falta.
        </p>
      </section>

      <section id="hooks" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>¿Qué son los Hooks?</h2>
        <p className={pagina.texto}>
          Los <strong>Hooks</strong> son funciones que empiezan por <code>use</code> (como{' '}
          <code>useState</code> o <code>useEffect</code>) y «enganchan» estado, efectos y otras
          capacidades de React a tus componentes de función.
        </p>
        <ReglasHooks />
      </section>

      <section id="primer-componente" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>Tu primer componente con un Hook</h2>
        <CodeBlock title="BotonMeGusta.jsx" code={CODIGO_ME_GUSTA} />
        <DemoBox title="Prueba en vivo: useState">
          <DemoMeGusta />
        </DemoBox>
        <Callout type="tip" title="Truco">
          Usa la forma <code>setLikes(l =&gt; l + 1)</code> cuando el nuevo valor depende del
          anterior: así nunca trabajas con un valor viejo.
        </Callout>
      </section>

      <section id="explora" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>Explora la guía</h2>
        <TarjetasSecciones onNavegar={onNavegar} />
      </section>
    </article>
  );
}
