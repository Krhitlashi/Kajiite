// ≺⧼ ɭʃэ jᴜ ꞁȷ̀ɔ ʌ j͑ʃᴜ ʃɜ ʌ ŋᷠw ɭʃэ 📃 ⧽≻

import { KRADAPASO } from "../../../kanta/nala/krado.js";

let TozuP2t6 = KRADAPASO;
let N2kX0 = -0o60000;
let N2kZ0 = -0o60000;

export function catsaraKradoCsaRa(SkeK2G: {
  TozuP2t6: number; N2kX0: number; N2kZ0: number;
}): void {
  TozuP2t6 = SkeK2G.TozuP2t6;
  N2kX0 = SkeK2G.N2kX0;
  N2kZ0 = SkeK2G.N2kZ0;
}

export function kradaPaso(): number { return TozuP2t6; }

export function kradaOrigeno(): [ number, number ] { return [ N2kX0, N2kZ0 ]; }

export function kradaN2kX(SkeK2V: number): number {
  return N2kX0 + Math.round(( SkeK2V - N2kX0 ) / TozuP2t6) * TozuP2t6;
}

export function kradaN2kZ(SkeK2V: number): number {
  return N2kZ0 + Math.round(( SkeK2V - N2kZ0 ) / TozuP2t6) * TozuP2t6;
}

export function kradaN2kKunOrigeno(SkeK2V: number, origino: number): number {
  return origino + Math.round(( SkeK2V - origino ) / TozuP2t6) * TozuP2t6;
}

export function kradaN2kPunkto(N2kX: number, N2kZ: number): { N2kX: number; N2kZ: number } {
  return { N2kX: kradaN2kX(N2kX), N2kZ: kradaN2kZ(N2kZ) };
}
