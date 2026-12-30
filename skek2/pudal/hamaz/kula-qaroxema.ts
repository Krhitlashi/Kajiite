// ≺⧼ ֭ſɭᴜ ı],ɔ ʌ j͑ʃɔ ſɭw j͐ʃᴜ }ʃꞇ 🏊 ⧽≻

import { xafani } from "./han2k.js";

// ⟪ ſɭᴜ ᶅſɔ ʌ ſןᴜ ʃɜƽ 📃 ⟫

export type PabokN2k = readonly number[];

export function vefalPabokN2k( hapabokN2k: readonly PabokN2k[], vepat6: number, hafe: Float32Array ): Float32Array {
  const kol2nu = hapabokN2k.length;
  let kek = -0o1;
  while ( kek < kol2nu - 0o1 && hapabokN2k[kek + 0o1][0o0] <= vepat6 ) kek++;
  const [ ne3ak2, kozunu, koto, pana ] = [ -0o1, 0o0, 0o1, 0o2 ].map(sost2 => hapabokN2k[( kek + sost2 + kol2nu ) % kol2nu]);
  const h6kuni = ( saxe: PabokN2k, tlakak: PabokN2k ): number => xafani(tlakak[0o0] - saxe[0o0]);
  const sahakani = h6kuni(kozunu, koto), vem2 = xafani(vepat6 - kozunu[0o0]) / sahakani, vem22 = vem2 * vem2, vem23 = vem22 * vem2;
  for ( let kol = 0o1; kol < kozunu.length; kol++ ) {
    const kozunuK6h6 = ( koto[kol] - ne3ak2[kol] ) / ( h6kuni(ne3ak2, kozunu) + sahakani ), kotoK6h6 = ( pana[kol] - kozunu[kol] ) / ( sahakani + h6kuni(koto, pana) );
    hafe[kol] = ( 0o2 * vem23 - 0o3 * vem22 + 0o1 ) * kozunu[kol] + ( 0o3 * vem22 - 0o2 * vem23 ) * koto[kol]
      + ( ( vem23 - 0o2 * vem22 + vem2 ) * kozunuK6h6 + ( vem23 - vem22 ) * kotoK6h6 ) * sahakani;
  }
  return hafe;
}

// ⟪ ſɭw j͐ʃᴜ }ʃꞇ 📃 ⟫

export interface KulaQaroxema {
  ksaka: string;
  h6kuni: number;
  tafkaq: number;
  c2w2q: number;
  wopo: number;
  l6da: number;
  soq: readonly PabokN2k[];
  haknece: readonly ( readonly PabokN2k[] )[];
  hanasce: readonly ( readonly PabokN2k[] )[] | null;
  sost2: number;
}

const kf2Pabok = ( hapabokN2k: readonly PabokN2k[] ): PabokN2k[] => hapabokN2k.map(pabokN2k => pabokN2k.map(vem2 => vem2 / 0o100));

