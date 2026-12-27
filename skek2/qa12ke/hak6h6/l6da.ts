// ≺⧼ ſɭэ ֭ſɭэ ʌ sekvaS2cax2l͐ʃэ ɭ(ᴜ 🛣️ ⧽≻

import { surGrid, K6H6ADIORITAP2SOMANI, K6H6AEKSTERAP2SOMANI, K6H6AKMARL6DA,
  K6H6ATERAKLINO, K6H6ATRUAP2SOMANI } from "./havecax2l.js";
import { kf2Tap2Vem2, tamc2kBrakHal6da, tap2L6daJe, k6h6TeruDeVeb6kek,
  type Tap2Vem2 } from "./haqoxa.js";

export { K6H6ATERAKLINO };

export interface AltaVeb6kek {
  x: number;
  z: number;
  c2w2qa: readonly [ number, number ][];

  p2somani?: number;
}

export const K6H6ATERARADII = [ 0o40, 0o100, 0o200 ];
export const K6H6AT12NAVEK2FE = 0o12;
export const K6H6AALTECAKVANTO = 0o1/0o40;

const KOZUTAFKAQOFXETOCSARA: readonly ( readonly [ number, number, number ] )[] = ( () => {
  const csara: [ number, number, number ][] = [];
  for ( const r of K6H6ATERARADII )
    for ( let s2cax2l = 0o0; s2cax2l < K6H6AT12NAVEK2FE; s2cax2l++ ) {
      const tafkaq = s2cax2l * Math.PI * 0o2 / K6H6AT12NAVEK2FE;
      csara.push([ Math.cos(tafkaq) * r, Math.sin(tafkaq) * r, K6H6ATERAKLINO * r ]);
    }
  return csara;
} )();

export function kf2KozuK6h6L6da(
  l6da: ( x: number, z: number ) => number,
  tsasaSukf2q?: ( x: number, z: number ) => number
): ( x: number, z: number ) => number {
  const teru = tsasaSukf2q
    ? ( x: number, z: number ): number => Math.max(l6da(x, z), tsasaSukf2q(x, z))
    : l6da;

  const hax2ni = new Map<number, Map<number, number>>();
  return ( x: number, z: number ): number => {
    const ix = Math.round(x * K6H6AALTECAKVANTO);
    const iz = Math.round(z * K6H6AALTECAKVANTO);
    let x2pa = hax2ni.get(ix);
    if ( x2pa === undefined ) { x2pa = new Map(); hax2ni.set(ix, x2pa); }
    let baz2 = x2pa.get(iz);
    if ( baz2 === undefined ) {
      const px = ix / K6H6AALTECAKVANTO, pz = iz / K6H6AALTECAKVANTO;
      baz2 = teru(px, pz);
      for ( const [ ofsX, ofsZ, ofsa ] of KOZUTAFKAQOFXETOCSARA )
        baz2 = Math.max(baz2, teru(px + ofsX, pz + ofsZ) - ofsa);
      x2pa.set(iz, baz2);
    }
    return Math.max(teru(x, z), baz2);
  };
}

export const K6H6AVEB6KEKACELO = 0o2000;

const VEB6KEKAKEN2QVEK2FE = 0o2;
export const K6H6AVEB6KEKARADIUSO = Math.hypot(K6H6ATRUAP2SOMANI, K6H6AEKSTERAP2SOMANI);

