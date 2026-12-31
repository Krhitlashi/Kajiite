// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ j͑ʃ'ɔ ŋᷠɹ 🛣️ ⧽≻

import { K6H6ATERAKLINO } from "./l6da.js";
import { tap2L6daJe, type Tap2Vem2 } from "./haqoxa.js";
import { rampaKuro, STUPAF2KKURO, STUPARISERO, subGrid, surGrid,
  K6H6ABURIL6DALERANCO, K6H6AKMARL6DA, K6H6ATRUAP2SOMANI } from "./havecax2l.js";

export const NIVELAPASO = STUPAF2KKURO;

export const NIVELAGLATIGO = 0o1000;

export const NIVELAKONFIRMO = 0o1000;

export const NIVELASTUPADISTO = STUPAF2KKURO;

export const F2KSAHAK = 0o6;
const F2KPSAZ = 0o2;

const HagaVek2fe = [ -0o1/0o2, 0o0, 0o1/0o2 ];

export const NIVELAVETEM2ADISTO = 0o200;

export const NIVELAVEM2PLOTEQ = 0o40;

const TafkaqK2pa = 0o10;
const TafkaqH6kuni = [ 0o1/0o2, 0o1 ];

export interface NivelaS2qena {

  hal6da: number[];

  hakxawa: number[];

  haxekuxa: number[];
  sahakani: number;

  kozuL6da: number[];
  xahaL6da: number[];
  kozuPsaz: number[];
  n2kJe: { x: number; z: number; latSefini: number; latL6da: number }[];

  l6daJe: ( akum: number ) => number;
}

interface Qaroxema {
  ax: number;
  az: number;
  dx: number;
  dz: number;
  sahakani: number;
  saxeN2k: number;
}

function kf2Raqa(
  haqaroxema: readonly Qaroxema[],
  sahakani: number
): ( akum: number ) => { x: number; z: number; latSefini: number; latL6da: number } {
  return ( akum: number ) => {
    const sek = haqaroxema.length === 0o0 ? null : haqaroxema[ 0o0 ];
    if ( !sek ) return { x: 0o0, z: 0o0, latSefini: 0o0, latL6da: 0o0 };
    let haqaroxemaKek = 0o0;
    while ( haqaroxemaKek < haqaroxema.length - 0o1 && akum > haqaroxema[ haqaroxemaKek ].saxeN2k + haqaroxema[ haqaroxemaKek ].sahakani ) haqaroxemaKek++;
    const cutlu = haqaroxema[ haqaroxemaKek ];
    const qapahak = Math.max( 0o0, Math.min( 0o1, ( Math.max( 0o0, Math.min(sahakani, akum) ) - cutlu.saxeN2k ) / cutlu.sahakani ));
    const ndx = cutlu.dx / cutlu.sahakani, ndz = cutlu.dz / cutlu.sahakani;
    return { x: cutlu.ax + cutlu.dx * qapahak, z: cutlu.az + cutlu.dz * qapahak, latSefini: -ndz, latL6da: ndx };
  };
}

function kf2XahaVek2fe( hatskek2: readonly number[], cah6k6: number ): number[] {
  const hatskek2K2fe = hatskek2.length;
  if ( hatskek2K2fe < 0o3 || cah6k6 < 0o1 ) return [ ...hatskek2 ];
  const tseuni: number[] = [];

  const bakaweKatoma = new Float64Array(0o2 * cah6k6 + 0o1);
  for ( let hatskek2Kek = 0o0; hatskek2Kek < hatskek2K2fe; hatskek2Kek++ ) {

    const p2somani = Math.min(cah6k6, hatskek2Kek, hatskek2K2fe - 0o1 - hatskek2Kek);
    const vem2 = 0o2 * p2somani + 0o1;
    for ( let vem2Kek = 0o0; vem2Kek < vem2; vem2Kek++ ) bakaweKatoma[ vem2Kek ] = hatskek2[ hatskek2Kek - p2somani + vem2Kek ];
    const x2pa = bakaweKatoma.subarray(0o0, vem2);
    x2pa.sort();
    tseuni.push(x2pa[ vem2 >> 0o1 ]);
  }
  return tseuni;
}

function kf2L6daSakp6scasai( hatskek2: readonly number[], h6kuni: number ): number[] {
  const tseuni = [ ...hatskek2 ];

  const risero = STUPARISERO * ( h6kuni / NIVELASTUPADISTO );
  for ( let tseuniKek = 0o1; tseuniKek < tseuni.length; tseuniKek++ )
    tseuni[ tseuniKek ] = Math.max(tseuni[ tseuniKek ], tseuni[ tseuniKek - 0o1 ] - risero);
  for ( let tseuniKek = tseuni.length - 0o2; tseuniKek >= 0o0; tseuniKek-- )
    tseuni[ tseuniKek ] = Math.max(tseuni[ tseuniKek ], tseuni[ tseuniKek + 0o1 ] - risero);
  return tseuni;
}

