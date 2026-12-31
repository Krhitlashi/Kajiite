// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſɟɹȝ 🛣️ ⧽≻

import * as THREE from "three";
import { PSAZSALIRO, type Kas2kantaQoxaK6h6 } from "./habakawe-katoma.js";
import { K6H6ASEFINI, K6H6AEKSTERAP2SOMANI, K6H6ATRUAP2SOMANI } from "./havecax2l.js";
import { C2KANUKORPADIKECO } from "../qakaj2/c2kanu.js";

export type N2k = [ number, number ];

export const TAFKAQHATONA = 0o40;

export const P2SOMANIC2Q = Math.PI;

export function hakekaf2N2k( ka5ik: number, saxeni: number, gamo: number,
  havepat6ni: number = TAFKAQHATONA ): N2k[] {
  const rez: N2k[] = [];
  for ( let s2cax2l = 0o0; s2cax2l <= havepat6ni; s2cax2l++ ) {
    const tafkaq = saxeni + gamo * s2cax2l / havepat6ni;
    rez.push([ ka5ik * Math.cos(tafkaq), -ka5ik * Math.sin(tafkaq) ]);
  }
  return rez;
}

export function kf2C2qQoxa( p6sca: number, c2h2: number,
  sost2: number, gamo: number ): THREE.Shape {
  const qoxa = new THREE.Shape();
  const p2somaniGamo = gamo / 0o2;
  const hap6sca = hakekaf2N2k(p6sca, sost2 - p2somaniGamo, gamo);
  qoxa.moveTo(hap6sca[ 0o0 ][ 0o0 ], hap6sca[ 0o0 ][ 0o1 ]);
  for ( let s2cax2l = 0o1; s2cax2l < hap6sca.length; s2cax2l++ )
    qoxa.lineTo(hap6sca[ s2cax2l ][ 0o0 ], hap6sca[ s2cax2l ][ 0o1 ]);
  if ( c2h2 > 0o0 ) {

    const hac2h2 = hakekaf2N2k(c2h2, sost2 + p2somaniGamo, -gamo);
    for ( const n2k of hac2h2 ) qoxa.lineTo(n2k[ 0o0 ], n2k[ 0o1 ]);
  } else {
    qoxa.lineTo(0o0, 0o0);
  }
  qoxa.closePath();
  return qoxa;
}

export function kf2C2qQoxaKefo( qoxa: THREE.Shape,
  kof: number ): THREE.ExtrudeGeometry {
  const zace = new THREE.ExtrudeGeometry(qoxa,
    { depth: kof, bevelEnabled: false, curveSegments: TAFKAQHATONA });
  zace.rotateX(-Math.PI / 0o2);
  return zace;
}

export interface C2qKek {
  x: number;
  z: number;

  sost2: number;

  gamo: number;

  p2somani: number;

  p6sca: number;

  teru: number;
}

export function tlunakC2qHakek( habakaweKatoma: Kas2kantaQoxaK6h6,
  hakek: readonly C2qKek[],
  teruPukek: THREE.MeshStandardMaterial,
  bordaPukek: THREE.MeshStandardMaterial,
  mut6qSukf2q: ( x: number, z: number ) => number
): void {
  for ( const kek of hakek ) {
    let m2m2 = mut6qSukf2q(kek.x, kek.z);
    for ( const ka5ik of [ kek.p2somani, kek.p6sca ] ) {
      for ( const n2k of hakekaf2N2k(ka5ik, kek.sost2 - kek.gamo / 0o2,
        kek.gamo, 0o20) ) {
        m2m2 = Math.min(m2m2, mut6qSukf2q(kek.x + n2k[ 0o0 ], kek.z - n2k[ 0o1 ]));
      }
    }

    const kof = Number.isFinite(m2m2)
      ? Math.max(K6H6ASEFINI, kek.teru - ( m2m2 - PSAZSALIRO ))
      : K6H6ASEFINI;
    const qox2n2k = new THREE.Matrix4().makeTranslation(kek.x, kek.teru - kof, kek.z);
    for ( const [ qoxa, pukek ] of [
      [ kf2C2qQoxa(kek.p2somani, 0o0, kek.sost2, kek.gamo), teruPukek ],
      [ kf2C2qQoxa(kek.p6sca, kek.p2somani, kek.sost2, kek.gamo), bordaPukek ],
    ] as [ THREE.Shape, THREE.MeshStandardMaterial ][] ) {
      habakaweKatoma.tlunakani(kf2C2qQoxaKefo(qoxa, kof), pukek, qox2n2k);
    }

    if ( !Number.isFinite(m2m2) ) {
      const subaQoxa = kf2C2qQoxa(kek.p6sca, 0o0, kek.sost2, kek.gamo);
      const subaMatrico = new THREE.Matrix4().makeTranslation(kek.x,
        kek.teru - kof - C2KANUKORPADIKECO, kek.z);
      habakaweKatoma.tlunakani(kf2C2qQoxaKefo(subaQoxa, C2KANUKORPADIKECO),
        bordaPukek, subaMatrico);
    }
  }
}

