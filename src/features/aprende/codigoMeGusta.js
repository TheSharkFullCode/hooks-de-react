// Código de ejemplo que se muestra junto a la demo de "Me gusta"
export const CODIGO_ME_GUSTA = `import { useState } from 'react';

export function BotonMeGusta() {
  const [likes, setLikes] = useState(0);

  return (
    <button onClick={() => setLikes(l => l + 1)}>
      ❤️ Me gusta ({likes})
    </button>
  );
}`;
