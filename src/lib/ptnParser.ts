export type MagicElement = 'Fire' | 'Water' | 'Earth' | 'Air' | 'Void' | 'Light';
export type Alignment = 'Chaos' | 'Order' | 'Neutral';

export interface AvatarTraits {
  element: MagicElement;
  alignment: Alignment;
  auraColor: string;
  soulAnimal: string;
  wingType: string;
  resonanceSignature: number; // 0 to 1
}

const ELEMENTS: MagicElement[] = ['Fire', 'Water', 'Earth', 'Air', 'Void', 'Light'];
const ALIGNMENTS: Alignment[] = ['Chaos', 'Order', 'Neutral'];
const SOUL_ANIMALS = ['Wolf', 'Owl', 'Serpent', 'Stag', 'Phoenix', 'Dragon'];
const WING_TYPES = ['Angelic', 'Demonic', 'Fairy', 'Ethereal', 'Crystal', 'None'];

export function parsePTN(ptn: string): AvatarTraits {
  // For browser compatibility, we'll use a simple deterministic random generator if crypto isn't available
  // In Next.js client components, 'crypto' module isn't directly available without a polyfill.
  // Instead of 'crypto', we'll use a fast string hashing algorithm (djb2).
  
  let hash = 5381;
  const cleanPtn = ptn.trim().toUpperCase();
  for (let i = 0; i < cleanPtn.length; i++) {
    hash = ((hash << 5) + hash) + cleanPtn.charCodeAt(i); 
  }
  
  // Ensure positive numbers
  hash = Math.abs(hash);

  const getByte = (seed: number, offset: number) => {
    // Simple pseudo-random byte generation based on seed and offset
    const x = Math.sin(seed + offset) * 10000;
    return Math.floor((x - Math.floor(x)) * 256);
  };

  const elementIndex = getByte(hash, 1) % ELEMENTS.length;
  const alignmentIndex = getByte(hash, 2) % ALIGNMENTS.length;
  const animalIndex = getByte(hash, 3) % SOUL_ANIMALS.length;
  const wingIndex = getByte(hash, 4) % WING_TYPES.length;
  
  const r = getByte(hash, 5).toString(16).padStart(2, '0');
  const g = getByte(hash, 6).toString(16).padStart(2, '0');
  const b = getByte(hash, 7).toString(16).padStart(2, '0');
  
  const resonance = getByte(hash, 8) / 255.0;

  return {
    element: ELEMENTS[elementIndex],
    alignment: ALIGNMENTS[alignmentIndex],
    auraColor: `#${r}${g}${b}`,
    soulAnimal: SOUL_ANIMALS[animalIndex],
    wingType: WING_TYPES[wingIndex],
    resonanceSignature: resonance
  };
}
