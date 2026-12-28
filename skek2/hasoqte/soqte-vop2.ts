// ≺⧼ j͑ʃɜȝ ɭʃɔ ʌ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

import { CEQWEH2J, C2H2HUNAQJ, HASOQTE, HATSAQHAXE, NASCETEUJOJ, NASCETEWEH2J, PAT6HUNAQJ, SOZAHUNAQJ, TAL2TEHUNAQJ, TAL2TEWEH2J, TSAQWEH2J,
  vefalCeqWeh2, vefalNasceteWeh2, vefalSoqte, vefalTal2teWeh2, vefalTsaqHaxe, vefalTsaqWeh2 } from "./hasoqte.js";
import type { Soqte } from "./hasoqte.js";
import { T2BANUSEFIJ, T2BANUWEH2J, vefalT2banuWeh2 } from "../pudal/hamaz/t2banu.js";
import { soqHunaqP2sa } from "../pudal/hamaz/soqhunaq.js";
import { tamasoqtesaiP2sa } from "../pudal/hamaz/has2cel2.js";
import { TAHALAQAZHUNAQSAK, tahalaqazHunaqP2sa } from "../pudal/hamaz/tahalaqaz-hunaq.js";
import { tsaqSakP2sa } from "../pudal/hamaz/1aqsak.js";
import type { S2qena } from "../pudal/hamaz.js";

export interface SoqteMasukf2q {
  soqteK2fe: number;
  hatsaqK2fe: number;
  tsaqWeh2K2fe: number;
  sozaHunaqK2fe: number;
  c2h2HunaqK2fe: number;
  c2h2Weh2K2fe: number;
  nasceteWeh2K2fe: number;
  nasceteUjoK2fe: number;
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
  harWeh2Kof?: number;
  ceqWeh2Kof?: number;
  soqHunaq?: number[];
  tamasoqtesaiHunaq?: number[];
  tsaqSak?: number[][];
  tahalaqazHunaq?: number[][];
}

// ⟪ ᶅſɔ ֭ſɭɹ 📃 ⟫

export type KofHunaq = "sozaWeh2" | "c2h2Weh2" | "nasceteWeh2" | "pat6Weh2" | "tal2teWeh2" | "harWeh2" | "t2banuWeh2" | "ceqWeh2";

export const KOFHUNAQJ: KofHunaq[] = [ "sozaWeh2", "c2h2Weh2", "nasceteWeh2", "pat6Weh2", "tal2teWeh2", "harWeh2", "t2banuWeh2", "ceqWeh2" ];
export const kofCa3aq = < Hunaq extends KofHunaq >( hunaq: Hunaq ): `${ Hunaq }Kof` => `${ hunaq }Kof`;

export function vefalWeh2Ca1ara( hunaq: KofHunaq, haba: SoqteMasukf2q ): number[] {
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
  if ( hunaq === "nasceteWeh2" ) return [ ...vefalNasceteWeh2(haba.nasceteWeh2K2fe).weh2Cax2lo ];
  if ( hunaq === "tal2teWeh2" ) return [ ...vefalTal2teWeh2(haba.tal2teWeh2K2fe).weh2Cax2lo ];
  if ( hunaq === "t2banuWeh2" ) return [ ...vefalT2banuWeh2(haba.t2banuK2fe).weh2Cax2lo ];
  return [ hunaq === "harWeh2" ? vefalTsaqWeh2(haba.tsaqWeh2K2fe).weh2 : vefalCeqWeh2(haba.ceqWeh2K2fe).weh2 ];
}

export function catsaraWeh2Kof( hunaq: KofHunaq, haba: SoqteMasukf2q, ca1ara: number[] ): void {
  if ( hunaq === "harWeh2" || hunaq === "ceqWeh2" ) haba[kofCa3aq(hunaq)] = ca1ara[0o0];
  else haba[kofCa3aq(hunaq)] = ca1ara;
}

// ⟪ j͑ʃ'ɜ ſןɹ ʌ ɭʃɹ j͑ʃᴜ 📃 ⟫

