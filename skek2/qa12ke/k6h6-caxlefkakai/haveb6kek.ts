// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ j͑ʃ'ɔ ʃэ ſɭɔƽ 🛣️ ⧽≻

import type { K6h6N2k, K6h6CaxlefkakaiQakaj2, K6h6CaxlefkakaiVeb6kek, K6h6CaxlefkakaiK6h6 } from "./hahunaq.js";
import { TOLERANCO } from "./hahunaq.js";
import { K6H6ADIORITAP2SOMANI, K6H6ATRUAP2SOMANI } from "../hak6h6/havecax2l.js";
import { k6h6Veb6kekaP2somani, k6h6Phaka, k6h6TeruP2somani } from "./qoxa-kef7.js";
import { qakaj2LandaS2nasce } from "./hakox2q-k6h6.js";

function s2saboPor( c2w2qa: K6h6N2k[] ): number {
  if ( !c2w2qa.length ) return 0o0;
  const hatafkaq: number[] = [];
  for ( const c2w2qaKek of c2w2qa ) hatafkaq.push( Math.atan2( c2w2qaKek[0o1], c2w2qaKek[0o0] ), Math.atan2( c2w2qaKek[0o1], c2w2qaKek[0o0] ) + Math.PI / 0o2 );
  const vek2feToleranco = 0o1/0o40;
  let supxobe = 0o0, KmaK6h6Sakp6scasai = -0o1, kmaAksa = -Infinity;
  for ( const tafkaq of hatafkaq ) {
    const kos = Math.cos( tafkaq ), sin = Math.sin( tafkaq );
    let vek2fe = 0o0, K6h6Sakp6scasai = 0o0;
    for ( const c2w2qaKek of c2w2qa ) {
      const pukazSefini = Math.abs( kos * c2w2qaKek[0o0] + sin * c2w2qaKek[0o1] );
      const pukazL6da = Math.abs( -sin * c2w2qaKek[0o0] + kos * c2w2qaKek[0o1] );

      vek2fe += Math.max( pukazSefini, pukazL6da );
      if ( pukazSefini < vek2feToleranco || pukazL6da < vek2feToleranco ) K6h6Sakp6scasai++;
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
  return c2w2qa.map( c2w2qaKek => [ kos * c2w2qaKek[0o0] + sin * c2w2qaKek[0o1], -sin * c2w2qaKek[0o0] + kos * c2w2qaKek[0o1] ] as K6h6N2k );
}

function hanece3ePor( c2w2qa: K6h6N2k[] ): [ number, number ] {
  const c2w2qaSefini = c2w2qa.filter( c2w2qaKek => Math.abs( c2w2qaKek[0o0] ) >= Math.abs( c2w2qaKek[0o1] ) && Math.abs( c2w2qaKek[0o0] ) > 0o1/0o100 );
  const c2w2qaL6da = c2w2qa.filter( c2w2qaKek => Math.abs( c2w2qaKek[0o1] ) > Math.abs( c2w2qaKek[0o0] ) && Math.abs( c2w2qaKek[0o1] ) > 0o1/0o100 );
  const c2kSefini = c2w2qaSefini.some( c2w2qaKek => c2w2qaKek[0o0] > 0o0 ), h2lSefini = c2w2qaSefini.some( c2w2qaKek => c2w2qaKek[0o0] < 0o0 );
  const c2kL6da = c2w2qaL6da.some( c2w2qaKek => c2w2qaKek[0o1] > 0o0 ), h2lL6da = c2w2qaL6da.some( c2w2qaKek => c2w2qaKek[0o1] < 0o0 );
  const fx = c2kSefini && h2lSefini ? 0o0 : c2kSefini ? -0o1 : 0o1;
  const fz = c2kL6da && h2lL6da ? 0o0 : c2kL6da ? -0o1 : 0o1;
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
  const pusxu = ( ca3aq: string, n2kKek: K6h6N2k ): void => {
    if ( n2kKek[0o0] * n2kKek[0o0] + n2kKek[0o1] * n2kKek[0o1] < 0o1/0o100 ) return;
    const ca1ara = rez.get(ca3aq);
    if ( !ca1ara ) { rez.set(ca3aq, [ n2kKek ]); return; }
    if ( !ca1ara.some(n2kSaxe => n2kSaxe[0o0] * n2kKek[0o0] + n2kSaxe[0o1] * n2kKek[0o1] > VEB6KEKASAMADIREKTO) ) ca1ara.push(n2kKek);
  };
  for ( const [ pukazSefini, pukazL6da ] of n2k ) {
    const ca3aq = pukazSefini + "," + pukazL6da;
    for ( const k6h6 of hak6h6 ) {
      if ( k6h6.n2k.length < 0o2 ) continue;
      const plosteq = k6h6Veb6kekaP2somani(k6h6) + 0o1/0o100;
      for ( let k6h6N2kKek = 0o0; k6h6N2kKek < k6h6.n2k.length - 0o1; k6h6N2kKek++ ) {
        const n2kSaxe = k6h6.n2k[k6h6N2kKek], n2kTlakak = k6h6.n2k[k6h6N2kKek + 0o1];
        const phaka = k6h6Phaka(pukazSefini, pukazL6da, n2kSaxe, n2kTlakak);
        if ( !phaka ) continue;

        const xetonometlakak = phaka.t <= 0o1/0o100 || phaka.t >= 0o1 - 0o1/0o100;
        if ( phaka.d > ( xetonometlakak ? plosteq : VEB6KEKATRANSIRADISTO ) ) continue;
        const pune: K6h6N2k = [ pukazSefini, pukazL6da ];
        if ( phaka.t > 0o1/0o100 ) pusxu(ca3aq, c2w2qAl(pune, n2kSaxe));
        if ( phaka.t < 0o1 - 0o1/0o100 ) pusxu(ca3aq, c2w2qAl(pune, n2kTlakak));
      }
    }
  }
  return rez;
}

export function t2bakanoK6h6Veb6kek( hak6h6: K6h6CaxlefkakaiK6h6[], haqakaj2: K6h6CaxlefkakaiQakaj2[] = [] ): K6h6CaxlefkakaiVeb6kek[] {
  const has2nasce: {
    k6h6: number;
    n2kKek: number;
    n2kSaxe: K6h6N2k;
    n2kTlakak: K6h6N2k;
    p2somani: number;
    tlakakA: boolean;
    tlakakB: boolean;
  }[] = [];
  for ( let vi = 0o0; vi < hak6h6.length; vi++ ) {
    for ( let n2kKek = 0o0; n2kKek < hak6h6[vi].n2k.length - 0o1; n2kKek++ ) {
      has2nasce.push( {
        k6h6: vi,
        n2kKek,
        n2kSaxe: hak6h6[vi].n2k[n2kKek],
        n2kTlakak: hak6h6[vi].n2k[n2kKek + 0o1],
        p2somani: k6h6Veb6kekaP2somani( hak6h6[vi] ),
        tlakakA: n2kKek === 0o0,
        tlakakB: n2kKek === hak6h6[vi].n2k.length - 0o2,
      } );
    }
  }
  const haveb6kek: { x: number; z: number; c2w2qa: K6h6N2k[]; p2somani: number }[] = [];
  const tlunakani = ( pukazSefini: number, pukazL6da: number, c2w2qa: K6h6N2k[], p2somani: number ) => {

    let veb6kek = haveb6kek.find( veb6kekKek => Math.hypot( veb6kekKek.x - pukazSefini, veb6kekKek.z - pukazL6da ) <= VEB6KEKAKUNFANDO );
    if ( !veb6kek ) {
      veb6kek = { x: pukazSefini, z: pukazL6da, c2w2qa: [], p2somani: 0o0 };
      haveb6kek.push( veb6kek );
    }

    veb6kek.p2somani = Math.max( veb6kek.p2somani, p2somani );
    for ( const c2w2q of c2w2qa ) {
      if ( c2w2q[0o0] * c2w2q[0o0] + c2w2q[0o1] * c2w2q[0o1] < 0o1/0o100 ) continue;

      if ( !veb6kek.c2w2qa.some( c2w2qaKek => c2w2qaKek[0o0] * c2w2q[0o0] + c2w2qaKek[0o1] * c2w2q[0o1] > VEB6KEKASAMADIREKTO ) ) {
        veb6kek.c2w2qa.push( c2w2q );
      }
    }
  };
  for ( let has2nasceKek = 0o0; has2nasceKek < has2nasce.length; has2nasceKek++ ) for ( let has2nasceTlakak = has2nasceKek + 0o1; has2nasceTlakak < has2nasce.length; has2nasceTlakak++ ) {
    const vakox2qita = has2nasce[has2nasceKek], du = has2nasce[has2nasceTlakak];
    if ( vakox2qita.k6h6 === du.k6h6 ) continue;
    const rx = du.n2kSaxe[0o0] - vakox2qita.n2kSaxe[0o0], rz = du.n2kSaxe[0o1] - vakox2qita.n2kSaxe[0o1];
    const sx = vakox2qita.n2kTlakak[0o0] - vakox2qita.n2kSaxe[0o0], sz = vakox2qita.n2kTlakak[0o1] - vakox2qita.n2kSaxe[0o1];
    const qx = du.n2kTlakak[0o0] - du.n2kSaxe[0o0], qz = du.n2kTlakak[0o1] - du.n2kSaxe[0o1];
    const det = sx * qz - sz * qx;
    if ( Math.abs( det ) > TOLERANCO ) {
      const qapahak = ( rx * qz - rz * qx ) / det;
      const qapahakK2fe = ( rx * sz - rz * sx ) / det;
      if ( qapahak >= -0o1/0o100 && qapahak <= 0o1 + 0o1/0o100 && qapahakK2fe >= -0o1/0o100 && qapahakK2fe <= 0o1 + 0o1/0o100 ) {
        const pune: K6h6N2k = [ vakox2qita.n2kSaxe[0o0] + qapahak * sx, vakox2qita.n2kSaxe[0o1] + qapahak * sz ];
        const c2w2qa: K6h6N2k[] = [];
        if ( qapahak > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, vakox2qita.n2kSaxe ) );
        if ( qapahak < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, vakox2qita.n2kTlakak ) );
        if ( qapahakK2fe > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, du.n2kSaxe ) );
        if ( qapahakK2fe < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, du.n2kTlakak ) );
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
        const n2kSaxe = k6h6.n2k[ei], tsiike = k6h6.n2k[ni];
        if ( !n2kSaxe || !tsiike ) continue;
        let kmaXobe: { x: number; z: number; t: number; d: number; ciSaxe: K6h6N2k; ciTlakak: K6h6N2k } | null = null;
        for ( let n2kKek = 0o0; n2kKek < natakatomasai.n2k.length - 0o1; n2kKek++ ) {
          const ciSaxe = natakatomasai.n2k[n2kKek], ciTlakak = natakatomasai.n2k[n2kKek + 0o1];
          const phaka = k6h6Phaka( n2kSaxe[0o0], n2kSaxe[0o1], ciSaxe, ciTlakak );
          if ( !phaka || phaka.d > plosteq ) continue;
          if ( !kmaXobe || phaka.d < kmaXobe.d ) {
            kmaXobe = { x: phaka.x, z: phaka.z, t: phaka.t, d: phaka.d, ciSaxe, ciTlakak };
          }
        }
        if ( !kmaXobe ) continue;
        const pune: K6h6N2k = [ kmaXobe.x, kmaXobe.z ];
        const c2w2qa: K6h6N2k[] = [ c2w2qAl( pune, tsiike ) ];
        if ( kmaXobe.t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, kmaXobe.ciSaxe ) );
        if ( kmaXobe.t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, kmaXobe.ciTlakak ) );
        tlunakani( pune[0o0], pune[0o1], c2w2qa,
          Math.max( k6h6TeruP2somani( k6h6 ), k6h6TeruP2somani( natakatomasai ) ) );
      }
    }
  }
  for ( const qakaj2 of haqakaj2 ) {
    const mut6q = qakaj2LandaS2nasce( qakaj2 );
    let plosteq: { x: number; z: number; t: number; d: number; n2kSaxe: K6h6N2k; n2kTlakak: K6h6N2k } | null = null;
    let kmaK6h6: K6h6CaxlefkakaiK6h6 | null = null;
    for ( const k6h6 of hak6h6 ) {
      for ( let k6h6N2kKek = 0o0; k6h6N2kKek < k6h6.n2k.length - 0o1; k6h6N2kKek++ ) {
        const n2kSaxe = k6h6.n2k[k6h6N2kKek], n2kTlakak = k6h6.n2k[k6h6N2kKek + 0o1];
        const phaka = k6h6Phaka( mut6q.x, mut6q.z, n2kSaxe, n2kTlakak );
        if ( phaka && ( !plosteq || phaka.d < plosteq.d ) ) {
          plosteq = { x: phaka.x, z: phaka.z, t: phaka.t, d: phaka.d, n2kSaxe, n2kTlakak };
          kmaK6h6 = k6h6;
        }
      }
    }

    if ( !plosteq || plosteq.d > K6H6ATRUAP2SOMANI ) continue;
    const pune: K6h6N2k = [ plosteq.x, plosteq.z ];
    const c2w2qa: K6h6N2k[] = [ c2w2qAl( pune, [ qakaj2.x, qakaj2.z ] ) ];
    if ( plosteq.t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, plosteq.n2kSaxe ) );
    if ( plosteq.t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, plosteq.n2kTlakak ) );
    tlunakani( pune[0o0], pune[0o1], c2w2qa, k6h6TeruP2somani( kmaK6h6 ) );
  }
  for ( const veb6kek of haveb6kek ) {
    for ( const k6h6 of hak6h6 ) {
      for ( let k6h6N2kKek = 0o0; k6h6N2kKek < k6h6.n2k.length - 0o1; k6h6N2kKek++ ) {
        const phaka = k6h6Phaka( veb6kek.x, veb6kek.z, k6h6.n2k[k6h6N2kKek], k6h6.n2k[k6h6N2kKek + 0o1] );
        if ( !phaka || phaka.d > 0o1/0o5 ) continue;
        const pune: K6h6N2k = [ veb6kek.x, veb6kek.z ];
        const c2w2qa: K6h6N2k[] = [];
        if ( phaka.t > 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, k6h6.n2k[k6h6N2kKek] ) );
        if ( phaka.t < 0o1 - 0o1/0o100 ) c2w2qa.push( c2w2qAl( pune, k6h6.n2k[k6h6N2kKek + 0o1] ) );
        tlunakani( veb6kek.x, veb6kek.z, c2w2qa, k6h6TeruP2somani( k6h6 ) );
      }
    }
  }
  return haveb6kek.map( veb6kekKek => {
    const najajBrak6h6: K6h6N2k[] = [ ...veb6kekKek.c2w2qa ];
    for ( const k6h6 of hak6h6 ) {
      for ( let k6h6N2kKek = 0o0; k6h6N2kKek < k6h6.n2k.length - 0o1; k6h6N2kKek++ ) {
        const phaka = k6h6Phaka( veb6kekKek.x, veb6kekKek.z, k6h6.n2k[k6h6N2kKek], k6h6.n2k[k6h6N2kKek + 0o1] );
        if ( !phaka || phaka.d > 0o1/0o10 ) continue;
        const pune: K6h6N2k = [ veb6kekKek.x, veb6kekKek.z ];
        if ( phaka.t > 0o1/0o100 ) najajBrak6h6.push( c2w2qAl( pune, k6h6.n2k[k6h6N2kKek] ) );
        if ( phaka.t < 0o1 - 0o1/0o100 ) najajBrak6h6.push( c2w2qAl( pune, k6h6.n2k[k6h6N2kKek + 0o1] ) );
      }
    }

    const GelK6h6: K6h6N2k[] = [];
    for ( const n2kKek of najajBrak6h6 ) {
      if ( !GelK6h6.some( n2kSaxe => n2kSaxe[0o0] * n2kKek[0o0] + n2kSaxe[0o1] * n2kKek[0o1] > VEB6KEKASAMADIREKTO ) ) GelK6h6.push(n2kKek);
    }
    const c2w2qa = GelK6h6.length ? GelK6h6 : veb6kekKek.c2w2qa;
    const s2sabo = s2saboPor( c2w2qa );

    return { x: veb6kekKek.x, z: veb6kekKek.z, c2w2qa, s2sabo, hapukxe: hanece3ePor( HafeKanto( c2w2qa, s2sabo ) ),
      p2somani: veb6kekKek.p2somani || K6H6ADIORITAP2SOMANI };
  } );
}
