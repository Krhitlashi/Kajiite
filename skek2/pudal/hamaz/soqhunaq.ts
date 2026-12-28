// ≺⧼ j͑ʃɜȝ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 🧍 ⧽≻

import * as THREE from "three";
import { HAN2KKNECE, HAN2KKTOP2, HAN2KKUKO1U, HAN2KNASCE, HAN2KTAFKNECE, HAN2KTAFNASCE, HAN2KTIKPAT6, HAN2KWOPO, HAN2KZ23U, HAN2KZAZ, s2karanuVem2 } from "./han2k.js";
import { KNECEL6DA, KNECESEFI, KUKO1UL6DA, LAZL6DA, NASCESEFI, PAT6L6DA, SASAY, TAFANITAMCESAIL6DA, TAFKNECEL6DA,
  TIKPAT6JUFU, TIKPAT6L6DA, WOPOL6DA, Z23UL6DA, ZAZL6DA } from "./havecax2l.js";
import { TAMAL6DA, TAMAPAL6 } from "./tama.js";

// ⟪ ֭ſɭᴜ ſɭɔƽ ʌ j͑ʃɜȝ 📃 ⟫

export interface SoqHunaqQaroxema {
  ksaka: string;
  hunaqCa1ara: string[];
}

export const HASOQHUNAQ: SoqHunaqQaroxema[] = [
  { ksaka: "soqHunaqSoq", hunaqCa1ara: [ "soqL6da", "soqKtop2L6da", "soqLazL6da", "soqTohteSefini", "soqZ23uSefini", "soqZ23uJufu", "soqKtop2Sefini", "soqKukoxuSefini" ] },
  { ksaka: "soqHunaqKnece", hunaqCa1ara: [ "soqKneceL6da", "soqKneceSefini", "soqTafkneceSefini", "soqTamaPal6", "soqTikL6da", "soqTikSefini" ] },
  { ksaka: "soqHunaqNasce", hunaqCa1ara: [ "soqNasceL6da", "soqNasceSefini", "soqTafnasceSefini", "soqPat6Pal6" ] },
  { ksaka: "soqHunaqWopo", hunaqCa1ara: [ "soqWopoPal6", "soqWopoSefini", "soqP6sL6da", "soqP6sSefini" ] },
  { ksaka: "soqHunaqKp6p2", hunaqCa1ara: [ "soqKp6p2Pal6", "soqKp6p2L6da", "soqKp6p2Sefini", "soqTafkp6p2" ] },
  { ksaka: "soqHunaqTus", hunaqCa1ara: [ "soqTusSefini", "soqTusL6da", "soqTusKotoSefini", "soqTusKotoL6da", "soqTusKotoJufu" ] },
  { ksaka: "soqHunaqW6qa", hunaqCa1ara: [ "soqW6qaSefini", "soqW6qaL6da", "soqW6qaFkabe", "soqW6qaKof" ] },
  { ksaka: "soqHunaqT2banu", hunaqCa1ara: [ "soqT2banuPal6", "soqT2banuSefini", "soqT2banuKab6", "soqT2banuKe1e", "soqT2banuL6da", "soqT2banuH6tuni" ] },
  { ksaka: "soqHunaqTezSak", hunaqCa1ara: [ "soqTezSakL6da", "soqTezSakSefini", "soqTezSakKof", "soqTezSakKe1e", "soqTezSakFkabe" ] },
  { ksaka: "soqHunaqNazanu", hunaqCa1ara: [ "soqNazanuSefini", "soqNazanuKotoSefini", "soqNazanuL6da", "soqNazanuSost2", "soqNazanuJufu", "soqNazanuP6sJufu", "soqNazanuKotoL6da" ] },
  { ksaka: "soqHunaqLukfenu", hunaqCa1ara: [ "soqLukfenuPal6", "soqLukfenuL6da", "soqLukfenuSefini", "soqLukfenuCiq", "soqLukfenuTaf", "soqLukfenuKanto", "soqLukfenuSost2" ] },
];