export function kf2Veb6kekK6h6L6da(
  l6da: ( x: number, z: number ) => number,
  haveb6kek: readonly AltaVeb6kek[],
  tsasaSukf2q?: ( x: number, z: number ) => number
): ( x: number, z: number ) => number {
  const kozunuK6h6L6da = kf2KozuK6h6L6da(l6da, tsasaSukf2q);
  const gelTonoq = new Map<string, AltaVeb6kek>();
  for ( const tonoq of haveb6kek ) {
    if ( !Number.isFinite(tonoq.x) || !Number.isFinite(tonoq.z) ) continue;
    gelTonoq.set(tonoq.x + "," + tonoq.z, tonoq);
  }
  const gelTonoqHac = [ ...gelTonoq.values() ];

  const brakHal6da: number[][] = gelTonoqHac.map(veb6kek =>
    tamc2kBrakHal6da(veb6kek.x, veb6kek.z, veb6kek.c2w2qa,
      veb6kek.c2w2qa.map(() => veb6kek.p2somani ?? K6H6ADIORITAP2SOMANI), kozunuK6h6L6da));

  const b6qaiMaksL6da = gelTonoqHac.map((veb6kek, s2cax2l) => {
    const s2l2me = brakHal6da[ s2cax2l ].filter(Number.isFinite);
    if ( s2l2me.length ) return Math.max(...s2l2me);
    return surGrid(k6h6TeruDeVeb6kek(veb6kek.x, veb6kek.z, veb6kek.c2w2qa,
      K6H6AEKSTERAP2SOMANI, kozunuK6h6L6da).hateru - K6H6AKMARL6DA);
  });

  const VEB6KEKAQAPAHAKVEK2FE = 0o4;
  const BRAKATOLERO = Math.cos(Math.PI / 0o10);

  const brakaVecax2l = ( tonoq: AltaVeb6kek, tx: number, tz: number ): number => {
    let s2cax2l = -0o1, maksGajno = BRAKATOLERO;
    for ( let brakaOfsa = 0o0; brakaOfsa < tonoq.c2w2qa.length; brakaOfsa++ ) {
      const [ dx, dz ] = tonoq.c2w2qa[ brakaOfsa ];
      const sahakani = Math.hypot(dx, dz);
      if ( sahakani < 0o1/0o1000 ) continue;
      const s2cax2lVem2 = ( dx * tx + dz * tz ) / sahakani;
      if ( s2cax2lVem2 > maksGajno ) { maksGajno = s2cax2lVem2; s2cax2l = brakaOfsa; }
    }
    return s2cax2l;
  };
  const l6daJe = ( s2cax2l: number, brakaOfsa: number ): number =>
    brakaOfsa >= 0o0 && Number.isFinite(brakHal6da[ s2cax2l ][ brakaOfsa ]) ? brakHal6da[ s2cax2l ][ brakaOfsa ] : b6qaiMaksL6da[ s2cax2l ];
  const k2fL6da = ( s2cax2l: number, brakaOfsa: number, l6da: number ): void => {
    if ( brakaOfsa >= 0o0 && Number.isFinite(brakHal6da[ s2cax2l ][ brakaOfsa ]) ) brakHal6da[ s2cax2l ][ brakaOfsa ] = l6da;
    else b6qaiMaksL6da[ s2cax2l ] = Math.max(b6qaiMaksL6da[ s2cax2l ], l6da);
  };
  for ( let vepat6ni = 0o0; vepat6ni < VEB6KEKAQAPAHAKVEK2FE; vepat6ni++ ) {
    let ofxetita = false;
    for ( let s2cax2l = 0o0; s2cax2l < gelTonoqHac.length; s2cax2l++ ) {
      for ( let sekvaS2cax2l = s2cax2l + 0o1; sekvaS2cax2l < gelTonoqHac.length; sekvaS2cax2l++ ) {
        const dx = gelTonoqHac[ sekvaS2cax2l ].x - gelTonoqHac[ s2cax2l ].x, dz = gelTonoqHac[ sekvaS2cax2l ].z - gelTonoqHac[ s2cax2l ].z;
        const h6kuni = Math.hypot(dx, dz);
        if ( h6kuni < 0o1 ) continue;
        const ux = dx / h6kuni, uz = dz / h6kuni;

        const brakaOfsaA = brakaVecax2l(gelTonoqHac[ s2cax2l ], ux, uz);
        const brakaOfsaB = brakaVecax2l(gelTonoqHac[ sekvaS2cax2l ], -ux, -uz);
        if ( brakaOfsaA < 0o0 || brakaOfsaB < 0o0 ) continue;
        const s2cax2lL6da = K6H6ATERAKLINO * ( h6kuni - 0o2 * K6H6ATRUAP2SOMANI );
        if ( s2cax2lL6da <= 0o0 ) continue;
        const l6daA = l6daJe(s2cax2l, brakaOfsaA), l6daB = l6daJe(sekvaS2cax2l, brakaOfsaB);
        if ( l6daB - l6daA > s2cax2lL6da ) {
          k2fL6da(s2cax2l, brakaOfsaA, surGrid(l6daB - s2cax2lL6da));
          ofxetita = true;
        } else if ( l6daA - l6daB > s2cax2lL6da ) {
          k2fL6da(sekvaS2cax2l, brakaOfsaB, surGrid(l6daA - s2cax2lL6da));
          ofxetita = true;
        }
      }
    }
    if ( !ofxetita ) break;
  }

  const havem2: Tap2Vem2[] = gelTonoqHac.map((veb6kek, s2cax2l) =>
    kf2Tap2Vem2(veb6kek.c2w2qa,
      veb6kek.c2w2qa.map(() => veb6kek.p2somani ?? K6H6ADIORITAP2SOMANI),
      brakHal6da[ s2cax2l ], b6qaiMaksL6da[ s2cax2l ]));

  const ken2qHac: { x: number; z: number; vem2: Tap2Vem2; maksL6da: number }[][] = [];
  let qox2n2kMinX = 0o0, qox2n2kMinZ = 0o0, qox2n2kSefini = 0o0, qox2n2kL6da = 0o0;
  if ( gelTonoqHac.length ) {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for ( const veb6kek of gelTonoqHac ) {
      const cx = Math.floor(veb6kek.x / K6H6AVEB6KEKACELO);
      const cz = Math.floor(veb6kek.z / K6H6AVEB6KEKACELO);
      if ( cx < minX ) minX = cx;
      if ( cx > maxX ) maxX = cx;
      if ( cz < minZ ) minZ = cz;
      if ( cz > maxZ ) maxZ = cz;
    }
    qox2n2kMinX = minX; qox2n2kMinZ = minZ;
    qox2n2kSefini = maxX - minX + 0o1; qox2n2kL6da = maxZ - minZ + 0o1;
    ken2qHac.length = qox2n2kSefini * qox2n2kL6da;
    for ( let s2cax2l = 0o0; s2cax2l < gelTonoqHac.length; s2cax2l++ ) {
      const veb6kek = gelTonoqHac[ s2cax2l ];
      const gx = Math.floor(veb6kek.x / K6H6AVEB6KEKACELO) - qox2n2kMinX;
      const gz = Math.floor(veb6kek.z / K6H6AVEB6KEKACELO) - qox2n2kMinZ;
      const vecax2l = gx + gz * qox2n2kSefini;
      const vem2 = havem2[ s2cax2l ];
      let maksL6da = vem2.l6da;
      for ( const l6da of vem2.hal6da ) if ( l6da > maksL6da ) maksL6da = l6da;
      ( ken2qHac[ vecax2l ] ??= [] ).push({ x: veb6kek.x, z: veb6kek.z, vem2, maksL6da });
    }
  }

  const tseke1asa = tsasaSukf2q
    ? ( x: number, z: number ): boolean => tsasaSukf2q( x, z ) > -Infinity
    : () => false;
  return ( x, z ) => {
    let l6da = kozunuK6h6L6da(x, z);

    const sozaL6da = tseke1asa(x, z);
    const cx = Math.floor(x / K6H6AVEB6KEKACELO) - qox2n2kMinX;
    const cz = Math.floor(z / K6H6AVEB6KEKACELO) - qox2n2kMinZ;
    for ( let dx = -VEB6KEKAKEN2QVEK2FE; dx <= VEB6KEKAKEN2QVEK2FE; dx++ ) {
      const gx = cx + dx;
      if ( gx < 0o0 || gx >= qox2n2kSefini ) continue;
      for ( let dz = -VEB6KEKAKEN2QVEK2FE; dz <= VEB6KEKAKEN2QVEK2FE; dz++ ) {
        const gz = cz + dz;
        if ( gz < 0o0 || gz >= qox2n2kL6da ) continue;
        const csara = ken2qHac[ gx + gz * qox2n2kSefini ];
        if ( csara === undefined ) continue;
        for ( const tsiq of csara ) {
          const h6kuni = Math.hypot(x - tsiq.x, z - tsiq.z);

          if ( h6kuni > K6H6AVEB6KEKARADIUSO + 0o2 * ( tsiq.maksL6da - l6da ) ) continue;

          const tsiqL6da = tap2L6daJe(tsiq.vem2,
            Math.atan2(z - tsiq.z, x - tsiq.x), h6kuni);

          if ( h6kuni > K6H6AVEB6KEKARADIUSO + 0o2 * ( tsiqL6da - l6da ) ) continue;

          if ( sozaL6da ) continue;
          l6da = Math.max(l6da, tsiqL6da - K6H6AKMARL6DA - K6H6ATERAKLINO
            * Math.max(0o0, h6kuni - K6H6AVEB6KEKARADIUSO));
        }
      }
    }
    return l6da;
  };
}