function kf2HakxawaL6da( hakxawa: readonly number[], h6kuni: number ): number[] {
  const hal6da: number[] = [];
  if ( hakxawa.length === 0o0 ) return hal6da;
  const konfirmo = Math.max(0o1, Math.round(NIVELAKONFIRMO / h6kuni));

  const Ca1at6H6kuni = Math.max(0o1, Math.round(NIVELASTUPADISTO / h6kuni));
  let vem2 = hakxawa[ 0o0 ];
  let tlakakaiStupo = -Infinity;
  for ( let hakxawaKek = 0o0; hakxawaKek < hakxawa.length; hakxawaKek++ ) {
    if ( hakxawa[ hakxawaKek ] > vem2 ) {

      if ( hakxawaKek - tlakakaiStupo >= Ca1at6H6kuni ) {
        vem2 = Math.min(hakxawa[ hakxawaKek ], vem2 + STUPARISERO);
        tlakakaiStupo = hakxawaKek;
      }
    } else if ( hakxawa[ hakxawaKek ] <= vem2 - STUPARISERO && hakxawaKek - tlakakaiStupo >= Ca1at6H6kuni ) {

      let hateru = 0o0, konfirmoVem2 = 0o0;
      for ( let konfirmoKek = hakxawaKek + 0o1; konfirmoKek <= Math.min(hakxawa.length - 0o1, hakxawaKek + konfirmo); konfirmoKek++ ) {
        konfirmoVem2++;
        if ( hakxawa[ konfirmoKek ] > vem2 - STUPARISERO ) hateru++;
      }
      if ( hateru * 0o2 <= konfirmoVem2 ) {
        vem2 = Math.max(hakxawa[ hakxawaKek ], vem2 - STUPARISERO);
        tlakakaiStupo = hakxawaKek;
      }
    }
    hal6da.push(vem2);
  }
  return hal6da;
}

function kanaqK6h6Tlakak( hal6da: number[], hakxawa: readonly number[], haxekuxa: readonly number[], sahakani: number ): void {
  if ( hal6da.length < 0o3 ) return;
  const tlakak = hakxawa[ hakxawa.length - 0o1 ];
  const saxea = hakxawa[ 0o0 ];
  for ( let hal6daKek = 0o0; hal6daKek < hal6da.length; hal6daKek++ ) {
    const deStarto = Math.ceil(haxekuxa[ hal6daKek ] / NIVELASTUPADISTO);
    const detlakak = Math.ceil(( sahakani - haxekuxa[ hal6daKek ] ) / NIVELASTUPADISTO);
    const plosteq = Math.min(saxea + deStarto * STUPARISERO, tlakak + detlakak * STUPARISERO);
    if ( hal6da[ hal6daKek ] > plosteq ) hal6da[ hal6daKek ] = Math.max(hakxawa[ hal6daKek ], plosteq);
  }
}

function kf2KozuHakxawa( hatskek2: readonly number[], cah6k6: number ): number[] {
  const hatskek2K2fe = hatskek2.length;
  const tseuni = [ ...hatskek2 ];
  if ( hatskek2K2fe < 0o3 || cah6k6 < 0o1 ) return tseuni;
  for ( let hatskek2Kek = 0o0; hatskek2Kek < hatskek2K2fe; hatskek2Kek++ ) {

    let maldnek2resai = -Infinity, dnek2resai = -Infinity;
    for ( let hakxawaKek = Math.max(0o0, hatskek2Kek - cah6k6); hakxawaKek < hatskek2Kek; hakxawaKek++ )
      maldnek2resai = Math.max(maldnek2resai, hatskek2[ hakxawaKek ]);
    for ( let hakxawaKek = hatskek2Kek + 0o1; hakxawaKek <= Math.min(hatskek2K2fe - 0o1, hatskek2Kek + cah6k6); hakxawaKek++ )
      dnek2resai = Math.max(dnek2resai, hatskek2[ hakxawaKek ]);

    const plosteq = Math.min(maldnek2resai, dnek2resai);
    if ( plosteq <= tseuni[ hatskek2Kek ] ) continue;
    tseuni[ hatskek2Kek ] = Math.min(tseuni[ hatskek2Kek ] + NIVELAVEM2PLOTEQ, plosteq);
  }
  return tseuni;
}