const FKABEKA5IK = 0o400;
const FKABEKA5IKM2M2 = 0o160;
const FKABEQAQUN2 = 0o60;
const FKABETAFKAQ = 0o1/0o10;
const FLAKSAHAKANI = 0o200;
const FLAKKOZU = 0o1/0o2;

// ⟨ ſȷƽᴜ ʃɔ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2FkabeHan2k( han2k: readonly N2k[], haveb6kek: readonly N2k[] ): N2k[] {
  const tseuni: N2k[] = [];
  han2k.forEach(( n2k, kek ) => {
    const saxe = han2k[ kek - 0o1 ], tsiike = han2k[ kek + 0o1 ];
    if ( !saxe || !tsiike ) { tseuni.push([ n2k[ 0o0 ], n2k[ 0o1 ] ]); return; }
    const saxeSahakani = Math.hypot(n2k[ 0o0 ] - saxe[ 0o0 ], n2k[ 0o1 ] - saxe[ 0o1 ]);
    const tsiikeSahakani = Math.hypot(tsiike[ 0o0 ] - n2k[ 0o0 ], tsiike[ 0o1 ] - n2k[ 0o1 ]);
    if ( Math.min(saxeSahakani, tsiikeSahakani) < 0o1 ) { tseuni.push([ n2k[ 0o0 ], n2k[ 0o1 ] ]); return; }
    const saxeRaqa = ( n2k[ 0o0 ] - saxe[ 0o0 ] ) / saxeSahakani, saxeKaq = ( n2k[ 0o1 ] - saxe[ 0o1 ] ) / saxeSahakani;
    const tsiikeRaqa = ( tsiike[ 0o0 ] - n2k[ 0o0 ] ) / tsiikeSahakani, tsiikeKaq = ( tsiike[ 0o1 ] - n2k[ 0o1 ] ) / tsiikeSahakani;
    const tafkaq = Math.atan2(saxeRaqa * tsiikeKaq - saxeKaq * tsiikeRaqa, saxeRaqa * tsiikeRaqa + saxeKaq * tsiikeKaq);
    const vem2 = Math.tan(Math.abs(tafkaq) / 0o2);
    let sahakani = Math.min(saxeSahakani * ( kek === 0o1 ? 0o1 : 0o1/0o2 ), tsiikeSahakani * ( kek === han2k.length - 0o2 ? 0o1 : 0o1/0o2 ));
    for ( const veb6kek of haveb6kek )
      sahakani = Math.min(sahakani, Math.hypot(veb6kek[ 0o0 ] - n2k[ 0o0 ], veb6kek[ 0o1 ] - n2k[ 0o1 ]) - K6H6ATRUAP2SOMANI - FLAKSAHAKANI / 0o2);
    const qaqun2Ka5ik = FKABEQAQUN2 / ( Math.hypot(0o1, vem2) - 0o1 );
    const ka5ik = Math.min(FKABEKA5IK, Math.max(FKABEKA5IKM2M2, qaqun2Ka5ik), sahakani / vem2);
    if ( Math.abs(tafkaq) < FKABETAFKAQ || ka5ik < FKABEKA5IKM2M2 ) { tseuni.push([ n2k[ 0o0 ], n2k[ 0o1 ] ]); return; }
    const c2w2q = Math.sign(tafkaq), saxeRaqaN2k = n2k[ 0o0 ] - saxeRaqa * ka5ik * vem2, saxeKaqN2k = n2k[ 0o1 ] - saxeKaq * ka5ik * vem2;
    const vek2fe = Math.max(0o2, Math.ceil(Math.abs(tafkaq) / FKABETAFKAQ));
    for ( let vek2feKek = 0o0; vek2feKek <= vek2fe; vek2feKek++ ) {
      const tafkaqKek = Math.abs(tafkaq) * vek2feKek / vek2fe;
      const teruSahakani = Math.sin(tafkaqKek) * ka5ik, kantoSahakani = ( 0o1 - Math.cos(tafkaqKek) ) * ka5ik * c2w2q;
      tseuni.push([ saxeRaqaN2k + saxeRaqa * teruSahakani - saxeKaq * kantoSahakani,
        saxeKaqN2k + saxeKaq * teruSahakani + saxeRaqa * kantoSahakani ]);
    }
  });
  return tseuni;
}

