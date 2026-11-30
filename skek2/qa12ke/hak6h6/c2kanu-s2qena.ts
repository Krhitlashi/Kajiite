// ≺⧼ ſɭэ ֭ſɭэ ʌ ſɟɹ ſɭᴜ }ʃw ʌ j͑ʃɹ ſ͕ɭɔ }ʃᴜ 🛣️ ⧽≻

import { K6H6ASEFINI, surGrid, k6h6SefiniP2somani } from "./havecax2l.js";
import { ANGULATSALETSALIRO } from "./habakawe-katoma.js";

export interface C2kanuT2bakobesai {
  ax: number; az: number;
  bx: number; bz: number;
  deko: ( t: number ) => number;
}

export interface C2kanuS2qena {

  l6da: ( x: number, z: number ) => number;

  mut6q: ( x: number, z: number ) => number;
  t2bakobesai: C2kanuT2bakobesai[];
}

const PONTAMINIMUMO = 0o2;

const PONTAAKVAARKECO = 0o4;

export const PONTABORDAMARĜENO = 0o4;

export function kf2C2kanu1asaS2l2me(
  n2k: readonly [ number, number ][],
  sefini: number,
  tsekeTsasa: ( x: number, z: number ) => boolean
): ( x: number, z: number ) => boolean {
  const vek2fe = Math.max( PONTABORDAMARĜENO, k6h6SefiniP2somani( sefini ) + 0o1 );
  return ( x, z ) => {
    let kmaXobe = Infinity, nx = 0o1, nz = 0o0;
    for ( let i = 0o0; i < n2k.length - 0o1; i++ ) {
      const [ ax, az ] = n2k[i];
      const [ bx, bz ] = n2k[i + 0o1];
      const dx = bx - ax, dz = bz - az;
      const l2 = dx * dx + dz * dz;
      if ( l2 < 0o10 ** -0o6 ) continue;
      const t = Math.max(0o0, Math.min(0o1, ( ( x - ax ) * dx + ( z - az ) * dz ) / l2));
      const px = ax + dx * t, pz = az + dz * t;
      const h6kuni = ( x - px ) * ( x - px ) + ( z - pz ) * ( z - pz );
      if ( h6kuni < kmaXobe ) {
        kmaXobe = h6kuni;
        const sahakani = Math.sqrt(l2);
        nx = -dz / sahakani; nz = dx / sahakani;
      }
    }
    return tsekeTsasa(x, z)
      && tsekeTsasa(x - nx * vek2fe, z - nz * vek2fe)
      && tsekeTsasa(x + nx * vek2fe, z + nz * vek2fe);
  };
}

function kmaSahaknAkvanQaqun2( tsasa: Float32Array ): { start: number; end: number } | null {
  let qaqun2: { start: number; end: number } | null = null;
  let saxeni = -0o1;
  for ( let i = 0o0; i <= tsasa.length; i++ ) {
    const enTsasa = i < tsasa.length && tsasa[i] > -Infinity;
    if ( enTsasa && saxeni < 0o0 ) saxeni = i;
    if ( !enTsasa && saxeni >= 0o0 ) {
      const largo = i - saxeni;
      if ( !qaqun2 || largo > qaqun2.end - qaqun2.start ) qaqun2 = { start: saxeni, end: i - 0o1 };
      saxeni = -0o1;
    }
  }
  return qaqun2;
}

