import { randomBytes, createHash } from 'crypto';

/**
 * Generates a unique 12-character alphanumeric scratch code.
 * Format: XXXX-XXXX-XXXX
 */
export function generateScratchCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude similar looking characters
  let code = '';
  for (let i = 0; i < 12; i++) {
    const randomIndex = randomBytes(1)[0] % chars.length;
    code += chars[randomIndex];
  }
  return `${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8, 12)}`;
}

/**
 * Hashes a scratch code for secure storage in the database.
 */
export function hashScratchCode(code: string): string {
  const normalizedCode = code.replace(/-/g, '').toUpperCase();
  return createHash('sha256').update(normalizedCode).digest('hex');
}

/**
 * Validates an inputted code against a stored hash.
 */
export function validateScratchCode(inputCode: string, storedHash: string): boolean {
  return hashScratchCode(inputCode) === storedHash;
}
