// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹᶗ‹ ſɭɜ ſɭ,w j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2T2banuQoxa, kf2TamceS2karanu, kf2TokQoxa, type Kef3ap2, type N2kKa5ik, type S2karanu } from "./3ap2-qoxa.js";
import { kf2H6kuniQoxa, kf2TsiiqH6kuni, kf2XahaTsiiq, xahaH6kuni, type TsiiqN2k } from "./h6kuni-qoxa.js";
import { kf2HkoTanek, kf2HkoTanekQan2k } from "./qoxa-caceme.js";
import { kf2L2xKf2Caceme, kf2S2cascanaKek, kf2X2paTafkaq, X2PAVEM2, type S2cascanaN2k } from "./l2x-soq.js";
import { L2XKOZUSAIWEH2, tlak2S2cascana } from "./tanek-haweh2.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

// ⟨ j͑ʃɜȝ ʌ j͑ʃᴜƽ 📃 ⟩
const KSOKOPAL6 = 0o5/0o4, XAHASEFINI = 0o1/0o10;
const SOQH6KUNI = kf2TsiiqH6kuni(kf2XahaTsiiq([ [ 0o0, 0o1/0o20, 0o0, 0o21/0o100 ], [ 0o0, 0o14/0o100, 0o0, 0o13/0o100 ], [ 0o0, 0o30/0o100, 0o0, 0o21/0o100 ], [ 0o0, 0o40/0o100, 0o0, 0o17/0o100 ] ], 0o4));
const TSOHAN2K: TsiiqN2k[] = [ [ 0o6/0o100, 0o41/0o100, 0o0, 0o13/0o100 ], [ 0o16/0o100, 0o54/0o100, 0o0, 0o7/0o100 ], [ 0o23/0o100, 0o66/0o100, 0o0, 0o6/0o100 ], [ 0o31/0o100, 0o75/0o100, 0o0, 0o17/0o200 ] ];
const HATSOHAH6KUNI = [ 0o1, -0o1 ].map(kaye => kf2TsiiqH6kuni(kf2XahaTsiiq(TSOHAN2K.map(( [ kanto, l6da, ksoko, ka5ik ] ): TsiiqN2k => [ kanto * kaye, l6da, ksoko, ka5ik ]), 0o4)));
const LAPEQN2K = { kanto: 0o33/0o100, l6da: 0o76/0o100 }, LAPEQKEKVEM2 = 0o6, LAPEQSAHAKANI = 0o5/0o4;
const KEKSAHAKANI = LAPEQSAHAKANI / LAPEQKEKVEM2;
const TSOHAHAT = { kanto: 0o10/0o100, l6da: 0o40/0o100 }, LAPEQHAT = 0o3;

const HAKEF3AP2: Kef3ap2[] = [ { n2k: [ 0o0, 0o0, 0o0 ] },
  ...[ 0o1, -0o1 ].map(( kaye ): Kef3ap2 => ( { n2k: [ kaye * TSOHAHAT.kanto, TSOHAHAT.l6da, 0o0 ], hat: 0o0 } )),
  ...[ 0o1, -0o1 ].flatMap(( kaye, kayeK2fe ) => Array.from({ length: LAPEQKEKVEM2 }, ( _vem2, kekK2fe ): Kef3ap2 => kekK2fe === 0o0
    ? { n2k: [ kaye * ( LAPEQN2K.kanto - TSOHAHAT.kanto ), LAPEQN2K.l6da - TSOHAHAT.l6da, 0o0 ], hat: 0o1 + kayeK2fe }
    : { n2k: [ 0o0, KEKSAHAKANI, 0o0 ], hat: LAPEQHAT + kayeK2fe * LAPEQKEKVEM2 + kekK2fe - 0o1 })) ];

