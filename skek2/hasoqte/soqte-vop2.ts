// ≺⧼ j͑ʃɜȝ ɭʃɔ ʌ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

import { HACEQWEH2, HAC2H2HUNAQ, HASOQTE, HATSAQHAXE, HANASCETEHUNAQ, HANASCETEWEH2, HAPAT6HUNAQ, HASOZAHUNAQ, HATAL2TEHUNAQ, HATAL2TEWEH2, HATSAQWEH2,
  vefalCeqWeh2, vefalNasceteWeh2, vefalSoqte, vefalTal2teWeh2, vefalTsaqHaxe, vefalTsaqWeh2 } from "./hasoqte.js";
import type { Soqte } from "./hasoqte.js";
import { HAT2BANUSEFI, HAT2BANUWEH2, vefalT2banuWeh2 } from "../pudal/hamaz/t2banu.js";
import { soqHunaqP2sa } from "../pudal/hamaz/soqhunaq.js";
import { tamasoqtesaiP2sa } from "../pudal/hamaz/has2cel2.js";
import { TAHALAQAZHUNAQSAK, tahalaqazHunaqP2sa } from "../pudal/hamaz/tahalaqaz-hunaq.js";
import { tsaqSakP2sa } from "../pudal/hamaz/1aqsak.js";
import { m2fP2sa } from "../pudal/hamaz/m2f.js";
import type { S2qena } from "../pudal/hamaz.js";

export interface SoqteMasukf2q {
  soqteK2fe: number;
  hatsaqK2fe: number;
  tsaqWeh2K2fe: number;
  sozaHunaqK2fe: number;
  c2h2HunaqK2fe: number;
  c2h2Weh2K2fe: number;
  nasceteWeh2K2fe: number;
  nasceteHunaqK2fe: number;
  pat6HunaqK2fe: number;
  pat6Weh2K2fe: number;
  t2banuK2fe: number;
  t2banuSefiK2fe: number;
  tal2teHunaqK2fe: number;
  tal2teWeh2K2fe: number;
  ceqWeh2K2fe: number;
  sozaWeh2Kof?: number[];
  c2h2Weh2Kof?: number[];
  nasceteWeh2Kof?: number[];
  pat6Weh2Kof?: number[];
  t2banuWeh2Kof?: number[];
  tal2teWeh2Kof?: number[];
  tsaqWeh2Kof?: number;
  ceqWeh2Kof?: number;
  m2fWeh2Kof?: number;
  tezSakWeh2Kof?: number;
  soqHunaq?: number[];
  tamasoqtesaiHunaq?: number[];
  tsaqSak?: number[][];
  tahalaqazHunaq?: number[][];
  m2fHunaq?: number[];
}

// ⟪ ᶅſɔ ֭ſɭɹ 📃 ⟫

export type KofHunaq = "sozaWeh2" | "c2h2Weh2" | "nasceteWeh2" | "pat6Weh2" | "tal2teWeh2" | "tsaqWeh2" | "t2banuWeh2" | "ceqWeh2" | "m2fWeh2" | "tezSakWeh2";

export const HAKOFHUNAQ: KofHunaq[] = [ "sozaWeh2", "c2h2Weh2", "nasceteWeh2", "pat6Weh2", "tal2teWeh2", "tsaqWeh2", "t2banuWeh2", "ceqWeh2", "m2fWeh2", "tezSakWeh2" ];
export const kofCa3aq = < Hunaq extends KofHunaq >( hunaq: Hunaq ): `${ Hunaq }Kof` => `${ hunaq }Kof`;

export function vefalWeh2Oxemani( hunaq: KofHunaq, haba: SoqteMasukf2q ): number[] {
  const kof = haba[kofCa3aq(hunaq)];
  if ( kof !== undefined ) return typeof kof === "number" ? [ kof ] : [ ...kof ];
  if ( hunaq === "sozaWeh2" ) {
    const { soqteWeh2, tokhaxesai } = vefalSoqte(haba.soqteK2fe);
    return [ soqteWeh2, tokhaxesai ];
  }
  if ( hunaq === "c2h2Weh2" ) {
    const { c2h2, tokhaxesai } = vefalSoqte(haba.c2h2Weh2K2fe);
    return [ c2h2, tokhaxesai ];
  }
  if ( hunaq === "pat6Weh2" ) {
    const { pat6te, tokhaxesai } = vefalSoqte(haba.pat6Weh2K2fe);
    return [ pat6te, tokhaxesai ];
  }
  if ( hunaq === "nasceteWeh2" ) return [ ...vefalNasceteWeh2(haba.nasceteWeh2K2fe).weh2Csara ];
  if ( hunaq === "tal2teWeh2" ) return [ ...vefalTal2teWeh2(haba.tal2teWeh2K2fe).weh2Csara ];
  if ( hunaq === "t2banuWeh2" ) return [ ...vefalT2banuWeh2(haba.t2banuK2fe).weh2Csara ];
  if ( hunaq === "m2fWeh2" || hunaq === "tezSakWeh2" ) return vefalWeh2Oxemani("tsaqWeh2", haba);
  return [ hunaq === "tsaqWeh2" ? vefalTsaqWeh2(haba.tsaqWeh2K2fe).weh2 : vefalCeqWeh2(haba.ceqWeh2K2fe).weh2 ];
}

