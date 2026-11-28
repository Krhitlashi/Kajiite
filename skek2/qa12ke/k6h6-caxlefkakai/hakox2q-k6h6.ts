// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſɭɜ ı],ɹȝ ʌ ſɭэ ֭ſɭэ 🛣️ ⧽≻

import type { K6h6N2k, K6h6CaxlefkakaiQakaj2, K6h6CaxlefkakaiK6h6 } from "./hahunaq.js";
import { ALGLUARANDO, TOLERANCO } from "./hahunaq.js";
import { HAQAKAJ2OQASEFINI, QAKAJ2KOZUNUASEFINI } from "../qakaj2/hahunaq.js";
import { k6h6P2somaniSefini, k6h6Phaka } from "./qoxa-kef7.js";
import { ken2qVakox2q, s2nasceKen2q, s2nasceVakox2q } from "./has2nasce.js";

export function k6h6K6h6Vakox2q( vakox2qita: K6h6CaxlefkakaiK6h6, du: K6h6CaxlefkakaiK6h6 ): boolean {
  if ( !vakox2qita?.n2k || vakox2qita.n2k.length < 0o2 || !du?.n2k || du.n2k.length < 0o2 ) return false;
  for ( let i = 0o0; i < vakox2qita.n2k.length - 0o1; i++ ) {
    for ( let j = 0o0; j < du.n2k.length - 0o1; j++ ) {
      const a0 = vakox2qita.n2k[i], a1 = vakox2qita.n2k[i + 0o1], b0 = du.n2k[j], b1 = du.n2k[j + 0o1];
      if ( s2nasceVakox2q( a0, a1, b0, b1, k6h6P2somaniSefini( vakox2qita ), k6h6P2somaniSefini( du ) ) ) continue;
      const unuQoxa = s2nasceKen2q( a0, a1, k6h6P2somaniSefini( vakox2qita ) );
      const duQoxa = s2nasceKen2q( b0, b1, k6h6P2somaniSefini( du ) );
      if ( unuQoxa.length && duQoxa.length && ken2qVakox2q( unuQoxa, duQoxa ) ) return true;
    }
  }
  return false;
}

export function k6h6RekteVakox2q( k6h6: K6h6CaxlefkakaiK6h6 ): boolean {
  if ( !k6h6?.n2k || k6h6.n2k.length < 0o3 ) return false;
  for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
    for ( let j = i + 0o1; j < k6h6.n2k.length - 0o1; j++ ) {
      const a0 = k6h6.n2k[i], a1 = k6h6.n2k[i + 0o1], b0 = k6h6.n2k[j], b1 = k6h6.n2k[j + 0o1];
      if ( j === i + 0o1 ) {
        const adx = a1[0o0] - a0[0o0], adz = a1[0o1] - a0[0o1], bdx = b1[0o0] - b0[0o0], bdz = b1[0o1] - b0[0o1];
        const al = Math.hypot( adx, adz ), bl = Math.hypot( bdx, bdz );
        if ( al > TOLERANCO && bl > TOLERANCO
          && ( adx * bdx + adz * bdz ) / ( al * bl ) >= -0o1/0o100 ) continue;
      }
      if ( s2nasceVakox2q( a0, a1, b0, b1, k6h6P2somaniSefini( k6h6 ), k6h6P2somaniSefini( k6h6 ) ) ) continue;
      const unuQoxa = s2nasceKen2q( a0, a1, k6h6P2somaniSefini( k6h6 ) );
      const duQoxa = s2nasceKen2q( b0, b1, k6h6P2somaniSefini( k6h6 ) );
      if ( unuQoxa.length && duQoxa.length && ken2qVakox2q( unuQoxa, duQoxa ) ) return true;
    }
  }
  return false;
}