function kf2SoqH6kuni( kanto: number, l6da: number, ksoko: number ): number {
  const ksokoKek = ksoko / KSOKOPAL6;
  const tafkaq = Math.atan2(ksokoKek, kanto), ka5ik = Math.hypot(kanto, ksokoKek);
  const pat6 = Math.cos(tafkaq * 0o7) * THREE.MathUtils.smoothstep(ka5ik, 0o1/0o10, 0o1/0o4) * ( 0o1 - THREE.MathUtils.smoothstep(l6da, 0o0, 0o3/0o20) ) / 0o40;
  const tsoha = Math.min(...HATSOHAH6KUNI.map(tsohaH6kuni => tsohaH6kuni(kanto, l6da, ksokoKek)));
  return Math.max(xahaH6kuni(SOQH6KUNI(kanto, l6da, ksokoKek) - pat6, tsoha, XAHASEFINI), -l6da - 0o1/0o40) * 0o7/0o10;
}

// ⟨ ſ̀ȷᴜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
function kf2S2karanu( n2k: THREE.Vector3 ): S2karanu[] {
  const tsoha = THREE.MathUtils.smoothstep(n2k.y, 0o33/0o100, 0o55/0o100) * THREE.MathUtils.smoothstep(Math.abs(n2k.x), 0o1/0o40, 0o14/0o100);
  return [ [ 0o0, 0o1 - tsoha ], [ n2k.x < 0o0 ? 0o2 : 0o1, tsoha ] ];
}

function kf2Tem2S2karanu( n2k: THREE.Vector3 ): S2karanu[] {
  if ( n2k.y < LAPEQN2K.l6da ) return kf2S2karanu(n2k);
  const hat = LAPEQHAT + ( n2k.x < 0o0 ? LAPEQKEKVEM2 : 0o0 );
  const hakek = Array.from({ length: LAPEQKEKVEM2 }, ( _vem2, kekK2fe ) => kekK2fe);
  return kf2TamceS2karanu(n2k.y - LAPEQN2K.l6da, hakek.map(kekK2fe => kekK2fe * KEKSAHAKANI), KEKSAHAKANI / 0o2, hakek.map(kekK2fe => hat + kekK2fe));
}

// ⟨ j͑ʃɜȝ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function kf2SoqTanek( n2k: THREE.Vector3 ): number {
  const tafkaq = Math.atan2(n2k.z / KSOKOPAL6, n2k.x), tsoha = n2k.y > 0o44/0o100;
  const x6mi = tsoha ? Math.sin(n2k.y * 0o54 + Math.sin(n2k.z * 0o20) + 0o1) : Math.sin(tafkaq * 0o11 + Math.sin(n2k.y * 0o22) * 0o3/0o4);
  const cet2 = THREE.MathUtils.smoothstep(n2k.y, 0o1/0o20, 0o3/0o20) * 0o3/0o2 - 0o3/0o2;
  const w6qa = THREE.MathUtils.smoothstep(n2k.y, 0o70/0o100, 0o100/0o100) * 0o2;
  return kf2HkoTanek(Math.max(x6mi * 0o3/0o2 - 0o3/0o4 + cet2, w6qa - 0o1/0o2), x6mi * 0o3/0o2 - 0o5/0o4 + cet2);
}

function kf2Soq(): THREE.BufferGeometry {
  const qoxa = kf2H6kuniQoxa(kf2SoqH6kuni, new THREE.Vector3(-0o45/0o100, -0o4/0o100, -0o34/0o100), new THREE.Vector3(0o45/0o100, 0o106/0o100, 0o34/0o100), 0o2/0o100);
  const haxekuxa = qoxa.getAttribute("position"), n2k = new THREE.Vector3();
  return kf2HkoTanekQan2k(qoxa, 0o0, n2kK2fe => kf2SoqTanek(n2k.fromBufferAttribute(haxekuxa, n2kK2fe)));
}

// ⟨ j͑ʃɹ ſɟᴜ j͑ʃᴜ̭ᴜ }ʃᴜ ʌ }ʃɹƽ 📃 ⟩
function kf2S2cascanaN2k( l6da: number, tafkaq: number ): THREE.Vector3 {
  const kanto = Math.cos(tafkaq), ksoko = Math.sin(tafkaq) * KSOKOPAL6;
  let ka5ik = 0o5/0o10;
  for ( let vepat6K2fe = 0o0; vepat6K2fe < 0o60; vepat6K2fe++ ) ka5ik -= kf2SoqH6kuni(kanto * ka5ik, l6da, ksoko * ka5ik) * 0o3/0o4;
  return new THREE.Vector3(kanto * ka5ik, l6da, ksoko * ka5ik);
}

