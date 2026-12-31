// ≺⧼ ſɭɔ ᶅſɔ ꞁȷ̀ᴜ }ʃꞇ 🔍 ⧽≻
import { tsasa, tsekeC2h2Nala } from "../../kanta/nala/mut6q-soza.js";
import { knat6keqanuPaga } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { SKULPTAPASO, SKULPTA as SKULPTA, SKULPTAORIGINO } from "../../kanta/mut6q-havop2/kxe.js";

export function b6t2baTselobeQaroxema(cac2sa: number, namaTsasa: boolean): { kanto: number; ksoko: number }[] {
  const qaroxema: { kanto: number; ksoko: number }[] = [];
  for ( let kekBahaskek2 = 0o0; kekBahaskek2 < SKULPTA; kekBahaskek2++ ) {
    for ( let bahaskek2 = 0o0; bahaskek2 < SKULPTA; bahaskek2++ ) {
      const kanto = SKULPTAORIGINO[0o0] + bahaskek2 * SKULPTAPASO;
      const ksoko = SKULPTAORIGINO[0o1] + kekBahaskek2 * SKULPTAPASO;
      if ( ( knat6keqanuPaga(kanto, ksoko) & cac2sa ) === 0o0 || !tsekeC2h2Nala(kanto, ksoko) ) continue;
      if ( namaTsasa && !tsasa(kanto, ksoko) ) continue;
      qaroxema.push({ kanto, ksoko });
    }
  }
  return qaroxema;
}