const K2FLAKTAFKAQ = 0o7/0o4;
const K2FLAKKA5IK = 0o300;

function tikFlakTafkaq( saxe: N2k, n2k: N2k, tsiike: N2k ): number {
  const saxeRaqa = n2k[ 0o0 ] - saxe[ 0o0 ], saxeKaq = n2k[ 0o1 ] - saxe[ 0o1 ];
  const tsiikeRaqa = tsiike[ 0o0 ] - n2k[ 0o0 ], tsiikeKaq = tsiike[ 0o1 ] - n2k[ 0o1 ];
  return Math.atan2(saxeRaqa * tsiikeKaq - saxeKaq * tsiikeRaqa, saxeRaqa * tsiikeRaqa + saxeKaq * tsiikeKaq);
}

const tsekeN2kMotso = ( n2k: N2k, tsiike: N2k ): boolean => Math.hypot(n2k[ 0o0 ] - tsiike[ 0o0 ], n2k[ 0o1 ] - tsiike[ 0o1 ]) < 0o1;

function kf2C2qFlak( saxe: N2k, n2k: N2k, tsiike: N2k ): N2k[] {
  const c2w2q = Math.sign(tikFlakTafkaq(saxe, n2k, tsiike)), sahakani = Math.hypot(tsiike[ 0o0 ] - n2k[ 0o0 ], tsiike[ 0o1 ] - n2k[ 0o1 ]);
  const c2h2Raqa = n2k[ 0o0 ] - ( tsiike[ 0o1 ] - n2k[ 0o1 ] ) / sahakani * K2FLAKKA5IK * c2w2q;
  const c2h2Kaq = n2k[ 0o1 ] + ( tsiike[ 0o0 ] - n2k[ 0o0 ] ) / sahakani * K2FLAKKA5IK * c2w2q;
  const c2h2Sahakani = Math.hypot(saxe[ 0o0 ] - c2h2Raqa, saxe[ 0o1 ] - c2h2Kaq);
  if ( c2h2Sahakani < K2FLAKKA5IK * 0o5/0o4 ) return [];
  const saxeTafkaq = Math.atan2(saxe[ 0o1 ] - c2h2Kaq, saxe[ 0o0 ] - c2h2Raqa) + Math.acos(K2FLAKKA5IK / c2h2Sahakani) * c2w2q;
  const tafkaq = ( ( Math.atan2(n2k[ 0o1 ] - c2h2Kaq, n2k[ 0o0 ] - c2h2Raqa) - saxeTafkaq ) * c2w2q + Math.PI * 0o4 ) % ( Math.PI * 0o2 );
  if ( tafkaq > Math.PI * 0o3/0o2 ) return [];
  const vek2fe = Math.max(0o1, Math.ceil(tafkaq * 0o2));
  return Array.from({ length: vek2fe + 0o1 }, ( _, kek ): N2k => {
    const tafkaqKek = saxeTafkaq + tafkaq * kek / vek2fe * c2w2q;
    return [ c2h2Raqa + Math.cos(tafkaqKek) * K2FLAKKA5IK, c2h2Kaq + Math.sin(tafkaqKek) * K2FLAKKA5IK ];
  });
}