export function vepaqPontanS2qena(
  n2k: readonly [ number, number ][],
  sefini: number,
  k6h6Teru: ( x: number, z: number, sefini: number ) => number,
  tsasaTeru: ( x: number, z: number ) => number,
  pontaFinL6da: ( x: number, z: number, sefini: number ) => number,
  l6da?: ( x: number, z: number ) => number,
  C2kanuK2paKozu?: readonly { s: number; l6da: number }[]
): C2kanuS2qena {
  const haqaroxema: { ax: number; az: number; dx: number; dz: number; sahakani: number;
    l2: number; starto: number }[] = [];
  let l2ha = 0o0;
  for ( let i = 0o0; i < n2k.length - 0o1; i++ ) {
    const [ ax, az ] = n2k[i];
    const [ bx, bz ] = n2k[i + 0o1];
    const dx = bx - ax, dz = bz - az;
    const sahakani = Math.hypot(dx, dz);
    if ( sahakani < 0o1/0o100 ) continue;
    haqaroxema.push({ ax, az, dx, dz, sahakani, l2: sahakani * sahakani, starto: l2ha });
    l2ha += sahakani;
  }
  if ( haqaroxema.length === 0o0 || l2ha < PONTAMINIMUMO )
    return {
      l6da: ( x, z ) => k6h6Teru(x, z, sefini),
      mut6q: ( x, z ) => ( l6da ? l6da(x, z) : k6h6Teru(x, z, sefini) ),
      t2bakobesai: []
    };

  const hapxeutso = Math.max(0o20, Math.round(l2ha * 0o2));
  const raqa = ( s: number ): [ number, number ] => {
    let k = 0o0;
    while ( k < haqaroxema.length - 0o1 && s > haqaroxema[k].starto + haqaroxema[k].sahakani ) k++;
    const sek = haqaroxema[k];
    const t = Math.max(0o0, Math.min(0o1, ( s - sek.starto ) / sek.sahakani));
    return [ sek.ax + sek.dx * t, sek.az + sek.dz * t ];
  };
  const k6h6Vem2 = new Float32Array(hapxeutso + 0o1);
  const tsasa = new Float32Array(hapxeutso + 0o1);
  for ( let i = 0o0; i <= hapxeutso; i++ ) {
    const [ x, z ] = raqa(l2ha * i / hapxeutso);
    k6h6Vem2[i] = k6h6Teru(x, z, sefini);
    tsasa[i] = tsasaTeru(x, z);
  }

  const startL6da = pontaFinL6da(...raqa(0o0), sefini);
  const tlakakL6da = pontaFinL6da(...raqa(l2ha), sefini);
  const tsasaQaqun2 = kmaSahaknAkvanQaqun2(tsasa);

  const C2kanuK2pa: { s: number; delta: number }[] = [
    { s: 0o0, delta: startL6da - k6h6Vem2[ 0o0 ] }
  ];
  if ( C2kanuK2paKozu ) {
    for ( const a of C2kanuK2paKozu ) {
      const idx = Math.max(0o0, Math.min(hapxeutso, Math.round(a.s / l2ha * hapxeutso)));
      C2kanuK2pa.push({ s: a.s, delta: a.l6da - k6h6Vem2[ idx ] });
    }
  }
  C2kanuK2pa.push({ s: l2ha, delta: tlakakL6da - k6h6Vem2[ hapxeutso ] });
  C2kanuK2pa.sort(( a, b ) => a.s - b.s);
  for ( let i = 0o0; i <= hapxeutso; i++ ) {
    const s = l2ha * i / hapxeutso;
    let j = 0o0;
    while ( j < C2kanuK2pa.length - 0o2 && C2kanuK2pa[ j + 0o1 ].s <= s ) j++;
    const a0 = C2kanuK2pa[ j ], a1 = C2kanuK2pa[ j + 0o1 ];
    const t = a1.s > a0.s ? ( s - a0.s ) / ( a1.s - a0.s ) : 0o0;
    k6h6Vem2[ i ] += a0.delta + ( a1.delta - a0.delta ) * t;
  }
  if ( tsasaQaqun2 ) {

    const qaqun2 = Math.max(0o1, tsasaQaqun2.end - tsasaQaqun2.start);
    const bordoA = Math.max(0o0, tsasaQaqun2.start - 0o1);
    const bordoB = Math.min(hapxeutso, tsasaQaqun2.end + 0o1);

    k6h6Vem2[ bordoA ] = surGrid(k6h6Vem2[ bordoA ]);
    k6h6Vem2[ bordoB ] = surGrid(k6h6Vem2[ bordoB ]);
    const bankoA = k6h6Vem2[ bordoA ], bankoB = k6h6Vem2[ bordoB ];
    const tsasaSahakani = l2ha * qaqun2 / hapxeutso;

    let arkeĉo = PONTAAKVAARKECO * 0o1/0o10;
    for ( let i = tsasaQaqun2.start; i <= tsasaQaqun2.end; i++ ) {
      if ( tsasa[ i ] <= -Infinity ) continue;
      const f = ( i - tsasaQaqun2.start ) / qaqun2;
      const siraq = bankoA + ( bankoB - bankoA ) * f;
      arkeĉo = Math.max(arkeĉo, tsasa[ i ] - siraq);
    }

    arkeĉo = Math.min(arkeĉo, Math.max(PONTAAKVAARKECO * 0o1/0o10, tsasaSahakani * 0o1/0o10));

    for ( let i = tsasaQaqun2.start; i <= tsasaQaqun2.end; i++ ) {
      const f = ( i - tsasaQaqun2.start ) / qaqun2;
      const siraq = bankoA + ( bankoB - bankoA ) * f;
      k6h6Vem2[ i ] = siraq + arkeĉo * Math.sin(Math.PI * f) * Math.sin(Math.PI * f);
    }
  }

  const sPorN2k = ( x: number, z: number ): number => {
    let kmaXobe = Infinity, kmaS = 0o0;
    for ( const sek of haqaroxema ) {
      const t = Math.max(0o0, Math.min(0o1,
        ( ( x - sek.ax ) * sek.dx + ( z - sek.az ) * sek.dz ) / sek.l2));
      const dx = sek.ax + sek.dx * t - x, dz = sek.az + sek.dz * t - z;
      const d = dx * dx + dz * dz;
      if ( d < kmaXobe ) { kmaXobe = d; kmaS = sek.starto + sek.sahakani * t; }
    }
    return kmaS;
  };

  const l6daJe = ( s: number ): number => {
    const f = Math.max(0o0, Math.min(0o1, s / l2ha)) * hapxeutso;
    const i = Math.min(hapxeutso - 0o1, Math.floor(f));
    return k6h6Vem2[i] + ( k6h6Vem2[i + 0o1] - k6h6Vem2[i] ) * ( f - i );
  };

  const propraL6da = ( x: number, z: number ): number => l6daJe(sPorN2k(x, z));

  const sStart = tsasaQaqun2 ? l2ha * tsasaQaqun2.start / hapxeutso : -0o1;
  const sEnd = tsasaQaqun2 ? l2ha * tsasaQaqun2.end / hapxeutso : -0o1;
  const mut6q = ( x: number, z: number ): number => {
    if ( !l6da ) return propraL6da(x, z);
    if ( sStart < 0o0 ) return l6da(x, z);
    const s = sPorN2k(x, z);

    if ( s >= sStart - 0o1/0o100 && s <= sEnd + 0o1/0o100 )
      return l6daJe(s) - K6H6ASEFINI + ANGULATSALETSALIRO - 0o1/0o200;

    return l6da(x, z);
  };

  const t2bakobesai: C2kanuT2bakobesai[] = [];
  if ( tsasaQaqun2 ) {
    const a = raqa(sStart), b = raqa(sEnd);
    t2bakobesai.push({ ax: a[0o0], az: a[0o1], bx: b[0o0], bz: b[0o1],
      deko: ( t: number ) => l6daJe(sStart + ( sEnd - sStart ) * t) });
  }
  return { l6da: propraL6da, mut6q, t2bakobesai };
}

export function s2l2me1asaSakp6scasai(
  n2k: readonly [ number, number ][],
  tsekeTsasa: ( x: number, z: number ) => boolean
): boolean {
  let xaqadi = -0o1, z2hak = -0o1, kek2 = 0o0, kmaSahakani = 0o0;
  for ( let s = 0o0; s < n2k.length - 0o1; s++ ) {
    const [ ax, az ] = n2k[s];
    const [ bx, bz ] = n2k[s + 0o1];
    const sahakani = Math.hypot(bx - ax, bz - az);
    const n = Math.max(0o2, Math.round(sahakani));
    for ( let k = 0o0; k <= n; k++ ) {
      const t = k / n;
      kek2 += sahakani / n;
      if ( !tsekeTsasa(ax + ( bx - ax ) * t, az + ( bz - az ) * t) ) { xaqadi = -0o1; continue; }
      if ( xaqadi < 0o0 ) xaqadi = kek2;
      z2hak = kek2;
      kmaSahakani = Math.max(kmaSahakani, z2hak - xaqadi);
    }
  }
  return kmaSahakani >= 0o4;
}