function kf2Has2cascana(): THREE.BufferGeometry[] {
  const kekVem2 = 0o10, vepat6ni = 0o1/0o100;
  return Array.from({ length: X2PAVEM2 }, ( _vem2, x2paK2fe ) => {
    const tafkaq = kf2X2paTafkaq(x2paK2fe);
    return Array.from({ length: kekVem2 }, ( _kekVem2, kekK2fe ) => {
      const kek = kekK2fe / ( kekVem2 - 0o1 ), l6da = THREE.MathUtils.lerp(0o17/0o100, 0o32/0o100, kek);
      const n2k = kf2S2cascanaN2k(l6da, tafkaq);
      const c2w2q = kf2S2cascanaN2k(l6da + vepat6ni, tafkaq).sub(kf2S2cascanaN2k(l6da - vepat6ni, tafkaq)).normalize();
      const haneberek = new THREE.Vector3(Math.cos(tafkaq), 0o0, Math.sin(tafkaq));
      haneberek.addScaledVector(c2w2q, -haneberek.dot(c2w2q)).normalize();
      const s2cascanaN2k: S2cascanaN2k = { n2k, haneberek, c2w2q };
      return kf2S2cascanaKek(s2cascanaN2k, 0o1/0o60 * ( 0o1/0o2 + Math.sin(kek * Math.PI) / 0o2 ), 0o1/0o100, kek / 0o2);
    });
  }).flat();
}

// ⟨ j͐ʃᴜ ſןɔȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Lapeq( kaye: number ): THREE.BufferGeometry[] {
  const kanto = LAPEQN2K.kanto;
  const kf2Kaye = ( n2kOxemani: N2kKa5ik[] ): N2kKa5ik[] =>
    n2kOxemani.map(( [ kantoVem2, l6da, ksoko, ka5ik ] ) => [ kantoVem2 * kaye, l6da, ksoko, ka5ik ]);
  const hakek = [
    kf2TokQoxa(kf2Kaye([ [ 0o0, 0o30/0o100, 0o0, 0o1/0o40 ], [ 0o7/0o100, 0o42/0o100, 0o0, 0o3/0o100 ], [ 0o16/0o100, 0o54/0o100, 0o0, 0o5/0o200 ], [ 0o23/0o100, 0o66/0o100, 0o0, 0o5/0o200 ], [ kanto, LAPEQN2K.l6da, 0o0, 0o1/0o40 ] ]), 0o20, 0o10, 0o1, 0o1),
    kf2TokQoxa(kf2Kaye(Array.from({ length: 0o15 }, ( _vem2, kekK2fe ): N2kKa5ik =>
      [ kanto, LAPEQN2K.l6da + kekK2fe / 0o14 * LAPEQSAHAKANI, 0o0, ( 0o1 - kekK2fe / 0o30 ) / 0o100 ])), 0o40, 0o6, 0o3, 0o1),
  ];
  const tsaqVem2 = 0o22;
  for ( let tsaqK2fe = 0o1; tsaqK2fe < tsaqVem2; tsaqK2fe++ ) {
    const kek = tsaqK2fe / tsaqVem2, l6da = LAPEQN2K.l6da + kek * LAPEQSAHAKANI;
    const sahakani = 0o1/0o4 * Math.sin(( 0o1/0o10 + kek * 0o3/0o4 ) * Math.PI), ksokoKaye = tsaqK2fe % 0o2 === 0o0 ? 0o1 : -0o1;
    hakek.push(kf2TokQoxa(kf2Kaye([ [ kanto, l6da, 0o0, 0o1/0o200 ], [ kanto + sahakani * 0o3/0o10, l6da + sahakani / 0o10, ksokoKaye * sahakani / 0o4, 0o1/0o200 ],
      [ kanto + sahakani * 0o5/0o10, l6da - sahakani / 0o4, ksokoKaye * sahakani * 0o3/0o10, 0o3/0o1000 ], [ kanto + sahakani * 0o6/0o10, l6da - sahakani * 0o3/0o4, ksokoKaye * sahakani * 0o3/0o10, 0o2/0o1000 ] ]), 0o5, 0o4, 0o3, 0o1));
  }
  return hakek;
}

