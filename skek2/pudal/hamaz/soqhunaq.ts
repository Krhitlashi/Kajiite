// ≺⧼ j͑ʃɜȝ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 🧍 ⧽≻

import * as THREE from "three";
import { HAN2KKNECE, HAN2KKTOP2, HAN2KKUKO1U, HAN2KNASCE, HAN2KTAFKNECE, HAN2KTAFNASCE, HAN2KTIKPAT6, HAN2KWOPO, HAN2KZ23U, HAN2KZAZ, s2karanuVem2 } from "./han2k.js";
import { KNECEL6DA, KNECESEFI, KUKO1UL6DA, LAZL6DA, NASCESEFI, PAT6L6DA, SASAY, TAFANITAMCESAIL6DA, TAFKNECEL6DA,
  TIKPAT6JUFU, TIKPAT6L6DA, WOPOL6DA, Z23UL6DA, ZAZL6DA } from "./havecax2l.js";
import { TAMAL6DA, TAMAPAL6 } from "./tama.js";
import { T2BANUL6DAH6KUNI, T2BANUSEFIH6KUNI } from "./t2banu.js";
import { vefalQaroxema } from "./tez.js";

// ⟪ ֭ſɭᴜ ſɭɔƽ ʌ j͑ʃɜȝ 📃 ⟫

export interface SoqHunaqQaroxema {
  ksaka: string;
  hunaqOxemani: string[];
}

export const HASOQHUNAQ: SoqHunaqQaroxema[] = [
  { ksaka: "soqHunaqSoq", hunaqOxemani: [ "soqL6da", "soqKtop2L6da", "soqLazL6da", "soqTohteSefini", "soqZ23uSefini", "soqZ23uJufu", "soqKtop2Sefini", "soqKukoxuSefini" ] },
  { ksaka: "soqHunaqKnece", hunaqOxemani: [ "soqKneceL6da", "soqKneceSefini", "soqTafkneceSefini", "soqTamaPal6", "soqTikL6da", "soqTikSefini" ] },
  { ksaka: "soqHunaqNasce", hunaqOxemani: [ "soqNasceL6da", "soqNasceSefini", "soqTafnasceSefini", "soqPat6Pal6" ] },
  { ksaka: "soqHunaqWopo", hunaqOxemani: [ "soqWopoPal6", "soqWopoSefini", "soqWopoL6da", "soqWopoJufu", "soqWopoSozaTap2", "soqWopoKayeTap2", "soqKocuTap2", "soqKocuL6da", "soqP6sL6da", "soqP6sSefini", "soqP6sJufu", "soqP6sHaga", "soqTezSefini", "soqQat2banuJufu" ] },
  { ksaka: "soqHunaqKp6p2", hunaqOxemani: [ "soqKp6p2Pal6", "soqKp6p2L6da", "soqKp6p2Sefini", "soqKp6p2Jufu", "soqTafkp6p2" ] },
  { ksaka: "soqHunaqTus", hunaqOxemani: [ "soqTusSefini", "soqTusL6da", "soqTusJufu", "soqTusTeruni", "soqTsiitaniTusSefini", "soqTsiitaniTusL6da", "soqTusKotoSefini", "soqTusKotoL6da", "soqTusKotoJufu", "soqTusKotoTaf" ] },
  { ksaka: "soqHunaqW6qa", hunaqOxemani: [ "soqW6qaSefini", "soqW6qaL6da", "soqW6qaFkabe", "soqW6qaKof", "soqW6qaJufu" ] },
  { ksaka: "soqHunaqPata", hunaqOxemani: [ "soqPataKof", "soqPataTlakakKof", "soqPataXaqadiKof", "soqPataFkabe", "soqPataJufu" ] },
  { ksaka: "soqHunaqK6ta", hunaqOxemani: [ "soqK6taL6da", "soqK6taSefini", "soqK6taQaqun2", "soqK6taTaf", "soqK6taJufu" ] },
  { ksaka: "soqHunaqT2banu", hunaqOxemani: [ "soqT2banuPal6", "soqT2banuSefini", "soqT2banuKab6", "soqT2banuKe1e", "soqT2banuL6da", "soqT2banuH6kuni", "soqT2banuTlakak", "soqT2banuXaqadi" ] },
  { ksaka: "soqHunaqTezSak", hunaqOxemani: [ "soqTezSakL6da", "soqTezSakH6kuni", "soqTezSakJufu", "soqTezSakSefini", "soqTezSakKof", "soqTezSakKe1e", "soqTezSakFkabe", "soqTezSakKek", "soqTezSakSahakani", "soqTezSakC2w2q" ] },
  { ksaka: "soqHunaqNazanu", hunaqOxemani: [ "soqNazanuSefini", "soqNazanuKotoSefini", "soqNazanuL6da", "soqNazanuSost2", "soqNazanuJufu", "soqNazanuP6sSefini", "soqNazanuP6sJufu", "soqNazanuKotoL6da" ] },
  { ksaka: "soqHunaqLukfenu", hunaqOxemani: [ "soqLukfenuPal6", "soqLukfenuL6da", "soqLukfenuSefini", "soqLukfenuCiq", "soqLukfenuTaf", "soqLukfenuKanto", "soqLukfenuSost2" ] },
];

// ⟨ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ſɭɔƽ 📃 ⟩
export const SOQHUNAQCA3AQ: readonly string[] = [
  "soqL6da", "soqKtop2L6da", "soqLazL6da", "soqTohteSefini", "soqZ23uSefini", "soqZ23uJufu", "soqKtop2Sefini", "soqKukoxuSefini",
  "soqWopoPal6", "soqWopoSefini", "soqP6sL6da", "soqKp6p2Sefini", "soqTusSefini", "soqTusL6da", "soqT2banuPal6", "soqT2banuL6da", "soqT2banuH6kuni", "soqNazanuSefini", "soqNazanuL6da", "soqW6qaSefini", "soqLukfenuPal6",
  "soqKneceL6da", "soqKneceSefini", "soqTafkneceSefini", "soqTamaPal6", "soqTikL6da", "soqTikSefini",
  "soqNasceL6da", "soqNasceSefini", "soqTafnasceSefini", "soqPat6Pal6",
  "soqP6sSefini", "soqKp6p2Pal6", "soqTusKotoSefini", "soqTusKotoJufu", "soqW6qaL6da", "soqW6qaFkabe", "soqW6qaKof",
  "soqT2banuSefini", "soqT2banuKab6", "soqT2banuKe1e", "soqTezSakL6da", "soqTezSakSefini", "soqTezSakKof", "soqTezSakKe1e", "soqTezSakFkabe",
  "soqNazanuKotoSefini", "soqNazanuSost2", "soqNazanuJufu", "soqNazanuP6sJufu", "soqNazanuKotoL6da",
  "soqLukfenuL6da", "soqLukfenuSefini", "soqLukfenuCiq", "soqLukfenuTaf", "soqLukfenuKanto", "soqLukfenuSost2",
  "soqKp6p2L6da", "soqTafkp6p2", "soqTusKotoL6da", "soqPataKof",
  "soqTezSakKek", "soqTezSakSahakani", "soqTezSakC2w2q",
  "soqPataTlakakKof", "soqPataXaqadiKof", "soqPataFkabe", "soqPataJufu", "soqK6taL6da", "soqK6taSefini", "soqK6taQaqun2", "soqK6taTaf", "soqK6taJufu",
  "soqT2banuTlakak", "soqT2banuXaqadi", "soqNazanuP6sSefini",
  "soqWopoL6da", "soqWopoJufu", "soqP6sJufu", "soqTezSefini", "soqQat2banuJufu", "soqKp6p2Jufu", "soqTusJufu", "soqTsiitaniTusSefini", "soqTsiitaniTusL6da", "soqTusKotoTaf",
  "soqWopoSozaTap2", "soqWopoKayeTap2", "soqKocuTap2", "soqKocuL6da", "soqP6sHaga", "soqTusTeruni", "soqW6qaJufu", "soqTezSakH6kuni", "soqTezSakJufu",
];
export const SOQHUNAQKOTO = 0o10;