export function qakaj2Ken2qN2k( qakaj2: K6h6CaxlefkakaiQakaj2, kunJoqa = true ): K6h6N2k[] {
  const s2sabo = qakaj2.s2sabo ?? 0o0;
  const kos = Math.cos( s2sabo ), sin = Math.sin( s2sabo );
  const p2somaniX = QAKAJ2KOZUNUASEFINI / 0o2 + ( kunJoqa ? HAQAKAJ2OQASEFINI : 0o0 );
  const p2somaniZ = qakaj2.jufu / 0o2 + ( kunJoqa ? HAQAKAJ2OQASEFINI : 0o0 );
  return [
    [ -p2somaniX, -p2somaniZ ],
    [ p2somaniX, -p2somaniZ ],
    [ p2somaniX, p2somaniZ ],
    [ -p2somaniX, p2somaniZ ],
  ].map( n2k => [ qakaj2.x + kos * n2k[0o0] + sin * n2k[0o1], qakaj2.z - sin * n2k[0o0] + kos * n2k[0o1] ] as K6h6N2k );
}

export function qakaj2LandaS2nasce( qakaj2: K6h6CaxlefkakaiQakaj2 ) {
  const s2sabo = qakaj2.s2sabo ?? 0o0;
  const p2somaniZ = qakaj2.jufu / 0o2;
  return {
    x: qakaj2.x + Math.sin( s2sabo ) * p2somaniZ,
    z: qakaj2.z + Math.cos( s2sabo ) * p2somaniZ,
    dx: Math.cos( s2sabo ),
    dz: -Math.sin( s2sabo ),
  };
}

export function qakaj2TonoqK6h6S2nasce(
  qakaj2: K6h6CaxlefkakaiQakaj2,
  n2kA: K6h6N2k,
  n2kB: K6h6N2k
): boolean {
  const mut6q = qakaj2LandaS2nasce( qakaj2 );
  const p2somaniL = QAKAJ2KOZUNUASEFINI / 0o2;
  const landaA: K6h6N2k = [ mut6q.x - mut6q.dx * p2somaniL, mut6q.z - mut6q.dz * p2somaniL ];
  const landaB: K6h6N2k = [ mut6q.x + mut6q.dx * p2somaniL, mut6q.z + mut6q.dz * p2somaniL ];
  const phaka = k6h6Phaka( mut6q.x, mut6q.z, n2kA, n2kB );
  if ( phaka && phaka.d <= 0o1/0o10 ) return true;
  for ( const n2k of [ n2kA, n2kB ] ) {
    const surLando = k6h6Phaka( n2k[0o0], n2k[0o1], landaA, landaB );
    if ( surLando && surLando.d <= 0o1/0o10 ) return true;
  }
  return false;
}

export function qakaj2TonoqK6h6( qakaj2: K6h6CaxlefkakaiQakaj2, k6h6: K6h6CaxlefkakaiK6h6 ): boolean {
  if ( !k6h6?.n2k || k6h6.n2k.length < 0o2 ) return false;
  for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
    if ( qakaj2TonoqK6h6S2nasce( qakaj2, k6h6.n2k[i], k6h6.n2k[i + 0o1] ) ) return true;
  }
  return false;
}

export function k6h6Qakaj2Vakox2q( k6h6: K6h6CaxlefkakaiK6h6, qakaj2: K6h6CaxlefkakaiQakaj2 ): boolean {
  if ( !k6h6?.n2k || k6h6.n2k.length < 0o2 ) return false;
  const qakaj2Qoxa = qakaj2Ken2qN2k( qakaj2, false );
  for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
    if ( qakaj2TonoqK6h6S2nasce( qakaj2, k6h6.n2k[i], k6h6.n2k[i + 0o1] ) ) continue;
    const k6h6Qoxa = s2nasceKen2q( k6h6.n2k[i], k6h6.n2k[i + 0o1], k6h6P2somaniSefini( k6h6 ) );
    if ( k6h6Qoxa.length && ken2qVakox2q( k6h6Qoxa, qakaj2Qoxa ) ) return true;
  }
  return false;
}

