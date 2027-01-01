// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ͷ̗ɘw ֭ſɭᴜ j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2T2banuQoxa, kf2TamceS2karanu, kf2TokQoxa, type Kef3ap2, type N2kKa5ik, type S2karanu } from "./3ap2-qoxa.js";
import { kf2L2xKf2Caceme, kf2L2xSoq, kf2L2xSoqQoxa, kf2SoqX2pa, tlak2L2xSoq, X2PAVEM2 } from "./l2x-soq.js";
import { L2XLPUHASAIWEH2, tlak2S2cascana } from "./tanek-haweh2.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

const SOQ = kf2L2xSoq([
  [ 0o0, 0o0, 0o1/0o2 ], [ 0o37/0o1000, 0o103/0o1000, 0o37/0o100 ], [ 0o122/0o1000, 0o224/0o1000, 0o324/0o1000 ], [ 0o23/0o100, 0o33/0o100, 0o173/0o1000 ], [ 0o35/0o100, 0o36/0o100, 0o122/0o10000 ], [ 0o46/0o100, 0o33/0o100, -0o146/0o1000 ],
  [ 0o57/0o100, 0o23/0o100, -0o303/0o1000 ], [ 0o67/0o100, 0o13/0o100, -0o37/0o100 ], [ 0o74/0o100, 0o56/0o1000, -0o43/0o100 ], [ 0o76/0o100, 0o34/0o1000, -0o434/0o1000 ], [ 0o1, 0o0, -0o41/0o100 ],
], 0o17/0o20);
const LAPEQN2K = { kanto: 0o315/0o1000, l6da: 0o146/0o1000 }, LAPEQKEKVEM2 = 0o6, LAPEQSAHAKANI = 0o3/0o2;
const KEKSAHAKANI = LAPEQSAHAKANI / LAPEQKEKVEM2;

const HAKEF3AP2: Kef3ap2[] = [ { n2k: [ 0o0, 0o0, 0o0 ] }, ...[ 0o1, -0o1 ].flatMap(( kaye, kayeK2fe ) =>
  Array.from({ length: LAPEQKEKVEM2 }, ( _vem2, kekK2fe ): Kef3ap2 => kekK2fe === 0o0
    ? { n2k: [ kaye * LAPEQN2K.kanto, LAPEQN2K.l6da, 0o0 ], hat: 0o0 }
    : { n2k: [ 0o0, -KEKSAHAKANI, 0o0 ], hat: kayeK2fe * LAPEQKEKVEM2 + kekK2fe })) ];

// ⟨ j͐ʃᴜ ſןɔȝ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
function kf2Tem2S2karanu( n2k: THREE.Vector3 ): S2karanu[] {
  if ( Math.abs(n2k.x) < LAPEQN2K.kanto - 0o122/0o10000 ) return [ [ 0o0, 0o1 ] ];
  const hat = n2k.x < 0o0 ? LAPEQKEKVEM2 : 0o0;
  const hakek = Array.from({ length: LAPEQKEKVEM2 }, ( _vem2, kekK2fe ) => kekK2fe);
  return kf2TamceS2karanu(LAPEQN2K.l6da - n2k.y, hakek.map(kekK2fe => kekK2fe * KEKSAHAKANI), KEKSAHAKANI / 0o2,
    hakek.map(kekK2fe => hat + kekK2fe + 0o1));
}

// ⟨ j͐ʃᴜ ſןɔȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Lapeq( kaye: number ): THREE.BufferGeometry[] {
  const kanto = LAPEQN2K.kanto + 0o122/0o10000;
  const kf2Kaye = ( n2kOxemani: N2kKa5ik[] ): N2kKa5ik[] =>
    n2kOxemani.map(( [ kantoVem2, l6da, ksoko, ka5ik ] ) => [ kantoVem2 * kaye, l6da, ksoko, ka5ik ]);
  const kf2Ka5ik = ( kek: number ): number => 0o102/0o10000 - kek * 0o41/0o10000;
  const hakek = [
    kf2TokQoxa(kf2Kaye([ [ 0o103/0o1000, -0o63/0o1000, 0o0, 0o244/0o10000 ], [ 0o146/0o1000, 0o0, 0o0, 0o4/0o100 ], [ 0o224/0o1000, 0o75/0o1000, 0o0, 0o315/0o10000 ], [ LAPEQN2K.kanto - 0o173/0o10000, LAPEQN2K.l6da, 0o0, 0o152/0o10000 ] ]), 0o12, 0o10, 0o3, 0o1),
    kf2TokQoxa(kf2Kaye([ [ LAPEQN2K.kanto - 0o51/0o10000, LAPEQN2K.l6da + 0o244/0o100000, 0o0, 0o122/0o10000 ], ...Array.from({ length: 0o15 }, ( _vem2, kekK2fe ): N2kKa5ik => {
      const kek = kekK2fe / 0o14;
      return [ kanto, LAPEQN2K.l6da - 0o122/0o10000 - kek * ( LAPEQSAHAKANI - 0o122/0o10000 ), 0o0, kf2Ka5ik(kek) ];
    }) ]), 0o40, 0o6, 0o3, 0o1),
  ];
  const tsaqVem2 = 0o17;
  for ( let tsaqK2fe = 0o1; tsaqK2fe < tsaqVem2; tsaqK2fe++ ) {
    const kek = tsaqK2fe / tsaqVem2, l6da = LAPEQN2K.l6da - kek * LAPEQSAHAKANI;
    const sahakani = 0o173/0o1000 * Math.sin(( 0o115/0o1000 + kek * 0o3/0o4 ) * Math.PI), ksokoKaye = tsaqK2fe % 0o2 === 0o0 ? 0o1 : -0o1;
    hakek.push(kf2TokQoxa(kf2Kaye([ [ kanto, l6da, 0o0, 0o35/0o10000 ],
      [ kanto + sahakani * 0o3/0o10, l6da - sahakani * 0o1/0o10, ksokoKaye * sahakani * 0o1/0o4, 0o35/0o10000 ],
      [ kanto + sahakani * 0o5/0o10, l6da - sahakani * 0o1/0o2, ksokoKaye * sahakani * 0o3/0o10, 0o305/0o100000 ],
      [ kanto + sahakani * 0o13/0o20, l6da - sahakani, ksokoKaye * sahakani * 0o3/0o10, 0o244/0o100000 ] ]), 0o5, 0o4, 0o3, 0o1));
  }
  return hakek;
}