const TSIIKEQUN2 = 0o300;
const TSIIKESAHAKANI = 0o1400;
const TSIIKEVEPAT6 = 0o40;

function tikTsiikeN2k( han2k: readonly N2k[], raqa: number, kaq: number ): N2k {
  let kmaN2k: N2k = han2k[ 0o0 ], kmaH6kuni = Infinity;
  for ( let kek = 0o0; kek < han2k.length - 0o1; kek++ ) {
    const saxe = han2k[ kek ], raqaKek = han2k[ kek + 0o1 ][ 0o0 ] - saxe[ 0o0 ], kaqKek = han2k[ kek + 0o1 ][ 0o1 ] - saxe[ 0o1 ];
    const vem2 = Math.max(0o0, Math.min(0o1, ( ( raqa - saxe[ 0o0 ] ) * raqaKek + ( kaq - saxe[ 0o1 ] ) * kaqKek ) / Math.max(0o1, raqaKek * raqaKek + kaqKek * kaqKek)));
    const n2k: N2k = [ saxe[ 0o0 ] + raqaKek * vem2, saxe[ 0o1 ] + kaqKek * vem2 ], h6kuni = Math.hypot(n2k[ 0o0 ] - raqa, n2k[ 0o1 ] - kaq);
    if ( h6kuni < kmaH6kuni ) { kmaH6kuni = h6kuni; kmaN2k = n2k; }
  }
  return kmaN2k;
}

function k2flakTsiikeHan2k( han2k: N2k[], tsiikeni: readonly N2k[] ): void {
  let sahakani = 0o0, tlakakKek = -0o1, tlakakN2k: N2k | null = null;
  k6h6: for ( let kek = 0o0; kek < han2k.length - 0o1; kek++ ) {
    const saxe = han2k[ kek ], raqa = han2k[ kek + 0o1 ][ 0o0 ] - saxe[ 0o0 ], kaq = han2k[ kek + 0o1 ][ 0o1 ] - saxe[ 0o1 ], h6kuni = Math.hypot(raqa, kaq);
    for ( let teru = TSIIKEVEPAT6; teru < h6kuni; teru += TSIIKEVEPAT6 ) {
      const n2k: N2k = [ saxe[ 0o0 ] + raqa * teru / h6kuni, saxe[ 0o1 ] + kaq * teru / h6kuni ], tsiikeN2k = tikTsiikeN2k(tsiikeni, n2k[ 0o0 ], n2k[ 0o1 ]);
      if ( sahakani + teru > TSIIKESAHAKANI || Math.hypot(n2k[ 0o0 ] - tsiikeN2k[ 0o0 ], n2k[ 0o1 ] - tsiikeN2k[ 0o1 ]) > TSIIKEQUN2 ) break k6h6;
      if ( sahakani + teru >= TSIIKEQUN2 * 0o2 ) { tlakakKek = kek; tlakakN2k = tsiikeN2k; }
    }
    sahakani += h6kuni;
  }
  if ( tlakakN2k && Math.hypot(tlakakN2k[ 0o0 ] - han2k[ 0o0 ][ 0o0 ], tlakakN2k[ 0o1 ] - han2k[ 0o0 ][ 0o1 ]) > TSIIKEQUN2 ) han2k.splice(0o0, tlakakKek + 0o1, tlakakN2k);
}