export function vepaqCaceme(): PudalCaceme {
  return {
    kf2Caceme: kf2L2xKf2Caceme({
      haweh2: L2XKOZUSAIWEH2, hakef3ap2: HAKEF3AP2, s2karanuRuva: kf2S2karanu, tem2S2karanuRuva: kf2Tem2S2karanu,
      soq: kf2Soq(), has2cascana: kf2Has2cascana(),
      hatem2: [ kf2TokQoxa([ [ 0o0, 0o1/0o40, 0o0, 0o5/0o100 ], [ 0o0, 0o10/0o100, 0o0, 0o3/0o100 ], [ 0o0, 0o20/0o100, 0o0, 0o4/0o100 ], [ 0o0, 0o30/0o100, 0o0, 0o1/0o40 ], [ 0o0, 0o44/0o100, 0o0, 0o1/0o100 ] ], 0o16, 0o10, 0o1, 0o2),
        kf2T2banuQoxa(0o0, 0o51/0o100, 0o0, 0o1/0o60, 0o2), ...kf2Lapeq(0o1), ...kf2Lapeq(-0o1) ],
    }),
    p6zukani: 0o50, teru: 0o0, pudal: "liixkozusai", h6kuniPlosteq: 0o1,
  };
}

// ⟨ j͐ʃɹᶗ‹ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export function tlak2Liixkozusai( paga: Paga, stih2Vem2: number ): void {
  const geqVem2 = paga.geqVem2 ?? 0o0;
  tlak2S2cascana(stih2Vem2);
  const s2lace = paga.ha3ap2[0o0], s2laceXafanitapu = stih2Vem2 * 0o3/0o10 + paga.xafanitapu;
  s2lace.scale.set(0o1 + Math.sin(s2laceXafanitapu) / 0o40, 0o1 - Math.sin(s2laceXafanitapu) / 0o40 - geqVem2 / 0o20, 0o1 + Math.sin(s2laceXafanitapu) / 0o40);
  for ( const [ kayeK2fe, kaye ] of [ 0o1, -0o1 ].entries() ) {
    const tsoha = paga.ha3ap2[0o1 + kayeK2fe], tsohaXafanitapu = stih2Vem2 * 0o1/0o4 + paga.xafanitapu + kayeK2fe * 0o2;
    tsoha.rotation.set(Math.sin(tsohaXafanitapu) / 0o10, 0o0, kaye * ( Math.cos(tsohaXafanitapu * 0o3/0o4) / 0o14 - geqVem2 * 0o3/0o10 ));
    for ( let kekK2fe = 0o0; kekK2fe < LAPEQKEKVEM2; kekK2fe++ ) {
      const kef3ap2 = paga.ha3ap2[LAPEQHAT + kayeK2fe * LAPEQKEKVEM2 + kekK2fe];
      const xafanitapu = stih2Vem2 * 0o5/0o10 + paga.xafanitapu - kekK2fe * 0o5/0o10 + kayeK2fe * 0o3;
      const flak = ( 0o1 + kekK2fe / 0o2 ) / 0o14;
      if ( kekK2fe === 0o0 ) kef3ap2.scale.setScalar(0o1 - geqVem2 * 0o3/0o4);
      kef3ap2.rotation.set(0o1/0o10 + Math.sin(xafanitapu) * flak, 0o0, -kaye * ( ( kekK2fe === 0o0 ? 0o3/0o10 : 0o1/0o4 ) + Math.cos(xafanitapu * 0o3/0o4) * flak ));
    }
  }
}
