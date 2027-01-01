// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ᴜ̭ᴜ ı],ͷ̗ɔ ſȷᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2H6kuniQoxa, kf2TsiiqH6kuni, kf2XahaTsiiq, xahaH6kuni } from "./h6kuni-qoxa.js";
import { kf2HkoTanek, kf2HkoTanekQan2k } from "./qoxa-caceme.js";
import { kf2T2banuQoxa, kf2TokQoxa, type Kef3ap2, type N2kKa5ik, type S2karanu } from "./3ap2-qoxa.js";
import { kf2L2xKf2Caceme, kf2S2cascanaKek, kf2X2paH6kuni, kf2X2paTafkaq, tlak2L2xSoq, X2PAVEM2, type S2cascanaN2k } from "./l2x-soq.js";
import { L2XCAXLEFAIWEH2, tlak2S2cascana } from "./tanek-haweh2.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

const HAKEF3AP2: Kef3ap2[] = [
  { n2k: [ 0o0, 0o0, 0o0 ] },
  { n2k: [ 0o23/0o100, 0o122/0o10000, 0o0 ], hat: 0o0 },
  { n2k: [ -0o23/0o100, 0o122/0o10000, 0o0 ], hat: 0o0 },
  { n2k: [ 0o75/0o1000, -0o173/0o1000, 0o63/0o1000 ], hat: 0o0 },
  { n2k: [ -0o75/0o1000, -0o173/0o1000, 0o63/0o1000 ], hat: 0o0 },
  { n2k: [ 0o75/0o1000, -0o173/0o1000, -0o63/0o1000 ], hat: 0o0 },
  { n2k: [ -0o75/0o1000, -0o173/0o1000, -0o63/0o1000 ], hat: 0o0 },
];

// ⟨ j͑ʃɜȝ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
const kf2W6paH6kuni = kf2TsiiqH6kuni(kf2XahaTsiiq([
  [ 0o0, 0o33/0o100, 0o0, 0o13/0o100 ], [ 0o0, 0o205/0o1000, 0o0, 0o203/0o1000 ], [ 0o0, 0o315/0o10000, 0o0, 0o22/0o100 ], [ 0o0, -0o122/0o1000, 0o0, 0o146/0o1000 ], [ 0o0, -0o23/0o100, 0o0, 0o7/0o100 ],
], 0o3));

function kf2L6ksabosaiH6kuni( kanto: number, l6da: number, ksoko: number ): number {
  const l6daSost2 = l6da + 0o146/0o1000;
  const ka5ikH6kuni = Math.hypot(kanto / ( 0o424/0o1000 ), l6daSost2 / ( 0o354/0o1000 ), ksoko / ( 0o27/0o100 ));
  const hagaVem2 = Math.hypot(kanto / ( 0o424/0o1000 ) ** 0o2, l6daSost2 / ( 0o354/0o1000 ) ** 0o2, ksoko / ( 0o27/0o100 ) ** 0o2);
  const tanekH6kuni = Math.abs(ka5ikH6kuni * ( ka5ikH6kuni - 0o1 ) / Math.max(hagaVem2, 0o1/0o100)) - 0o203/0o10000;
  const kantoH6kuni = 0o13/0o100 - Math.abs(kanto) + Math.cos(ksoko * 0o11) * 0o63/0o10000;
  return -xahaH6kuni(-tanekH6kuni, -kantoH6kuni, 0o37/0o1000);
}

function kf2SoqH6kuni( kanto: number, l6da: number, ksoko: number ): number {
  return xahaH6kuni(kf2W6paH6kuni(kanto, l6da, ksoko * 0o11/0o10), kf2L6ksabosaiH6kuni(kanto, l6da, ksoko), 0o122/0o1000);
}

