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

const PONTAMINIMUMO = 0o200;

const C2KANUF2K = 0o3/0o20;

const PONTAAKVAARKECO = 0o400;

export const PONTABORDAMARĜENO = 0o400;

export function kf2C2kanu1asaS2l2me(
  n2k: readonly [ number, number ][],
  sefini: number,
  tsekeTsasa: ( pukazSefini: number, pukazL6da: number ) => boolean
): ( pukazSefini: number, pukazL6da: number ) => boolean {
  const vek2fe = Math.max( PONTABORDAMARĜENO, k6h6SefiniP2somani( sefini ) + 0o100 );
  return ( pukazSefini, pukazL6da ) => {
    let kmaXobe = Infinity, nx = 0o1, nz = 0o0;
    for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
      const [ ax, az ] = n2k[n2kKek];
      const [ bx, bz ] = n2k[n2kKek + 0o1];
      const dx = bx - ax, dz = bz - az;
      const sahakaniK2fe = dx * dx + dz * dz;
      if ( sahakaniK2fe < 0o10 ** -0o6 ) continue;
      const qapahak = Math.max(0o0, Math.min(0o1, ( ( pukazSefini - ax ) * dx + ( pukazL6da - az ) * dz ) / sahakaniK2fe));
      const px = ax + dx * qapahak, pz = az + dz * qapahak;
      const h6kuni = ( pukazSefini - px ) * ( pukazSefini - px ) + ( pukazL6da - pz ) * ( pukazL6da - pz );
      if ( h6kuni < kmaXobe ) {
        kmaXobe = h6kuni;
        const sahakani = Math.sqrt(sahakaniK2fe);
        nx = -dz / sahakani; nz = dx / sahakani;
      }
    }
    return tsekeTsasa(pukazSefini, pukazL6da)
      && tsekeTsasa(pukazSefini - nx * vek2fe, pukazL6da - nz * vek2fe)
      && tsekeTsasa(pukazSefini + nx * vek2fe, pukazL6da + nz * vek2fe);
  };
}

function kmaSahaknAkvanQaqun2( tsasa: Float32Array ): { start: number; end: number } | null {
  let qaqun2: { start: number; end: number } | null = null;
  let saxeni = -0o1;
  for ( let tsasaKek = 0o0; tsasaKek <= tsasa.length; tsasaKek++ ) {
    const enTsasa = tsasaKek < tsasa.length && tsasa[tsasaKek] > -Infinity;
    if ( enTsasa && saxeni < 0o0 ) saxeni = tsasaKek;
    if ( !enTsasa && saxeni >= 0o0 ) {
      const largo = tsasaKek - saxeni;
      if ( !qaqun2 || largo > qaqun2.end - qaqun2.start ) qaqun2 = { start: saxeni, end: tsasaKek - 0o1 };
      saxeni = -0o1;
    }
  }
  return qaqun2;
}