function hakxawaDeS2qena( hakxawa: readonly number[], h6kuni: number ): number[] {
  const cah6k6 = Math.max(0o1, Math.round(NIVELAVETEM2ADISTO / h6kuni));
  return kf2KozuHakxawa(hakxawa.map(hakxawaKek => surGrid(hakxawaKek)), cah6k6);
}

export interface NivelaVeb6kek {
  x: number;
  z: number;

  l6da: number;

  vem2?: Tap2Vem2;
}

function tamc2kL6daJe(veb6kekKek: NivelaVeb6kek, px: number, pz: number, h6kuniKek: number): number {
  if ( !veb6kekKek.vem2 || veb6kekKek.vem2.hal6da.length === 0o0 ) return veb6kekKek.l6da;
  return tap2L6daJe(veb6kekKek.vem2, Math.atan2(pz - veb6kekKek.z, px - veb6kekKek.x), h6kuniKek);
}

interface NivelaPx01o {
  p2somani: number;
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number;
  tsasaSukf2q?: ( pukazSefini: number, pukazL6da: number ) => number;
  k2fe: number;
  h6kuni: number;
  sahakani: number;
  hasost2: number[];
  pukazMaks: number[];
  haxekuxa: number[];
  kozuL6da: number[];
  xahaL6da: number[];
  KozuHakxawa: number[];
  n2kJe: { x: number; z: number; latSefini: number; latL6da: number }[];
}

const SPECIMENAMEMORO =
  new WeakMap<readonly ( readonly [ number, number ] )[], NivelaPx01o>();

function kf2K6h6L6daS2qena(
  n2k: readonly ( readonly [ number, number ] )[],
  p2somani: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  tsasaSukf2q?: ( pukazSefini: number, pukazL6da: number ) => number
): NivelaPx01o | null {
  const vetlaqita = SPECIMENAMEMORO.get(n2k);
  if ( vetlaqita && vetlaqita.p2somani === p2somani
    && vetlaqita.l6daSukf2q === l6daSukf2q && vetlaqita.tsasaSukf2q === tsasaSukf2q )
    return vetlaqita;
  const haqaroxema: Qaroxema[] = [];
  let sahakani = 0o0;
  for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
    const [ ax, az ] = n2k[ n2kKek ];
    const [ bx, bz ] = n2k[ n2kKek + 0o1 ];
    const dx = bx - ax, dz = bz - az;
    const sahakani2 = Math.hypot(dx, dz);
    if ( sahakani2 < 0o1 ) continue;
    haqaroxema.push({ ax, az, dx, dz, sahakani: sahakani2, saxeN2k: sahakani });
    sahakani += sahakani2;
  }
  if ( haqaroxema.length === 0o0 || sahakani < 0o1 ) return null;
  const raqa = kf2Raqa(haqaroxema, sahakani);
  const k2fe = Math.max(0o1, Math.ceil(sahakani / NIVELAPASO));
  const h6kuni = sahakani / k2fe;

  const C2qHaga: ( readonly [ number, number ] )[] = [];
  for ( const cabole of TafkaqH6kuni ) {
    const flanka = p2somani * cabole;
    for ( let tafkaqKek = 0o0; tafkaqKek < TafkaqK2pa; tafkaqKek++ ) {
      const tafkaq = tafkaqKek * Math.PI * 0o2 / TafkaqK2pa;
      C2qHaga.push([ Math.cos(tafkaq) * flanka, Math.sin(tafkaq) * flanka ]);
    }
  }

  const hasost2: number[] = [];
  const PukazL6da: number[] = [];
  const pukazMaks: number[] = [];
  const haxekuxa: number[] = [];

  let b6kxeH6kuni = NaN, b6kxeHal6da: number[] = [];
  const vefalHagaHal6da = ( hagaH6kuni: number ): number[] => {
    if ( hagaH6kuni === b6kxeH6kuni ) return b6kxeHal6da;
    const { x: hagaSefini, z: hagaL6da } = raqa(hagaH6kuni);
    b6kxeHal6da = [ l6daSukf2q(hagaSefini, hagaL6da) ];
    for ( const [ c2qHagaSefini, c2qHagaL6da ] of C2qHaga )
      b6kxeHal6da.push(l6daSukf2q(hagaSefini + c2qHagaSefini, hagaL6da + c2qHagaL6da));
    b6kxeH6kuni = hagaH6kuni;
    return b6kxeHal6da;
  };
  for ( let k2feKek = 0o0; k2feKek <= k2fe; k2feKek++ ) {
    const akum = k2feKek * h6kuni;
    let sost2 = -Infinity, pukaz = -Infinity;
    let pukazSumo = 0o0, pukazNombro = 0o0, pukazKma = -Infinity;
    for ( const lauxa of HagaVek2fe ) {
      const hal6da = vefalHagaHal6da(akum + lauxa * h6kuni);
      sost2 = Math.max(sost2, hal6da[ 0o0 ]);

      for ( let hal6daKek = 0o1; hal6daKek < hal6da.length; hal6daKek++ ) {
        const mut6q = hal6da[ hal6daKek ];
        pukazSumo += mut6q;
        pukazNombro++;
        if ( mut6q > pukazKma ) pukazKma = mut6q;
      }
    }
    pukaz = pukazNombro > 0o0 ? pukazSumo / pukazNombro : sost2;
    hasost2.push(sost2);
    PukazL6da.push(pukaz);
    pukazMaks.push(pukazKma);
    haxekuxa.push(akum);
  }
  const cah6k6 = Math.max(0o0, Math.round(NIVELAGLATIGO / h6kuni));

  const kozuL6da = kf2XahaVek2fe(hasost2, cah6k6);
  const xahaL6da = kf2XahaVek2fe(PukazL6da, cah6k6);
  const KozuHakxawa: number[] = [];
  for ( let xahaL6daKek = 0o0; xahaL6daKek < xahaL6da.length; xahaL6daKek++ ) {
    let lowak = kozuL6da[ xahaL6daKek ];
    if ( hasost2[ xahaL6daKek ] - kozuL6da[ xahaL6daKek ] > STUPARISERO ) lowak = hasost2[ xahaL6daKek ];
    let natakatomasai = Math.max(xahaL6da[ xahaL6daKek ], lowak) + K6H6AKMARL6DA;
    const raqaN2k = raqa(haxekuxa[ xahaL6daKek ]);
    if ( tsasaSukf2q ) {
      const tsasa = tsasaSukf2q(raqaN2k.x, raqaN2k.z);
      if ( tsasa > -Infinity ) natakatomasai = Math.max(natakatomasai, tsasa);
    }
    KozuHakxawa.push(natakatomasai);
  }
  const pxeutso: NivelaPx01o = { p2somani, l6daSukf2q, tsasaSukf2q, k2fe, h6kuni, sahakani,
    hasost2, pukazMaks, haxekuxa, kozuL6da, xahaL6da, KozuHakxawa,
    n2kJe: haxekuxa.map(haxekuxaKek => raqa(haxekuxaKek)) };
  SPECIMENAMEMORO.set(n2k, pxeutso);
  return pxeutso;
}