export type SoqHunaqVem2 = readonly number[];

// ⟨ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw ʌ ɭʃɹ j͑ʃᴜ 📃 ⟩
export function soqHunaqP2sa( oxemani: unknown ): number[] | null {
  if ( !Array.isArray(oxemani) ) return null;
  const hunaq = SOQHUNAQCA3AQ.map(( s2tona, kek ) => {
    const vem2: unknown = oxemani[kek];
    return typeof vem2 === "number" && Number.isFinite(vem2) ? Math.max(-SOQHUNAQKOTO, Math.min(SOQHUNAQKOTO, Math.round(vem2))) : 0o0;
  });
  return hunaq.some(vem2 => vem2 !== 0o0) ? hunaq : null;
}

// ⟪ }ʃɹƽ ʌ ɭʃᴜc̭ ſɟɹƽ 🦴 📃 ⟫

export interface SoqHavecax2l {
  sasay: number;
  z23ul6da: number;
  lazl6da: number;
  nascesefi: number;
  tafnascel6da: number;
  kuko1ul6da: number;
  pat6l6da: number;
  tikpat6l6da: number;
  tikpat6jufu: number;
  knecesefi: number;
  knecel6da: number;
  tafknecel6da: number;
  zazl6da: number;
  nascePal6: number;
  nasceSefini: number;
}

export interface TezHunaq {
  t2banuPal6: number;
  t2banuL6da: number;
  t2banuH6kuni: number;
  nazanuSefini: number;
  nazanuL6da: number;
  w6qaSefini: number;
  lukfenuPal6: number;
  t2banuSefini: number;
  t2banuKab6: number;
  t2banuKe1e: number;
  tezSakL6da: number;
  tezSakH6kuni: number;
  tezSakSefini: number;
  tezSakKof: number;
  tezSakKe1e: number;
  tezSakFkabe: number;
  tezSakKek: number;
  tezSakSahakani: number;
  tezSakC2w2q: number;
  nazanuKotoSefini: number;
  nazanuSost2: number;
  nazanuJufu: number;
  nazanuP6sJufu: number;
  nazanuKotoL6da: number;
  w6qaL6da: number;
  w6qaFkabe: number;
  w6qaKof: number;
  pataTlakakKof: number;
  pataXaqadiKof: number;
  pataFkabe: number;
  pataJufu: number;
  k6taL6da: number;
  k6taSefini: number;
  k6taQaqun2: number;
  k6taTaf: number;
  k6taJufu: number;
  t2banuTlakak: number;
  t2banuXaqadi: number;
  nazanuP6sSefini: number;
  lukfenuL6da: number;
  lukfenuSefini: number;
  lukfenuCiq: number;
  lukfenuTaf: number;
  lukfenuKanto: number;
  lukfenuSost2: number;
}

export interface SoqHunaq {
  ca3aq: string;
  l6da: number;
  wopoPal6: number;
  tamaPal6: number;
  tikL6da: number;
  tikSefini: number;
  tez: TezHunaq;
  havecax2l: SoqHavecax2l;
  vem2: Readonly<Record<string, number>>;
}