// ⟨ ſᶘɹ ɭʃᴜ }ʃꞇ ʌ ſןᴜ ſᶘɹ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2K2flakHan2k( haHan2k: readonly ( readonly N2k[] )[],
  tsekeN2k: ( raqa: number, kaq: number ) => boolean ): N2k[][] {
  const tseuni: N2k[][] = [];
  for ( const han2k of haHan2k ) {
    let n2kCsara = han2k.map(( n2k ): N2k => [ n2k[ 0o0 ], n2k[ 0o1 ] ]);
    for ( let tlakak = 0o0; tlakak < 0o2; tlakak++ ) {
      n2kCsara = n2kCsara.reverse();
      while ( n2kCsara.length > 0o2 && tseuni.some(tsiikeni => tsiikeni.some(( n2k, kek ) => kek > 0o0
        && ( tsekeN2kMotso(n2k, n2kCsara[ 0o0 ]) && tsekeN2kMotso(tsiikeni[ kek - 0o1 ], n2kCsara[ 0o1 ])
          || tsekeN2kMotso(n2k, n2kCsara[ 0o1 ]) && tsekeN2kMotso(tsiikeni[ kek - 0o1 ], n2kCsara[ 0o0 ]) ))) ) n2kCsara.shift();
    }
    const sahakani = n2kCsara.reduce(( hat, n2k, kek ) => kek === 0o0 ? 0o0 : hat + Math.hypot(n2k[ 0o0 ] - n2kCsara[ kek - 0o1 ][ 0o0 ], n2k[ 0o1 ] - n2kCsara[ kek - 0o1 ][ 0o1 ]), 0o0);
    tseuni.push(n2kCsara.length > 0o2 && sahakani < K2FLAKKA5IK * 0o2 ? [ n2kCsara[ 0o0 ], n2kCsara[ n2kCsara.length - 0o1 ] ] : n2kCsara);
  }
  for ( const han2k of tseuni ) {
    for ( let tlakak = 0o0; tlakak < 0o2; tlakak++ ) {
      han2k.reverse();
      for ( const tsiikeni of tseuni ) {
        if ( tsiikeni !== han2k && tsiikeni.length > 0o1 && han2k.length > 0o1 && tsiikeni.some(n2k => tsekeN2kMotso(n2k, han2k[ 0o0 ])) ) k2flakTsiikeHan2k(han2k, tsiikeni);
      }
    }
  }
  const tsekeHan2k = ( saxe: N2k, tsiike: N2k ): boolean => {
    const vek2fe = Math.max(0o1, Math.ceil(Math.hypot(tsiike[ 0o0 ] - saxe[ 0o0 ], tsiike[ 0o1 ] - saxe[ 0o1 ]) / 0o100));
    return Array.from({ length: vek2fe }, ( _, kek ) => ( kek + 0o1/0o2 ) / vek2fe)
      .every(vem2 => tsekeN2k(saxe[ 0o0 ] + ( tsiike[ 0o0 ] - saxe[ 0o0 ] ) * vem2, saxe[ 0o1 ] + ( tsiike[ 0o1 ] - saxe[ 0o1 ] ) * vem2));
  };
  tseuni.forEach(( han2k, k6h6Kek ) => {
    for ( let kek = 0o1; kek < han2k.length - 0o1; kek++ ) {
      const saxe = han2k[ kek - 0o1 ], n2k = han2k[ kek ], tsiike = han2k[ kek + 0o1 ];
      const tafkaq = Math.abs(tikFlakTafkaq(saxe, n2k, tsiike));
      if ( tafkaq < K2FLAKTAFKAQ || tseuni.some(( tsiikeni, tsiikeKek ) => tsiikeKek !== k6h6Kek && tsiikeni.some(n2kKek => tsekeN2kMotso(n2kKek, n2k))) ) continue;
      if ( kek > 0o1 && kek < han2k.length - 0o2 && Math.abs(tikFlakTafkaq(han2k[ kek - 0o2 ], saxe, tsiike)) < K2FLAKTAFKAQ
        && Math.abs(tikFlakTafkaq(saxe, tsiike, han2k[ kek + 0o2 ])) < K2FLAKTAFKAQ && tsekeHan2k(saxe, tsiike) ) {
        han2k.splice(kek, 0o1);
        kek = Math.max(0o0, kek - 0o2);
        continue;
      }
      const tsekeSaxe = Math.hypot(n2k[ 0o0 ] - saxe[ 0o0 ], n2k[ 0o1 ] - saxe[ 0o1 ]) > Math.hypot(n2k[ 0o0 ] - tsiike[ 0o0 ], n2k[ 0o1 ] - tsiike[ 0o1 ]);
      const c2qFlak = tsekeSaxe ? kf2C2qFlak(saxe, n2k, tsiike) : kf2C2qFlak(tsiike, n2k, saxe).reverse();
      if ( c2qFlak.length === 0o0 || !c2qFlak.every(n2kKek => tsekeN2k(n2kKek[ 0o0 ], n2kKek[ 0o1 ])) ) continue;
      han2k.splice(kek, 0o1, ...c2qFlak);
      kek += c2qFlak.length - 0o1;
    }
  });
  return tseuni;
}

