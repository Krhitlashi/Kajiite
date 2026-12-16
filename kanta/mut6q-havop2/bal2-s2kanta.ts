// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ʃᴜ j͐ʃɹ ʌ j͑ʃɹ ſɭᴜ }ʃƨᴜ 📃 ⧽≻

import { QOXASUKF2QJ, type QoxaSukf2q, type Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { Habal2 } from "./bal2.js";

export interface Bal2Vop2 {
  s2kanta: string;
  ksaka: string;
  kxe?: boolean;
  qoxa: Bal2Qoxa;
  pal6: number;
}

export { Habal2 };

export function vefalQoxaSukf2q(): QoxaSukf2q | null {
  try {
    const ruva = new URLSearchParams(window.location.search).get("qoxa");
    if ( ruva && QOXASUKF2QJ.some(sukf2q => sukf2q.ruva === ruva) ) return ruva as QoxaSukf2q;
  } catch { }
  return null;
}

export function kxeBal2(): Bal2Vop2 {
  const kxeVop2 = Habal2.find(vop2 => vop2.kxe) ?? Habal2[0o0];
  const qoxa = vefalQoxaSukf2q();
  return qoxa ? { ...kxeVop2, qoxa } : kxeVop2;
}

export function bal2DeS2kanta(s2kanta: string | null | undefined): Bal2Vop2 {
  if ( !s2kanta ) return kxeBal2();
  return Habal2.find(vop2 => vop2.s2kanta === s2kanta) ?? Habal2.find(vop2 => vop2.kxe) ?? Habal2[0o0];
}
