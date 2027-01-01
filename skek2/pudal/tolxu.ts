// ≺⧼ ɭʃɜ j͐ʃᶗ‹w 🕷️ ⧽≻

import * as THREE from "three";
import { kf2H6kuniQoxa, kf2TsiiqH6kuni, xahaH6kuni, type H6kuniRuva } from "./h6kuni-qoxa.js";
import { kf2HkoTanek, kf2HkoTanekQan2k, kf2HkoTok } from "./qoxa-caceme.js";
import { kf2T2banuQoxa, kf2TamceS2karanu, kf2TokQoxa, vakox2q3ap2Kek, vepaq3ap2Hate, vepaq3ap2Kek, type Kef3ap2, type N2kKa5ik } from "./3ap2-qoxa.js";
import { kf2TanekPukek, kf2TanekTahaq, TOLXUWEH2 } from "./tanek-haweh2.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

export const TOLXUL6DA = 0o5/0o20;
const TAKAKVEM2 = 0o4, NASCEKEKVEM2 = 0o3, NASCEHAT = 0o3;
const HAKSOKO = [ 0o103/0o1000, 0o244/0o10000, -0o315/0o10000, -0o11/0o100 ], HATAFKAQ = [ 0o66/0o100, 0o23/0o100, -0o23/0o100, -0o66/0o100 ];
const FETU = 0o26/0o100, TLAPII = 0o26/0o100, PAT6 = 0o13/0o100;
const PAT6H6KUNI = [ 0o50/0o100, 0o52/0o100, 0o52/0o100, 0o50/0o100 ];
const VEPAT6SAHAKANI = 0o16/0o100;

interface Nasce {
  kaye: number;
  n2k: THREE.Vector3;
  tafkaq: number;
  xafanitapu: number;
  pat6: THREE.Vector3;
}

// ⟨ ֭ſɭᴜ }ʃᴜ j͑ʃᴜ̭ɔ 📃 ⟩
const HANASCE: Nasce[] = HAKSOKO.flatMap(( ksoko, takakK2fe ) => [ 0o1, -0o1 ].map(( kaye, kayeK2fe ) => {
  const n2k = new THREE.Vector3(kaye * 0o75/0o1000, 0o244/0o100000, ksoko);
  const tafkaq = kaye > 0o0 ? -HATAFKAQ[takakK2fe] : Math.PI + HATAFKAQ[takakK2fe];
  return { kaye, n2k, tafkaq, xafanitapu: ( ( takakK2fe * 0o1/0o4 + kayeK2fe * 0o1/0o2 ) % 0o1 ),
    pat6: new THREE.Vector3(n2k.x + Math.cos(tafkaq) * PAT6H6KUNI[takakK2fe], -TOLXUL6DA, n2k.z - Math.sin(tafkaq) * PAT6H6KUNI[takakK2fe]) };
}));

const HAKEF3AP2: Kef3ap2[] = [
  { n2k: [ 0o0, 0o0, 0o0 ] },
  { n2k: [ 0o0, 0o244/0o100000, 0o146/0o1000 ], hat: 0o0 },
  { n2k: [ 0o0, 0o122/0o10000, -0o141/0o1000 ], hat: 0o0 },
  ...HANASCE.flatMap(( { n2k, tafkaq }, nasceK2fe ): Kef3ap2[] => {
    const hat = NASCEHAT + nasceK2fe * NASCEKEKVEM2;
    return [ { n2k: [ n2k.x, n2k.y, n2k.z ], hat: 0o0, c2w2q: tafkaq }, { n2k: [ FETU, 0o0, 0o0 ], hat }, { n2k: [ TLAPII, 0o0, 0o0 ], hat: hat + 0o1 } ];
  }),
];