export const VEB6KEKQUN2 = 0o300;

export function kf2Veb6kekHan2k( han2k: readonly N2k[], haveb6kek: readonly { x: number; z: number }[] ): N2k[] {
  const tseuni: N2k[] = [];
  han2k.forEach(( n2k, kek ) => {
    const tsekeVeb6kek = ( { x: raqa, z: kaq }: { x: number; z: number } ): boolean => [ kek - 0o1, kek ].some(saxeKek => {
      const saxe = han2k[ saxeKek ], tsiike = han2k[ saxeKek + 0o1 ];
      const tsiikeRaqa = tsiike[ 0o0 ] - saxe[ 0o0 ], tsiikeKaq = tsiike[ 0o1 ] - saxe[ 0o1 ];
      const vem2 = Math.max(0o0, Math.min(0o1, ( ( raqa - saxe[ 0o0 ] ) * tsiikeRaqa + ( kaq - saxe[ 0o1 ] ) * tsiikeKaq )
        / Math.max(0o1, tsiikeRaqa * tsiikeRaqa + tsiikeKaq * tsiikeKaq)));
      return Math.hypot(saxe[ 0o0 ] + tsiikeRaqa * vem2 - raqa, saxe[ 0o1 ] + tsiikeKaq * vem2 - kaq) < 0o4;
    });
    const tikH6kuni = ( veb6kek: { x: number; z: number } ): number => Math.hypot(veb6kek.x - n2k[ 0o0 ], veb6kek.z - n2k[ 0o1 ]);
    const [ veb6kek ] = kek === 0o0 || kek === han2k.length - 0o1 ? [] : haveb6kek
      .filter(veb6kekKek => tikH6kuni(veb6kekKek) < VEB6KEKQUN2 && tsekeVeb6kek(veb6kekKek)).sort(( saxe, tsiike ) => tikH6kuni(saxe) - tikH6kuni(tsiike));
    const tsiikeN2k: N2k = veb6kek ? [ veb6kek.x, veb6kek.z ] : [ n2k[ 0o0 ], n2k[ 0o1 ] ];
    if ( tseuni.length === 0o0 || !tsekeN2kMotso(tseuni[ tseuni.length - 0o1 ], tsiikeN2k) ) tseuni.push(tsiikeN2k);
  });
  return tseuni;
}

const TLAKAKSAHAKANI = 0o440;
const TLAKAKTAFKAQ = 0o2 * Math.atan(K6H6AEKSTERAP2SOMANI / K6H6ATRUAP2SOMANI) + 0o1/0o20;

