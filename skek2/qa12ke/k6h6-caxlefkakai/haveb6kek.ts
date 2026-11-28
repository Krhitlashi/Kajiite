// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ j͑ʃ'ɔ ʃэ ſɭɔƽ 🛣️ ⧽≻

import type { K6h6N2k, K6h6CaxlefkakaiQakaj2, K6h6CaxlefkakaiVeb6kek, K6h6CaxlefkakaiK6h6 } from "./hahunaq.js";
import { TOLERANCO } from "./hahunaq.js";
import { K6H6ADIORITAP2SOMANI } from "../hak6h6/havecax2l.js";
import { k6h6Veb6kekaP2somani, k6h6Phaka, k6h6TeruP2somani } from "./qoxa-kef7.js";
import { qakaj2LandaS2nasce } from "./hakox2q-k6h6.js";

function s2saboPor( c2w2qa: K6h6N2k[] ): number {
  if ( !c2w2qa.length ) return 0o0;
  const hatafkaq: number[] = [];
  for ( const d of c2w2qa ) hatafkaq.push( Math.atan2( d[0o1], d[0o0] ), Math.atan2( d[0o1], d[0o0] ) + Math.PI / 0o2 );
  const vek2feToleranco = 0o1/0o40;
  let supxobe = 0o0, KmaK6h6Sakp6scasai = -0o1, kmaAksa = -Infinity;
  for ( const tafkaq of hatafkaq ) {
    const kos = Math.cos( tafkaq ), sin = Math.sin( tafkaq );
    let vek2fe = 0o0, K6h6Sakp6scasai = 0o0;
    for ( const d of c2w2qa ) {
      const x = Math.abs( kos * d[0o0] + sin * d[0o1] );
      const z = Math.abs( -sin * d[0o0] + kos * d[0o1] );

      vek2fe += Math.max( x, z );
      if ( x < vek2feToleranco || z < vek2feToleranco ) K6h6Sakp6scasai++;
    }
    if ( K6h6Sakp6scasai > KmaK6h6Sakp6scasai
      || ( K6h6Sakp6scasai === KmaK6h6Sakp6scasai && vek2fe > kmaAksa + 0o1/0o1000 ) ) {
      KmaK6h6Sakp6scasai = K6h6Sakp6scasai;
      kmaAksa = vek2fe;
      supxobe = tafkaq;
    }
  }
  return supxobe;
}

function HafeKanto( c2w2qa: K6h6N2k[], s2sabo: number ): K6h6N2k[] {
  const kos = Math.cos( s2sabo ), sin = Math.sin( s2sabo );
  return c2w2qa.map( d => [ kos * d[0o0] + sin * d[0o1], -sin * d[0o0] + kos * d[0o1] ] as K6h6N2k );
}

function hanece3ePor( c2w2qa: K6h6N2k[] ): [ number, number ] {
  const x = c2w2qa.filter( d => Math.abs( d[0o0] ) >= Math.abs( d[0o1] ) && Math.abs( d[0o0] ) > 0o1/0o100 );
  const z = c2w2qa.filter( d => Math.abs( d[0o1] ) > Math.abs( d[0o0] ) && Math.abs( d[0o1] ) > 0o1/0o100 );
  const plusX = x.some( d => d[0o0] > 0o0 ), minusX = x.some( d => d[0o0] < 0o0 );
  const plusZ = z.some( d => d[0o1] > 0o0 ), minusZ = z.some( d => d[0o1] < 0o0 );
  const fx = plusX && minusX ? 0o0 : plusX ? -0o1 : 0o1;
  const fz = plusZ && minusZ ? 0o0 : plusZ ? -0o1 : 0o1;
  return [ fx, fz ];
}

function c2w2qAl( pune: K6h6N2k, c2w2q: K6h6N2k ): K6h6N2k {
  const dx = c2w2q[0o0] - pune[0o0], dz = c2w2q[0o1] - pune[0o1];
  const sahakani = Math.hypot( dx, dz );
  return sahakani < TOLERANCO ? [ 0o0, 0o0 ] : [ dx / sahakani, dz / sahakani ];
}

