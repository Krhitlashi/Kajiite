// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭw ŋᷠw 📃 ⧽≻

import { catsaraHatsiqCsaRa, catsaraSukf2qitanTsiqCsaRa, catsaraTsiqSakataCsaRa,
  catsaraAkvanVem2CsaRa, s2tasTsasaS2tlohk2saiCsaRa, kx2K2feTsasa, hatsiq, sukf2qitaTsiq,
  tsasaVem2Vem2 } from "./1asa.js";
import type { LasTsiq } from "./1asa.js";
import { kf2OxemaniCsaRa, catsaraSukf2qitanOxemaniCsaRa, tlak2OxemaniCatsara,
  vepaqTom6Oxemani, oxemani, sukf2qitaOxemani } from "./hazace.js";
import { catsaraKaxteCsaRa, catsaraK6h6CsaRa, catsaraQakaj2CsaRa, catsaraSukf2qitanKaxteCsaRa,
  sukf2qiKaxteCsaRa, tlak2KaxteMasukf2q, tlak2K6h6HakamaCsaRa, hakaxte,
  sukf2qitaKaxte, hak6h6, haqakaj2 } from "./haqox2n2k.js";

import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena, Neq2qObjekto } from "../../../kanta/nala/kaxte/hahunaq.js";

export interface KuMuN2k {
  hal6da: Float32Array;
  k6liqani: Uint8Array;
  habs2: Uint8Array;
  hapaga: Uint8Array;
  hatsiq: LasTsiq[];
  tsiqSukf2qo: number;
  oxemani: Neq2qObjekto[];
  oxemaniSukf2qo: number;
  vem2: number;
  hakaxte: Knat6keqanuKuba[];
  sukf2qitaKaxte: number;
  hak6h6: Knat6keqanuK6h6N2k[];
  haqakaj2: Knat6keqanuTap2S2qena[];
}

export const KuMu: KuMuN2k[] = [];
export const NeKaL2S2KuMu: KuMuN2k[] = [];

export function s2k61oKuMu(): KuMuN2k {
  return {
    hal6da: hal6da.slice(), k6liqani: k6liqani.slice(), habs2: habs2.slice(), hapaga: hapaga.slice(),
    hatsiq: hatsiq.map(Oxemani => ( { ...Oxemani } )), tsiqSukf2qo: sukf2qitaTsiq,
    oxemani: oxemani.map(Oxemani => ( { ...Oxemani } )), oxemaniSukf2qo: sukf2qitaOxemani, vem2: tsasaVem2Vem2,
    hakaxte: JSON.parse(JSON.stringify(hakaxte)) as Knat6keqanuKuba[], sukf2qitaKaxte,
    hak6h6: JSON.parse(JSON.stringify(hak6h6)) as Knat6keqanuK6h6N2k[],
    haqakaj2: JSON.parse(JSON.stringify(haqakaj2)) as Knat6keqanuTap2S2qena[],
  };
}

let tlak2KuMu: () => void = () => { };
export function s2k61oKuMuT2f(): void {
  NeKaL2S2KuMu.length = 0o0;
  KuMu.push(s2k61oKuMu());
  if ( KuMu.length > 0o40 ) KuMu.shift();
  tlak2KuMu();
}

export function vasataS2k61o(KuMuS2k61o: KuMuN2k): void {
  hal6da.set(KuMuS2k61o.hal6da);
  k6liqani.set(KuMuS2k61o.k6liqani);
  habs2.set(KuMuS2k61o.habs2);
  hapaga.set(KuMuS2k61o.hapaga);

  catsaraHatsiqCsaRa(KuMuS2k61o.hatsiq ? KuMuS2k61o.hatsiq.map(Oxemani => ( { ...Oxemani } )) : []);
  catsaraSukf2qitanTsiqCsaRa(KuMuS2k61o.tsiqSukf2qo ?? -0o1);
  catsaraTsiqSakataCsaRa(-0o1);
  s2tasTsasaS2tlohk2saiCsaRa();
  kf2OxemaniCsaRa(KuMuS2k61o.oxemani ? KuMuS2k61o.oxemani.slice() : []);
  catsaraSukf2qitanOxemaniCsaRa(KuMuS2k61o.oxemaniSukf2qo ?? -0o1);
  catsaraKaxteCsaRa(KuMuS2k61o.hakaxte);
  catsaraK6h6CsaRa(KuMuS2k61o.hak6h6);
  catsaraQakaj2CsaRa(KuMuS2k61o.haqakaj2);

  catsaraSukf2qitanKaxteCsaRa(Math.max(0o0, Math.min(KuMuS2k61o.sukf2qitaKaxte ?? 0o0, hakaxte.length - 0o1)));
  tlak2OxemaniCatsara();
  vepaqTom6Oxemani();
  catsaraAkvanVem2CsaRa(KuMuS2k61o.vem2);
  vem2Kama.value = String(tsasaVem2Vem2);
  tlak2Haskek2();
  tlak2KaxteMasukf2q();
  sukf2qiKaxteCsaRa(sukf2qitaKaxte);
  tlak2K6h6HakamaCsaRa();

  kx2K2feTsasa();
  s2tasVeq6k2itaCsaRa();
}

export function neKaL2KufKuMu(): void {
  const KuMuS2k61o = KuMu.pop();
  if ( !KuMuS2k61o ) return;
  NeKaL2S2KuMu.push(s2k61oKuMu());
  vasataS2k61o(KuMuS2k61o);
  tlak2KuMu();
}

export function neKaL2S2(): void {
  const KuMuS2k61o = NeKaL2S2KuMu.pop();
  if ( !KuMuS2k61o ) return;
  KuMu.push(s2k61oKuMu());
  vasataS2k61o(KuMuS2k61o);
  tlak2KuMu();
}

interface KuMuLigo {
  hal6da: Float32Array;
  k6liqani: Uint8Array;
  habs2: Uint8Array;
  hapaga: Uint8Array;
  vem2Kama: HTMLInputElement;
  tlak2Haskek2: () => void;
  s2tasVeq6k2itaCsaRa: () => void;
  tlak2KuMu: () => void;
}
let hal6da: Float32Array;
let k6liqani: Uint8Array;
let habs2: Uint8Array;
let hapaga: Uint8Array;
let vem2Kama: HTMLInputElement;
let tlak2Haskek2: () => void;
let s2tasVeq6k2itaCsaRa: () => void;

export function c2kKuMuLigo(KuMuLigo: KuMuLigo): void {
  ( { hal6da, k6liqani, habs2, hapaga, vem2Kama, tlak2Haskek2,
    s2tasVeq6k2itaCsaRa: s2tasVeq6k2itaCsaRa, tlak2KuMu: tlak2KuMu } = KuMuLigo );
  tlak2KuMu();
}