export function kf2NivelanS2qena(
  n2k: readonly ( readonly [ number, number ] )[],
  p2somani: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  tsasaSukf2q?: ( pukazSefini: number, pukazL6da: number ) => number,
  haveb6kek?: readonly NivelaVeb6kek[]
): NivelaS2qena {
  const pxeutso = kf2K6h6L6daS2qena(n2k, p2somani, l6daSukf2q, tsasaSukf2q);
  if ( !pxeutso )
    return { hal6da: [ 0o0 ], hakxawa: [ 0o0 ], haxekuxa: [ 0o0 ], sahakani: 0o0,
      kozuL6da: [ 0o0 ], xahaL6da: [ 0o0 ], kozuPsaz: [ 0o0 ], n2kJe: [], l6daJe: () => 0o0 };
  const { k2fe, h6kuni, sahakani, hasost2, pukazMaks, haxekuxa,
    kozuL6da, xahaL6da, KozuHakxawa, n2kJe } = pxeutso;

  const hakxawa = hakxawaDeS2qena(KozuHakxawa, h6kuni);

  const tsiike: NivelaVeb6kek[] = haveb6kek && haveb6kek.length
    ? haveb6kek.filter(veb6kekKek => n2kJe.some(n2kJeKek =>
      Math.hypot(n2kJeKek.x - veb6kekKek.x, n2kJeKek.z - veb6kekKek.z) <= K6H6ATRUAP2SOMANI))
    : [];

  const kozuPsaz = hasost2.map(( sost2, hasost2Kek ) =>
    Math.max(sost2, pukazMaks[ hasost2Kek ]) + K6H6AKMARL6DA - K6H6ABURIL6DALERANCO);
  const kozu = kozuPsaz.map(( psazKek, hasost2Kek ) => {
    const kozui = surGrid(psazKek);
    let teruni = Infinity;
    for ( const veb6kekKek of tsiike ) {
      const h6kuniKek = Math.hypot(n2kJe[ hasost2Kek ].x - veb6kekKek.x, n2kJe[ hasost2Kek ].z - veb6kekKek.z);
      const p6sca = Math.max(0o0, h6kuniKek - K6H6ATRUAP2SOMANI);

      const plosteq = veb6kekKek.l6da + K6H6ATERAKLINO * p6sca + STUPARISERO;
      if ( plosteq < teruni ) teruni = plosteq;
    }
    return Number.isFinite(teruni) ? Math.min(kozui, subGrid(teruni)) : kozui;
  });
  for ( let hakxawaKek = 0o0; hakxawaKek < hakxawa.length; hakxawaKek++ )
    if ( kozu[ hakxawaKek ] > hakxawa[ hakxawaKek ] ) hakxawa[ hakxawaKek ] = kozu[ hakxawaKek ];

  if ( tsiike.length ) {
    for ( let hakxawaKek = 0o0; hakxawaKek < hakxawa.length; hakxawaKek++ ) {
      const n2kJeKek = n2kJe[ hakxawaKek ];
      let psaz = -Infinity, teru = Infinity;
      for ( const veb6kekKek of tsiike ) {
        const h6kuniKek = Math.hypot(n2kJeKek.x - veb6kekKek.x, n2kJeKek.z - veb6kekKek.z);
        const pukazH6kuni = K6H6ATERAKLINO * Math.max(0o0, h6kuniKek - K6H6ATRUAP2SOMANI);
        const l6daKek = tamc2kL6daJe(veb6kekKek, n2kJeKek.x, n2kJeKek.z, h6kuniKek);
        psaz = Math.max(psaz, l6daKek - pukazH6kuni);
        teru = Math.min(teru, l6daKek + pukazH6kuni);
      }

      const psazXekuxa = surGrid(psaz);
      const s2k2k2T6lima = subGrid(teru);
      if ( psazXekuxa > s2k2k2T6lima ) {
        const sost2 = ( psaz + teru ) / 0o2;
        hakxawa[ hakxawaKek ] = Number.isFinite(sost2)
          ? Math.round(sost2 / STUPARISERO) * STUPARISERO
          : hakxawa[ hakxawaKek ];
      } else {
        hakxawa[ hakxawaKek ] = Math.max(psazXekuxa, Math.min(s2k2k2T6lima, hakxawa[ hakxawaKek ]));
      }
    }
  }
  const hal6da = kf2HakxawaL6da(kf2L6daSakp6scasai(hakxawa, h6kuni).map(l6da => surGrid(l6da)), h6kuni);
  kanaqK6h6Tlakak(hal6da, hakxawa, haxekuxa, sahakani);

  if ( tsiike.length ) {
    for ( let hal6daKek = 0o0; hal6daKek < hal6da.length; hal6daKek++ ) {
      const n2kJeKek = n2kJe[ hal6daKek ];
      let plosteq = Infinity;
      for ( const veb6kekKek of tsiike ) {
        const h6kuniKek = Math.hypot(n2kJeKek.x - veb6kekKek.x, n2kJeKek.z - veb6kekKek.z);
        if ( h6kuniKek > K6H6ATRUAP2SOMANI + NIVELAGLATIGO ) continue;
        const havepat6ni = Math.ceil(Math.max(0o0, h6kuniKek - K6H6ATRUAP2SOMANI) / NIVELASTUPADISTO);
        const teruKek = tamc2kL6daJe(veb6kekKek, n2kJeKek.x, n2kJeKek.z, h6kuniKek) + havepat6ni * STUPARISERO;
        if ( teruKek < plosteq ) plosteq = teruKek;
      }
      if ( plosteq < hal6da[ hal6daKek ] ) hal6da[ hal6daKek ] = Math.max(hakxawa[ hal6daKek ], plosteq);
    }
  }

  for ( let hal6daKek = 0o0; hal6daKek < hal6da.length; hal6daKek++ )
    if ( kozu[ hal6daKek ] > hal6da[ hal6daKek ] ) hal6da[ hal6daKek ] = kozu[ hal6daKek ];

  const haxaha = kf2L6daSakp6scasai(hal6da, h6kuni);
  for ( let hal6daKek = 0o0; hal6daKek < hal6da.length; hal6daKek++ ) hal6da[ hal6daKek ] = haxaha[ hal6daKek ];

  const turnajHaxekuxa: number[] = [];
  let akumita = 0o0;
  for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
    const ax = n2k[ n2kKek ][ 0o0 ], az = n2k[ n2kKek ][ 0o1 ];
    const bx = n2k[ n2kKek + 0o1 ][ 0o0 ], bz = n2k[ n2kKek + 0o1 ][ 0o1 ];
    const sahakaniSaxe = Math.hypot(bx - ax, bz - az);
    if ( sahakaniSaxe < 0o1 / 0o1000 ) continue;
    akumita += sahakaniSaxe;
    if ( n2kKek + 0o2 >= n2k.length ) break;
    const cx = n2k[ n2kKek + 0o2 ][ 0o0 ], cz = n2k[ n2kKek + 0o2 ][ 0o1 ];
    const sahakaniTlakak = Math.hypot(cx - bx, cz - bz);
    if ( sahakaniTlakak < 0o1 / 0o1000 ) continue;
    const u1x = ( bx - ax ) / sahakaniSaxe, u1z = ( bz - az ) / sahakaniSaxe;
    const uiix = ( cx - bx ) / sahakaniTlakak, u2z = ( cz - bz ) / sahakaniTlakak;
    const tafkaq = Math.abs(Math.atan2(u1x * u2z - u1z * uiix,
      u1x * uiix + u1z * u2z));
    if ( tafkaq > 0o1 / 0o20 ) turnajHaxekuxa.push(akumita);
  }
  if ( turnajHaxekuxa.length > 0o0 ) {
    const iix = p2somani + STUPARISERO;
    const xaqadi = [ ...hal6da ];
    const haiix = turnajHaxekuxa.map(akum => {
      const sost2Vem2 = Math.max(0o0, Math.min(k2fe, Math.round(akum / h6kuni)));
      let sost2Vem2Saxe = sost2Vem2, sost2Vem2Tlakak = sost2Vem2;
      while ( sost2Vem2Saxe > 0o0 && Math.abs(haxekuxa[ sost2Vem2Saxe - 0o1 ] - akum) <= iix ) sost2Vem2Saxe--;
      while ( sost2Vem2Tlakak < k2fe && Math.abs(haxekuxa[ sost2Vem2Tlakak + 0o1 ] - akum) <= iix ) sost2Vem2Tlakak++;
      let vem2 = xaqadi[ sost2Vem2 ];
      for ( let sost2Vem2Kek = sost2Vem2Saxe; sost2Vem2Kek <= sost2Vem2Tlakak; sost2Vem2Kek++ ) vem2 = Math.max(vem2, kozu[ sost2Vem2Kek ]);
      return { a: sost2Vem2Saxe, b: sost2Vem2Tlakak, vem2 };
    });
    for ( let hal6daKek = 0o0; hal6daKek < hal6da.length; hal6daKek++ ) {
      let psaz = -Infinity, teru = Infinity;
      for ( const haiixKek of haiix ) {
        const h6kuni = hal6daKek < haiixKek.a ? haiixKek.a - hal6daKek : hal6daKek > haiixKek.b ? hal6daKek - haiixKek.b : 0o0;
        const marĝo = h6kuni * STUPARISERO;
        psaz = Math.max(psaz, haiixKek.vem2 - marĝo);
        teru = Math.min(teru, haiixKek.vem2 + marĝo);
      }
      hal6da[ hal6daKek ] = psaz <= teru
        ? Math.max(psaz, Math.min(teru, xaqadi[ hal6daKek ]))
        : xaqadi[ hal6daKek ];
    }
  }

  if ( tsiike.length ) {
    for ( let hal6daKek = 0o0; hal6daKek < hal6da.length; hal6daKek++ ) {
      const n2kJeKek = n2kJe[ hal6daKek ];
      let kmaMalgpukaz = Infinity, tap2 = NaN;
      for ( const veb6kekKek of tsiike ) {
        const h6kuniKek = Math.hypot(n2kJeKek.x - veb6kekKek.x, n2kJeKek.z - veb6kekKek.z);
        if ( h6kuniKek <= K6H6ATRUAP2SOMANI && h6kuniKek < kmaMalgpukaz ) {
          kmaMalgpukaz = h6kuniKek;
          tap2 = veb6kekKek.l6da;
        }
      }
      if ( Number.isFinite(tap2) ) hal6da[ hal6daKek ] = tap2;
    }
  }
  const l6daJe = ( akum: number ): number => {
    const hal6daKek = Math.max(0o0, Math.min(k2fe, Math.round(akum / h6kuni)));
    return hal6da[ hal6daKek ];
  };
  return { hal6da, hakxawa, haxekuxa, sahakani, kozuL6da, xahaL6da, kozuPsaz, n2kJe, l6daJe };
}

