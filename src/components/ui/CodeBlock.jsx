import { useState, useEffect, useMemo } from 'react';
import { Check, Copy } from 'lucide-react';
import { resaltarCodigo } from '../../utils/resaltarCodigo';
import styles from './CodeBlock.module.css';

export function CodeBlock({ code, title = 'Ejemplo.jsx' }) {
  const [copied, setCopied] = useState(false);
  const trozos = useMemo(() => resaltarCodigo(code), [code]);

  // Quita el "Copiado" a los 1,8 s y limpia el temporizador si te vas antes
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // El navegador no deja copiar (http sin permisos): no hacemos nada
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.puntos} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.title}>{title}</span>
        <button type="button" className={styles.copyBtn} onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className={styles.pre}>
        <code>
          {trozos.map((t, i) =>
            t.tipo === 'otro' ? (
              t.texto
            ) : (
              <span key={i} className={styles[t.tipo]}>
                {t.texto}
              </span>
            ),
          )}
        </code>
      </pre>
    </div>
  );
}