// ⟨ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ſɭɔƽ 📃 ⟩
export const SOQHUNAQCA3AQ: readonly string[] = [
  "soqL6da", "soqKtop2L6da", "soqLazL6da", "soqTohteSefini", "soqZ23uSefini", "soqZ23uJufu", "soqKtop2Sefini", "soqKukoxuSefini",
  "soqWopoPal6", "soqWopoSefini", "soqP6sL6da", "soqKp6p2Sefini", "soqTusSefini", "soqTusL6da", "soqT2banuPal6", "soqT2banuL6da", "soqT2banuH6tuni", "soqNazanuSefini", "soqNazanuL6da", "soqW6qaSefini", "soqLukfenuPal6",
  "soqKneceL6da", "soqKneceSefini", "soqTafkneceSefini", "soqTamaPal6", "soqTikL6da", "soqTikSefini",
  "soqNasceL6da", "soqNasceSefini", "soqTafnasceSefini", "soqPat6Pal6",
  "soqP6sSefini", "soqKp6p2Pal6", "soqTusKotoSefini", "soqTusKotoJufu", "soqW6qaL6da", "soqW6qaFkabe", "soqW6qaKof",
  "soqT2banuSefini", "soqT2banuKab6", "soqT2banuKe1e", "soqTezSakL6da", "soqTezSakSefini", "soqTezSakKof", "soqTezSakKe1e", "soqTezSakFkabe",
  "soqNazanuKotoSefini", "soqNazanuSost2", "soqNazanuJufu", "soqNazanuP6sJufu", "soqNazanuKotoL6da",
  "soqLukfenuL6da", "soqLukfenuSefini", "soqLukfenuCiq", "soqLukfenuTaf", "soqLukfenuKanto", "soqLukfenuSost2",
  "soqKp6p2L6da", "soqTafkp6p2", "soqTusKotoL6da",
];
export const SOQHUNAQKOTO = 0o10;

export type SoqHunaqVem2 = readonly number[];