export function catsaraWeh2Kof( hunaq: KofHunaq, haba: SoqteMasukf2q, oxemani: number[] ): void {
  if ( hunaq === "tsaqWeh2" || hunaq === "ceqWeh2" || hunaq === "m2fWeh2" || hunaq === "tezSakWeh2" ) haba[kofCa3aq(hunaq)] = oxemani[0o0];
  else haba[kofCa3aq(hunaq)] = oxemani;
}

// ⟪ j͑ʃ'ɜ ſןɹ ʌ ɭʃɹ j͑ʃᴜ 📃 ⟫

const HAK2FE: [ ca3aq: keyof SoqteMasukf2q, kol2nu: number ][] = [
  [ "soqteK2fe", HASOQTE.length ], [ "hatsaqK2fe", HATSAQHAXE.length ], [ "tsaqWeh2K2fe", HATSAQWEH2.length ], [ "sozaHunaqK2fe", HASOZAHUNAQ.length ],
  [ "c2h2HunaqK2fe", HAC2H2HUNAQ.length ], [ "c2h2Weh2K2fe", HASOQTE.length ], [ "nasceteWeh2K2fe", HANASCETEWEH2.length ], [ "nasceteHunaqK2fe", HANASCETEHUNAQ.length ],
  [ "pat6HunaqK2fe", HAPAT6HUNAQ.length ], [ "pat6Weh2K2fe", HASOQTE.length ], [ "t2banuK2fe", HAT2BANUWEH2.length ], [ "t2banuSefiK2fe", HAT2BANUSEFI.length ],
  [ "tal2teHunaqK2fe", HATAL2TEHUNAQ.length ], [ "tal2teWeh2K2fe", HATAL2TEWEH2.length ], [ "ceqWeh2K2fe", HACEQWEH2.length ],
];

export const HABASAK: Readonly<SoqteMasukf2q> = Object.fromEntries(HAK2FE.map(( [ ca3aq ] ) => [ ca3aq, 0o0 ])) as unknown as SoqteMasukf2q;

const weh2P2sa = ( weh2: unknown ): weh2 is number => typeof weh2 === "number" && Number.isInteger(weh2) && weh2 >= 0o0 && weh2 <= 0xffffff;