// ⟨ j͑ʃɜȝ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
const kf2S2lace: H6kuniRuva = kf2TsiiqH6kuni([
  [ 0o0, 0o0, 0o122/0o1000, 0o315/0o10000 ], [ 0o0, 0o0, 0o103/0o1000, 0o35/0o1000 ], [ 0o0, 0o0, 0o54/0o1000, 0o234/0o10000 ], [ 0o0, 0o0, 0o244/0o10000, 0o325/0o10000 ], [ 0o0, 0o0, -0o244/0o100000, 0o223/0o10000 ], [ 0o0, 0o0, -0o315/0o10000, 0o305/0o10000 ],
  [ 0o0, 0o0, -0o61/0o1000, 0o203/0o10000 ], [ 0o0, 0o0, -0o11/0o100, 0o244/0o10000 ], [ 0o0, 0o51/0o10000, -0o134/0o1000, 0o142/0o10000 ],
]);
const kf2Ct2k: H6kuniRuva = kf2TsiiqH6kuni([
  [ 0o0, 0o0, 0o141/0o1000, 0o163/0o10000 ], [ 0o0, -0o203/0o100000, 0o1/0o4, 0o213/0o10000 ], [ 0o0, -0o71/0o10000, 0o25/0o100, 0o35/0o1000 ], [ 0o0, -0o152/0o10000, 0o33/0o100, 0o315/0o10000 ], [ 0o0, -0o223/0o10000, 0o1/0o2, 0o152/0o10000 ],
]);
const HAKOX2Q = HAKSOKO.map(ksoko => kf2TsiiqH6kuni([ [ 0o122/0o10000, 0o0, ksoko * 0o75/0o100, 0o213/0o10000 ], [ 0o54/0o1000, 0o102/0o100000, ksoko * 0o77/0o100, 0o142/0o10000 ], [ 0o75/0o1000, 0o244/0o100000, ksoko, 0o173/0o10000 ] ]));
const kf2T2banuHat = kf2TsiiqH6kuni([ [ 0o0, 0o173/0o10000, 0o12/0o100, 0o223/0o10000 ], [ 0o0, 0o52/0o1000, 0o12/0o100, 0o122/0o10000 ] ]);
const kf2Nar2sa = kf2TsiiqH6kuni([ [ 0o0, 0o75/0o10000, -0o141/0o1000, 0o116/0o10000 ], [ 0o0, 0o37/0o1000, -0o1/0o4, 0o136/0o10000 ], [ 0o0, 0o56/0o1000, -0o222/0o1000, 0o75/0o10000 ] ]);

const kf2SoqH6kuni: H6kuniRuva = ( kanto, l6da, ksoko ) => {
  const tapuKanto = Math.abs(kanto);
  let h6kuni = kf2S2lace(tapuKanto, l6da, ksoko);
  for ( const kf2Kox2q of HAKOX2Q ) h6kuni = xahaH6kuni(h6kuni, kf2Kox2q(tapuKanto, l6da, ksoko), 0o22/0o1000);
  for ( const kf2Kek of [ kf2Ct2k, kf2T2banuHat, kf2Nar2sa ] ) h6kuni = xahaH6kuni(h6kuni, kf2Kek(tapuKanto, l6da, ksoko), 0o146/0o10000);
  return h6kuni;
};

// ⟨ j͑ʃɜȝ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function kf2SoqTanek( n2k: THREE.Vector3 ): number {
  const kanto = Math.abs(n2k.x);
  const kf2Ruva = ( pal6: number ): number => {
    const kf2Kek = ( kekKanto: number, l6da: number, ksoko: number, kantoSefini: number, ksokoSefini: number ): number =>
      0o1 - ( ( kanto - kekKanto ) / ( kantoSefini * pal6 ) ) ** 0o2 - ( ( n2k.y - l6da ) / ( 0o315/0o10000 * pal6 ) ) ** 0o2 - ( ( n2k.z - ksoko ) / ( ksokoSefini * pal6 ) ) ** 0o2;
    return Math.max(kf2Kek(0o0, 0o244/0o10000, 0o11/0o100, 0o315/0o10000, 0o223/0o10000), ...[ 0o244/0o10000, -0o315/0o10000, -0o11/0o100 ].map(ksoko => kf2Kek(0o0, 0o244/0o10000, ksoko, 0o27/0o1000, 0o223/0o10000)),
      ...HAKSOKO.map(ksoko => kf2Kek(0o63/0o1000, 0o146/0o10000, ksoko, 0o173/0o10000, 0o142/0o10000)), kf2Kek(0o173/0o10000, 0o122/0o10000, 0o275/0o1000, 0o223/0o10000, 0o7/0o100), kf2Kek(0o0, 0o56/0o1000, -0o1/0o4, 0o146/0o10000, 0o22/0o1000));
  };
  return kf2HkoTanek(kf2Ruva(0o1), kf2Ruva(0o5/0o10));
}