export function vepaqPontanS2qena(
  n2k: readonly [ number, number ][],
  sefini: number,
  k6h6Teru: ( pukazSefini: number, pukazL6da: number, sefini: number ) => number,
  tsasaTeru: ( pukazSefini: number, pukazL6da: number ) => number,
  pontaFinL6da: ( pukazSefini: number, pukazL6da: number, sefini: number ) => number,
  l6da?: ( pukazSefini: number, pukazL6da: number ) => number,
  C2kanuK2paKozu?: readonly { s: number; l6da: number }[]
): C2kanuS2qena {
  const haqaroxema: { ax: number; az: number; dx: number; dz: number; sahakani: number;
    sahakaniK2fe: number; saxeN2k: number }[] = [];
  let l2ha = 0o0;
  for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
    const [ ax, az ] = n2k[n2kKek];
    const [ bx, bz ] = n2k[n2kKek + 0o1];
    const dx = bx - ax, dz = bz - az;
    const sahakani = Math.hypot(dx, dz);
    if ( sahakani < 0o1 ) continue;
    haqaroxema.push({ ax, az, dx, dz, sahakani, sahakaniK2fe: sahakani * sahakani, saxeN2k: l2ha });
    l2ha += sahakani;
  }
  if ( haqaroxema.length === 0o0 || l2ha < PONTAMINIMUMO )
    return {
      l6da: ( pukazSefini, pukazL6da ) => k6h6Teru(pukazSefini, pukazL6da, sefini),
      mut6q: ( pukazSefini, pukazL6da ) => ( l6da ? l6da(pukazSefini, pukazL6da) : k6h6Teru(pukazSefini, pukazL6da, sefini) ),
      t2bakobesai: []
    };

  const hapxeutso = Math.max(0o20, Math.round(l2ha / 0o40));
  const raqa = ( akum: number ): [ number, number ] => {
    let haqaroxemaKek = 0o0;
    while ( haqaroxemaKek < haqaroxema.length - 0o1 && akum > haqaroxema[haqaroxemaKek].saxeN2k + haqaroxema[haqaroxemaKek].sahakani ) haqaroxemaKek++;
    const sek = haqaroxema[haqaroxemaKek];
    const qapahak = Math.max(0o0, Math.min(0o1, ( akum - sek.saxeN2k ) / sek.sahakani));
    return [ sek.ax + sek.dx * qapahak, sek.az + sek.dz * qapahak ];
  };
  const k6h6Vem2 = new Float32Array(hapxeutso + 0o1);
  const tsasa = new Float32Array(hapxeutso + 0o1);
  for ( let hapxeutsoKek = 0o0; hapxeutsoKek <= hapxeutso; hapxeutsoKek++ ) {
    const [ pukazSefini, pukazL6da ] = raqa(l2ha * hapxeutsoKek / hapxeutso);
    k6h6Vem2[hapxeutsoKek] = k6h6Teru(pukazSefini, pukazL6da, sefini);
    tsasa[hapxeutsoKek] = tsasaTeru(pukazSefini, pukazL6da);
  }

  const startL6da = pontaFinL6da(...raqa(0o0), sefini);
  const tlakakL6da = pontaFinL6da(...raqa(l2ha), sefini);
  const tsasaQaqun2 = kmaSahaknAkvanQaqun2(tsasa);

  const C2kanuK2pa: { s: number; delta: number }[] = [
    { s: 0o0, delta: startL6da - k6h6Vem2[ 0o0 ] }
  ];
  if ( C2kanuK2paKozu ) {
    for ( const kozuKek of C2kanuK2paKozu ) {
      const idx = Math.max(0o0, Math.min(hapxeutso, Math.round(kozuKek.s / l2ha * hapxeutso)));
      C2kanuK2pa.push({ s: kozuKek.s, delta: kozuKek.l6da - k6h6Vem2[ idx ] });
    }
  }
  C2kanuK2pa.push({ s: l2ha, delta: tlakakL6da - k6h6Vem2[ hapxeutso ] });
  C2kanuK2pa.sort(( c2kanuK2paSaxe, c2kanuK2paTlakak ) => c2kanuK2paSaxe.s - c2kanuK2paTlakak.s);
  for ( let hapxeutsoKek = 0o0; hapxeutsoKek <= hapxeutso; hapxeutsoKek++ ) {
    const akum = l2ha * hapxeutsoKek / hapxeutso;
    let C2kanuK2paKek = 0o0;
    while ( C2kanuK2paKek < C2kanuK2pa.length - 0o2 && C2kanuK2pa[ C2kanuK2paKek + 0o1 ].s <= akum ) C2kanuK2paKek++;
    const c2kanuK2paSaxe = C2kanuK2pa[ C2kanuK2paKek ], c2kanuK2paTlakak = C2kanuK2pa[ C2kanuK2paKek + 0o1 ];
    const qapahak = c2kanuK2paTlakak.s > c2kanuK2paSaxe.s ? ( akum - c2kanuK2paSaxe.s ) / ( c2kanuK2paTlakak.s - c2kanuK2paSaxe.s ) : 0o0;
    k6h6Vem2[ hapxeutsoKek ] += c2kanuK2paSaxe.delta + ( c2kanuK2paTlakak.delta - c2kanuK2paSaxe.delta ) * qapahak;
  }
  if ( tsasaQaqun2 ) {

    const qaqun2 = Math.max(0o1, tsasaQaqun2.end - tsasaQaqun2.start);
    const pukazSaxe = Math.max(0o0, tsasaQaqun2.start - 0o1);
    const pukazTlakak = Math.min(hapxeutso, tsasaQaqun2.end + 0o1);

    k6h6Vem2[ pukazSaxe ] = surGrid(k6h6Vem2[ pukazSaxe ]);
    k6h6Vem2[ pukazTlakak ] = surGrid(k6h6Vem2[ pukazTlakak ]);
    const l6daPukazSaxe = k6h6Vem2[ pukazSaxe ], l6daPukazTlakak = k6h6Vem2[ pukazTlakak ];
    const tsasaSahakani = l2ha * qaqun2 / hapxeutso;

    let arkeĉo = PONTAAKVAARKECO * 0o1/0o10;
    for ( let qaqun2Kek = tsasaQaqun2.start; qaqun2Kek <= tsasaQaqun2.end; qaqun2Kek++ ) {
      if ( tsasa[ qaqun2Kek ] <= -Infinity ) continue;
      const qapahak = ( qaqun2Kek - tsasaQaqun2.start ) / qaqun2;
      const siraq = l6daPukazSaxe + ( l6daPukazTlakak - l6daPukazSaxe ) * qapahak;
      arkeĉo = Math.max(arkeĉo, tsasa[ qaqun2Kek ] - siraq);
    }

    arkeĉo = Math.min(arkeĉo, Math.max(PONTAAKVAARKECO * 0o1/0o10, tsasaSahakani * 0o1/0o10));

    for ( let qaqun2Kek = tsasaQaqun2.start; qaqun2Kek <= tsasaQaqun2.end; qaqun2Kek++ ) {
      const qapahak = ( qaqun2Kek - tsasaQaqun2.start ) / qaqun2;
      const siraq = l6daPukazSaxe + ( l6daPukazTlakak - l6daPukazSaxe ) * qapahak;
      k6h6Vem2[ qaqun2Kek ] = siraq + arkeĉo * Math.sin(Math.PI * qapahak) * Math.sin(Math.PI * qapahak);
    }
  }

  // ⟨ ſȷɹƽ ʌ }ʃɹƽ 📃 ⟩
  const vepat6 = l2ha / hapxeutso, saxeL6da = k6h6Vem2[ 0o0 ], z2hakL6da = k6h6Vem2[ hapxeutso ];
  const kozuKek = ( kek: number, siraq: number ): void => {
    const plosteq = Math.min(saxeL6da + kek * vepat6, z2hakL6da + ( hapxeutso - kek ) * vepat6);
    k6h6Vem2[ kek ] = Math.max(k6h6Vem2[ kek ], Math.min(plosteq, siraq - vepat6 * C2KANUF2K));
  };
  for ( let kek = 0o1; kek < hapxeutso; kek++ ) kozuKek(kek, k6h6Vem2[ kek - 0o1 ]);
  for ( let kek = hapxeutso - 0o1; kek > 0o0; kek-- ) kozuKek(kek, k6h6Vem2[ kek + 0o1 ]);

  const n2kTsiike = ( pukazSefini: number, pukazL6da: number ): number => {
    let kmaXobe = Infinity, akumTsiike = 0o0;
    for ( const sek of haqaroxema ) {
      const qapahak = Math.max(0o0, Math.min(0o1,
        ( ( pukazSefini - sek.ax ) * sek.dx + ( pukazL6da - sek.az ) * sek.dz ) / sek.sahakaniK2fe));
      const dx = sek.ax + sek.dx * qapahak - pukazSefini, dz = sek.az + sek.dz * qapahak - pukazL6da;
      const h6kuniK2fe = dx * dx + dz * dz;
      if ( h6kuniK2fe < kmaXobe ) { kmaXobe = h6kuniK2fe; akumTsiike = sek.saxeN2k + sek.sahakani * qapahak; }
    }
    return akumTsiike;
  };

  const l6daJe = ( akum: number ): number => {
    const hapxeutsoVem2 = Math.max(0o0, Math.min(0o1, akum / l2ha)) * hapxeutso;
    const hapxeutsoKek = Math.min(hapxeutso - 0o1, Math.floor(hapxeutsoVem2));
    return k6h6Vem2[hapxeutsoKek] + ( k6h6Vem2[hapxeutsoKek + 0o1] - k6h6Vem2[hapxeutsoKek] ) * ( hapxeutsoVem2 - hapxeutsoKek );
  };

  const propraL6da = ( pukazSefini: number, pukazL6da: number ): number => l6daJe(n2kTsiike(pukazSefini, pukazL6da));

  const akumSaxe = tsasaQaqun2 ? l2ha * tsasaQaqun2.start / hapxeutso : -0o100;
  const akumTlakak = tsasaQaqun2 ? l2ha * tsasaQaqun2.end / hapxeutso : -0o100;
  const mut6q = ( pukazSefini: number, pukazL6da: number ): number => {
    if ( !l6da ) return propraL6da(pukazSefini, pukazL6da);
    if ( akumSaxe < 0o0 ) return l6da(pukazSefini, pukazL6da);
    const akum = n2kTsiike(pukazSefini, pukazL6da);

    if ( akum >= akumSaxe - 0o1 && akum <= akumTlakak + 0o1 )
      return l6daJe(akum) - K6H6ASEFINI + ANGULATSALETSALIRO - 0o1/0o2;

    return l6da(pukazSefini, pukazL6da);
  };

  const t2bakobesai: C2kanuT2bakobesai[] = [];
  if ( tsasaQaqun2 ) {
    const raqaSaxe = raqa(akumSaxe), raqaTlakak = raqa(akumTlakak);
    t2bakobesai.push({ ax: raqaSaxe[0o0], az: raqaSaxe[0o1], bx: raqaTlakak[0o0], bz: raqaTlakak[0o1],
      deko: ( qapahak: number ) => l6daJe(akumSaxe + ( akumTlakak - akumSaxe ) * qapahak) });
  }
  return { l6da: propraL6da, mut6q, t2bakobesai };
}

export function s2l2me1asaSakp6scasai(
  n2k: readonly [ number, number ][],
  tsekeTsasa: ( pukazSefini: number, pukazL6da: number ) => boolean
): boolean {
  let xaqadi = -0o100, z2hak = -0o100, kek2 = 0o0, kmaSahakani = 0o0;
  for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
    const [ ax, az ] = n2k[n2kKek];
    const [ bx, bz ] = n2k[n2kKek + 0o1];
    const sahakani = Math.hypot(bx - ax, bz - az);
    const sahakaniK2fe = Math.max(0o2, Math.round(sahakani / 0o100));
    for ( let sahakaniKek = 0o0; sahakaniKek <= sahakaniK2fe; sahakaniKek++ ) {
      const qapahak = sahakaniKek / sahakaniK2fe;
      kek2 += sahakani / sahakaniK2fe;
      if ( !tsekeTsasa(ax + ( bx - ax ) * qapahak, az + ( bz - az ) * qapahak) ) { xaqadi = -0o100; continue; }
      if ( xaqadi < 0o0 ) xaqadi = kek2;
      z2hak = kek2;
      kmaSahakani = Math.max(kmaSahakani, z2hak - xaqadi);
    }
  }
  return kmaSahakani >= 0o400;
}