export function kf2SoqHunaq( oxemani: SoqHunaqVem2 | null = null ): SoqHunaq {
  const vem2: Record<string, number> = {};
  SOQHUNAQCA3AQ.forEach(( ca3aq, kek ) => { vem2[ca3aq] = ( oxemani?.[kek] ?? 0o0 ) / SOQHUNAQKOTO; });
  const pal6 = ( ca3aq: string, h6kuni: number ): number => 0o1 + vem2[ca3aq] * h6kuni;
  const nascePal6 = pal6("soqNasceL6da", 0o14/0o100), knecePal6 = pal6("soqKneceL6da", 0o14/0o100), pat6Pal6 = pal6("soqPat6Pal6", 0o20/0o100);
  const ktop2Pal6 = pal6("soqKtop2L6da", 0o14/0o100);
  const pat6l6da = PAT6L6DA * pat6Pal6, sasay = pat6l6da + ( SASAY - PAT6L6DA ) * nascePal6;
  const z23ul6da = sasay + ( Z23UL6DA - SASAY ) * ktop2Pal6;
  return {
    ca3aq: oxemani?.some(kek => kek !== 0o0) ? oxemani.join(",") : "",
    l6da: pal6("soqL6da", 0o16/0o100),
    wopoPal6: pal6("soqWopoPal6", 0o10/0o100),
    tamaPal6: pal6("soqTamaPal6", 0o16/0o100),
    tikL6da: pal6("soqTikL6da", 0o20/0o100),
    tikSefini: pal6("soqTikSefini", 0o16/0o100),
    tez: {
      t2banuPal6: pal6("soqT2banuPal6", 0o16/0o100),
      t2banuL6da: vem2.soqT2banuL6da * 0o7/0o10,
      t2banuH6kuni: vem2.soqT2banuH6kuni * 0o5/0o10,
      nazanuSefini: pal6("soqNazanuSefini", 0o30/0o100),
      nazanuL6da: pal6("soqNazanuL6da", 0o30/0o100),
      w6qaSefini: pal6("soqW6qaSefini", 0o30/0o100),
      lukfenuPal6: pal6("soqLukfenuPal6", 0o30/0o100),
      t2banuSefini: pal6("soqT2banuSefini", 0o14/0o100),
      t2banuKab6: pal6("soqT2banuKab6", 0o16/0o100),
      t2banuKe1e: vem2.soqT2banuKe1e * 0o20/0o100,
      tezSakL6da: vem2.soqTezSakL6da * ( vem2.soqTezSakL6da < 0o0 ? 0o3/0o4 : 0o11/0o10 ),
      tezSakH6kuni: vem2.soqTezSakH6kuni * 0o1,
      tezSakSefini: pal6("soqTezSakSefini", 0o20/0o100),
      tezSakKof: pal6("soqTezSakKof", 0o50/0o100),
      tezSakKe1e: vem2.soqTezSakKe1e * 0o3/0o4,
      tezSakFkabe: vem2.soqTezSakFkabe * 0o3/0o4,
      tezSakKek: Math.round(0o14 * pal6("soqTezSakKek", vem2.soqTezSakKek < 0o0 ? 0o1 : 0o6/0o10)),
      tezSakSahakani: 0o26/0o100 * pal6("soqTezSakSahakani", 0o50/0o100),
      tezSakC2w2q: vem2.soqTezSakC2w2q * 0o14/0o10 + 0o7/0o10,
      nazanuKotoSefini: vem2.soqNazanuKotoSefini * 0o30/0o100,
      nazanuSost2: vem2.soqNazanuSost2 * 0o1,
      nazanuJufu: pal6("soqNazanuJufu", 0o40/0o100),
      nazanuP6sJufu: vem2.soqNazanuP6sJufu * 0o60/0o100,
      nazanuKotoL6da: vem2.soqNazanuKotoL6da * 0o16/0o100,
      w6qaL6da: 0o4/0o10 + vem2.soqW6qaL6da * 0o3/0o4,
      w6qaFkabe: vem2.soqW6qaFkabe * 0o1,
      w6qaKof: pal6("soqW6qaKof", 0o50/0o100),
      pataTlakakKof: pal6("soqPataKof", 0o50/0o100) * pal6("soqPataTlakakKof", 0o24/0o100),
      pataXaqadiKof: pal6("soqPataKof", 0o50/0o100) * pal6("soqPataXaqadiKof", 0o24/0o100),
      pataFkabe: pal6("soqPataFkabe", 0o1),
      pataJufu: vem2.soqPataJufu * 0o20/0o100,
      k6taL6da: pal6("soqK6taL6da", 0o30/0o100),
      k6taSefini: pal6("soqK6taSefini", 0o14/0o100),
      k6taQaqun2: 0o2/0o100 + Math.max(0o0, vem2.soqK6taQaqun2) * 0o20/0o100 + Math.min(0o0, vem2.soqK6taQaqun2) * 0o4/0o100,
      k6taTaf: 0o1/0o2 + vem2.soqK6taTaf * ( vem2.soqK6taTaf > 0o0 ? 0o14/0o10 : 0o1/0o2 ),
      k6taJufu: vem2.soqK6taJufu * 0o14/0o100,
      t2banuTlakak: pal6("soqT2banuTlakak", 0o16/0o100),
      t2banuXaqadi: pal6("soqT2banuXaqadi", 0o16/0o100),
      nazanuP6sSefini: vem2.soqNazanuP6sSefini * 0o40/0o100,
      lukfenuL6da: pal6("soqLukfenuL6da", 0o24/0o100),
      lukfenuSefini: pal6("soqLukfenuSefini", 0o24/0o100),
      lukfenuCiq: vem2.soqLukfenuCiq * ( vem2.soqLukfenuCiq > 0o0 ? 0o30/0o100 : 0o20/0o100 ),
      lukfenuTaf: vem2.soqLukfenuTaf * ( vem2.soqLukfenuTaf > 0o0 ? 0o74/0o100 : 0o13/0o100 ),
      lukfenuKanto: vem2.soqLukfenuKanto * 0o24/0o100,
      lukfenuSost2: vem2.soqLukfenuSost2 * 0o5/0o4,
    },
    havecax2l: {
      sasay, z23ul6da, pat6l6da,
      lazl6da: z23ul6da + ( LAZL6DA - Z23UL6DA ) * ktop2Pal6 + vem2.soqLazL6da * 0o3,
      nascesefi: NASCESEFI * Math.max(pal6("soqKukoxuSefini", 0o10/0o100), pal6("soqTafnasceSefini", 0o16/0o100), pal6("soqNasceSefini", 0o20/0o100) - 0o4/0o100),
      tafnascel6da: TAFANITAMCESAIL6DA * nascePal6,
      kuko1ul6da: KUKO1UL6DA * nascePal6,
      tikpat6l6da: TIKPAT6L6DA * pat6Pal6,
      tikpat6jufu: TIKPAT6JUFU * pat6Pal6,
      knecesefi: KNECESEFI * pal6("soqTohteSefini", 0o14/0o100),
      knecel6da: z23ul6da + ( KNECEL6DA - Z23UL6DA ) * ktop2Pal6,
      tafknecel6da: TAFKNECEL6DA * knecePal6,
      zazl6da: ZAZL6DA * knecePal6,
      nascePal6,
      nasceSefini: pal6("soqNasceSefini", 0o20/0o100),
    },
    vem2,
  };
}

export const SOQHUNAQSAK: SoqHunaq = kf2SoqHunaq();

// ⟪ ſɟɔȝ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟫

// ⟨ j͑ʃɔ ſȷꞇ }ʃꞇ ʌ j͑ʃɜȝ 📃 ⟩
function kf2Hax2paVem2( hahax2pa: readonly ( readonly [ l6da: number, vem2: number ] )[], l6da: number ): number {
  let koto = hahax2pa[0o0][0o1];
  for ( let kek = 0o1; kek < hahax2pa.length; kek++ )
    koto += ( hahax2pa[kek][0o1] - hahax2pa[kek - 0o1][0o1] ) * s2karanuVem2(l6da, hahax2pa[kek - 0o1][0o0], hahax2pa[kek][0o0]);
  return koto;
}

type K2fTamc2k = ( n2k: THREE.Vector3, pal6: THREE.Vector3, c2w2q: number ) => void;