function kf2Soq(): THREE.BufferGeometry {
  const qoxa = kf2H6kuniQoxa(kf2SoqH6kuni, new THREE.Vector3(-0o13/0o100, -0o56/0o1000, -0o244/0o1000), new THREE.Vector3(0o13/0o100, 0o103/0o1000, 0o43/0o100), 0o55/0o10000);
  const haxekuxa = qoxa.getAttribute("position"), n2k = new THREE.Vector3();
  return vepaq3ap2Kek(kf2HkoTanekQan2k(qoxa, 0o0, n2kK2fe => kf2SoqTanek(n2k.fromBufferAttribute(haxekuxa, n2kK2fe))),
    kekN2k => {
      const ct2k = THREE.MathUtils.smoothstep(kekN2k.z, 0o13/0o100, 0o173/0o1000), nar2sa = THREE.MathUtils.smoothstep(-kekN2k.z, 0o13/0o100, 0o16/0o100);
      return [ [ 0o0, 0o1 - ct2k - nar2sa ], [ 0o1, ct2k ], [ 0o2, nar2sa ] ];
    });
}

// ⟨ }ʃᴜ j͑ʃᴜ̭ɔ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
const NASCEN2K: readonly [ kanto: number, ka5ik: number ][] = [
  [ -0o244/0o100000, 0o122/0o10000 ], [ 0o173/0o10000, 0o132/0o10000 ], [ 0o34/0o1000, 0o106/0o10000 ], [ 0o56/0o1000, 0o122/0o10000 ], [ 0o146/0o1000, 0o132/0o10000 ], [ 0o23/0o100, 0o112/0o10000 ], [ FETU, 0o126/0o10000 ],
  [ 0o303/0o1000, 0o102/0o10000 ], [ 0o1/0o2, 0o112/0o10000 ], [ 0o50/0o100, 0o65/0o10000 ], [ FETU + TLAPII, 0o102/0o10000 ], [ 0o56/0o100, 0o55/0o10000 ], [ 0o63/0o100, 0o55/0o10000 ], [ FETU + TLAPII + PAT6, 0o203/0o100000 ],
];
const NASCEKEK: readonly [ sost2: number, sahakani: number ][] = [ [ 0o27/0o1000, 0o27/0o1000 ], [ 0o156/0o1000, 0o66/0o1000 ], [ 0o41/0o100, 0o105/0o1000 ], [ 0o61/0o100, 0o44/0o1000 ] ];

function kf2Nasce( { n2k, tafkaq }: Nasce, nasceK2fe: number ): THREE.BufferGeometry {
  const puf2Vem2 = FETU + TLAPII + PAT6;
  const qoxa = kf2HkoTok(NASCEN2K.map(( [ kanto, ka5ik ] ) => new THREE.Vector4(kanto, 0o0, 0o0, ka5ik)), 0o54, 0o12, 0o1, ( takakTafkaq, p6zukani ) => {
    const kanto = p6zukani * puf2Vem2;
    const kf2Ruva = ( pal6: number ): number => Math.max(...NASCEKEK.map(( [ sost2, sahakani ] ) =>
      0o1 - Math.abs(( kanto - sost2 ) / ( sahakani * pal6 )) ** 0o3 - ( ( 0o1 - Math.abs(Math.cos(takakTafkaq)) ) / ( 0o72/0o100 * pal6 ) ) ** 0o2));
    return kf2HkoTanek(kf2Ruva(0o1), kf2Ruva(0o13/0o20));
  });
  const hat = NASCEHAT + nasceK2fe * NASCEKEKVEM2;
  return vepaq3ap2Kek(qoxa, kekN2k => kf2TamceS2karanu(kekN2k.x, [ 0o0, FETU, FETU + TLAPII ], 0o173/0o10000, [ hat, hat + 0o1, hat + 0o2 ]))
    .rotateY(tafkaq).translate(n2k.x, n2k.y, n2k.z);
}