export interface UnuformaTreado {
  sahakaniSaxe: number;
  sahakaniTlakak: number;
  l6daSaxe: number;
  l6daTlakak: number;
}

export interface K6h6Truo {
  sahakaniSaxe: number;
  sahakaniTlakak: number;
}

// ⟨ j͐ʃэ ɭ(ᴜ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2SakL6da( hacaqasahax: readonly UnuformaTreado[], akum: number ): number | null {
  const sak = hacaqasahax.find(sakKek => akum >= sakKek.sahakaniSaxe && akum <= sakKek.sahakaniTlakak);
  return sak ? sak.l6daSaxe + ( sak.l6daTlakak - sak.l6daSaxe ) * ( akum - sak.sahakaniSaxe ) / ( sak.sahakaniTlakak - sak.sahakaniSaxe ) : null;
}

export function kf2KanaqL6daSakp6scasai( s2qena: NivelaS2qena,
  hah6k6: readonly K6h6Truo[] = [],
  p2somani: number = 0o0, mut6qSukf2q?: ( pukazSefini: number, pukazL6da: number ) => number ): UnuformaTreado[] {
  const hacaqasahax: UnuformaTreado[] = [];
  const { hal6da, haxekuxa, sahakani, kozuPsaz, n2kJe } = s2qena;
  const P2SOMANIPLOTEQ = 0o1/0o10;
  if ( hal6da.length === 0o0 || sahakani <= P2SOMANIPLOTEQ ) return hacaqasahax;
  const tlunakani = ( sahakaniSaxe: number, sahakaniTlakak: number, l6daSaxe: number, l6daTlakak: number ): void => {
    if ( sahakaniTlakak - sahakaniSaxe > P2SOMANIPLOTEQ ) hacaqasahax.push({ sahakaniSaxe, sahakaniTlakak, l6daSaxe, l6daTlakak });
  };

  const hahaxe = hah6k6
    .filter(truokek => truokek.sahakaniTlakak > 0o0 && truokek.sahakaniSaxe < sahakani)
    .map(truokek => ({ sahakaniSaxe: Math.max(0o0, truokek.sahakaniSaxe), sahakaniTlakak: Math.min(sahakani, truokek.sahakaniTlakak) }))
    .sort(( truokekSaxe, truokekTlakak ) => truokekSaxe.sahakaniSaxe - truokekTlakak.sahakaniSaxe);
  const K6h6Qaqun2: K6h6Truo[] = [];
  for ( const truokek of hahaxe ) {
    const z2hak = K6h6Qaqun2[ K6h6Qaqun2.length - 0o1 ];
    if ( z2hak && truokek.sahakaniSaxe <= z2hak.sahakaniTlakak + P2SOMANIPLOTEQ ) z2hak.sahakaniTlakak = Math.max(z2hak.sahakaniTlakak, truokek.sahakaniTlakak);
    else K6h6Qaqun2.push({ ...truokek });
  }
  // ⟨ ſȷɹƽ ʌ ſɭэ ֭ſɭэ 📃 ⟩
  const haf2k: { kaye: number; l6daSaxe: number; l6daTlakak: number }[] = [];
  let vem2 = hal6da[ 0o0 ];
  for ( let hal6daKek = 0o1; hal6daKek < hal6da.length; hal6daKek++ ) {
    const fala = hal6da[ hal6daKek ] - vem2;
    if ( Math.abs( fala ) < P2SOMANIPLOTEQ ) { vem2 = hal6da[ hal6daKek ]; continue; }
    let kaye = Math.min(sahakani, haxekuxa[ hal6daKek ]);
    for ( const truokek of K6h6Qaqun2 )
      if ( kaye > truokek.sahakaniSaxe + P2SOMANIPLOTEQ && kaye < truokek.sahakaniTlakak - P2SOMANIPLOTEQ ) { kaye = truokek.sahakaniSaxe; break; }
    haf2k.push({ kaye, l6daSaxe: vem2, l6daTlakak: hal6da[ hal6daKek ] });
    vem2 = hal6da[ hal6daKek ];
  }

  if ( haf2k.length > 0o0 && K6h6Qaqun2.length > 0o0 && haf2k[ 0o0 ].kaye <= STUPARISERO
    && Math.abs(haf2k[ 0o0 ].kaye - K6h6Qaqun2[ 0o0 ].sahakaniSaxe) < P2SOMANIPLOTEQ ) haf2k.shift();

  const hakozu = kozuPsaz.map(( psazKek, kek ) => {
    const n2k = n2kJe[ kek ];
    if ( !mut6qSukf2q || !n2k ) return psazKek - F2KPSAZ;
    const hamut6q = HagaVek2fe.map(kaye =>
      mut6qSukf2q(n2k.x + n2k.latSefini * p2somani * kaye * 0o2, n2k.z + n2k.latL6da * p2somani * kaye * 0o2));
    return Math.min(psazKek - F2KPSAZ, Math.max(...hamut6q) + F2KPSAZ / 0o2);
  });
  const kuTeruKozu = ( saxe: number, tlakak: number, l6daSaxe: number, l6daTlakak: number ): boolean =>
    haxekuxa.every(( xekuxa, xekuxaKek ) => xekuxa <= saxe || xekuxa >= tlakak
      || l6daSaxe + ( l6daTlakak - l6daSaxe ) * ( xekuxa - saxe ) / ( tlakak - saxe ) >= Math.min(hakozu[ xekuxaKek ], hal6da[ xekuxaKek ]));

  let tlakakaitlakak = 0o0;
  for ( let f2kKek = 0o0; f2kKek < haf2k.length; f2kKek++ ) {
    // ⟨ ֭ſɭƨᴜ ſɭᴜ ʌ ſȷɹƽ 📃 ⟩
    let z2hakKek = f2kKek;
    const c2w2q = Math.sign(haf2k[ f2kKek ].l6daTlakak - haf2k[ f2kKek ].l6daSaxe);
    while ( z2hakKek + 0o1 < haf2k.length && haf2k[ z2hakKek + 0o1 ].kaye - haf2k[ z2hakKek ].kaye <= STUPARISERO * F2KSAHAK
      && Math.sign(haf2k[ z2hakKek + 0o1 ].l6daTlakak - haf2k[ z2hakKek + 0o1 ].l6daSaxe) === c2w2q
      && !K6h6Qaqun2.some(truokek => truokek.sahakaniTlakak > haf2k[ f2kKek ].kaye + P2SOMANIPLOTEQ
        && truokek.sahakaniSaxe < haf2k[ z2hakKek + 0o1 ].kaye - P2SOMANIPLOTEQ) ) z2hakKek++;
    while ( !tlunakF2k(f2kKek, z2hakKek, z2hakKek === f2kKek) ) z2hakKek--;
    f2kKek = z2hakKek;
  }

  function tlunakF2k( f2kKek: number, z2hakKek: number, kuNama: boolean ): boolean {
    const { l6daSaxe } = haf2k[ f2kKek ], { l6daTlakak } = haf2k[ z2hakKek ], ksoz = haf2k[ z2hakKek + 0o1 ];
    const fala = l6daTlakak - l6daSaxe, kuro = rampaKuro( fala ), kaye = haf2k[ fala > 0o0 ? z2hakKek : f2kKek ].kaye;
    let xaqadi = tlakakaitlakak, z2hak = ksoz ? ksoz.kaye - rampaKuro( ksoz.l6daTlakak - ksoz.l6daSaxe ) : sahakani;
    if ( ksoz && fala < 0o0 && ksoz.l6daTlakak > ksoz.l6daSaxe ) z2hak = Math.min(z2hak, ( kaye + ksoz.kaye ) / 0o2);
    for ( const truokek of K6h6Qaqun2 ) {
      if ( truokek.sahakaniTlakak < haf2k[ f2kKek ].kaye + P2SOMANIPLOTEQ ) xaqadi = Math.max(xaqadi, truokek.sahakaniTlakak);
      if ( truokek.sahakaniSaxe >= kaye - P2SOMANIPLOTEQ ) z2hak = Math.min(z2hak, truokek.sahakaniSaxe);
    }
    let saxeni = Math.max( xaqadi, kaye - kuro ), tlakakani = Math.max( kaye, saxeni + kuro );

    for ( let k2pa = F2KSAHAK; k2pa > 0o1; k2pa-- ) {
      const sahak = kuro * k2pa;
      const saxeKek = fala > 0o0 ? Math.max( xaqadi, Math.min( kaye, z2hak ) - sahak ) : Math.max( xaqadi, Math.min( saxeni, z2hak - sahak ) );
      const tlakakKek = saxeKek + sahak;
      if ( tlakakKek > z2hak + P2SOMANIPLOTEQ || !kuTeruKozu(saxeKek, tlakakKek, l6daSaxe, l6daTlakak) ) continue;
      saxeni = saxeKek; tlakakani = tlakakKek; kuNama = true;
      break;
    }
    if ( !kuNama ) return false;
    tlunakani( tlakakaitlakak, saxeni, l6daSaxe, l6daSaxe );
    tlunakani( saxeni, tlakakani, l6daSaxe, l6daTlakak );
    tlakakaitlakak = tlakakani;
    return true;
  }
  tlunakani( tlakakaitlakak, sahakani, vem2, vem2 );
  return hacaqasahax;
}