export function hasoqteP2sa( vop2: unknown ): SoqteMasukf2q | null {
  if ( typeof vop2 !== "object" || vop2 === null || Array.isArray(vop2) ) return null;
  const hafe = { ...vop2 } as Record<string, unknown>, haba: SoqteMasukf2q = { ...HABASAK };
  const k2feP2sa = ( ca3aq: string, kol2nu: number ): number | null => {
    const k2fe = hafe[ca3aq];
    return typeof k2fe === "number" && Number.isInteger(k2fe) && k2fe >= 0o0 && k2fe < kol2nu ? k2fe : null;
  };
  const soqteK2fe = k2feP2sa("soqteK2fe", HASOQTE.length);
  if ( soqteK2fe === null || k2feP2sa("hatsaqK2fe", HATSAQHAXE.length) === null || k2feP2sa("tsaqWeh2K2fe", HATSAQWEH2.length) === null ) return null;
  // ⟨ ɭʃᴜ ɭl̀ɹ ʌ j͑ʃ'ɜ ſןɹ 📃 ⟩
  hafe.pat6Weh2K2fe ??= soqteK2fe;
  hafe.c2h2Weh2K2fe ??= soqteK2fe;
  hafe.c2h2HunaqK2fe ??= hafe.sozaHunaqK2fe;
  hafe.nasceteHunaqK2fe ??= hafe.nasceteUjoK2fe;
  hafe.tsaqWeh2Kof ??= hafe.harWeh2Kof;
  if ( Array.isArray(hafe.sozaWeh2Kof) && hafe.sozaWeh2Kof.length === 0o3 ) {
    const [ soza, tokhaxesaiWeh2, c2h2 ] = hafe.sozaWeh2Kof as unknown[];
    hafe.sozaWeh2Kof = [ soza, tokhaxesaiWeh2 ];
    hafe.c2h2Weh2Kof ??= [ c2h2, tokhaxesaiWeh2 ];
  }
  for ( const [ ca3aq, kol2nu ] of HAK2FE ) Object.assign(haba, { [ca3aq]: k2feP2sa(ca3aq, kol2nu) ?? 0o0 });
  for ( const hunaq of HAKOFHUNAQ ) {
    const kof = hafe[kofCa3aq(hunaq)], oxemani: unknown[] = Array.isArray(kof) ? kof : [ kof ];
    if ( oxemani.length === vefalWeh2Oxemani(hunaq, HABASAK).length && oxemani.every(weh2P2sa) ) catsaraWeh2Kof(hunaq, haba, [ ...oxemani ]);
  }
  const soqHunaq = soqHunaqP2sa(hafe.soqHunaq), tamasoqtesaiHunaq = tamasoqtesaiP2sa(hafe.tamasoqtesaiHunaq), tsaqSak = tsaqSakP2sa(hafe.tsaqSak), tahalaqazHunaq = tahalaqazHunaqP2sa(hafe.tahalaqazHunaq), m2fHunaq = m2fP2sa(hafe.m2fHunaq);
  if ( soqHunaq ) haba.soqHunaq = soqHunaq;
  if ( tamasoqtesaiHunaq ) haba.tamasoqtesaiHunaq = tamasoqtesaiHunaq;
  if ( tsaqSak ) haba.tsaqSak = tsaqSak;
  if ( tahalaqazHunaq ) haba.tahalaqazHunaq = tahalaqazHunaq;
  if ( m2fHunaq ) haba.m2fHunaq = m2fHunaq;
  return haba;
}

// ⟪ j͑ʃɜȝ ɭʃɔ 📃 ⟫

export function vefalHakekSoqte( haba: SoqteMasukf2q ): Soqte {
  const [ soqteWeh2, tokhaxesai ] = vefalWeh2Oxemani("sozaWeh2", haba), [ c2h2, c2h2Tokhaxesai ] = vefalWeh2Oxemani("c2h2Weh2", haba);
  const [ nascete, nasceteTokhaxesai ] = vefalWeh2Oxemani("nasceteWeh2", haba), [ pat6te, pat6Tokhaxesai ] = vefalWeh2Oxemani("pat6Weh2", haba);
  const [ tal2teSak, tal2teCiq ] = vefalWeh2Oxemani("tal2teWeh2", haba);
  return {
    ksaka: vefalSoqte(haba.soqteK2fe).ksaka,
    soqteWeh2, tokhaxesai, c2h2, c2h2Tokhaxesai, nascete, nasceteTokhaxesai, pat6te, pat6Tokhaxesai,
    sozaHunaq: haba.sozaHunaqK2fe,
    c2h2Hunaq: haba.c2h2HunaqK2fe,
    nasceteHunaq: haba.nasceteHunaqK2fe,
    pat6Hunaq: haba.pat6HunaqK2fe,
    tamasoqtesaiHunaq: haba.tamasoqtesaiHunaq ?? null,
    tal2teHunaq: haba.tal2teHunaqK2fe,
    tal2teWeh2: [ tal2teSak, tal2teCiq ],
  };
}

export function catsaraHaba( s2qena: S2qena, haba: SoqteMasukf2q ): void {
  const [ t2banuTeru, t2banuPsaz ] = haba.t2banuWeh2Kof ?? [];
  s2qena.tahalaqazHunaq = haba.tahalaqazHunaq ?? TAHALAQAZHUNAQSAK;
  s2qena.catsaraSoqHunaq(haba.soqHunaq ?? null);
  s2qena.catsaraSoqte(vefalHakekSoqte(haba));
  s2qena.catsaraTsaqHaxe(vefalTsaqHaxe(haba.hatsaqK2fe), haba.tsaqSak ?? null);
  s2qena.catsara1aqWeh2(vefalWeh2Oxemani("tsaqWeh2", haba)[0o0]);
  s2qena.catsaraM2f(haba.m2fHunaq ?? null, haba.m2fWeh2Kof, haba.tezSakWeh2Kof);
  s2qena.catsaraCeqWeh2(vefalWeh2Oxemani("ceqWeh2", haba)[0o0]);
  s2qena.catsara2banu(haba.t2banuWeh2Kof ? [ t2banuTeru, t2banuPsaz ] : haba.t2banuK2fe, haba.t2banuSefiK2fe);
}