// ⟨ }ʃɹƽ ʌ ɭʃᴜc̭ ſɟɹƽ 📃 ⟩
function kf2K2fTamc2k( hunaq: SoqHunaq ): ( tamc2k: number ) => ( n2k: THREE.Vector3, pal6: THREE.Vector3 ) => void {
  const { havecax2l: soq, vem2 } = hunaq, pal6 = ( ca3aq: string, h6kuni: number ): number => 0o1 + vem2[ca3aq] * h6kuni;
  const tohte = pal6("soqTohteSefini", 0o14/0o100), z23uSefini = pal6("soqZ23uSefini", 0o14/0o100), z23uJufu = pal6("soqZ23uJufu", 0o20/0o100);
  const ktop2 = pal6("soqKtop2Sefini", 0o16/0o100), kukoxu = pal6("soqKukoxuSefini", 0o14/0o100);
  const knece = pal6("soqKneceSefini", 0o20/0o100), tafknece = pal6("soqTafkneceSefini", 0o20/0o100);
  const nasce = soq.nasceSefini, tafnasce = pal6("soqTafnasceSefini", 0o16/0o100), pat6 = soq.pat6l6da / PAT6L6DA;
  const HASEFINI = [ [ 0o74, kukoxu ], [ 0o107, ktop2 ], [ 0o120, z23uSefini ], [ 0o126, tohte ], [ 0o132, tohte ], [ 0o135, 0o1 ] ] as const;
  const HAJUFU = [ [ 0o74, kukoxu ], [ 0o107, ktop2 ], [ 0o120, z23uJufu ], [ 0o130, z23uJufu ], [ 0o135, 0o1 ] ] as const;
  const ktop2Pal6 = ( soq.z23ul6da - soq.sasay ) / ( Z23UL6DA - SASAY ), nascePal6 = soq.nascePal6;
  const knecePal6 = soq.zazl6da / ZAZL6DA, lazH6kuni = vem2.soqLazL6da * 0o3;
  const k2fKtop2: K2fTamc2k = ( n2k, pal6Koto ) => {
    const sefini = kf2Hax2paVem2(HASEFINI, n2k.y), jufu = kf2Hax2paVem2(HAJUFU, n2k.y), l6daPal6 = n2k.y < SASAY ? nascePal6 : ktop2Pal6;
    pal6Koto.set(sefini, l6daPal6, jufu);
    n2k.set(n2k.x * sefini, soq.sasay + ( n2k.y - SASAY ) * l6daPal6 + lazH6kuni * s2karanuVem2(n2k.y, 0o130, 0o145), n2k.z * jufu);
  };
  const k2fKanto = ( sefiSost2: number, sefiKoto: number, l6daSost2: number, l6daKoto: number, sefini: number, l6daPal6: number ): K2fTamc2k => ( n2k, pal6Koto, c2w2q ) => {
    const l6daVem2 = n2k.y > l6daSost2 && l6daPal6 === knecePal6 && l6daSost2 === KNECEL6DA ? sefini : l6daPal6;
    pal6Koto.set(sefini, l6daVem2, sefini);
    n2k.set(c2w2q * sefiKoto + ( n2k.x - c2w2q * sefiSost2 ) * sefini, l6daKoto + ( n2k.y - l6daSost2 ) * l6daVem2, n2k.z * sefini);
  };
  const k2fPat6: K2fTamc2k = ( n2k, pal6Koto, c2w2q ) => {
    pal6Koto.set(pat6, pat6, pat6);
    n2k.set(c2w2q * soq.nascesefi + ( n2k.x - c2w2q * NASCESEFI ) * pat6, n2k.y * pat6, n2k.z * pat6);
  };
  const tafknecel6da = soq.knecel6da + soq.tafknecel6da, tafnascel6da = soq.sasay + soq.tafnascel6da;
  const hak2f = new Map<number, K2fTamc2k>([
    [ HAN2KKTOP2, k2fKtop2 ], [ HAN2KZ23U, k2fKtop2 ],
    [ HAN2KWOPO, ( n2k, pal6Koto ) => { pal6Koto.set(0o1, 0o1, 0o1); k2fWopoHunaqN2k(hunaq, n2k, 0o0); n2k.y += soq.lazl6da - LAZL6DA; } ],
    [ HAN2KKNECE, k2fKanto(KNECESEFI, soq.knecesefi, KNECEL6DA, soq.knecel6da, knece, knecePal6) ],
    [ HAN2KTAFKNECE, k2fKanto(KNECESEFI, soq.knecesefi, KNECEL6DA + TAFKNECEL6DA, tafknecel6da, tafknece, knecePal6) ],
    [ HAN2KZAZ, k2fKanto(KNECESEFI, soq.knecesefi, KNECEL6DA + TAFKNECEL6DA + ZAZL6DA, tafknecel6da + soq.zazl6da, tafknece, knecePal6) ],
    [ HAN2KNASCE, k2fKanto(NASCESEFI, soq.nascesefi, SASAY, soq.sasay, nasce, nascePal6) ],
    [ HAN2KTAFNASCE, k2fKanto(NASCESEFI, soq.nascesefi, SASAY + TAFANITAMCESAIL6DA, tafnascel6da, tafnasce, nascePal6) ],
    [ HAN2KKUKO1U, k2fPat6 ], [ HAN2KTIKPAT6, k2fPat6 ],
  ]);
  return tamc2k => {
    const kozunuK2f = hak2f.get(tamc2k), kotoK2f = kozunuK2f ?? hak2f.get(tamc2k - 0o1), kanto = kozunuK2f ? -0o1 : 0o1;
    return ( n2k, pal6Koto ) => { if ( kotoK2f ) kotoK2f(n2k, pal6Koto, kanto); else pal6Koto.set(0o1, 0o1, 0o1); };
  };
}

// ⟨ j͑ʃɜȝ ɭʃɔ ʌ ſɟɔȝ 📃 ⟩
export function kf2SoqHunaqCeq( ceq: THREE.BufferGeometry, hunaq: SoqHunaq ): THREE.BufferGeometry {
  if ( hunaq.ca3aq === "" ) return ceq;
  const koto = ceq.clone();
  const haxekuxa = koto.getAttribute("position"), tom6nu = koto.getAttribute("normal"), skinIndex = koto.getAttribute("skinIndex"), skinWeight = koto.getAttribute("skinWeight");
  const vefalK2f = kf2K2fTamc2k(hunaq), n2k = new THREE.Vector3(), l2ha = new THREE.Vector3(), l2haTom6nu = new THREE.Vector3(), hafe = new THREE.Vector3(), pal6 = new THREE.Vector3();
  const hak2f = new Map<number, ReturnType<typeof vefalK2f>>();
  for ( let bahaskek2 = 0o0; bahaskek2 < haxekuxa.count; bahaskek2++ ) {
    l2ha.set(0o0, 0o0, 0o0);
    l2haTom6nu.set(0o0, 0o0, 0o0);
    for ( let kek = 0o0; kek < 0o4; kek++ ) {
      const vem2 = skinWeight.getComponent(bahaskek2, kek);
      if ( vem2 <= 0o0 ) continue;
      const tamc2k = skinIndex.getComponent(bahaskek2, kek);
      let k2f = hak2f.get(tamc2k);
      if ( !k2f ) { k2f = vefalK2f(tamc2k); hak2f.set(tamc2k, k2f); }
      k2f(n2k.fromBufferAttribute(haxekuxa, bahaskek2), pal6);
      l2ha.addScaledVector(n2k, vem2);
      l2haTom6nu.addScaledVector(hafe.fromBufferAttribute(tom6nu, bahaskek2).divide(pal6), vem2);
    }
    haxekuxa.setXYZ(bahaskek2, l2ha.x, l2ha.y, l2ha.z);
    l2haTom6nu.normalize();
    tom6nu.setXYZ(bahaskek2, l2haTom6nu.x, l2haTom6nu.y, l2haTom6nu.z);
  }
  return koto;
}