const HAK2FE: [ ca3aq: keyof SoqteMasukf2q, kol2nu: number ][] = [
  [ "soqteK2fe", HASOQTE.length ], [ "hatsaqK2fe", HATSAQHAXE.length ], [ "tsaqWeh2K2fe", TSAQWEH2J.length ], [ "sozaHunaqK2fe", SOZAHUNAQJ.length ],
  [ "c2h2HunaqK2fe", C2H2HUNAQJ.length ], [ "c2h2Weh2K2fe", HASOQTE.length ], [ "nasceteWeh2K2fe", NASCETEWEH2J.length ], [ "nasceteUjoK2fe", NASCETEUJOJ.length ],
  [ "pat6HunaqK2fe", PAT6HUNAQJ.length ], [ "pat6Weh2K2fe", HASOQTE.length ], [ "t2banuK2fe", T2BANUWEH2J.length ], [ "t2banuSefiK2fe", T2BANUSEFIJ.length ],
  [ "tal2teHunaqK2fe", TAL2TEHUNAQJ.length ], [ "tal2teWeh2K2fe", TAL2TEWEH2J.length ], [ "ceqWeh2K2fe", CEQWEH2J.length ],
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
  if ( soqteK2fe === null || k2feP2sa("hatsaqK2fe", HATSAQHAXE.length) === null || k2feP2sa("tsaqWeh2K2fe", TSAQWEH2J.length) === null ) return null;
  // ⟨ ɭʃᴜ ɭl̀ɹ ʌ j͑ʃ'ɜ ſןɹ 📃 ⟩
  hafe.pat6Weh2K2fe ??= soqteK2fe;
  hafe.c2h2Weh2K2fe ??= soqteK2fe;
  hafe.c2h2HunaqK2fe ??= hafe.sozaHunaqK2fe;
  if ( Array.isArray(hafe.sozaWeh2Kof) && hafe.sozaWeh2Kof.length === 0o3 ) {
    const [ soza, tokhax, c2h2 ] = hafe.sozaWeh2Kof as unknown[];
    hafe.sozaWeh2Kof = [ soza, tokhax ];
    hafe.c2h2Weh2Kof ??= [ c2h2, tokhax ];
  }
  for ( const [ ca3aq, kol2nu ] of HAK2FE ) Object.assign(haba, { [ca3aq]: k2feP2sa(ca3aq, kol2nu) ?? 0o0 });
  for ( const hunaq of KOFHUNAQJ ) {
    const kof = hafe[kofCa3aq(hunaq)], ca1ara: unknown[] = Array.isArray(kof) ? kof : [ kof ];
    if ( ca1ara.length === vefalWeh2Ca1ara(hunaq, HABASAK).length && ca1ara.every(weh2P2sa) ) catsaraWeh2Kof(hunaq, haba, [ ...ca1ara ]);
  }
  const soqHunaq = soqHunaqP2sa(hafe.soqHunaq), tamasoqtesaiHunaq = tamasoqtesaiP2sa(hafe.tamasoqtesaiHunaq), tsaqSak = tsaqSakP2sa(hafe.tsaqSak), tahalaqazHunaq = tahalaqazHunaqP2sa(hafe.tahalaqazHunaq);
  if ( soqHunaq ) haba.soqHunaq = soqHunaq;
  if ( tamasoqtesaiHunaq ) haba.tamasoqtesaiHunaq = tamasoqtesaiHunaq;
  if ( tsaqSak ) haba.tsaqSak = tsaqSak;
  if ( tahalaqazHunaq ) haba.tahalaqazHunaq = tahalaqazHunaq;
  return haba;
}

// ⟪ j͑ʃɜȝ ɭʃɔ 📃 ⟫

export function vefalHakekSoqte( haba: SoqteMasukf2q ): Soqte {
  const [ soqteWeh2, tokhaxesai ] = vefalWeh2Ca1ara("sozaWeh2", haba), [ c2h2, c2h2Tokhax ] = vefalWeh2Ca1ara("c2h2Weh2", haba);
  const [ nascete, nasceteTokhax ] = vefalWeh2Ca1ara("nasceteWeh2", haba), [ pat6te, pat6Tokhax ] = vefalWeh2Ca1ara("pat6Weh2", haba);
  const [ tal2teSak, tal2teCiq ] = vefalWeh2Ca1ara("tal2teWeh2", haba);
  return {
    ksaka: vefalSoqte(haba.soqteK2fe).ksaka,
    soqteWeh2, tokhaxesai, c2h2, c2h2Tokhax, nascete, nasceteTokhax, pat6te, pat6Tokhax,
    sozaHunaq: haba.sozaHunaqK2fe,
    c2h2Hunaq: haba.c2h2HunaqK2fe,
    nasceteHunaq: haba.nasceteUjoK2fe,
    pat6Hunaq: haba.pat6HunaqK2fe,
    tamasoqtesaiHunaq: haba.tamasoqtesaiHunaq ?? null,
    tal2teHunaq: haba.tal2teHunaqK2fe,
    tal2teWeh2: [ tal2teSak, tal2teCiq ],
  };
}

export function catsaraHaba( s2qena: S2qena, haba: SoqteMasukf2q ): void {
  const [ t2banuTeru, t2banuMaltik ] = haba.t2banuWeh2Kof ?? [];
  s2qena.tahalaqazHunaq = haba.tahalaqazHunaq ?? TAHALAQAZHUNAQSAK;
  s2qena.catsaraSoqHunaq(haba.soqHunaq ?? null);
  s2qena.catsaraSoqte(vefalHakekSoqte(haba));
  s2qena.catsaraTsaqHaxe(vefalTsaqHaxe(haba.hatsaqK2fe), haba.tsaqSak ?? null);
  s2qena.catsara1aqWeh2(vefalWeh2Ca1ara("harWeh2", haba)[0o0]);
  s2qena.catsaraCeqWeh2(vefalWeh2Ca1ara("ceqWeh2", haba)[0o0]);
  s2qena.catsara2banu(haba.t2banuWeh2Kof ? [ t2banuTeru, t2banuMaltik ] : haba.t2banuK2fe, haba.t2banuSefiK2fe);
}