// ⟨ j͑ʃɜȝ ʌ ֭ſɭᴜ ſɭɔƽ 📃 ⟩
function kf2Hakek(): THREE.BufferGeometry[] {
  const hakek: THREE.BufferGeometry[] = [];
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const kf2Kaye = ( n2kOxemani: N2kKa5ik[] ): N2kKa5ik[] => n2kOxemani.map(( [ kanto, l6da, ksoko, ka5ik ] ) => [ kanto * kaye, l6da, ksoko, ka5ik ]);
    hakek.push(vepaq3ap2Kek(kf2TokQoxa(kf2Kaye([ [ 0o152/0o10000, 0o61/0o10000, 0o13/0o100, 0o61/0o10000 ], [ 0o44/0o1000, 0o244/0o10000, 0o173/0o1000, 0o51/0o10000 ], [ 0o63/0o1000, 0o315/0o10000, 0o25/0o100, 0o45/0o10000 ],
      [ 0o63/0o1000, 0o51/0o10000, 0o334/0o1000, 0o41/0o10000 ], [ 0o54/0o1000, -0o27/0o1000, 0o37/0o100, 0o305/0o100000 ] ]), 0o22, 0o6, 0o1, 0o1), () => [ [ 0o1, 0o1 ] ]));
    hakek.push(vepaq3ap2Kek(kf2TokQoxa(kf2Kaye([ [ 0o152/0o10000, -0o142/0o10000, 0o115/0o1000, 0o51/0o10000 ], [ 0o27/0o1000, -0o56/0o1000, 0o134/0o1000, 0o45/0o10000 ], [ 0o244/0o10000, -0o75/0o1000, 0o1/0o4, 0o41/0o10000 ],
      [ 0o173/0o10000, -0o56/0o1000, 0o23/0o100, 0o35/0o10000 ], [ 0o152/0o10000, -0o46/0o1000, 0o212/0o1000, 0o244/0o100000 ] ]), 0o22, 0o6, 0o1, 0o1), () => [ [ 0o1, 0o1 ] ]));
    for ( const ksoko of [ 0o126/0o1000, 0o11/0o100 ] ) {
      hakek.push(vepaq3ap2Kek(kf2T2banuQoxa(kaye * 0o71/0o10000, 0o56/0o1000, ksoko, 0o37/0o10000, 0o3), () => [ [ 0o0, 0o1 ] ]));
    }
  }
  return hakek;
}

export function vepaqTolxuCaceme(): PudalCaceme {
  const qoxa = vakox2q3ap2Kek([ kf2Soq(), ...HANASCE.map(kf2Nasce), ...kf2Hakek() ]);
  const hakek = [ { qoxa, pukek: kf2TanekPukek(kf2TanekTahaq(TOLXUWEH2)) } ];
  return {
    kf2Caceme: () => {
      const caceme = vepaq3ap2Hate(HAKEF3AP2, hakek);
      k2reiHanasce(caceme.ha3ap2, 0o0, 0o0, 0o0, 0o0);
      return caceme;
    },
    p6zukani: 0o100, teru: 0o63/0o10, pudal: "tolxu", seheniP6zuk: 0o3/0o10, l6dax6misaiP6zuk: 0o1/0o2,
  };
}

// ⟨ }ʃᴜ j͑ʃᴜ̭ɔ ʌ ſȷͷ̗ᴜƽ 📃 ⟩
const PAT6N2K = new THREE.Vector3(), KUFUN2K = new THREE.Vector3(), S2LACE = new THREE.Matrix4();

function k2reiNasce( ha3ap2: THREE.Bone[], nasceK2fe: number, pat6: THREE.Vector3 ): void {
  const { n2k } = HANASCE[nasceK2fe], hat = NASCEHAT + nasceK2fe * NASCEKEKVEM2;
  const [ fetu, tlapii, kuko1u ] = ha3ap2.slice(hat, hat + NASCEKEKVEM2);
  const kanto = pat6.x - n2k.x, ksoko = pat6.z - n2k.z;
  const pat6Flak = -0o3/0o10, kef = FETU, p2sadiKef = Math.hypot(TLAPII + PAT6 * Math.cos(pat6Flak), PAT6 * Math.sin(pat6Flak));
  const p2sadiTafkaq = Math.atan2(PAT6 * Math.sin(pat6Flak), TLAPII + PAT6 * Math.cos(pat6Flak));
  const h6kuni = Math.hypot(kanto, ksoko), l6da = pat6.y - n2k.y;
  const sahakani = THREE.MathUtils.clamp(Math.hypot(h6kuni, l6da), Math.abs(kef - p2sadiKef) + 0o1/0o100, kef + p2sadiKef - 0o1/0o100);
  const fetuTafkaq = Math.acos(( kef ** 0o2 + sahakani ** 0o2 - p2sadiKef ** 0o2 ) / ( 0o2 * kef * sahakani ));
  const tafanitamcesai = Math.acos(( kef ** 0o2 + p2sadiKef ** 0o2 - sahakani ** 0o2 ) / ( 0o2 * kef * p2sadiKef ));
  fetu.rotation.set(0o0, Math.atan2(-ksoko, kanto), Math.atan2(l6da, h6kuni) + fetuTafkaq);
  tlapii.rotation.z = tafanitamcesai - Math.PI - p2sadiTafkaq;
  kuko1u.rotation.z = pat6Flak;
}