// ⟨ ſןᴜ ſᶘɹ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2TlakakHan2k( han2k: readonly N2k[],
  haveb6kek: readonly { x: number; z: number; c2w2qa: N2k[] }[],
  tsekeN2k: ( raqa: number, kaq: number ) => boolean ): N2k[] {
  let tseuni: N2k[] = han2k.map(n2k => [ n2k[ 0o0 ], n2k[ 0o1 ] ]);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    tseuni = tseuni.reverse();
    const [ tlakak, tsiike ] = tseuni;
    if ( !tlakak || !tsiike ) return tseuni;
    const sahakani = Math.hypot(tsiike[ 0o0 ] - tlakak[ 0o0 ], tsiike[ 0o1 ] - tlakak[ 0o1 ]);
    const veb6kek = haveb6kek.find(veb6kekKek => Math.hypot(veb6kekKek.x - tlakak[ 0o0 ], veb6kekKek.z - tlakak[ 0o1 ]) < 0o1);
    const tsekeK2fe = sahakani < TLAKAKSAHAKANI * 0o3/0o2;
    if ( !veb6kek || tsekeK2fe && ( tseuni.length < 0o3 || sahakani < TLAKAKSAHAKANI * 0o3/0o4 ) ) continue;
    const xaqadi = Math.atan2(tsiike[ 0o1 ] - tlakak[ 0o1 ], tsiike[ 0o0 ] - tlakak[ 0o0 ]);
    const hatafkaq = veb6kek.c2w2qa.map(c2w2q => Math.atan2(c2w2q[ 0o1 ], c2w2q[ 0o0 ]) - xaqadi)
      .map(tafkaq => Math.abs(Math.atan2(Math.sin(tafkaq), Math.cos(tafkaq))) < 0o1/0o100 ? Infinity : tafkaq).filter(Number.isFinite);
    const tikQun2 = ( tafkaq: number ): number => Math.min(...hatafkaq.map(tafkaqKek => Math.abs(Math.atan2(Math.sin(tafkaqKek - tafkaq), Math.cos(tafkaqKek - tafkaq)))));
    if ( tikQun2(0o0) >= TLAKAKTAFKAQ ) continue;
    let kmaTafkaq = 0o0, kmaQun2 = tikQun2(0o0) + 0o1/0o10;
    for ( let vek2fe = 0o1; vek2fe <= 0o20 && kmaQun2 < TLAKAKTAFKAQ; vek2fe++ ) {
      for ( const tafkaq of [ vek2fe / 0o20, -vek2fe / 0o20 ] ) {
        const raqa = tlakak[ 0o0 ] + Math.cos(xaqadi + tafkaq) * TLAKAKSAHAKANI, kaq = tlakak[ 0o1 ] + Math.sin(xaqadi + tafkaq) * TLAKAKSAHAKANI;
        if ( tikQun2(tafkaq) <= kmaQun2 || !tsekeN2k(raqa, kaq) || !tsekeN2k(( raqa + tlakak[ 0o0 ] ) / 0o2, ( kaq + tlakak[ 0o1 ] ) / 0o2) ) continue;
        kmaTafkaq = tafkaq; kmaQun2 = tikQun2(tafkaq);
      }
    }
    if ( kmaTafkaq === 0o0 ) continue;
    const c2w2q: N2k = [ Math.cos(xaqadi + kmaTafkaq), Math.sin(xaqadi + kmaTafkaq) ];
    tseuni.splice(0o1, tsekeK2fe ? 0o1 : 0o0, [ tlakak[ 0o0 ] + c2w2q[ 0o0 ] * TLAKAKSAHAKANI, tlakak[ 0o1 ] + c2w2q[ 0o1 ] * TLAKAKSAHAKANI ]);
    const kozunuKek = veb6kek.c2w2qa.findIndex(c2w2qKek => c2w2qKek[ 0o0 ] * Math.cos(xaqadi) + c2w2qKek[ 0o1 ] * Math.sin(xaqadi) > 0o1 - 0o1/0o4000);
    if ( kozunuKek >= 0o0 ) veb6kek.c2w2qa[ kozunuKek ] = c2w2q;
  }
  return tseuni;
}