export function vepaqCaceme(): PudalCaceme {
  return {
    kf2Caceme: kf2L2xKf2Caceme({
      haweh2: L2XLPUHASAIWEH2, hakef3ap2: HAKEF3AP2, s2karanuRuva: () => [ [ 0o0, 0o1 ] ], tem2S2karanuRuva: kf2Tem2S2karanu,
      soq: kf2L2xSoqQoxa(SOQ, 0o50, 0o354/0o1000, 0o315/0o1000),
      hatem2: [ kf2TokQoxa([ [ 0o0, -0o1/0o2, 0o0, 0o173/0o10000 ], [ 0o0, -0o26/0o100, 0o0, 0o37/0o1000 ], [ 0o0, -0o11/0o100, 0o0, 0o46/0o1000 ], [ 0o0, 0o37/0o1000, 0o0, 0o315/0o10000 ], [ 0o0, 0o173/0o1000, 0o0, 0o163/0o10000 ], [ 0o0, 0o33/0o100, 0o0, 0o132/0o10000 ] ], 0o16, 0o10, 0o1, 0o2),
        kf2T2banuQoxa(0o0, 0o37/0o100, 0o0, 0o213/0o10000, 0o2), ...kf2Lapeq(0o1), ...kf2Lapeq(-0o1) ],
      has2cascana: Array.from({ length: X2PAVEM2 }, ( _vem2, x2paK2fe ) => kf2SoqX2pa(SOQ, x2paK2fe, 0o63/0o1000, 0o63/0o100, 0o30, 0o244/0o10000)).flat(),
    }),
    p6zukani: 0o100, teru: 0o66, pudal: "liixlpuhasai", seheniP6zuk: 0o3/0o10,
  };
}

// ⟨ j͐ʃɹ ı],ͷ̗ɘw ֭ſɭᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export function tlak2Lpuhasai( paga: Paga, stih2Vem2: number ): void {
  tlak2S2cascana(stih2Vem2);
  tlak2L2xSoq(paga, stih2Vem2, 0o3/0o400);
  const geqVem2 = paga.geqVem2 ?? 0o0;
  const zez = ( 0o15/0o20 + Math.sin(stih2Vem2 * 0o5/0o20 + paga.xafanitapu) * 0o3/0o20 ) * ( 0o1 - geqVem2 * 0o5/0o10 );
  const seheniVem2 = Math.min(0o1/0o2, Math.hypot(paga.seheniKanto, paga.seheniKsoko) / 0o100);
  for ( const [ kayeK2fe, kaye ] of [ 0o1, -0o1 ].entries() ) {
    for ( let kekK2fe = 0o0; kekK2fe < LAPEQKEKVEM2; kekK2fe++ ) {
      const kef3ap2 = paga.ha3ap2[0o1 + kayeK2fe * LAPEQKEKVEM2 + kekK2fe];
      const xafanitapu = stih2Vem2 * 0o7/0o10 + paga.xafanitapu - kekK2fe * 0o3/0o4 + kayeK2fe;
      const flak = 0o1/0o20 + kekK2fe * 0o1/0o40;
      if ( kekK2fe === 0o0 ) {
        kef3ap2.scale.y = zez;
        kef3ap2.rotation.set(-paga.hate2.rotation.x + Math.sin(xafanitapu) * 0o1/0o20, 0o0, kaye * ( ( 0o3/0o20 + seheniVem2 * 0o1/0o4 ) * ( 0o1 - geqVem2 ) - geqVem2 * 0o5/0o10 ) - paga.hate2.rotation.z);
      } else {
        kef3ap2.rotation.set(Math.sin(xafanitapu) * flak, 0o0, kaye * ( Math.cos(xafanitapu * 0o3/0o4) * flak - 0o1/0o40 ));
      }
    }
  }
}