// ⟨ ſɭᴜ ɭʃᴜ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
function k2reiHanasce( ha3ap2: THREE.Bone[], vepat6: number, kataVem2: number, b6Vem2: number, stih2Vem2: number ): void {
  const s2lace = ha3ap2[0o0];
  s2lace.position.set(Math.sin(vepat6 * Math.PI * 0o2) * 0o63/0o10000 * kataVem2, Math.sin(vepat6 * Math.PI * 0o4) * 0o63/0o10000 * kataVem2 + Math.sin(stih2Vem2 * 0o3/0o4) * 0o63/0o10000, 0o0);
  s2lace.rotation.set(Math.sin(stih2Vem2 * 0o1/0o2) * 0o1/0o40, Math.sin(vepat6 * Math.PI * 0o2) * 0o1/0o20 * kataVem2, Math.cos(vepat6 * Math.PI * 0o2) * 0o1/0o40 * kataVem2);
  s2lace.updateMatrix();
  S2LACE.copy(s2lace.matrix).invert();
  for ( const [ nasceK2fe, { pat6, xafanitapu } ] of HANASCE.entries() ) {
    const kek = THREE.MathUtils.euclideanModulo(vepat6 + xafanitapu, 0o1), kozuKek = 0o55/0o100;
    const qixa = kek < kozuKek ? 0o0 : ( kek - kozuKek ) / ( 0o1 - kozuKek );
    const kaq = kek < kozuKek ? 0o1/0o2 - kek / kozuKek : -Math.cos(qixa * Math.PI) / 0o2;
    KUFUN2K.set(b6Vem2 * pat6.z, 0o0, kataVem2 - b6Vem2 * pat6.x).multiplyScalar(VEPAT6SAHAKANI * kaq);
    PAT6N2K.copy(pat6).add(KUFUN2K);
    PAT6N2K.y += Math.sin(qixa * Math.PI) * 0o7/0o100 * Math.min(0o1, Math.max(kataVem2, Math.abs(b6Vem2)));
    k2reiNasce(ha3ap2, nasceK2fe, PAT6N2K.applyMatrix4(S2LACE));
  }
}

const TOLXUVEPAT6 = new WeakMap<THREE.Object3D, { vepat6: number }>();

export function tlak2Tolxu( paga: Paga, stih2Vem2: number, stih2: number ): void {
  const tolxu = TOLXUVEPAT6.get(paga.hate2) ?? { vepat6: paga.xafanitapu };
  TOLXUVEPAT6.set(paga.hate2, tolxu);
  if ( paga.k6taVem2 > 0o1/0o100 && ( paga.seheniKanto !== 0o0 || paga.seheniKsoko !== 0o0 ) ) {
    const c2w2qH6kuni = Math.atan2(paga.seheniKanto, paga.seheniKsoko) - paga.c2w2q;
    const b6Kozui = Math.atan2(Math.sin(c2w2qH6kuni), Math.cos(c2w2qH6kuni));
    const b6 = b6Kozui * Math.min(0o1, stih2);
    paga.c2w2q += b6;
    paga.b6 = b6 / stih2;
  } else {
    paga.b6 = 0o0;
  }
  const kataSeheni = Math.max(paga.k6taVem2, Math.abs(paga.b6) * 0o1/0o2);
  tolxu.vepat6 = ( tolxu.vepat6 + kataSeheni * stih2 / ( VEPAT6SAHAKANI / ( 0o55/0o100 ) ) ) % 0o1;
  const kataVem2 = Math.min(0o1, kataSeheni * 0o20);
  const kf2Vem2 = ( vem2: number ): number => kataSeheni > 0o0 ? vem2 / kataSeheni * kataVem2 : 0o0;
  paga.hate2.rotation.set(0o0, paga.c2w2q, 0o0);
  k2reiHanasce(paga.ha3ap2, tolxu.vepat6, kf2Vem2(paga.k6taVem2), kf2Vem2(paga.b6), stih2Vem2 + paga.xafanitapu);
  const ct2kXafanitapu = stih2Vem2 * 0o1/0o2 + paga.xafanitapu * 0o2;
  const geqVem2 = paga.geqVem2 ?? 0o0;
  paga.ha3ap2[0o1].rotation.set(0o1/0o20 + Math.sin(ct2kXafanitapu) * 0o1/0o10 + geqVem2 * ( 0o3/0o20 + Math.sin(stih2Vem2 * 0o3/0o2) / 0o10 ), Math.sin(ct2kXafanitapu * 0o3/0o4) * 0o1/0o10, 0o0);
  paga.ha3ap2[0o2].rotation.x = Math.sin(ct2kXafanitapu * 0o5/0o4) * 0o1/0o10;
}