// ⟨ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw ʌ ɭʃɹ j͑ʃᴜ 📃 ⟩
export function soqHunaqP2sa( ca1ara: unknown ): number[] | null {
  if ( !Array.isArray(ca1ara) ) return null;
  const hunaq = SOQHUNAQCA3AQ.map(( s2tona, kek ) => {
    const vem2: unknown = ca1ara[kek];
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
  t2banuH6tuni: number;
  nazanuSefini: number;
  nazanuL6da: number;
  w6qaSefini: number;
  lukfenuPal6: number;
  t2banuSefini: number;
  t2banuKab6: number;
  t2banuKe1e: number;
  tezSakL6da: number;
  tezSakSefini: number;
  tezSakKof: number;
  tezSakKe1e: number;
  tezSakFkabe: number;
  nazanuKotoSefini: number;
  nazanuSost2: number;
  nazanuJufu: number;
  nazanuP6sJufu: number;
  nazanuKotoL6da: number;
  w6qaL6da: number;
  w6qaFkabe: number;
  w6qaKof: number;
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

export function kf2SoqHunaq( ca1ara: SoqHunaqVem2 | null = null ): SoqHunaq {
  const vem2: Record<string, number> = {};
  SOQHUNAQCA3AQ.forEach(( ca3aq, kek ) => { vem2[ca3aq] = ( ca1ara?.[kek] ?? 0o0 ) / SOQHUNAQKOTO; });
  const pal6 = ( ca3aq: string, h6tuni: number ): number => 0o1 + vem2[ca3aq] * h6tuni;
  const nascePal6 = pal6("soqNasceL6da", 0o14/0o100), knecePal6 = pal6("soqKneceL6da", 0o14/0o100), pat6Pal6 = pal6("soqPat6Pal6", 0o20/0o100);
  const ktop2Pal6 = pal6("soqKtop2L6da", 0o14/0o100);
  const pat6l6da = PAT6L6DA * pat6Pal6, sasay = pat6l6da + ( SASAY - PAT6L6DA ) * nascePal6;
  const z23ul6da = sasay + ( Z23UL6DA - SASAY ) * ktop2Pal6;
  return {
    ca3aq: ca1ara?.some(kek => kek !== 0o0) ? ca1ara.join(",") : "",
    l6da: pal6("soqL6da", 0o16/0o100),
    wopoPal6: pal6("soqWopoPal6", 0o10/0o100),
    tamaPal6: pal6("soqTamaPal6", 0o16/0o100),
    tikL6da: pal6("soqTikL6da", 0o20/0o100),
    tikSefini: pal6("soqTikSefini", 0o16/0o100),
    tez: {
      t2banuPal6: pal6("soqT2banuPal6", 0o16/0o100),
      t2banuL6da: vem2.soqT2banuL6da * 0o7/0o10,
      t2banuH6tuni: vem2.soqT2banuH6tuni * 0o5/0o10,
      nazanuSefini: pal6("soqNazanuSefini", 0o30/0o100),
      nazanuL6da: pal6("soqNazanuL6da", 0o30/0o100),
      w6qaSefini: pal6("soqW6qaSefini", 0o30/0o100),
      lukfenuPal6: pal6("soqLukfenuPal6", 0o30/0o100),
      t2banuSefini: pal6("soqT2banuSefini", 0o14/0o100),
      t2banuKab6: pal6("soqT2banuKab6", 0o16/0o100),
      t2banuKe1e: vem2.soqT2banuKe1e * 0o20/0o100,
      tezSakL6da: vem2.soqTezSakL6da * 0o3/0o4,
      tezSakSefini: pal6("soqTezSakSefini", 0o20/0o100),
      tezSakKof: pal6("soqTezSakKof", 0o50/0o100),
      tezSakKe1e: vem2.soqTezSakKe1e * 0o3/0o4,
      tezSakFkabe: vem2.soqTezSakFkabe * 0o3/0o4,
      nazanuKotoSefini: vem2.soqNazanuKotoSefini * 0o30/0o100,
      nazanuSost2: vem2.soqNazanuSost2 * 0o1,
      nazanuJufu: pal6("soqNazanuJufu", 0o40/0o100),
      nazanuP6sJufu: vem2.soqNazanuP6sJufu * 0o60/0o100,
      nazanuKotoL6da: vem2.soqNazanuKotoL6da * 0o16/0o100,
      w6qaL6da: vem2.soqW6qaL6da * 0o3/0o4,
      w6qaFkabe: vem2.soqW6qaFkabe * 0o1,
      w6qaKof: pal6("soqW6qaKof", 0o50/0o100),
      lukfenuL6da: pal6("soqLukfenuL6da", 0o24/0o100),
      lukfenuSefini: pal6("soqLukfenuSefini", 0o24/0o100),
      lukfenuCiq: vem2.soqLukfenuCiq * 0o30/0o100,
      lukfenuTaf: vem2.soqLukfenuTaf * ( vem2.soqLukfenuTaf > 0o0 ? 0o74/0o100 : 0o12/0o100 ),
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
function kf2K2fTamc2k( { havecax2l: soq, vem2 }: SoqHunaq ): ( tamc2k: number ) => ( n2k: THREE.Vector3, pal6: THREE.Vector3 ) => void {
  const pal6 = ( ca3aq: string, h6tuni: number ): number => 0o1 + vem2[ca3aq] * h6tuni;
  const tohte = pal6("soqTohteSefini", 0o14/0o100), z23uSefini = pal6("soqZ23uSefini", 0o14/0o100), z23uJufu = pal6("soqZ23uJufu", 0o20/0o100);
  const ktop2 = pal6("soqKtop2Sefini", 0o16/0o100), kukoxu = pal6("soqKukoxuSefini", 0o14/0o100);
  const knece = pal6("soqKneceSefini", 0o20/0o100), tafknece = pal6("soqTafkneceSefini", 0o20/0o100);
  const nasce = soq.nasceSefini, tafnasce = pal6("soqTafnasceSefini", 0o16/0o100), pat6 = soq.pat6l6da / PAT6L6DA;
  const HASEFINI = [ [ 0o74, kukoxu ], [ 0o107, ktop2 ], [ 0o120, z23uSefini ], [ 0o126, tohte ], [ 0o132, tohte ], [ 0o135, 0o1 ] ] as const;
  const HAJUFU = [ [ 0o74, kukoxu ], [ 0o107, ktop2 ], [ 0o120, z23uJufu ], [ 0o130, z23uJufu ], [ 0o135, 0o1 ] ] as const;
  const ktop2Pal6 = ( soq.z23ul6da - soq.sasay ) / ( Z23UL6DA - SASAY ), nascePal6 = soq.nascePal6;
  const knecePal6 = soq.zazl6da / ZAZL6DA, lazH6tuni = vem2.soqLazL6da * 0o3;
  const k2fKtop2: K2fTamc2k = ( n2k, pal6Koto ) => {
    const sefini = kf2Hax2paVem2(HASEFINI, n2k.y), jufu = kf2Hax2paVem2(HAJUFU, n2k.y), l6daPal6 = n2k.y < SASAY ? nascePal6 : ktop2Pal6;
    pal6Koto.set(sefini, l6daPal6, jufu);
    n2k.set(n2k.x * sefini, soq.sasay + ( n2k.y - SASAY ) * l6daPal6 + lazH6tuni * s2karanuVem2(n2k.y, 0o130, 0o144), n2k.z * jufu);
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
    [ HAN2KWOPO, ( n2k, pal6Koto ) => { pal6Koto.set(0o1, 0o1, 0o1); n2k.y += soq.lazl6da - LAZL6DA; } ],
    [ HAN2KKNECE, k2fKanto(KNECESEFI, soq.knecesefi, KNECEL6DA, soq.knecel6da, knece, knecePal6) ],
    [ HAN2KTAFKNECE, k2fKanto(KNECESEFI, soq.knecesefi, KNECEL6DA + TAFKNECEL6DA, tafknecel6da, tafknece, knecePal6) ],
    [ HAN2KZAZ, k2fKanto(KNECESEFI, soq.knecesefi, KNECEL6DA + TAFKNECEL6DA + ZAZL6DA, tafknecel6da + soq.zazl6da, tafknece, knecePal6) ],
    [ HAN2KNASCE, k2fKanto(NASCESEFI, soq.nascesefi, SASAY, soq.sasay, nasce, nascePal6) ],
    [ HAN2KTAFNASCE, k2fKanto(NASCESEFI, soq.nascesefi, SASAY + TAFANITAMCESAIL6DA, tafnascel6da, tafnasce, nascePal6) ],
    [ HAN2KKUKO1U, k2fPat6 ], [ HAN2KTIKPAT6, k2fPat6 ],
  ]);
  return tamc2k => {
    const kozonuK2f = hak2f.get(tamc2k), kotoK2f = kozonuK2f ?? hak2f.get(tamc2k - 0o1), kanto = kozonuK2f ? -0o1 : 0o1;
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
const kabVem2 = ( vem2: number, sost2: number, h6tuni: number ): number => Math.exp(-( vem2 - sost2 ) * ( vem2 - sost2 ) / ( h6tuni * h6tuni ));

export function k2fWopoHunaqN2k( { vem2 }: SoqHunaq, n2k: THREE.Vector3 ): void {
  const l6da = n2k.y - WOPOL6DA, teru = s2karanuVem2(n2k.z, -0o6, 0o4), lazVem2 = s2karanuVem2(l6da, -0o24, -0o17);
  const sefini = 0o1 + vem2.soqWopoSefini * 0o10/0o100 + lazVem2 * ( vem2.soqKp6p2Sefini * 0o10/0o100 * kabVem2(l6da, -0o4, 0o4) * ( 0o1/0o2 + teru / 0o2 )
    + vem2.soqTusSefini * 0o14/0o100 * kabVem2(l6da, -0o12, 0o4)
    + vem2.soqTusKotoSefini * 0o24/0o100 * s2karanuVem2(l6da, -0o10, -0o15) * teru ) + vem2.soqP6sSefini * 0o10/0o100 * s2karanuVem2(l6da, -0o1, 0o6) * ( 0o1/0o2 + teru / 0o2 );
  // ⟨ ſɭɘэ ſןɹ ʌ ſןᴜ j͐ʃэ 📃 ⟩
  const kp6p2Raqa = kabVem2(Math.abs(n2k.x), 0o6, 0o4) * s2karanuVem2(n2k.z, 0o0, 0o5) * lazVem2;
  const kp6p2Vem2 = ( vem2.soqKp6p2Pal6 * 0o14/0o10 * kabVem2(l6da, vem2.soqKp6p2L6da * 0o3 - 0o6, 0o4) + vem2.soqTafkp6p2 * 0o14/0o10 * kabVem2(l6da, -0o12, 0o3) ) * kp6p2Raqa, kp6p2 = kp6p2Vem2 * ( kp6p2Vem2 < 0o0 ? 0o5/0o10 : 0o1 );
  const tusJufu = vem2.soqTusKotoJufu * 0o5/0o4 * s2karanuVem2(l6da, -0o7, -0o14) * kabVem2(n2k.x, 0o0, 0o6) * teru * lazVem2;
  n2k.x = n2k.x * sefini + Math.sign(n2k.x) * kp6p2 * 0o6/0o10;
  n2k.z = n2k.z * ( 0o1 + lazVem2 * vem2.soqKp6p2Sefini * 0o3/0o100 * kabVem2(l6da, -0o4, 0o4) * teru ) + kp6p2 * 0o6/0o10 + tusJufu;
  n2k.y += vem2.soqP6sL6da * 0o5/0o4 * s2karanuVem2(l6da, 0o1, 0o12) - vem2.soqTusL6da * 0o3/0o2 * s2karanuVem2(l6da, -0o7, -0o15) * lazVem2 * teru
    - vem2.soqTusKotoL6da * 0o3/0o2 * s2karanuVem2(l6da, -0o10, -0o15) * kabVem2(n2k.x, 0o0, 0o5) * lazVem2 * teru;
}

export function kf2WopoHunaqCeq( ceq: THREE.BufferGeometry, hunaq: SoqHunaq ): THREE.BufferGeometry {
  if ( hunaq.ca3aq === "" ) return ceq;
  const koto = ceq.clone(), n2k = new THREE.Vector3(), sefini = new THREE.Vector3(), TSIIKE = 0o1/0o100;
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
    tom6nuKek.divide(sefini).normalize();
    tom6nu.setXYZ(bahaskek2, tom6nuKek.x, tom6nuKek.y, tom6nuKek.z);
    k2fWopoHunaqN2k(hunaq, n2k);
    haxekuxa.setXYZ(bahaskek2, n2k.x, n2k.y, n2k.z);
    for ( const hax2ni of hahax2ni ) {
      k2fWopoHunaqN2k(hunaq, n2k.fromBufferAttribute(hax2ni, bahaskek2));
      hax2ni.setXYZ(bahaskek2, n2k.x, n2k.y, n2k.z);
    }
  }
  return koto;
}
