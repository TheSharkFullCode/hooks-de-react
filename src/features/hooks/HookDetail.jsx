import { ArrowLeft } from 'lucide-react';
import { HOOKS_DATA } from '../../data/hooksData';
import { colorDeCategoria } from '../../config/categorias';
import { Badge } from '../../components/ui/Badge';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { DemoBox } from '../../components/ui/DemoBox';
import { DEMOS } from './demos';
import { HookVecinos } from './HookVecinos';
import pagina from '../../layouts/Pagina.module.css';
import styles from './HookDetail.module.css';

export function HookDetail({ id, onNavegar }) {
  const indice = HOOKS_DATA.findIndex((h) => h.id === id);
  const hook = HOOKS_DATA[indice];
  const volver = (
    <button type="button" className={styles.volver} onClick={() => onNavegar('/hooks')}>
      <ArrowLeft size={16} /> Todos los hooks
    </button>
  );

  if (!hook) {
    return (
      <article className={pagina.page}>
        {volver}
        <h1>No existe el hook «{id}»</h1>
      </article>
    );
  }

  const Demo = DEMOS[hook.id];

  return (
    <article className={pagina.page} data-color={colorDeCategoria(hook.category)}>
      {volver}
      <header className={styles.cabecera}>
        <div className={styles.meta}>
          <Badge>{hook.category}</Badge>
          <Badge>{hook.badge}</Badge>
          <span className={styles.posicion}>{indice + 1} / {HOOKS_DATA.length}</span>
        </div>
        <h1 className={styles.nombre}>{hook.name}</h1>
        <p className={styles.resumen}>{hook.summary}</p>
      </header>

      <div className={styles.firma}>
        <span className={styles.firmaLabel}>Firma</span>
        <code>{hook.signature}</code>
      </div>

      <h2 className={pagina.sectionTitle}>Cómo funciona</h2>
      <p className={pagina.texto}>{hook.theory}</p>
      <CodeBlock title={`${hook.name}.jsx`} code={hook.code} />

      <h2 className={`${pagina.sectionTitle} ${styles.separado}`}>Pruébalo</h2>
      {Demo && (
        <DemoBox title={`Demo en vivo: ${hook.name}`}>
          <Demo />
        </DemoBox>
      )}

      <HookVecinos indice={indice} onNavegar={onNavegar} />
    </article>
  );
}