const WUKKNECE: readonly PabokN2k[] = [
  [ 0o0, -0o20, 0o74, 0o13, 0o15, 0o0 ],
  [ 0o14, 0o24, 0o70, 0o16, 0o40, 0o6 ],
  [ 0o24, 0o42, 0o24, 0o36, 0o55, 0o15 ],
  [ 0o33, 0o4, -0o2, 0o52, 0o46, 0o6 ],
  [ 0o40, -0o17, 0o10, 0o44, 0o23, 0o0 ],
  [ 0o50, -0o21, 0o44, 0o34, 0o15, 0o0 ],
  [ 0o60, -0o20, 0o73, 0o14, 0o15, 0o0 ],
];
const WUKNASCE: readonly PabokN2k[] = [
  [ 0o0, -0o3, -0o77, -0o4, 0o0, 0o60 ],
  [ 0o35, -0o3, -0o77, -0o4, 0o6, 0o60 ],
  [ 0o46, 0o5, -0o44, -0o44, 0o23, 0o6 ],
  [ 0o54, 0o22, -0o46, -0o40, 0o35, -0o32 ],
  [ 0o63, 0o25, -0o67, -0o16, 0o23, -0o6 ],
  [ 0o70, 0o1, -0o76, -0o5, 0o6, 0o55 ],
];
const WUKSOQ: readonly PabokN2k[] = [
  [ 0o0, 0o0, 0o0, 0o0, 0o0, -0o26, 0o0 ],
  [ 0o15, 0o1, -0o3, 0o0, -0o3, -0o35, 0o0 ],
  [ 0o33, 0o6, -0o30, 0o0, -0o15, -0o46, 0o0 ],
  [ 0o43, 0o4, -0o20, 0o0, -0o6, -0o40, 0o0 ],
  [ 0o56, 0o0, 0o2, 0o0, 0o0, -0o15, 0o0 ],
];
const TLALUFKNECE: readonly PabokN2k[] = [
  [ 0o0, 0o2, 0o77, 0o6, 0o15, 0o0 ],
  [ 0o13, 0o16, 0o66, 0o32, 0o32, 0o6 ],
  [ 0o23, -0o10, 0o10, 0o56, 0o46, 0o6 ],
  [ 0o33, -0o2, -0o44, 0o36, 0o32, 0o0 ],
  [ 0o40, 0o22, -0o70, 0o0, 0o15, 0o0 ],
  [ 0o50, 0o63, -0o40, -0o22, 0o6, 0o0 ],
  [ 0o60, 0o74, 0o20, -0o16, 0o6, 0o0 ],
  [ 0o70, 0o36, 0o67, -0o6, 0o6, 0o0 ],
];
const TLALUFNASCE: readonly PabokN2k[] = [
  [ 0o0, -0o3, -0o75, 0o13, 0o0, 0o63 ],
  [ 0o10, -0o3, -0o75, 0o1, 0o0, 0o70 ],
  [ 0o20, -0o3, -0o71, -0o22, 0o0, 0o56 ],
  [ 0o30, -0o3, -0o74, -0o11, 0o0, 0o50 ],
  [ 0o40, -0o3, -0o75, 0o13, 0o0, 0o63 ],
  [ 0o50, -0o3, -0o75, 0o1, 0o0, 0o70 ],
  [ 0o60, -0o3, -0o71, -0o22, 0o0, 0o56 ],
  [ 0o70, -0o3, -0o74, -0o11, 0o0, 0o50 ],
];
const TLALUFSOQ: readonly PabokN2k[] = [
  [ 0o0, -0o2, 0o6, 0o0, 0o6, -0o15, 0o0 ],
  [ 0o15, 0o0, -0o1, 0o0, -0o3, -0o26, 0o0 ],
  [ 0o35, 0o4, -0o15, 0o0, -0o10, -0o46, 0o0 ],
  [ 0o50, 0o5, -0o13, 0o0, -0o6, -0o43, 0o0 ],
  [ 0o63, 0o1, 0o4, 0o0, 0o4, -0o13, 0o0 ],
];
const KSOKOKNECE: readonly PabokN2k[] = [
  [ 0o0, 0o6, 0o77, -0o4, 0o6, 0o0 ],
  [ 0o11, 0o26, 0o64, -0o32, 0o23, 0o0 ],
  [ 0o22, 0o42, 0o16, -0o36, 0o40, 0o6 ],
  [ 0o33, 0o20, -0o46, -0o26, 0o23, 0o6 ],
  [ 0o40, 0o6, -0o76, -0o6, 0o6, 0o0 ],
  [ 0o50, 0o2, -0o54, 0o56, 0o0, 0o0 ],
  [ 0o57, 0o0, 0o6, 0o100, 0o0, 0o0 ],
  [ 0o70, 0o2, 0o63, 0o50, 0o0, 0o0 ],
];
const KSOKOSOQ: readonly PabokN2k[] = [
  [ 0o0, 0o0, 0o6, 0o23, 0o0, 0o10, 0o0 ],
  [ 0o20, 0o1, 0o6, 0o0, 0o0, 0o10, 0o0 ],
  [ 0o40, 0o0, 0o6, -0o23, 0o0, 0o10, 0o0 ],
  [ 0o60, 0o1, 0o6, 0o0, 0o0, 0o10, 0o0 ],
];
const KAYEKNECETERU: readonly PabokN2k[] = [
  [ 0o0, 0o4, -0o74, 0o16, 0o6, 0o0 ],
  [ 0o23, 0o2, -0o24, 0o54, 0o15, 0o0 ],
  [ 0o37, -0o6, 0o24, 0o56, 0o15, 0o0 ],
  [ 0o50, -0o4, 0o0, 0o63, 0o15, 0o6 ],
  [ 0o63, 0o2, -0o56, 0o36, 0o6, 0o6 ],
  [ 0o72, 0o4, -0o74, 0o16, 0o6, 0o0 ],
];
const KAYEKNECEKOZUNU: readonly PabokN2k[] = [
  [ 0o0, -0o2, 0o77, 0o4, 0o6, 0o0 ],
  [ 0o20, -0o4, 0o50, 0o50, 0o15, 0o6 ],
  [ 0o35, -0o10, -0o4, 0o52, 0o23, 0o6 ],
  [ 0o46, -0o10, 0o16, 0o42, 0o23, 0o0 ],
  [ 0o63, -0o4, 0o72, 0o13, 0o6, 0o0 ],
];
const KAYENASCETERU: readonly PabokN2k[] = [
  [ 0o0, -0o3, -0o77, 0o0, 0o0, 0o55 ],
  [ 0o23, -0o3, -0o77, 0o0, 0o0, 0o55 ],
  [ 0o37, -0o2, -0o42, 0o16, 0o0, 0o15 ],
  [ 0o46, 0o0, -0o56, 0o46, 0o0, -0o15 ],
  [ 0o57, -0o2, -0o76, 0o14, 0o0, 0o40 ],
  [ 0o66, -0o3, -0o77, 0o0, 0o0, 0o55 ],
];
const KAYENASCEKOZUNU: readonly PabokN2k[] = [
  [ 0o0, -0o3, -0o77, 0o0, 0o0, 0o55 ],
  [ 0o23, -0o3, -0o77, 0o0, 0o0, 0o55 ],
  [ 0o37, -0o2, -0o42, -0o14, 0o0, 0o23 ],
  [ 0o46, 0o0, -0o54, -0o44, 0o0, 0o63 ],
  [ 0o57, -0o2, -0o76, -0o13, 0o0, 0o55 ],
  [ 0o66, -0o3, -0o77, 0o0, 0o0, 0o55 ],
];
const KAYESOQ: readonly PabokN2k[] = [
  [ 0o0, 0o0, 0o0, 0o0, 0o0, -0o6, 0o23 ],
  [ 0o35, 0o1, -0o3, 0o3, 0o10, -0o3, 0o26 ],
  [ 0o55, 0o0, 0o1, -0o3, 0o0, -0o6, 0o23 ],
];
const HZUKNECE: readonly PabokN2k[] = [
  [ 0o0, -0o4, 0o32, 0o64, 0o15, -0o15 ],
  [ 0o15, -0o2, 0o2, 0o70, 0o15, 0o15 ],
  [ 0o32, -0o2, -0o22, 0o52, 0o15, 0o23 ],
  [ 0o43, -0o4, -0o14, 0o34, 0o15, 0o6 ],
  [ 0o60, -0o6, 0o14, 0o42, 0o15, -0o6 ],
];
const HZUNASCE: readonly PabokN2k[] = [
  [ 0o0, 0o0, -0o63, 0o26, 0o0, 0o32 ],
  [ 0o20, 0o0, -0o74, 0o2, 0o0, 0o40 ],
  [ 0o40, 0o0, -0o56, -0o30, 0o0, 0o55 ],
  [ 0o60, 0o0, -0o44, 0o2, 0o0, 0o32 ],
];
const HZUSOQ: readonly PabokN2k[] = [
  [ 0o0, 0o0, 0o0, 0o5, 0o0, -0o32, 0o3 ],
  [ 0o20, 0o1, -0o1, 0o0, 0o0, -0o32, 0o0 ],
  [ 0o40, 0o0, 0o0, -0o5, 0o0, -0o32, -0o3 ],
  [ 0o60, 0o1, -0o1, 0o0, 0o0, -0o32, 0o0 ],
];