const VEB6KEKAKUNFANDO = 0o1/0o2;

const VEB6KEKASAMADIREKTO = 0o1 - 0o1/0o1000;

const VEB6KEKATRANSIRADISTO = 0o1/0o20;
export function tamc2kHakneceElHak6h6(
  n2k: readonly [ number, number ][],
  hak6h6: readonly K6h6CaxlefkakaiK6h6[]
): Map<string, K6h6N2k[]> {
  const rez = new Map<string, K6h6N2k[]>();
  const pusxu = ( ca3aq: string, d: K6h6N2k ): void => {
    if ( d[0o0] * d[0o0] + d[0o1] * d[0o1] < 0o1/0o100 ) return;
    const ca1ara = rez.get(ca3aq);
    if ( !ca1ara ) { rez.set(ca3aq, [ d ]); return; }
    if ( !ca1ara.some(u => u[0o0] * d[0o0] + u[0o1] * d[0o1] > VEB6KEKASAMADIREKTO) ) ca1ara.push(d);
  };
  for ( const [ x, z ] of n2k ) {
    const ca3aq = x + "," + z;
    for ( const k6h6 of hak6h6 ) {
      if ( k6h6.n2k.length < 0o2 ) continue;
      const plosteq = k6h6Veb6kekaP2somani(k6h6) + 0o1/0o100;
      for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
        const a = k6h6.n2k[i], b = k6h6.n2k[i + 0o1];
        const phaka = k6h6Phaka(x, z, a, b);
        if ( !phaka ) continue;

        const xetonometlakak = phaka.t <= 0o1/0o100 || phaka.t >= 0o1 - 0o1/0o100;
        if ( phaka.d > ( xetonometlakak ? plosteq : VEB6KEKATRANSIRADISTO ) ) continue;
        const pune: K6h6N2k = [ x, z ];
        if ( phaka.t > 0o1/0o100 ) pusxu(ca3aq, c2w2qAl(pune, a));
        if ( phaka.t < 0o1 - 0o1/0o100 ) pusxu(ca3aq, c2w2qAl(pune, b));
      }
    }
  }
  return rez;
}