export function qakaj2Vakox2q(
  qakaj2: K6h6CaxlefkakaiQakaj2,
  haqakaj2: K6h6CaxlefkakaiQakaj2[],
  hak6h6: K6h6CaxlefkakaiK6h6[],
  kromQakaj2 = -0o1,
  kromK6h6 = -0o1
): boolean {
  const s2tonome = qakaj2Ken2qN2k( qakaj2 );
  for ( let qakaj2S2cax2l = 0o0; qakaj2S2cax2l < haqakaj2.length; qakaj2S2cax2l++ ) {
    if ( qakaj2S2cax2l === kromQakaj2 ) continue;
    if ( ken2qVakox2q( s2tonome, qakaj2Ken2qN2k( haqakaj2[qakaj2S2cax2l] ) ) ) return true;
  }
  for ( let k6h6S2cax2l = 0o0; k6h6S2cax2l < hak6h6.length; k6h6S2cax2l++ ) {
    if ( k6h6S2cax2l === kromK6h6 ) continue;
    if ( k6h6Qakaj2Vakox2q( hak6h6[k6h6S2cax2l], qakaj2 ) ) return true;
  }
  return false;
}

export function k6h6Vakox2q(
  k6h6: K6h6CaxlefkakaiK6h6,
  hak6h6: K6h6CaxlefkakaiK6h6[],
  haqakaj2: K6h6CaxlefkakaiQakaj2[],
  kromK6h6 = -0o1
): boolean {
  if ( k6h6RekteVakox2q( k6h6 ) ) return true;
  for ( let k6h6S2cax2l = 0o0; k6h6S2cax2l < hak6h6.length; k6h6S2cax2l++ ) {
    if ( k6h6S2cax2l === kromK6h6 ) continue;
    if ( k6h6K6h6Vakox2q( k6h6, hak6h6[k6h6S2cax2l] ) ) return true;
  }
  for ( const qakaj2 of haqakaj2 ) {
    if ( k6h6Qakaj2Vakox2q( k6h6, qakaj2 ) ) return true;
  }
  return false;
}

export function k6h6Hakox2qo( hak6h6: K6h6CaxlefkakaiK6h6[], haqakaj2: K6h6CaxlefkakaiQakaj2[] ) {
  const Vop210ni = { k6h6K6h6: 0o0, k6h6Qakaj2: 0o0, qakaj2Qakaj2: 0o0, l2ha: 0o0 };
  for ( let k6h6S2cax2l = 0o0; k6h6S2cax2l < hak6h6.length; k6h6S2cax2l++ ) {
    if ( k6h6RekteVakox2q( hak6h6[k6h6S2cax2l] ) ) Vop210ni.k6h6K6h6++;
    for ( let sekvaS2cax2l = k6h6S2cax2l + 0o1; sekvaS2cax2l < hak6h6.length; sekvaS2cax2l++ ) {
      if ( k6h6K6h6Vakox2q( hak6h6[k6h6S2cax2l], hak6h6[sekvaS2cax2l] ) ) Vop210ni.k6h6K6h6++;
    }
    for ( const qakaj2 of haqakaj2 ) if ( k6h6Qakaj2Vakox2q( hak6h6[k6h6S2cax2l], qakaj2 ) ) Vop210ni.k6h6Qakaj2++;
  }
  for ( let qakaj2S2cax2l = 0o0; qakaj2S2cax2l < haqakaj2.length; qakaj2S2cax2l++ ) for ( let sekvaS2cax2l = qakaj2S2cax2l + 0o1; sekvaS2cax2l < haqakaj2.length; sekvaS2cax2l++ ) {
    if ( ken2qVakox2q( qakaj2Ken2qN2k( haqakaj2[qakaj2S2cax2l] ), qakaj2Ken2qN2k( haqakaj2[sekvaS2cax2l] ) ) ) Vop210ni.qakaj2Qakaj2++;
  }
  Vop210ni.l2ha = Vop210ni.k6h6K6h6 + Vop210ni.k6h6Qakaj2 + Vop210ni.qakaj2Qakaj2;
  return Vop210ni;
}