const kf2Kula = ( ksaka: string, [ h6kuni, tafkaq, c2w2q, wopo, l6da, sost2 ]: readonly number[], soq: readonly PabokN2k[],
  haknece: readonly ( readonly PabokN2k[] )[], hanasce: readonly ( readonly PabokN2k[] )[] | null ): KulaQaroxema =>
  ( { ksaka, h6kuni, tafkaq, c2w2q, wopo, l6da, sost2, soq: kf2Pabok(soq), haknece: haknece.map(kf2Pabok), hanasce: hanasce && hanasce.map(kf2Pabok) } );

export const HAKULA: readonly KulaQaroxema[] = [
  kf2Kula("tahalaqazKulaWuk", [ 0o3/0o4, 0o132/0o100, 0o0, -0o26/0o100, 0o17, 0o0 ], WUKSOQ, [ WUKKNECE, WUKKNECE ], [ WUKNASCE, WUKNASCE ]),
  kf2Kula("tahalaqazKulaKsoko", [ 0o1, 0o137/0o100, Math.PI, 0o0, 0o20, 0o1/0o2 ], KSOKOSOQ, [ KSOKOKNECE, KSOKOKNECE ], null),
  kf2Kula("tahalaqazKula3aluf", [ 0o7/0o10, 0o134/0o100, 0o0, -0o14/0o100, 0o17, 0o0 ], TLALUFSOQ, [ TLALUFKNECE, TLALUFKNECE ], [ TLALUFNASCE, TLALUFNASCE ]),
  kf2Kula("tahalaqazKulaKaye", [ 0o3/0o4, 0o142/0o100, 0o115/0o100, 0o0, 0o17, 0o0 ], KAYESOQ, [ KAYEKNECEKOZUNU, KAYEKNECETERU ], [ KAYENASCEKOZUNU, KAYENASCETERU ]),
  kf2Kula("tahalaqazKulaHzu", [ 0o5/0o4, 0o107/0o100, 0o0, -0o26/0o100, 0o14, 0o1/0o2 ], HZUSOQ, [ HZUKNECE, HZUKNECE ], [ HZUNASCE, HZUNASCE ]),
];
