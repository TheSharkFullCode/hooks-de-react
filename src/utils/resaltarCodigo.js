// Parte un texto de código en trozos { tipo, texto } para pintarlos con colores.
// Función pura: no toca el DOM ni usa HTML, así que es segura y fácil de probar.

const PALABRAS_CLAVE = new Set([
  'import', 'export', 'from', 'default', 'const', 'let', 'var', 'function', 'return',
  'if', 'else', 'switch', 'case', 'break', 'for', 'of', 'in', 'while', 'new', 'async',
  'await', 'try', 'catch', 'finally', 'throw', 'typeof', 'class', 'extends',
]);
const VALORES = new Set(['true', 'false', 'null', 'undefined', 'this']);

// El orden importa: lo primero que coincide gana
const REGLAS = [
  ['comentario', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
  ['texto', /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/y],
  ['otro', /=>|>=|<=|&&|\|\|/y], // flechas y operadores: que no parezcan etiquetas
  ['etiqueta', /<\/?[A-Za-z][\w.]*|\/?>/y],
  ['numero', /\b\d+(?:\.\d+)?\b/y],
  ['palabra', /[A-Za-z_$][\w$]*/y],
  ['otro', /\s+|[\s\S]/y],
];

function tipoDePalabra(palabra, codigo, fin) {
  if (PALABRAS_CLAVE.has(palabra)) return 'clave';
  if (VALORES.has(palabra)) return 'valor';
  if (/^use[A-Z]/.test(palabra) || palabra === 'use') return 'hook';
  if (/^\s*\(/.test(codigo.slice(fin, fin + 20))) return 'funcion';
  return 'otro';
}

export function resaltarCodigo(codigo) {
  const trozos = [];
  let pos = 0;

  while (pos < codigo.length) {
    for (const [tipo, regla] of REGLAS) {
      regla.lastIndex = pos;
      const encontrado = regla.exec(codigo);
      if (!encontrado) continue;

      const texto = encontrado[0];
      const fin = pos + texto.length;
      const tipoFinal = tipo === 'palabra' ? tipoDePalabra(texto, codigo, fin) : tipo;

      // Junta trozos seguidos del mismo tipo para no crear miles de <span>
      const ultimo = trozos.at(-1);
      if (ultimo && ultimo.tipo === tipoFinal) ultimo.texto += texto;
      else trozos.push({ tipo: tipoFinal, texto });

      pos = fin;
      break;
    }
  }

  return trozos;
}