// ⟨ ɭʃᴜ ŋᷠᴜ ʌ }ʃɹƽ 📃 ⟩
export function kf2L6daZaz( hunaq: SoqHunaq ): ( c2w2q: number, n2k: THREE.Vector3, tom6nu: THREE.Vector3, zazVem2: number ) => void {
  const { havecax2l: soq, tamaPal6, vem2 } = hunaq, tafkneceSefini = 0o1 + vem2.soqTafkneceSefini * 0o20/0o100;
  const zazL6da = soq.knecel6da + soq.tafknecel6da + soq.zazl6da;
  return ( c2w2q, n2k, tom6nu, zazVem2 ) => {
    const pal6 = TAMAPAL6 * ( tafkneceSefini + ( tamaPal6 - tafkneceSefini ) * zazVem2 );
    const { x: sefi, y: l6da, z: jufu } = n2k;
    n2k.set(c2w2q * ( soq.knecesefi - jufu * pal6 ), zazL6da + ( TAMAL6DA + l6da * TAMAPAL6 ) * tamaPal6, sefi * pal6);
    tom6nu.set(-c2w2q * tom6nu.z, tom6nu.y, tom6nu.x);
  };
}

// ⟨ ɭʃɔƴ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
const kab6Vem2 = ( vem2: number, sost2: number, h6kuni: number ): number => Math.exp(-( vem2 - sost2 ) * ( vem2 - sost2 ) / ( h6kuni * h6kuni ));

type WopoKof = readonly [ sefi: number, l6da: number, sefiH6kuni: number, l6daH6kuni: number, kof: number ];
const HAWOPOKOF: readonly WopoKof[] = [
  [ 0o41/0o10, -0o14/0o10, 0o34/0o10, 0o30/0o10, -0o4/0o10 ],
  [ 0o50/0o10, -0o45/0o10, 0o33/0o10, 0o23/0o10, 0o4/0o10 ],
  [ 0o0, -0o75/0o10, 0o57/0o10, 0o41/0o10, 0o5/0o10 ],
  [ 0o0, -0o125/0o10, 0o43/0o10, 0o24/0o10, 0o5/0o10 ],
  [ 0o75/0o10, 0o15/0o10, 0o14/0o10, 0o32/0o10, -0o3/0o10 ],
];

type WopoSak = readonly [ hacak: readonly ( readonly [ sefi: number, l6da: number, kof: number ] )[], sefini: number ];

const HAWOPOSAK: readonly WopoSak[] = [
  [ [ [ 0o0, 0o10/0o10, 0o3/0o10 ], [ 0o14/0o10, 0o13/0o10, 0o4/0o10 ], [ 0o34/0o10, 0o20/0o10, 0o6/0o10 ], [ 0o56/0o10, 0o13/0o10, 0o3/0o10 ], [ 0o72/0o10, 0o0, 0o0 ] ], 0o11/0o10 ],
  [ [ [ 0o14/0o10, -0o32/0o10, 0o0 ], [ 0o16/0o10, -0o16/0o10, -0o4/0o10 ], [ 0o21/0o10, -0o2/0o10, -0o5/0o10 ], [ 0o30/0o10, 0o5/0o10, -0o4/0o10 ], [ 0o43/0o10, 0o7/0o10, -0o3/0o10 ], [ 0o61/0o10, 0o1/0o10, 0o0 ] ], 0o6/0o10 ],
  [ [ [ 0o17/0o10, -0o22/0o10, 0o0 ], [ 0o27/0o10, -0o34/0o10, -0o2/0o10 ], [ 0o42/0o10, -0o41/0o10, -0o2/0o10 ], [ 0o57/0o10, -0o37/0o10, 0o0 ] ], 0o5/0o10 ],
  [ [ [ 0o16/0o10, -0o47/0o10, 0o0 ], [ 0o22/0o10, -0o56/0o10, -0o2/0o10 ], [ 0o27/0o10, -0o64/0o10, 0o0 ] ], 0o5/0o10 ],
  [ [ [ 0o0, -0o104/0o10, -0o2/0o10 ], [ 0o14/0o10, -0o103/0o10, -0o1/0o10 ], [ 0o30/0o10, -0o77/0o10, 0o0 ] ], 0o7/0o10 ],
  [ [ [ 0o0, -0o53/0o10, 0o0 ], [ 0o0, -0o56/0o10, -0o1/0o10 ], [ 0o0, -0o61/0o10, -0o1/0o10 ] ], 0o24/0o100 ],
];

function wopoSakKof( [ hacak, sefini ]: WopoSak, sefi: number, l6da: number ): number {
  let koto = 0o1000, kofKoto = 0o0;
  for ( let kek = 0o1; kek < hacak.length; kek++ ) {
    const [ sefiKozunu, l6daKozunu, kofKozunu ] = hacak[kek - 0o1], [ sefiKek, l6daKek, kofKek ] = hacak[kek], sefiH6kuni = sefiKek - sefiKozunu, l6daH6kuni = l6daKek - l6daKozunu;
    const vem2 = Math.max(0o0, Math.min(0o1, ( ( sefi - sefiKozunu ) * sefiH6kuni + ( l6da - l6daKozunu ) * l6daH6kuni ) / ( sefiH6kuni * sefiH6kuni + l6daH6kuni * l6daH6kuni )));
    const h6kuni = Math.hypot(sefi - sefiKozunu - sefiH6kuni * vem2, l6da - l6daKozunu - l6daH6kuni * vem2);
    if ( h6kuni < koto ) [ koto, kofKoto ] = [ h6kuni, kofKozunu + ( kofKek - kofKozunu ) * vem2 ];
  }
  return kofKoto * Math.exp(-koto * koto / ( sefini * sefini ));
}

// ⟨ ɭʃɔƴ ʌ j͑ʃп́ɔ ſɭɜʞ ꞁȷ̀ᴜ }ʃꞇ 📃 ⟩
export function vefalWopoKof( { x: sefiN2k, y: l6daN2k, z: jufu }: THREE.Vector3 ): number {
  const l6da = l6daN2k - WOPOL6DA, sefi = Math.abs(sefiN2k);
  if ( jufu < 0o0 ) return s2karanuVem2(-jufu, 0o0, 0o10) * ( 0o11/0o10 + 0o11/0o10 * kab6Vem2(l6da, -0o74/0o10, 0o4) );
  if ( jufu <= 0o1 || l6da > 0o5 || l6da < -0o15 ) return 0o0;
  const kofSost2 = HAWOPOKOF.reduce(( tona, [ sefiSost2, l6daSost2, sefiH6kuni, l6daH6kuni, kof ] ) => {
    const vem2 = Math.max(0o0, 0o1 - Math.pow(( sefi - sefiSost2 ) / sefiH6kuni, 0o2)) * Math.max(0o0, 0o1 - Math.pow(( l6da - l6daSost2 ) / l6daH6kuni, 0o2));
    return tona + kof * vem2 * vem2;
  }, 0o0);
  return s2karanuVem2(jufu, 0o1, 0o6) * HAWOPOSAK.reduce(( tona, sak ) => tona + wopoSakKof(sak, sefi, l6da), kofSost2);
}