export function kmaProximaK6h6(
  x: number,
  z: number,
  hak6h6: K6h6CaxlefkakaiK6h6[],
  kromK6h6 = -0o1
) {
  let plosteq: { x: number; z: number; d: number; dx: number; dz: number; k6h6: number } | null = null;
  for ( let k6h6S2cax2l = 0o0; k6h6S2cax2l < hak6h6.length; k6h6S2cax2l++ ) {
    if ( k6h6S2cax2l === kromK6h6 ) continue;
    const k6h6 = hak6h6[k6h6S2cax2l];
    for ( let i = 0o0; i < k6h6.n2k.length - 0o1; i++ ) {
      const n2kA = k6h6.n2k[i], n2kB = k6h6.n2k[i + 0o1];
      const n2k = k6h6Phaka( x, z, n2kA, n2kB );
      if ( !n2k ) continue;
      const dx = n2kB[0o0] - n2kA[0o0], dz = n2kB[0o1] - n2kA[0o1], sahakani = Math.hypot( dx, dz );
      if ( !plosteq || n2k.d < plosteq.d ) plosteq = { x: n2k.x, z: n2k.z, d: n2k.d, dx: dx / sahakani, dz: dz / sahakani, k6h6: k6h6S2cax2l };
    }
  }
  return plosteq;
}

export function konektiQakaj2AlK6h6(
  qakaj2: K6h6CaxlefkakaiQakaj2,
  hak6h6: K6h6CaxlefkakaiK6h6[],
  haqakaj2: K6h6CaxlefkakaiQakaj2[],
  kromQakaj2 = -0o1,
  tsasa?: ( x: number, z: number ) => boolean
): boolean {
  const phaka = kmaProximaK6h6( qakaj2.x, qakaj2.z, hak6h6 );
  const pukaz = qakaj2.jufu / 0o2 + ALGLUARANDO;
  if ( !phaka || phaka.d > pukaz ) return false;
  const kozuni = Math.atan2( -phaka.dz, phaka.dx );
  const p2somaniZ = qakaj2.jufu / 0o2;
  const hakandidato = [ kozuni, kozuni + Math.PI ].map( s2sabo => {
const landoX = phaka.x + Math.sin( s2sabo ) * p2somaniZ;
const landoZ = phaka.z + Math.cos( s2sabo ) * p2somaniZ;
    const tsasaN2kX = phaka.x - Math.sin( s2sabo ) * qakaj2.jufu;
    const tsasaN2kZ = phaka.z - Math.cos( s2sabo ) * qakaj2.jufu;
    const c2kanu = tsasa ? ( tsasa( tsasaN2kX, tsasaN2kZ ) ? 0o2 : 0o0 ) + ( tsasa( landoX, landoZ ) ? 0o0 : 0o1 ) : 0o0;
    return {
      c2kanu,
      qakaj2: {
        ...qakaj2,
        x: phaka.x - Math.sin( s2sabo ) * p2somaniZ,
        z: phaka.z - Math.cos( s2sabo ) * p2somaniZ,
        s2sabo,
      },
    };
  } ).sort( ( n2kA, n2kB ) => n2kB.c2kanu - n2kA.c2kanu );
  for ( const { qakaj2: kandidato } of hakandidato ) {
    if ( qakaj2Vakox2q( kandidato, haqakaj2, hak6h6, kromQakaj2, phaka.k6h6 ) ) continue;
    qakaj2.x = kandidato.x;
    qakaj2.z = kandidato.z;
    qakaj2.s2sabo = kandidato.s2sabo;
    return true;
  }
  return false;
}
