import { parsePTN } from './ptnParser';

/**
 * Calculates the Resonance (compatibility) between two PTN signatures.
 * Range: 0.0 to 1.0 (0% to 100%)
 */
export function calculateResonance(ptn1: string, ptn2: string): number {
  if (!ptn1 || !ptn2) return 0;
  
  const traits1 = parsePTN(ptn1);
  const traits2 = parsePTN(ptn2);

  let score = 0;
  
  // Element synergy
  if (traits1.element === traits2.element) {
    score += 0.3;
  } else if (
    (traits1.element === 'Fire' && traits2.element === 'Air') ||
    (traits1.element === 'Water' && traits2.element === 'Earth') ||
    (traits1.element === 'Light' && traits2.element === 'Void') ||
    (traits2.element === 'Fire' && traits1.element === 'Air') ||
    (traits2.element === 'Water' && traits1.element === 'Earth') ||
    (traits2.element === 'Light' && traits1.element === 'Void')
  ) {
    score += 0.2;
  }

  // Alignment harmony
  if (traits1.alignment === traits2.alignment) {
    score += 0.4;
  } else if (traits1.alignment === 'Neutral' || traits2.alignment === 'Neutral') {
    score += 0.2;
  }

  // Signature closeness (mathematical delta of procedural generation hash)
  const sigDiff = Math.abs(traits1.resonanceSignature - traits2.resonanceSignature);
  score += (1.0 - sigDiff) * 0.3;

  return Math.min(1.0, Math.max(0.0, score));
}