// ⟪ ᶅſɜ ſןɜ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟫

const TUSKOTOKAB6 = 0o15/0o100, WOPOJUFUPAL6 = 0o11/0o100, WOPOSEFINIKOTO = 0o13/0o100, KOCUTAP2PAL6 = 0o13/0o100;
const vefalKotoKof = ( vem2: number, koto: number ): number => koto * Math.tanh(vem2 / koto);
const vefalC2w2qPal6 = ( vem2: number, kozunu: number, koto: number ): number => vem2 * ( vem2 < 0o0 ? kozunu : koto );

interface WopoSost2 {
  sefi: number;
  l6da: number;
  jufu: number;
  teru: number;
  laz: number;
  tez: number;
}

function vefalWopoSost2( { x: sefiN2k, y: l6daN2k, z: jufu }: THREE.Vector3 ): WopoSost2 {
  const l6da = l6daN2k - WOPOL6DA, laz = s2karanuVem2(l6da, -0o24, -0o17);
  return { sefi: Math.abs(sefiN2k), l6da, jufu, laz, teru: s2karanuVem2(jufu, -0o6, 0o4), tez: s2karanuVem2(jufu, 0o0, 0o5) * laz };
}

type SoqVem2 = SoqHunaq["vem2"];

// ⟨ ᶅſɜ ſןɜ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ 📃 ⟩
function vefalWopoSefini( vem2: SoqVem2, { l6da, jufu, teru, laz, tez }: WopoSost2 ): number {
  const teruVem2 = 0o1/0o2 + teru / 0o2, tusKoto = s2karanuVem2(l6da, -0o7, -0o14), tusKotoVem2 = s2karanuVem2(jufu, 0o0, 0o6);
  const kp6p2 = vem2.soqKp6p2Sefini * 0o14/0o100 * kab6Vem2(l6da, -0o4, l6da < -0o4 ? 0o5 : 0o16) * teruVem2;
  const tus = vefalC2w2qPal6(vem2.soqTusSefini, 0o16/0o100, 0o24/0o100) * kab6Vem2(l6da, -0o13, 0o4);
  const tsiitani = vem2.soqTsiitaniTusSefini * 0o16/0o100 * kab6Vem2(l6da, -0o10, 0o3) * kab6Vem2(jufu, 0o0, 0o5);
  const koto = ( vem2.soqTusKotoSefini * 0o34/0o100 * tusKoto - vem2.soqTusKotoTaf * 0o24/0o100 * s2karanuVem2(l6da, -0o11, -0o14) ) * tusKotoVem2;
  const tezVem2 = vem2.soqTezSefini * 0o10/0o100 * kab6Vem2(l6da, -0o3, l6da < -0o3 ? 0o10 : 0o16) * tez;
  const p6s = vefalC2w2qPal6(vem2.soqP6sSefini, 0o7/0o100, 0o14/0o100) * s2karanuVem2(l6da, -0o1, 0o6) * teruVem2;
  const kotoKof = WOPOSEFINIKOTO + ( vem2.soqTusKotoSefini < vem2.soqTusKotoTaf ? 0o4/0o100 : 0o13/0o100 ) * tusKoto;
  return 0o1 + vefalKotoKof(vem2.soqWopoSefini * 0o14/0o100 + ( kp6p2 + tus + tsiitani + koto + tezVem2 ) * laz + p6s, kotoKof) - TUSKOTOKAB6 * tusKoto * tusKotoVem2 * laz;
}

// ⟨ ſɭɘэ ſןɹ 📃 ⟩
function vefalKp6p2Kof( vem2: SoqVem2, { sefi, l6da, tez }: WopoSost2 ): number {
  const sost2 = 0o7/0o10 * kab6Vem2(l6da, -0o66/0o10, 0o32/0o10) * kab6Vem2(sefi, 0o70/0o10, 0o32/0o10);
  const kof = ( vem2.soqKp6p2Pal6 * 0o20/0o10 * kab6Vem2(l6da, vem2.soqKp6p2L6da * 0o3 - 0o6, 0o4) + vem2.soqTafkp6p2 * 0o14/0o10 * kab6Vem2(l6da, -0o13, 0o3) ) * kab6Vem2(sefi, 0o6, 0o4) * tez;
  return sost2 * tez + vefalKotoKof(vefalC2w2qPal6(kof, 0o6/0o10, 0o1), 0o11/0o10);
}

// ⟨ ɭʃɔƴ ʌ j͑ʃп́ɔ j͑ʃ'ƽɹʞ ꞁȷ̀ᴜ }ʃꞇ 📃 ⟩
function vefalTezJufu( vem2: SoqVem2, { sefi, l6da, teru, laz, tez }: WopoSost2 ): number {
  const p6s = vem2.soqP6sJufu * kab6Vem2(l6da, 0o5, 0o4) - vem2.soqP6sHaga * 0o14/0o10 * s2karanuVem2(l6da, 0o3, 0o13);
  const tezSak = vem2.soqTezSakJufu * 0o4/0o10 * kab6Vem2(l6da, 0o27/0o10, 0o22/0o10) * kab6Vem2(sefi, 0o3, 0o5);
  const kp6p2 = vem2.soqKp6p2Jufu * kab6Vem2(l6da, -0o4, 0o3) * kab6Vem2(sefi, 0o5, 0o3);
  const qat2banu = vem2.soqQat2banuJufu * 0o5/0o10 * kab6Vem2(l6da, T2BANUL6DAH6KUNI, 0o2) * kab6Vem2(sefi, T2BANUSEFIH6KUNI, 0o5/0o2);
  const w6qa = vem2.soqW6qaJufu * 0o7/0o10 * kab6Vem2(l6da, -0o56/0o10, 0o15/0o10) * kab6Vem2(sefi, 0o0, 0o4);
  const tus = vem2.soqTusJufu * 0o11/0o10 * s2karanuVem2(-l6da, 0o6, 0o13);
  const tusKoto = vem2.soqTusKotoJufu * 0o5/0o4 * s2karanuVem2(l6da, -0o7, -0o14) * kab6Vem2(sefi, 0o0, 0o6);
  const tusTeruni = vem2.soqTusTeruni * 0o16/0o10 * s2karanuVem2(-l6da, 0o45/0o10, 0o13);
  return vefalKotoKof(( p6s + tezSak + kp6p2 + qat2banu * -0o1 + w6qa + tus ) * tez + ( tusKoto + tusTeruni ) * teru * laz, 0o20/0o10);
}

