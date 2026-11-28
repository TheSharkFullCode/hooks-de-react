import { DemoBox } from '../../components/ui/DemoBox';
import { PageHeader } from '../../components/ui/PageHeader';
import { Toc } from '../../components/ui/Toc';
import { GestorTareas } from './GestorTareas';
import { Carrito } from './Carrito';
import { EditorTema } from './EditorTema';
import pagina from '../../layouts/Pagina.module.css';

const INDICE = [
  { id: 'tareas', label: 'Lista de tareas' },
  { id: 'carrito', label: 'Carrito' },
  { id: 'tema', label: 'Color de marca' },
];

export function ProyectosPage() {
  return (
    <article className={pagina.page}>
      <PageHeader
        migas="Práctica › Mini proyectos"
        titulo="Mini proyectos con Hooks"
        entradilla="Tres piezas reales que juntan Custom Hooks, useReducer, contexto, arrays y variables CSS. Todo se guarda en tu navegador: recarga y sigue ahí."
        ilustracion="proyectos"
      />
      <Toc items={INDICE} />

      <section id="tareas" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>1. Lista de tareas con useLocalStorage</h2>
        <DemoBox title="Añade, marca y borra: se guarda sola">
          <GestorTareas />
        </DemoBox>
      </section>

      <section id="carrito" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>2. Carrito con useReducer</h2>
        <DemoBox title="Tienda de ejemplo: el total sale de un .reduce()">
          <Carrito />
        </DemoBox>
      </section>

      <section id="tema" className={pagina.seccion}>
        <h2 className={pagina.sectionTitle}>3. Editor del color de marca</h2>
        <DemoBox title="Cambia --brand en toda la web (y se recuerda)">
          <EditorTema />
        </DemoBox>
      </section>
    </article>
  );
}
