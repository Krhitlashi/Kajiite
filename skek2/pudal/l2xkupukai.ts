// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ƽw ſןw ſɭᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2HkoTanekQan2k } from "./qoxa-caceme.js";
import { kf2T2banuQoxa, kf2TokQoxa, type Kef3ap2, type S2karanu } from "./3ap2-qoxa.js";
import { kf2L2xKf2Caceme, kf2L2xSoq, kf2L2xSoqQoxa, kf2SoqN2k, kf2SoqX2pa, kf2X2paTafkaq, tlak2L2xSoq, X2PAVEM2 } from "./l2x-soq.js";
import { L2XKUPUKAIWEH2, tlak2S2cascana } from "./tanek-haweh2.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

const SOQ = kf2L2xSoq([
  [ 0o0, 0o0, 0o43/0o100 ], [ 0o244/0o10000, 0o56/0o1000, 0o424/0o1000 ], [ 0o63/0o1000, 0o137/0o1000, 0o37/0o100 ], [ 0o134/0o1000, 0o203/0o1000, 0o275/0o1000 ], [ 0o22/0o100, 0o23/0o100, 0o146/0o1000 ], [ 0o315/0o1000, 0o25/0o100, 0o0 ],
  [ 0o41/0o100, 0o255/0o1000, -0o141/0o1000 ], [ 0o46/0o100, 0o26/0o100, -0o244/0o1000 ], [ 0o53/0o100, 0o254/0o1000, -0o334/0o1000 ], [ 0o56/0o100, 0o24/0o100, -0o1/0o2 ], [ 0o61/0o100, 0o223/0o1000, -0o42/0o100 ], [ 0o63/0o100, 0o206/0o1000, -0o1/0o2 ],
  [ 0o65/0o100, 0o173/0o1000, -0o303/0o1000 ], [ 0o70/0o100, 0o146/0o1000, -0o146/0o1000 ], [ 0o75/0o100, 0o75/0o1000, 0o0 ], [ 0o1, 0o0, 0o51/0o1000 ],
], 0o55/0o100);

const HAKEF3AP2: Kef3ap2[] = [
  { n2k: [ 0o0, 0o0, 0o0 ] },
  { n2k: [ 0o0, 0o63/0o1000, 0o0 ], hat: 0o0 },
  { n2k: [ 0o0, -0o63/0o1000, 0o0 ], hat: 0o0 },
  { n2k: [ 0o0, -0o146/0o1000, 0o0 ], hat: 0o2 },
];

// ⟨ ſ̀ȷᴜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
function kf2S2karanu( n2k: THREE.Vector3 ): S2karanu[] {
  const { smoothstep } = THREE.MathUtils;
  const cepu = smoothstep(n2k.y, 0o0, 0o263/0o1000), psaz = smoothstep(-n2k.y, 0o0, 0o23/0o100), w6qa = smoothstep(-n2k.y, 0o115/0o1000, 0o46/0o100);
  return [ [ 0o0, 0o1 - cepu - psaz ], [ 0o1, cepu ], [ 0o2, psaz - w6qa ], [ 0o3, w6qa ] ];
}