// ⟨ ᶅſɜ ſןɜ ʌ j͑ʃп́ɔ ɭʃᴜ ſןɹ 📃 ⟩
function k2fWopoTap2( vem2: SoqVem2, n2k: THREE.Vector3, { sefi, l6da, jufu }: WopoSost2 ): void {
  const kaye = vem2.soqWopoKayeTap2, kocu = vem2.soqKocuTap2, soza = vefalC2w2qPal6(vem2.soqWopoSozaTap2, 0o4/0o10, 0o1), wopoVem2 = s2karanuVem2(l6da, -0o10, 0o0), xaqadi = s2karanuVem2(-jufu, 0o0, 0o6);
  // ⟨ ſᶘɹ ɭʃᴜ }ʃꞇ ʌ j͑ʃɔ ᶅſɜ ſןɜ 📃 ⟩
  const tsiitani = kab6Vem2(sefi, 0o7, 0o3) * kab6Vem2(jufu, -0o6, 0o4) * s2karanuVem2(l6da, -0o4, 0o2);
  n2k.x *= 0o1 - kaye * 0o7/0o100 * s2karanuVem2(sefi, 0o3, 0o11) * kab6Vem2(jufu, 0o0, 0o6) * wopoVem2 + ( kaye + kocu ) * 0o4/0o100 * tsiitani + soza * 0o5/0o100 * kab6Vem2(l6da, 0o11, 0o4);
  n2k.z *= 0o1 - kocu * KOCUTAP2PAL6 * xaqadi * kab6Vem2(sefi, 0o0, 0o7) * s2karanuVem2(l6da, -0o14, -0o6) + ( kaye + kocu ) * 0o3/0o100 * tsiitani + soza * 0o5/0o100 * kab6Vem2(l6da, 0o11, 0o4);
  n2k.z += vem2.soqKocuL6da * 0o4/0o10 * xaqadi * ( kab6Vem2(l6da, 0o0, 0o4) - kab6Vem2(l6da, 0o10, 0o5) );
  n2k.y -= soza * 0o11/0o10 * s2karanuVem2(l6da, 0o6, 0o14);
}

// ⟨ ᶅſɜ ſןɜ ʌ j͑ʃп́ɔ j͐ʃэ ɭ(ᴜ 📃 ⟩
function vefalWopoL6da( vem2: SoqVem2, { sefi, l6da, jufu, teru, laz }: WopoSost2 ): number {
  const wopo = l6da * vem2.soqWopoL6da * 0o6/0o100 * laz * ( l6da < 0o0 ? s2karanuVem2(jufu, -0o3, 0o4) : 0o1 );
  const tsiitani = vem2.soqTsiitaniTusL6da * 0o11/0o10 * kab6Vem2(l6da, -0o10, 0o3) * kab6Vem2(jufu, 0o1, 0o4) * s2karanuVem2(sefi, 0o4, 0o7) * laz;
  const p6s = vem2.soqP6sL6da * 0o5/0o4 * s2karanuVem2(l6da, 0o1, 0o13);
  const taf = vem2.soqTusKotoTaf * 0o4/0o10 * s2karanuVem2(-l6da, 0o11, 0o14) * kab6Vem2(sefi, 0o0, 0o3);
  const tus = vefalC2w2qPal6(vem2.soqTusL6da, 0o11/0o10, 0o2) * s2karanuVem2(l6da, -0o7, -0o15);
  const tusKoto = vefalC2w2qPal6(vem2.soqTusKotoL6da, 0o11/0o10, 0o2) * s2karanuVem2(l6da, -0o10, -0o15) * kab6Vem2(sefi, 0o0, 0o5);
  return vefalKotoKof(wopo + tsiitani + p6s - ( taf + tus + tusKoto ) * laz * teru, 0o16/0o10);
}

export function k2fWopoHunaqN2k( { vem2 }: SoqHunaq, n2k: THREE.Vector3, kofHax2ni = vefalWopoKof(n2k) ): void {
  n2k.z += kofHax2ni;
  const wopo = vefalWopoSost2(n2k), { l6da, jufu, teru, laz } = wopo, kp6p2 = vefalKp6p2Kof(vem2, wopo) * 0o6/0o10;
  // ⟨ ſןɔ˞ᴜƴ ʌ j͑ʃɔ ſɭɜ ſɟw 📃 ⟩
  const kocu = 0o23/0o10 * s2karanuVem2(-l6da, 0o5, 0o13) * s2karanuVem2(-jufu, -0o6, 0o1) * s2karanuVem2(jufu, -0o10, -0o3) * laz;
  const jufuPal6 = 0o1 + laz * vem2.soqKp6p2Sefini * 0o3/0o100 * kab6Vem2(l6da, -0o4, 0o4) * teru + vem2.soqWopoJufu * WOPOJUFUPAL6 * s2karanuVem2(-jufu, 0o0, 0o6) * s2karanuVem2(l6da, -0o10, -0o5);
  n2k.set(n2k.x * vefalWopoSefini(vem2, wopo) + Math.sign(n2k.x) * kp6p2, n2k.y + kocu + vefalWopoL6da(vem2, wopo), jufu * jufuPal6 + kp6p2 + vefalTezJufu(vem2, wopo));
  k2fWopoTap2(vem2, n2k, wopo);
}

