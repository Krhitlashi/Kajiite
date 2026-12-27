// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ 📃 ⧽≻

export const JeL6 = 0o210000;
export const JeP2s = 0o104000;
export const CalK2 = 0o1400;

// ⟨ j͑ʃɔ ı],ꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
const SEXIP2SOMANI = 0o60400;

export function tsekeSexiQoxa(N2kX: number, N2kZ: number): boolean {
  const raqaPal6 = Math.abs(N2kX), kaqPal6 = Math.abs(N2kZ);
  return Math.max(raqaPal6, kaqPal6) <= SEXIP2SOMANI || raqaPal6 + kaqPal6 <= SEXIP2SOMANI * Math.SQRT2;
}

export interface KradKaCsa {
  BaHaSkeK2X0: number;
  BaHaSkeK2X1: number;
  BaHaSkeK2Z0: number;
  BaHaSkeK2Z1: number;
}

export function jeN2kXAlCal(N2kX: number): number { return Math.round(( JeP2s - N2kX ) / JeL6 * CalK2); }

export function jeN2kZAlCal(N2kZ: number): number { return Math.round(( JeP2s - N2kZ ) / JeL6 * CalK2); }