// ⟨ ɭʃɔ ŋᷠɹ ʌ ֭ſɭᴜ ſɭɔƽ 📃 ⟩
function kf2Hatem2(): THREE.BufferGeometry[] {
  const kf2Tem2N2k = ( p6zukani: number, tafkaq: number ): THREE.Vector3 => {
    const n2k = kf2SoqN2k(SOQ, p6zukani, tafkaq);
    return n2k.set(n2k.x * 0o7/0o10, n2k.y - 0o122/0o10000, n2k.z * 0o7/0o10);
  };
  const kf2Qafej2 = ( n2kOxemani: THREE.Vector3[], ka5ik: number, tanekVem2: number ): THREE.BufferGeometry =>
    kf2HkoTanekQan2k(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n2kOxemani), tanekVem2, ka5ik, 0o4), 0o1, () => 0o3/0o2);
  const hakek: THREE.BufferGeometry[] = [];
  for ( let x2paK2fe = 0o0; x2paK2fe < X2PAVEM2; x2paK2fe++ ) {
    const tafkaq = kf2X2paTafkaq(x2paK2fe);
    hakek.push(kf2Qafej2(Array.from({ length: 0o11 }, ( _vem2, kekK2fe ) => kf2Tem2N2k(0o173/0o10000 + kekK2fe / 0o10 * 0o46/0o100, tafkaq)), 0o55/0o10000, 0o14));
    for ( const kaye of [ 0o1, -0o1 ] ) {
      for ( let kekK2fe = 0o0; kekK2fe < 0o4; kekK2fe++ ) {
        const saxeni = 0o146/0o1000 + kekK2fe * 0o7/0o100;
        hakek.push(kf2Qafej2([ 0o0, 0o1/0o2, 0o1 ].map(kufu =>
          kf2Tem2N2k(saxeni + kufu * 0o27/0o1000 + kufu * kufu * 0o146/0o10000, tafkaq + kaye * kufu * 0o1/0o4)), 0o41/0o10000, 0o3));
      }
    }
  }
  hakek.push(kf2TokQoxa([ [ 0o0, 0o315/0o10000, 0o0, 0o315/0o10000 ], [ 0o0, 0o146/0o1000, 0o0, 0o244/0o10000 ], [ 0o0, 0o27/0o100, 0o0, 0o173/0o10000 ], [ 0o0, 0o36/0o100, 0o0, 0o22/0o1000 ] ], 0o6, 0o10, 0o1, 0o2),
    kf2T2banuQoxa(0o0, 0o42/0o100, 0o0, 0o22/0o1000, 0o2));
  return hakek;
}

export function vepaqCaceme(): PudalCaceme {
  return {
    kf2Caceme: kf2L2xKf2Caceme({
      haweh2: L2XKUPUKAIWEH2, hakef3ap2: HAKEF3AP2, s2karanuRuva: kf2S2karanu,
      soq: kf2L2xSoqQoxa(SOQ, 0o74, 0o27/0o100, 0o244/0o1000), hatem2: kf2Hatem2(),
      has2cascana: Array.from({ length: X2PAVEM2 }, ( _vem2, x2paK2fe ) => kf2SoqX2pa(SOQ, x2paK2fe, 0o44/0o1000, 0o46/0o100, 0o32, 0o213/0o10000)).flat(),
    }),
    p6zukani: 0o100, teru: 0o60, pudal: "liixkupukai", seheniP6zuk: 0o3/0o10,
  };
}

// ⟨ j͐ʃɹ ı],ƽw ſןw ſɭᴜꞇ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export function tlak2Bera( paga: Paga, stih2Vem2: number ): void {
  const xafanitapu = stih2Vem2 * 0o1/0o2 + paga.xafanitapu;
  const [ , cepu, psaz, w6qa ] = paga.ha3ap2;
  cepu.rotation.x = Math.sin(xafanitapu) * 0o1/0o10;
  cepu.rotation.z = Math.cos(xafanitapu * 0o3/0o4) * 0o1/0o10;
  psaz.rotation.x = Math.sin(xafanitapu - 0o1) * 0o3/0o20;
  psaz.rotation.z = -Math.cos(xafanitapu * 0o3/0o4 - 0o1) * 0o3/0o20;
  w6qa.rotation.x = Math.sin(xafanitapu - 0o2) * 0o1/0o10;
  const geqVem2 = paga.geqVem2 ?? 0o0;
  const vesefi = Math.max(Math.max(0o0, Math.sin(xafanitapu * 0o1/0o2)) ** 0o2, geqVem2 * ( 0o3/0o2 + Math.sin(stih2Vem2 * 0o3/0o2 + paga.xafanitapu) / 0o2 ));
  cepu.rotation.x *= 0o1 - geqVem2 * 0o3/0o4;
  psaz.rotation.x *= 0o1 - geqVem2 * 0o3/0o4;
  w6qa.scale.set(0o37/0o40 + vesefi * 0o1/0o10, 0o1 - vesefi * 0o1/0o20, 0o17/0o20 + vesefi * 0o5/0o20);
  tlak2S2cascana(stih2Vem2);
  tlak2L2xSoq(paga, stih2Vem2, 0o3/0o400);
}