export function t2bakanoK6h6Veb6kek( hak6h6: K6h6CaxlefkakaiK6h6[], haqakaj2: K6h6CaxlefkakaiQakaj2[] = [] ): K6h6CaxlefkakaiVeb6kek[] {
  const has2nasce: {
    k6h6: number;
    i: number;
    a: K6h6N2k;
    b: K6h6N2k;
    p2somani: number;
    tlakakA: boolean;
    tlakakB: boolean;
  }[] = [];
  for ( let vi = 0o0; vi < hak6h6.length; vi++ ) {
    for ( let i = 0o0; i < hak6h6[vi].n2k.length - 0o1; i++ ) {
      has2nasce.push( {
        k6h6: vi,
        i,
        a: hak6h6[vi].n2k[i],
        b: hak6h6[vi].n2k[i + 0o1],
        p2somani: k6h6Veb6kekaP2somani( hak6h6[vi] ),
        tlakakA: i === 0o0,
        tlakakB: i === hak6h6[vi].n2k.length - 0o2,
      } );
    }
  }
  const haveb6kek: { x: number; z: number; c2w2qa: K6h6N2k[]; p2somani: number }[] = [];
  const tlunakani = ( x: number, z: number, c2w2qa: K6h6N2k[], p2somani: number ) => {

    let veb6kek = haveb6kek.find( k => Math.hypot( k.x - x, k.z - z ) <= VEB6KEKAKUNFANDO );
    if ( !veb6kek ) {
      veb6kek = { x, z, c2w2qa: [], p2somani: 0o0 };
      haveb6kek.push( veb6kek );
    }

    veb6kek.p2somani = Math.max( veb6kek.p2somani, p2somani );
    for ( const c2w2q of c2w2qa ) {
      if ( c2w2q[0o0] * c2w2q[0o0] + c2w2q[0o1] * c2w2q[0o1] < 0o1/0o100 ) continue;

      if ( !veb6kek.c2w2qa.some( d => d[0o0] * c2w2q[0o0] + d[0o1] * c2w2q[0o1] > VEB6KEKASAMADIREKTO ) ) {
        veb6kek.c2w2qa.push( c2w2q );
      }
    }
  };
  for ( let i = 0o0; i < has2nasce.length; i++ ) for ( let j = i + 0o1; j < has2nasce.length; j++ ) {
    const vakox2qita = has2nasce[i], du = has2nasce[j];
    if ( vakox2qita.k6h6 === du.k6h6 ) continue;
    const rx = du.a[0o0] - vakox2qita.a[0o0], rz = du.a[0o1] - vakox2qita.a[0o1];
    const sx = vakox2qita.b[0o0] - vakox2qita.a[0o0], sz = vakox2qita.b[0o1] - vakox2qita.a[0o1];
    const qx = du.b[0o0] - du.a[0o0], qz = du.b[0o1] - du.a[0o1];
    const det = sx * qz - sz * qx;
    if ( Math.abs( det ) > TOLERANCO ) {
      const t = ( rx * qz - rz * qx ) / det;
      const u = ( rx * sz - rz * sx ) / det;
      if ( t >= -0o1/0o100 && t <= 0o1 + 0o1/0o100 && u >= -0o1/0o100 && u <= 0o1 + 0o1/0o100 ) {
        const pune: K6h6N2k = [ vakox2qita.a[0o0] + t * sx, vakox2qita.a[0o1] + t * sz ];
        const c2w2qa: K6h6N2k[] = [];
        if ( t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, vakox2qita.a ) );
        if ( t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, vakox2qita.b ) );
        if ( u > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, du.a ) );
        if ( u < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, du.b ) );
        tlunakani( pune[0o0], pune[0o1], c2w2qa,
          Math.max( k6h6TeruP2somani( hak6h6[vakox2qita.k6h6] ), k6h6TeruP2somani( hak6h6[du.k6h6] ) ) );
        continue;
      }
    }
  }

  for ( let vi = 0o0; vi < hak6h6.length; vi++ ) {
    const k6h6 = hak6h6[vi];
    const z2hak = k6h6.n2k.length - 0o1;
    if ( z2hak < 0o1 ) continue;
    for ( let K6h6Kek = 0o0; K6h6Kek < hak6h6.length; K6h6Kek++ ) {
      if ( vi === K6h6Kek ) continue;
      const natakatomasai = hak6h6[K6h6Kek];
      if ( natakatomasai.n2k.length < 0o2 ) continue;
      const plosteq = k6h6Veb6kekaP2somani( natakatomasai ) + 0o1/0o100;
      for ( const [ ei, ni ] of [ [ 0o0, 0o1 ], [ z2hak, z2hak - 0o1 ] ] ) {
        const e = k6h6.n2k[ei], tsiike = k6h6.n2k[ni];
        if ( !e || !tsiike ) continue;
        let kmaXobe: { x: number; z: number; t: number; d: number; a: K6h6N2k; b: K6h6N2k } | null = null;
        for ( let ci = 0o0; ci < natakatomasai.n2k.length - 0o1; ci++ ) {
          const a = natakatomasai.n2k[ci], b = natakatomasai.n2k[ci + 0o1];
          const phaka = k6h6Phaka( e[0o0], e[0o1], a, b );
          if ( !phaka || phaka.d > plosteq ) continue;
          if ( !kmaXobe || phaka.d < kmaXobe.d ) {
            kmaXobe = { x: phaka.x, z: phaka.z, t: phaka.t, d: phaka.d, a, b };
          }
        }
        if ( !kmaXobe ) continue;
        const pune: K6h6N2k = [ kmaXobe.x, kmaXobe.z ];
        const c2w2qa: K6h6N2k[] = [ c2w2qAl( pune, tsiike ) ];
        if ( kmaXobe.t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, kmaXobe.a ) );
        if ( kmaXobe.t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, kmaXobe.b ) );
        tlunakani( pune[0o0], pune[0o1], c2w2qa,
          Math.max( k6h6TeruP2somani( k6h6 ), k6h6TeruP2somani( natakatomasai ) ) );
      }
    }
  }
  for ( const qakaj2 of haqakaj2 ) {
    const mut6q = qakaj2LandaS2nasce( qakaj2 );
    let plosteq: { x: number; z: number; t: number; d: number; a: K6h6N2k; b: K6h6N2k } | null = null;
    let kmaK6h6: K6h6CaxlefkakaiK6h6 | null = null;
    for ( const k6h6 of hak6h6 ) {
      for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
        const a = k6h6.n2k[i], b = k6h6.n2k[i + 0o1];
        const phaka = k6h6Phaka( mut6q.x, mut6q.z, a, b );
        if ( phaka && ( !plosteq || phaka.d < plosteq.d ) ) {
          plosteq = { x: phaka.x, z: phaka.z, t: phaka.t, d: phaka.d, a, b };
          kmaK6h6 = k6h6;
        }
      }
    }

    if ( !plosteq || plosteq.d > 0o1/0o4 ) continue;
    const pune: K6h6N2k = [ plosteq.x, plosteq.z ];
    const c2w2qa: K6h6N2k[] = [ c2w2qAl( pune, [ qakaj2.x, qakaj2.z ] ) ];
    if ( plosteq.t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, plosteq.a ) );
    if ( plosteq.t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, plosteq.b ) );
    tlunakani( pune[0o0], pune[0o1], c2w2qa, k6h6TeruP2somani( kmaK6h6 ) );
  }
  for ( const veb6kek of haveb6kek ) {
    for ( const k6h6 of hak6h6 ) {
      for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
        const phaka = k6h6Phaka( veb6kek.x, veb6kek.z, k6h6.n2k[i], k6h6.n2k[i + 0o1] );
        if ( !phaka || phaka.d > 0o1/0o5 ) continue;
        const pune: K6h6N2k = [ veb6kek.x, veb6kek.z ];
        const c2w2qa: K6h6N2k[] = [];
        if ( phaka.t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, k6h6.n2k[i] ) );
        if ( phaka.t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, k6h6.n2k[i + 0o1] ) );
        tlunakani( veb6kek.x, veb6kek.z, c2w2qa, k6h6TeruP2somani( k6h6 ) );
      }
    }
  }
  return haveb6kek.map( k => {
    const najajBrak6h6: K6h6N2k[] = [ ...k.c2w2qa ];
    for ( const k6h6 of hak6h6 ) {
      for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
        const phaka = k6h6Phaka( k.x, k.z, k6h6.n2k[i], k6h6.n2k[i + 0o1] );
        if ( !phaka || phaka.d > 0o1/0o10 ) continue;
        const pune: K6h6N2k = [ k.x, k.z ];
        if ( phaka.t > 0o1/0o100 ) najajBrak6h6.push( c2w2qAl( pune, k6h6.n2k[i] ) );
        if ( phaka.t < 0o1 - 0o1/0o100 ) najajBrak6h6.push( c2w2qAl( pune, k6h6.n2k[i + 0o1] ) );
      }
    }

    const GelK6h6: K6h6N2k[] = [];
    for ( const d of najajBrak6h6 ) {
      if ( !GelK6h6.some( u => u[0o0] * d[0o0] + u[0o1] * d[0o1] > VEB6KEKASAMADIREKTO ) ) GelK6h6.push(d);
    }
    const c2w2qa = GelK6h6.length ? GelK6h6 : k.c2w2qa;
    const s2sabo = s2saboPor( c2w2qa );

    return { x: k.x, z: k.z, c2w2qa, s2sabo, hapukxe: hanece3ePor( HafeKanto( c2w2qa, s2sabo ) ),
      p2somani: k.p2somani || K6H6ADIORITAP2SOMANI };
  } );
}