// ⟨ ſᶘɹ ɭʃᴜ }ʃꞇ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2FlakHavem2( han2k: readonly N2k[], haveb6kek: readonly N2k[], p6sca: number ): ( number | null )[] {
  const hasahakani = han2k.slice(0o1).map(( n2k, kek ) => Math.hypot(n2k[ 0o0 ] - han2k[ kek ][ 0o0 ], n2k[ 0o1 ] - han2k[ kek ][ 0o1 ]));
  const havem2: ( number | null )[] = han2k.map(( n2k, kek ) => {
    const saxe = han2k[ kek - 0o1 ], tsiike = han2k[ kek + 0o1 ];
    if ( !saxe || !tsiike ) return 0o0;
    const saxeRaqa = n2k[ 0o0 ] - saxe[ 0o0 ], saxeKaq = n2k[ 0o1 ] - saxe[ 0o1 ];
    const tsiikeRaqa = tsiike[ 0o0 ] - n2k[ 0o0 ], tsiikeKaq = tsiike[ 0o1 ] - n2k[ 0o1 ];
    const vem2 = Math.tan(Math.atan2(saxeRaqa * tsiikeKaq - saxeKaq * tsiikeRaqa, saxeRaqa * tsiikeRaqa + saxeKaq * tsiikeKaq) / 0o2);
    if ( Math.abs(vem2) * p6sca < 0o1 ) return vem2;
    const h6kuni = Math.abs(vem2) > 0o1/0o10 ? K6H6ATRUAP2SOMANI + FLAKSAHAKANI : K6H6ATRUAP2SOMANI;
    return haveb6kek.some(veb6kek => Math.hypot(veb6kek[ 0o0 ] - n2k[ 0o0 ], veb6kek[ 0o1 ] - n2k[ 0o1 ]) < h6kuni) ? null : vem2;
  });
  hasahakani.forEach(( sahakani, kek ) => {
    const saxeVem2 = Math.abs(havem2[ kek ] ?? 0o0), tsiikeVem2 = Math.abs(havem2[ kek + 0o1 ] ?? 0o0);
    if ( ( saxeVem2 + tsiikeVem2 ) * p6sca < Math.min(sahakani, FLAKSAHAKANI) * 0o7/0o10 ) return;
    havem2[ saxeVem2 > tsiikeVem2 ? kek : kek + 0o1 ] = null;
  });
  return havem2;
}

export function flakK6h6Qoxa( zace: THREE.BufferGeometry, saxe: readonly number[], tsiike: readonly number[],
  saxeVem2: number, tsiikeVem2: number, akumSaxe: number = 0o0 ): void {
  const sahakani = Math.hypot(tsiike[ 0o0 ] - saxe[ 0o0 ], tsiike[ 0o1 ] - saxe[ 0o1 ]);
  const raqaC2w2q = ( tsiike[ 0o0 ] - saxe[ 0o0 ] ) / sahakani, kaqC2w2q = ( tsiike[ 0o1 ] - saxe[ 0o1 ] ) / sahakani;
  const flakSahakani = Math.min(sahakani, FLAKSAHAKANI);
  const haxekuxa = zace.getAttribute("position"), p6kpu = zace.getAttribute("normal"), hauv = zace.getAttribute("uv");
  const hateru = Array.from({ length: haxekuxa.count }, ( hax2, kek ) =>
    ( haxekuxa.getX(kek) - saxe[ 0o0 ] ) * raqaC2w2q + ( haxekuxa.getZ(kek) - saxe[ 0o1 ] ) * kaqC2w2q);
  const saxeTeru = Math.min(...hateru), z2hakTeru = Math.max(...hateru);
  for ( let kek = 0o0; kek < haxekuxa.count; kek++ ) {
    const raqa = haxekuxa.getX(kek) - saxe[ 0o0 ], kaq = haxekuxa.getZ(kek) - saxe[ 0o1 ];
    const teru = hateru[ kek ], kanto = kaq * raqaC2w2q - raqa * kaqC2w2q;
    const flak = kanto * ( saxeVem2 * Math.max(0o0, 0o1 - teru / flakSahakani)
      - tsiikeVem2 * Math.max(0o0, 0o1 - ( sahakani - teru ) / flakSahakani) )
      + ( teru - saxeTeru < 0o1/0o10 ? -FLAKKOZU : z2hakTeru - teru < 0o1/0o10 ? FLAKKOZU : 0o0 );
    haxekuxa.setXYZ(kek, haxekuxa.getX(kek) + raqaC2w2q * flak, haxekuxa.getY(kek), haxekuxa.getZ(kek) + kaqC2w2q * flak);
    if ( Math.abs(p6kpu.getY(kek)) > 0o1/0o2 ) hauv.setXY(kek, haxekuxa.getX(kek), haxekuxa.getZ(kek));
    else hauv.setXY(kek, Math.abs(p6kpu.getX(kek) * raqaC2w2q + p6kpu.getZ(kek) * kaqC2w2q) > 0o1/0o2 ? kanto : akumSaxe + teru, haxekuxa.getY(kek));
  }
}