// ⟨ ſ̀ȷᴜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
function kf2S2karanu( n2k: THREE.Vector3 ): S2karanu[] {
  const { smoothstep } = THREE.MathUtils;
  const kanto = Math.abs(n2k.x), psaz = smoothstep(-n2k.y, -0o75/0o1000, 0o23/0o100);
  const kaye = n2k.x < 0o0 ? 0o2 : 0o1;
  const l6ksabosai = psaz * smoothstep(kanto, 0o146/0o1000, 0o26/0o100);
  return [ [ 0o0, 0o1 - l6ksabosai ], [ kaye, l6ksabosai ] ];
}

// ⟨ j͑ʃɜȝ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function kf2SoqTanek( n2k: THREE.Vector3 ): number {
  const tapu = kf2X2paH6kuni(Math.atan2(n2k.z * 0o5/0o4, n2k.x));
  const cepu = 0o1 - ( tapu / ( 0o3/0o4 ) ) ** 0o2 - ( ( n2k.y - 0o146/0o1000 ) / ( 0o26/0o100 ) ) ** 0o4;
  const l6daSost2 = ( n2k.y + 0o212/0o1000 ) / ( 0o23/0o100 ), ksokoSost2 = n2k.z / ( 0o212/0o1000 );
  const l6ksabosai = Math.abs(n2k.x) > 0o146/0o1000 ? 0o1 - l6daSost2 ** 0o4 - ksokoSost2 ** 0o2 : -0o1;
  const cepuTem2 = 0o1 - ( tapu / ( 0o35/0o100 ) ) ** 0o2 - ( ( n2k.y - 0o146/0o1000 ) / ( 0o173/0o1000 ) ) ** 0o4;
  const l6ksabosaiTem2 = Math.abs(n2k.x) > 0o146/0o1000 ? 0o1 - ( l6daSost2 / ( 0o3/0o4 ) ) ** 0o4 - ( ksokoSost2 / ( 0o46/0o100 ) ) ** 0o2 : -0o1;
  return kf2HkoTanek(Math.max(cepu, l6ksabosai), Math.max(cepuTem2, l6ksabosaiTem2));
}

function kf2Soq(): THREE.BufferGeometry {
  const qoxa = kf2H6kuniQoxa(kf2SoqH6kuni, new THREE.Vector3(-0o54/0o100, -0o62/0o100, -0o1/0o2), new THREE.Vector3(0o54/0o100, 0o54/0o100, 0o1/0o2), 0o163/0o10000);
  const haxekuxa = qoxa.getAttribute("position"), n2k = new THREE.Vector3();
  return kf2HkoTanekQan2k(qoxa, 0o0, n2kK2fe => kf2SoqTanek(n2k.fromBufferAttribute(haxekuxa, n2kK2fe)));
}

// ⟨ j͑ʃɹ ſɟᴜ j͑ʃᴜ̭ᴜ }ʃᴜ ʌ }ʃɹƽ 📃 ⟩
function kf2S2cascanaN2kOxemani( tafkaq: number, saxeni: number, tlakak: number, kekVem2: number ): S2cascanaN2k[] {
  const vepat6ni = 0o1/0o200;
  const n2kOxemani = Array.from({ length: kekVem2 + 0o2 }, ( _vem2, kekK2fe ) => {
    const kef = THREE.MathUtils.lerp(saxeni, tlakak, ( kekK2fe - 0o1 ) / ( kekVem2 - 0o1 ));
    const c2w2q = new THREE.Vector3(Math.cos(tafkaq) * Math.sin(kef), Math.cos(kef), Math.sin(tafkaq) * Math.sin(kef));
    let h6kuni = 0o5/0o4;
    for ( let vepat6K2fe = 0o0; vepat6K2fe < 0o60; vepat6K2fe++ ) {
      h6kuni -= kf2SoqH6kuni(c2w2q.x * h6kuni, c2w2q.y * h6kuni, c2w2q.z * h6kuni) * 0o3/0o4;
    }
    return c2w2q.multiplyScalar(h6kuni);
  });
  return n2kOxemani.slice(0o1, -0o1).map(( n2k, kekK2fe ) => {
    const c2w2q = n2kOxemani[kekK2fe + 0o2].clone().sub(n2kOxemani[kekK2fe]).normalize();
    const kf2Haga = ( kanto: number, l6da: number, ksoko: number ): number =>
      kf2SoqH6kuni(n2k.x + kanto, n2k.y + l6da, n2k.z + ksoko) - kf2SoqH6kuni(n2k.x - kanto, n2k.y - l6da, n2k.z - ksoko);
    const haneberek = new THREE.Vector3(kf2Haga(vepat6ni, 0o0, 0o0), kf2Haga(0o0, vepat6ni, 0o0), kf2Haga(0o0, 0o0, vepat6ni)).normalize();
    c2w2q.addScaledVector(haneberek, -c2w2q.dot(haneberek)).normalize();
    return { n2k, haneberek, c2w2q };
  });
}