// ⟨ ᶅſɜ ſןɜ ʌ ſןɔ˞ᴜƴ 📃 ⟩
const WOPOFKABE = [ 0o115/0o10, 0o101/0o10 ] as const, Z23UFKABE = [ 0o50/0o10, 0o51/0o10 ] as const, Z23UL6DASOST2 = [ -0o3, -0o23/0o2 ] as const;
function k2fWopoXaqadi( { vem2: hunaqVem2 }: SoqHunaq, n2k: THREE.Vector3, tom6nu: THREE.Vector3 ): void {
  const ka5ik = Math.hypot(n2k.x, n2k.z), l6da = n2k.y - WOPOL6DA, [ l6daKozunu, l6daKoto ] = Z23UL6DASOST2;
  const vem2 = s2karanuVem2(-n2k.z / Math.max(ka5ik, 0o1/0o100), 0o4/0o100, 0o44/0o100) * s2karanuVem2(-l6da, -l6daKozunu - 0o1, -l6daKozunu + 0o1);
  if ( vem2 <= 0o0 ) return;
  const h0sef = n2k.x / ka5ik, h01elu = n2k.z / ka5ik, vefalKa5ik = ( [ sefi, jufu ]: readonly [ number, number ] ): number => 0o1 / Math.hypot(h0sef / sefi, h01elu / jufu), wopo = vefalKa5ik([ WOPOFKABE[0o0] * ( 0o1 + vefalKotoKof(hunaqVem2.soqWopoSefini * 0o14/0o100 + hunaqVem2.soqTsiitaniTusSefini * 0o6/0o100 + hunaqVem2.soqTusSefini * 0o4/0o100, WOPOSEFINIKOTO) ),
    WOPOFKABE[0o1] * ( 0o1 + hunaqVem2.soqWopoSefini * 0o1/0o100 + hunaqVem2.soqWopoJufu * WOPOJUFUPAL6 - hunaqVem2.soqKocuTap2 * KOCUTAP2PAL6 ) ]), z23u = vefalKa5ik(Z23UFKABE);
  const vepat6 = Math.max(0o0, Math.min(0o1, ( l6daKozunu - l6da ) / ( l6daKozunu - l6daKoto ))), koto = wopo + ( z23u - wopo ) * s2karanuVem2(vepat6, 0o0, 0o1);
  const l6daTom6nu = -( wopo - z23u ) * 0o6 * vepat6 * ( 0o1 - vepat6 ) / ( l6daKozunu - l6daKoto ), pal6 = 0o1 + ( koto / ka5ik - 0o1 ) * vem2;
  n2k.x *= pal6;
  n2k.z *= pal6;
  tom6nu.lerp(new THREE.Vector3(h0sef, l6daTom6nu, h01elu).normalize(), vem2).normalize();
}

// ⟨ ſᶘᴜȝ ʌ ſןɔ˞ᴜƴ 📃 ⟩
function vefalTsaqXaqadi( hunaq: SoqHunaq, n2k: THREE.Vector3, tom6nu: THREE.Vector3 ): THREE.Vector3 {
  const koto = new THREE.Vector3(), l6da = n2k.y - WOPOL6DA;
  if ( l6da > Z23UL6DASOST2[0o0] + 0o4 || l6da < Z23UL6DASOST2[0o1] - 0o4 || n2k.z > 0o3 ) return koto;
  const [ sefi, jufu, jufuSost2 ] = vefalQaroxema(l6da), pal6 = 0o1 / Math.max(0o1/0o100, Math.hypot(n2k.x / sefi, ( n2k.z - jufuSost2 ) / jufu));
  koto.set(n2k.x * pal6, n2k.y, ( n2k.z - jufuSost2 ) * pal6 + jufuSost2);
  const [ , jufuKoto, jufuSost2Koto ] = vefalQaroxema(l6da - 0o1/0o4), h6kuni = koto.distanceTo(n2k), jufuC2w2q = ( jufu - jufuSost2 - jufuKoto + jufuSost2Koto ) * 0o4;
  const vem2 = ( 0o1 - s2karanuVem2(h6kuni / Math.hypot(0o1, jufuC2w2q), 0o50/0o100, 0o14/0o10) ) * ( 0o1 - s2karanuVem2(h6kuni, 0o14/0o10, 0o3) ), tom6nuKek = tom6nu.clone();
  if ( vem2 <= 0o0 ) return koto.set(0o0, 0o0, 0o0);
  k2fWopoHunaqN2k(hunaq, koto);
  const hafe = koto.clone();
  k2fWopoXaqadi(hunaq, koto, tom6nuKek);
  tom6nu.lerp(tom6nuKek, vem2).normalize();
  return koto.sub(hafe).multiplyScalar(vem2);
}

export function kf2WopoHunaqCeq( ceq: THREE.BufferGeometry, hunaq: SoqHunaq, tsaqP2sa = false ): THREE.BufferGeometry {
  const koto = ceq.clone(), n2k = new THREE.Vector3(), sefini = new THREE.Vector3(), TSIIKE = 0o1/0o100, TOM6NUVEM2 = 0o3/0o10;
  const haxekuxa = koto.getAttribute("position"), tom6nu = koto.getAttribute("normal"), hafe = new THREE.Vector3(), tom6nuKek = new THREE.Vector3();
  const hahax2ni = koto.morphAttributes.position ?? [];
  for ( let bahaskek2 = 0o0; bahaskek2 < haxekuxa.count; bahaskek2++ ) {
    n2k.fromBufferAttribute(haxekuxa, bahaskek2);
    tom6nuKek.fromBufferAttribute(tom6nu, bahaskek2);
    // ⟨ ſɟɔȝ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
    [ "x", "y", "z" ].forEach(kanto => {
      const kek = kanto as "x" | "y" | "z";
      hafe.copy(n2k)[kek] += TSIIKE;
      k2fWopoHunaqN2k(hunaq, hafe);
      const kotoVem2 = hafe[kek];
      hafe.copy(n2k)[kek] -= TSIIKE;
      k2fWopoHunaqN2k(hunaq, hafe);
      sefini[kek] = ( kotoVem2 - hafe[kek] ) / ( 0o2 * TSIIKE );
    });
    const [ sefiVem2, l6daVem2 ] = ( [ "x", "y" ] as const ).map(kek => {
      const kotoKof = vefalWopoKof(Object.assign(hafe.copy(n2k), { [kek]: n2k[kek] + TSIIKE }));
      return ( kotoKof - vefalWopoKof(Object.assign(hafe.copy(n2k), { [kek]: n2k[kek] - TSIIKE })) ) / ( 0o2 * TSIIKE );
    });
    tom6nuKek.set(tom6nuKek.x - sefiVem2 * TOM6NUVEM2 * tom6nuKek.z, tom6nuKek.y - l6daVem2 * TOM6NUVEM2 * tom6nuKek.z, tom6nuKek.z).divide(sefini).normalize();
    const kofHax2ni = vefalWopoKof(n2k), tusP2sa = n2k.y < WOPOL6DA - 0o5;
    const tsaqXaqadi = tsaqP2sa ? vefalTsaqXaqadi(hunaq, n2k, tom6nuKek) : null;
    k2fWopoHunaqN2k(hunaq, n2k, kofHax2ni);
    if ( tsaqXaqadi ) n2k.add(tsaqXaqadi);
    else k2fWopoXaqadi(hunaq, n2k, tom6nuKek);
    tom6nu.setXYZ(bahaskek2, tom6nuKek.x, tom6nuKek.y, tom6nuKek.z);
    haxekuxa.setXYZ(bahaskek2, n2k.x, n2k.y, n2k.z);
    for ( const hax2ni of hahax2ni ) {
      n2k.fromBufferAttribute(hax2ni, bahaskek2);
      k2fWopoHunaqN2k(hunaq, n2k, tusP2sa ? kofHax2ni : undefined);
      if ( tsaqXaqadi ) n2k.add(tsaqXaqadi);
      else k2fWopoXaqadi(hunaq, n2k, hafe);
      hax2ni.setXYZ(bahaskek2, n2k.x, n2k.y, n2k.z);
    }
  }
  return koto;
}
