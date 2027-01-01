// ≺⧼ ֭ſɭᴜ ʃɔ˞ɹ 🌍 ⧽≻
import { bs2, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { baz2Tona } from "../../../kanta/k2fe/fkabe.js";
import { k2w2k } from "../../p6kpu/mut6q-haweh2.js";

export const LOTABS2: readonly Bs2[] = [ "lota", "qacacu" ];
export const QUN2NUBS2: readonly Bs2[] = [ "qun2nu", "gewe" ];
export const JAQOBS2: readonly Bs2[] = [ "jaqo", "c2s2z" ];
export const TSAKEBS2: readonly Bs2[] = [ "tsake" ];
export const QACACUBS2: readonly Bs2[] = [ "qacacu", "tsake", "tsasa-haxa3e" ];
export const HAT6KEQBS2: readonly Bs2[] = [ "jaqo", "c2s2z", "gewe", "qah21asa" ];
export const PSAZBS2: readonly Bs2[] = [ "lota", "qacacu", "qun2nu", "gewe", "jaqo", "c2s2z" ];

export type Bs2Knocal = Readonly<Partial<Record<Bs2, number>>>;

// ⟨ ſ͕ɭᴜ ſɟɔ j͐ʃɹ ʌ ŋᷠw ɭʃэȝ 📃 ⟩
export const QACEL2KNOCAL: Bs2Knocal = { lota: 0o7/0o10, qacacu: 0o1/0o4, qun2nu: 0o1/0o20, gewe: 0o1/0o40 };
export const HATAKSALKNOCAL: Bs2Knocal = { lota: 0o3/0o10, jaqo: 0o6/0o10, c2s2z: 0o1/0o4, qacacu: 0o1/0o10 };
export const TLEXLEFKNOCAL: Bs2Knocal = { qacacu: 0o7/0o10, lota: 0o1/0o4 };
export const TLEXLEFP2SAKNOCAL: Bs2Knocal = { jaqo: 0o1, c2s2z: 0o1/0o4 };

// ⟨ ſ͕ɭᴜ ſɟɔ j͐ʃɹ ʌ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ 📃 ⟩
export type Cel2Lafe = ( raq: number, kaq: number ) => number;
export interface TsasaKnocal { tsiike: number; h6kuni: number; h6kuniTsasa: readonly [ number, number ]; }

export const QACEL2TSASA: TsasaKnocal = { tsiike: 0o1, h6kuni: 0o3/0o10, h6kuniTsasa: [ 0o1000, 0o6000 ] };
export const HATAKSALTSASA: TsasaKnocal = { tsiike: 0o1/0o4, h6kuni: 0o1, h6kuniTsasa: [ 0o1000, 0o5000 ] };
export const TLEXLEFTSASA: TsasaKnocal = { tsiike: 0o1, h6kuni: 0o1/0o10, h6kuniTsasa: [ 0o600, 0o3000 ] };
export const P61UTSASA: TsasaKnocal = { tsiike: 0o1, h6kuni: 0o1/0o4, h6kuniTsasa: [ 0o1000, 0o5000 ] };

export function kf2TsasaKnocal( { tsiike, h6kuni, h6kuniTsasa }: TsasaKnocal, tikTsasaH6kuni: Cel2Lafe ): Cel2Lafe {
  return ( raq, kaq ) => tsiike + ( h6kuni - tsiike ) * baz2Tona(...h6kuniTsasa, tikTsasaH6kuni(raq, kaq));
}

const JAQOCEL2L6DA: readonly [ number, number ] = [ 0o2000, 0o3000 ];

export function kf2Bs2Knocal( hatKnocal: Bs2Knocal, were: number,
  l6daRaqa: ( raq: number, kaq: number ) => number ): ( raq: number, kaq: number ) => number {
  return ( raq, kaq ) => {
    const knocal = hatKnocal[bs2(raq, kaq)] ?? 0o0;
    if ( knocal <= 0o0 ) return 0o0;
    const hatKek = baz2Tona(0o3/0o10, 0o5/0o10, k2w2k(raq / 0o3000 + were, kaq / 0o3000 - were));
    return knocal * ( 0o1/0o10 + hatKek * 0o7/0o10 ) * ( 0o1 - baz2Tona(...JAQOCEL2L6DA, l6daRaqa(raq, kaq)) );
  };
}