function kf2Has2cascana(): THREE.BufferGeometry[] {
  return Array.from({ length: X2PAVEM2 }, ( _vem2, x2paK2fe ) => {
    const tafkaq = kf2X2paTafkaq(x2paK2fe), cahakani = Math.abs(Math.cos(tafkaq)) > 0o55/0o100;
    const x2paTafkaq = Math.atan2(Math.sin(tafkaq) * 0o63/0o100, Math.cos(tafkaq));
    const kekVem2 = cahakani ? 0o32 : 0o20;
    return kf2S2cascanaN2kOxemani(x2paTafkaq, 0o146/0o1000, cahakani ? 0o175/0o100 : 0o132/0o100, kekVem2).map(( s2cascanaN2k, kekK2fe ) => {
      const kek = kekK2fe / ( kekVem2 - 0o1 );
      return kf2S2cascanaKek(s2cascanaN2k, 0o213/0o10000 * ( 0o1/0o2 + Math.sin(kek * Math.PI) / 0o2 ), 0o1/0o132, kek * kekVem2 / 0o22);
    });
  }).flat();
}

// ⟨ ɭʃɔ ŋᷠɹ ʌ ֭ſɭᴜ ſɭɔƽ 📃 ⟩
function kf2Hatem2(): THREE.BufferGeometry[] {
  const hakek = [
    kf2TokQoxa([ [ 0o0, -0o26/0o100, 0o0, 0o315/0o10000 ], [ 0o0, -0o146/0o1000, 0o0, 0o244/0o10000 ], [ 0o0, 0o0, 0o0, 0o34/0o1000 ], [ 0o0, 0o146/0o1000, 0o0, 0o27/0o1000 ], [ 0o0, 0o315/0o1000, 0o0, 0o122/0o10000 ], [ 0o0, 0o41/0o100, 0o0, 0o132/0o10000 ] ], 0o14, 0o10, 0o1, 0o2),
    kf2T2banuQoxa(0o0, 0o45/0o100, 0o0, 0o213/0o10000, 0o2),
  ];
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const kf2Kaye = ( n2kOxemani: N2kKa5ik[] ): N2kKa5ik[] =>
      n2kOxemani.map(( [ kanto, l6da, ksoko, ka5ik ] ) => [ kanto * kaye, l6da, ksoko, ka5ik ]);
    hakek.push(kf2TokQoxa(kf2Kaye([ [ 0o173/0o10000, 0o315/0o10000, 0o0, 0o112/0o10000 ], [ 0o75/0o1000, 0o63/0o1000, 0o0, 0o122/0o10000 ], [ 0o141/0o1000, 0o37/0o1000, 0o0, 0o122/0o10000 ], [ 0o146/0o1000, -0o37/0o1000, 0o0, 0o142/0o10000 ] ]), 0o10, 0o6, 0o1, 0o1));
    for ( const ksokoKaye of [ 0o1, -0o1 ] ) {
      const hakox2q: N2kKa5ik[] = [ [ 0o44/0o1000, -0o134/0o1000, 0o44/0o1000, 0o112/0o10000 ], [ 0o103/0o1000, -0o173/0o1000, 0o63/0o1000, 0o152/0o10000 ], [ 0o141/0o1000, -0o27/0o100, 0o7/0o100, 0o163/0o10000 ],
        [ 0o146/0o1000, -0o1/0o2, 0o56/0o1000, 0o152/0o10000 ], [ 0o115/0o1000, -0o45/0o100, 0o315/0o10000, 0o132/0o10000 ], [ 0o56/0o1000, -0o43/0o100, 0o173/0o10000, 0o102/0o10000 ], [ 0o56/0o1000, -0o37/0o100, 0o173/0o10000, 0o51/0o10000 ] ];
      hakek.push(kf2TokQoxa(kf2Kaye(hakox2q.map(( [ kanto, l6da, ksoko, ka5ik ] ) => [ kanto, l6da, ksoko * ksokoKaye, ka5ik ])), 0o24, 0o6, 0o1, 0o1));
    }
  }
  return hakek;
}

// ⟨ j͐ʃᴜ ſןɔȝ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
function kf2Tem2S2karanu( n2k: THREE.Vector3 ): S2karanu[] {
  if ( Math.abs(n2k.z) < 0o1/0o100 && Math.abs(n2k.x) < 0o1/0o20 || n2k.y > -0o134/0o1000 ) return [ [ 0o0, 0o1 ] ];
  const lukfenu = THREE.MathUtils.smoothstep(-n2k.y, 0o134/0o1000, 0o23/0o100);
  return [ [ 0o0, 0o1 - lukfenu ], [ 0o3 + ( n2k.x < 0o0 ? 0o1 : 0o0 ) + ( n2k.z < 0o0 ? 0o2 : 0o0 ), lukfenu ] ];
}

export function vepaqCaceme(): PudalCaceme {
  return {
    kf2Caceme: kf2L2xKf2Caceme({
      haweh2: L2XCAXLEFAIWEH2, hakef3ap2: HAKEF3AP2, s2karanuRuva: kf2S2karanu, tem2S2karanuRuva: kf2Tem2S2karanu,
      soq: kf2Soq(), hatem2: kf2Hatem2(), has2cascana: kf2Has2cascana(),
    }),
    p6zukani: 0o100, teru: 0o63, pudal: "liixcaxlefai", seheniP6zuk: 0o3/0o10,
  };
}

// ⟨ j͐ʃɹ ı],ᴜ̭ᴜ ı],ͷ̗ɔ ſȷᴜꞇ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export function tlak2Mnemiopsa( paga: Paga, stih2Vem2: number ): void {
  const xafanitapu = stih2Vem2 * 0o3/0o4 + paga.xafanitapu, geqVem2 = paga.geqVem2 ?? 0o0;
  for ( const [ kekK2fe, kaye ] of [ 0o1, -0o1 ].entries() ) {
    const l6ksabosai = paga.ha3ap2[0o1 + kekK2fe];
    l6ksabosai.rotation.z = kaye * ( 0o1/0o20 + Math.sin(xafanitapu) * 0o3/0o20 + geqVem2 * ( Math.sin(stih2Vem2 * 0o3/0o2 + paga.xafanitapu) * 0o3/0o20 + 0o1/0o20 ) );
    l6ksabosai.rotation.y = Math.sin(xafanitapu * 0o1/0o2 + 0o1) * 0o1/0o20;
  }
  for ( let lukfenuK2fe = 0o0; lukfenuK2fe < 0o4; lukfenuK2fe++ ) {
    const lukfenu = paga.ha3ap2[0o3 + lukfenuK2fe], lukfenuXafanitapu = stih2Vem2 * 0o2 + paga.xafanitapu + lukfenuK2fe * 0o3/0o2;
    lukfenu.rotation.x = Math.sin(lukfenuXafanitapu) * ( 0o3/0o20 + geqVem2 * 0o3/0o20 );
    lukfenu.rotation.z = Math.cos(lukfenuXafanitapu) * 0o1/0o10;
  }
  tlak2S2cascana(stih2Vem2);
  tlak2L2xSoq(paga, stih2Vem2, 0o3/0o400);
}
