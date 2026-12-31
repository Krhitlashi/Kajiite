// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɟᴜ j͑ʃᴜ ſɟᴜ ſɭᴜ ſɭᴜ̭ᴜ j͑ʃᴜꞇ 📃 ⧽≻

import type { KozuQox2n2k } from "./xaha-kozu.js";
import { subRuva } from "./ruva.js";
import { xaha, baz2Tona } from "../k2fe/fkabe.js";
import { tboS2k6h6 } from "./s2k6h6.js";
import type { LasTsiq } from "./1asa-vek2fe.js";

const KANALOKONTINENTO = 0o1;
const KANALOJaqo = 0o2;
const KANALOHAKHACAHT2 = 0o3;
const KANALOONDETOJ = 0o4;
const KANALOPLANTOJ = 0o5;
const KANALOBESTOJ = 0o10;
const KANALOMONTARASEMO = 0o11;
const KANALOKARAKT6LIMA = 0o12;
const KANALO1ASA1EQAI = 0o13;
const KANALOPUQ21O = 0o14;

// ⟪ ſןw ſ͕ɭɹ ſᶘɜ 📃 ⟫
const PUQ21OPAL6 = 0o17000;
const BS21ASAPAL6 = 0o4400;

const KONTINENTASKALO = 0o42000;
const JAQOSAHAKANI = 0o16000;
const HAKILASKALO = 0o11000;
const ONDETASKALO = 0o3200;
const KONTINENTAFORTO = 0o5600;
const KONTINENTAL6DA = 0o200;
const JAQOFORTO = 0o4400;
const HAKILAFORTO = 0o1400;
const ONDETAFORTO = 0o1000;

const KONTINENTAMEDIANO = 0o1/0o2;
const MONTARAKVANTILO = 0o70/0o100;
const MONTARASOJLLO = 0o5/0o100;
const MONTARASOJLHI = 0o10/0o100;
const KARAKTERABAZO = 0o7/0o10;
const KARAKTERAVARIO = 0o6/0o10;

const BIOMOJAQO = 0o1;
const BIOMOVALO = 0o2;
const BIOMOEBENAJXO = 0o3;
const BIOMOAKVAJPLANTOJ = 0o4;
const BIOMOEKVIZETO = 0o5;
const BIOMO1ASA1EQAI = 0o6;
const BS2QACACU = 0o7;
const BS2QAH21ASA = 0o10;
const BS2C2S2Z = 0o11;
const BS2GEWE = 0o12;
const BIOMAMONTAL6DA = 0o2200;
const BIOMAVALAL6DA = 0o400;

const BESTOAKVA = 0o1;
const BESTOPETRELA = 0o2;
const BESTONPC = 0o4;

const FONTAMINIMUMAL6DA = 0o2000;
const FONTADISTANCO = 0o4000;
const FONTAKVANTO = 0o24;
const S2K6H6FONTAKVANTO = 0o40;
const S2K6H6FONTAL6DA = 0o1400;
const FONTAFLUO = 0o20;

const PLANEDOFORTO = 0o1 * 0o150/0o100;
const PLANEDOFORTO2 = 0o1 * 0o650/0o100;
const PLANEDOTERPROCENTO = 0o51/0o100;
const PLANEDOAKVOPROF = 0o2400;
const PLANEDOMONTOJ = 0o3400;

export interface PlanedaKrado {
  grandeco: number;
  l6da: Float32Array;
  habs2: Uint8Array;
  tsasaMasko: Uint8Array;
  vem2: number;
}

export interface GeneritaT6lima {
  ruva: number;
  l6da: ( x: number, z: number ) => number;
  tsasaMasko: Uint8Array;
  habs2: Uint8Array;
  hapaga: Uint8Array;
  hatsiq: LasTsiq[];
  jaqoRuvaKozunu: number;
  planedo: boolean;
  planedoKrado: PlanedaKrado | null;
  qox2n2k: KozuQox2n2k;
}

function miksu( a: number, b: number, s: number ): number {
  let n = ( Math.imul(a, 0x1B873593) ^ Math.imul(b, 0x27D4EB2D) ^ s ) | 0o0;
  n = Math.imul(n ^ ( n >>> 0o15 ), 0x85EBCA6B);
  return ( ( n ^ ( n >>> 0o13 ) ) >>> 0o0 ) / 0o40000000000;
}

function famaf( x: number, z: number, s: number ): number {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const u = xaha(fx);
  const v = xaha(fz);
  const a = miksu(ix, iz, s);
  const b = miksu(ix + 0o1, iz, s);
  const c = miksu(ix, iz + 0o1, s);
  const d = miksu(ix + 0o1, iz + 0o1, s);
  return a + ( b - a ) * u + ( c - a ) * v + ( a - b - c + d ) * u * v;
}

function multoblaFamaf( x: number, z: number, oktoj: number, s: number ): number {
  let tlunakani = 0o0, s2karanu = 0o1, xiix2q = 0o0, f = 0o1;
  for ( let i = 0o0; i < oktoj; i++ ) {
    tlunakani += s2karanu * famaf(x * f, z * f, s + i * 0x51ED27);
    xiix2q += s2karanu;
    s2karanu *= 0o1/0o2;
    f *= 0o2;
  }
  return tlunakani / xiix2q;
}

function kresto( x: number, z: number, oktoj: number, s: number ): number {
  let tlunakani = 0o0, s2karanu = 0o1, xiix2q = 0o0, f = 0o1;
  for ( let i = 0o0; i < oktoj; i++ ) {
    const n = famaf(x * f, z * f, s + i * 0x27D4EB2D);
    const k = 0o1 - Math.abs(0o2 * n - 0o1);
    tlunakani += k * k * s2karanu;
    xiix2q += s2karanu;
    s2karanu *= 0o1/0o2;
    f *= 0o2;
  }
  return tlunakani / xiix2q;
}

function miksu3( a: number, b: number, c: number, s: number ): number {
  let n = ( Math.imul(a, 0x1B873593) ^ Math.imul(b, 0x27D4EB2D)
    ^ Math.imul(c, 0x165667B1) ^ s ) | 0o0;
  n = Math.imul(n ^ ( n >>> 0o15 ), 0x85EBCA6B);
  n = Math.imul(n ^ ( n >>> 0o13 ), 0xC2B2AE35);
  return ( ( n ^ ( n >>> 0o16 ) ) >>> 0o0 ) / 0o40000000000;
}

function famaf3( x: number, y: number, z: number, s: number ): number {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const u = xaha(x - ix), v = xaha(y - iy), w = xaha(z - iz);
  const a = miksu3(ix, iy, iz, s), b = miksu3(ix + 0o1, iy, iz, s);
  const c = miksu3(ix, iy + 0o1, iz, s), d = miksu3(ix + 0o1, iy + 0o1, iz, s);
  const e = miksu3(ix, iy, iz + 0o1, s), f = miksu3(ix + 0o1, iy, iz + 0o1, s);
  const g = miksu3(ix, iy + 0o1, iz + 0o1, s), h = miksu3(ix + 0o1, iy + 0o1, iz + 0o1, s);
  const ab = a + ( b - a ) * u, cd = c + ( d - c ) * u;
  const ef = e + ( f - e ) * u, gh = g + ( h - g ) * u;
  const aba = ab + ( cd - ab ) * v, efa = ef + ( gh - ef ) * v;
  return aba + ( efa - aba ) * w;
}

function multoblaFamaf3( x: number, y: number, z: number, oktoj: number, s: number ): number {
  let tlunakani = 0o0, s2karanu = 0o1, xiix2q = 0o0, f = 0o1;
  for ( let i = 0o0; i < oktoj; i++ ) {
    tlunakani += s2karanu * famaf3(x * f, y * f, z * f, s + i * 0x51ED27);
    xiix2q += s2karanu;
    s2karanu *= 0o1/0o2;
    f *= 0o2;
  }
  return tlunakani / xiix2q;
}

function kresto3( x: number, y: number, z: number, oktoj: number, s: number ): number {
  let tlunakani = 0o0, s2karanu = 0o1, xiix2q = 0o0, f = 0o1;
  for ( let i = 0o0; i < oktoj; i++ ) {
    const n = famaf3(x * f, y * f, z * f, s + i * 0x27D4EB2D);
    const k = 0o1 - Math.abs(0o2 * n - 0o1);
    tlunakani += k * k * s2karanu;
    xiix2q += s2karanu;
    s2karanu *= 0o1/0o2;
    f *= 0o2;
  }
  return tlunakani / xiix2q;
}

export function vepaqNalaKozu(
  tk2ni: number,
  n: number,
  vepat6ni: number,
  tsiq: [ number, number ],
  vem2: number,
  enQoxa: ( x: number, z: number ) => boolean,
  c2qSiraq: number | null = null,
): GeneritaT6lima {
  const planedo = c2qSiraq === null;
  const siraq = c2qSiraq ?? 0o0, c2qPal6 = n - siraq * 0o2;
  const c2qX0 = tsiq[0o0] + siraq * vepat6ni, c2qZ0 = tsiq[0o1] + siraq * vepat6ni;
  const tsekeC2q = ( raqaKek: number, kaqKek: number, surok: number ): boolean =>
    Math.min(raqaKek, kaqKek) >= siraq + surok && Math.max(raqaKek, kaqKek) < siraq + c2qPal6 - surok;
  const sKontinento = subRuva(tk2ni, KANALOKONTINENTO);
  const sJaqo = subRuva(tk2ni, KANALOJaqo);
  const sHakhacaht2 = subRuva(tk2ni, KANALOHAKHACAHT2);
  const sOndetoj = subRuva(tk2ni, KANALOONDETOJ);
  const sPlantoj = subRuva(tk2ni, KANALOPLANTOJ);
  const sHapaga = subRuva(tk2ni, KANALOBESTOJ);
  const s1asa1eqai = subRuva(tk2ni, KANALO1ASA1EQAI);

  const N = n * n;
  const x0 = tsiq[0o0], z0 = tsiq[0o1];
  const centroX = x0 + ( n - 0o1 ) * vepat6ni / 0o2;
  const centroZ = z0 + ( n - 0o1 ) * vepat6ni / 0o2;
  const duono = ( n - 0o1 ) * vepat6ni / 0o2;

  const planedaDirekto = ( x: number, z: number ): [ number, number, number ] => {
    const lon = ( x - centroX ) / duono * Math.PI;
    let lat = ( z - centroZ ) / duono * ( Math.PI / 0o2 );
    lat = Math.max(-Math.PI / 0o2, Math.min(Math.PI / 0o2, lat));
    const cl = Math.cos(lat);
    return [ cl * Math.cos(lon), Math.sin(lat), cl * Math.sin(lon) ];
  };

  const kontinentoj: number[] = [];
  const kontinentajHevem2 = new Float64Array(N);
  const c2h2Nala = new Uint8Array(N);
  for ( let j = 0o0; j < n; j++ ) {
    for ( let i = 0o0; i < n; i++ ) {
      const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
      const id = j * n + i;
      const ena = planedo || enQoxa(x, z);
      c2h2Nala[id] = ena ? 0o1 : 0o0;
      if ( !ena ) continue;
      let tutul: number;
      if ( planedo ) {
        const d = planedaDirekto(x, z);
        tutul = multoblaFamaf3(d[0o0] * PLANEDOFORTO, d[0o1] * PLANEDOFORTO, d[0o2] * PLANEDOFORTO,
          0o5, sKontinento);
      } else {
        tutul = multoblaFamaf(x / KONTINENTASKALO, z / KONTINENTASKALO, 0o5, sKontinento);
      }
      kontinentajHevem2[id] = tutul;
      if ( tsekeC2q(i, j, 0o0) ) kontinentoj.push(tutul);
    }
  }
  kontinentoj.sort(( a, b ) => a - b);
  const havecax2l = kontinentoj.length;
  const mediano = havecax2l > 0o0 ? kontinentoj[havecax2l >> 0o1] : KONTINENTAMEDIANO;
  const plosteq = havecax2l > 0o0
    ? kontinentoj[Math.floor(havecax2l * MONTARAKVANTILO)]
    : KONTINENTAMEDIANO;
  const terSojlo = havecax2l > 0o0
    ? kontinentoj[Math.floor(havecax2l * PLANEDOTERPROCENTO)]
    : mediano;
  const montoVap6zukani = KARAKTERABAZO
    + ( subRuva(tk2ni, KANALOKARAKT6LIMA) % 0o1000 ) / 0o1000 * KARAKTERAVARIO;

  function l6daElKontinento( x: number, z: number, tutul: number ): number {
    const jaqo = kresto(x / JAQOSAHAKANI, z / JAQOSAHAKANI, 0o5, sJaqo);
    const hakhacaht2 = multoblaFamaf(x / HAKILASKALO, z / HAKILASKALO, 0o3, sHakhacaht2) - 0o1/0o2;
    const ondetoj = multoblaFamaf(x / ONDETASKALO, z / ONDETASKALO, 0o4, sOndetoj) - 0o1/0o2;
    const kozui = ( tutul - mediano ) * KONTINENTAFORTO + KONTINENTAL6DA;
    const jaqoMasko = baz2Tona(plosteq - MONTARASOJLLO, plosteq + MONTARASOJLHI, tutul);
    return kozui + jaqo * jaqo * JAQOFORTO * jaqoMasko * montoVap6zukani
      + hakhacaht2 * HAKILAFORTO + ondetoj * ONDETAFORTO;
  }

  function planedaL6daNe( x: number, z: number, tutul: number ): number {
    const d = planedaDirekto(x, z);
    const hakhacaht2 = multoblaFamaf3(d[0o0] * PLANEDOFORTO2, d[0o1] * PLANEDOFORTO2,
      d[0o2] * PLANEDOFORTO2, 0o4, sHakhacaht2) - 0o1/0o2;
    const montoJaqo = kresto3(d[0o0] * 0o25/0o10, d[0o1] * 0o25/0o10, d[0o2] * 0o25/0o10,
      0o4, sJaqo);
    const maro = multoblaFamaf3(d[0o0] * 0o23/0o10, d[0o1] * 0o23/0o10, d[0o2] * 0o23/0o10,
      0o3, sOndetoj) - 0o1/0o2;
    const con = tutul - terSojlo;
    if ( con > 0o0 ) {
      const altajxo = con * 0o11000 + 0o40;
      const montoMasko = baz2Tona(0o0, 0o1/0o10, con);
      return altajxo + hakhacaht2 * 0o400
        + montoJaqo * montoJaqo * montoJaqo * PLANEDOMONTOJ * montoMasko * montoVap6zukani;
    }
    return Math.max(-PLANEDOAKVOPROF - 0o400, -0o400 + con * 0o12000 + maro * 0o300);
  }

  function l6da( x: number, z: number ): number {
    if ( planedo ) {
      const d = planedaDirekto(x, z);
      const tutul = multoblaFamaf3(d[0o0] * PLANEDOFORTO, d[0o1] * PLANEDOFORTO, d[0o2] * PLANEDOFORTO,
        0o5, sKontinento);
      return planedaL6daNe(x, z, tutul);
    }
    const tutul = multoblaFamaf(x / KONTINENTASKALO, z / KONTINENTASKALO, 0o5, sKontinento);
    return l6daElKontinento(x, z, tutul);
  }

  function kvantiguL6da( l6daV: number ): number {
    return l6daV <= 0o0 ? l6daV : Math.round(l6daV / 0o100) * 0o100;
  }

  const hal6da = new Float32Array(N);
  let planedoKrado: PlanedaKrado | null = null;

  function l6daKrado( x: number, z: number ): number {
    if ( planedoKrado ) {
      const s2k6h6 = tboS2k6h6(x, z);
      const fx = ( s2k6h6.raqa - x0 ) / vepat6ni, fz = ( s2k6h6.kaq - z0 ) / vepat6ni;
      const i = Math.max(0o0, Math.min(n - 0o2, Math.floor(fx)));
      const j = Math.max(0o0, Math.min(n - 0o2, Math.floor(fz)));
      const tx = Math.max(0o0, Math.min(0o1, fx - i));
      const tz = Math.max(0o0, Math.min(0o1, fz - j));
      const id = j * n + i;
      const a = hal6da[id], b = hal6da[id + 0o1];
      const c = hal6da[id + n], d = hal6da[id + n + 0o1];
      return kvantiguL6da(a + ( b - a ) * tx + ( c - a ) * tz + ( a - b - c + d ) * tx * tz);
    }
    const sefini = Math.round(( x - x0 ) / vepat6ni), kaq = Math.round(( z - z0 ) / vepat6ni);
    if ( Math.min(sefini, kaq) >= 0o0 && Math.max(sefini, kaq) < n ) return kvantiguL6da(hal6da[kaq * n + sefini]);
    const kx = x0 + sefini * vepat6ni;
    const kz = z0 + kaq * vepat6ni;
    const tutul = multoblaFamaf(kx / KONTINENTASKALO, kz / KONTINENTASKALO, 0o5, sKontinento);
    return kvantiguL6da(l6daElKontinento(kx, kz, tutul));
  }
  for ( let j = 0o0; j < n; j++ ) {
    for ( let i = 0o0; i < n; i++ ) {
      const id = j * n + i;
      const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
      if ( planedo ) {
        hal6da[id] = kvantiguL6da(planedaL6daNe(x, z, kontinentajHevem2[id]));
      } else {
        hal6da[id] = kvantiguL6da(c2h2Nala[id]
          ? l6daElKontinento(x, z, kontinentajHevem2[id])
          : l6da(x, z));
      }
    }
  }

  const tsasaMasko = new Uint8Array(N);
  const c2w2q = ( i: number, j: number ): boolean =>
    i < 0o0 || j < 0o0 || i >= n || j >= n ? false : c2h2Nala[j * n + i] === 0o1 && hal6da[j * n + i] < vem2;
  for ( let j = 0o0; j < n; j++ ) {
    for ( let i = 0o0; i < n; i++ ) {
      const id = j * n + i;
      if ( !c2h2Nala[id] || hal6da[id] >= vem2 ) continue;
      if ( c2w2q(i - 0o1, j) || c2w2q(i, j - 0o1) ) continue;
      tsasaMasko[id] = 0o1;
    }
  }

  // ⟪ ſןw ſ͕ɭɹ ſᶘɜ ʌ ŋᷠw ɭʃэȝ 📃 ⟫
  const sPuq21o = subRuva(tk2ni, KANALOPUQ21O);
  const tikWere = ( raqa: number, kaq: number, pal6: number, kekK2pa: number, ruvaKek: number ): number => {
    if ( !planedo ) return multoblaFamaf(raqa / pal6, kaq / pal6, kekK2pa, ruvaKek);
    const c2w2q = planedaDirekto(raqa, kaq), p6zukani = PUQ21OPAL6 / pal6;
    return multoblaFamaf3(c2w2q[0o0] * p6zukani, c2w2q[0o1] * p6zukani, c2w2q[0o2] * p6zukani, kekK2pa, ruvaKek);
  };
  const m2m2Hal6da = ( s2cax2l: number, tsiikeS2cax2l: number ): number =>
    hal6da[Math.max(0o0, Math.min(n - 0o1, tsiikeS2cax2l)) * n + Math.max(0o0, Math.min(n - 0o1, s2cax2l))];
  const tikBs2 = ( s2cax2l: number, tsiikeS2cax2l: number ): number => {
    const l6daKek = m2m2Hal6da(s2cax2l, tsiikeS2cax2l), raqa = x0 + s2cax2l * vepat6ni, kaq = z0 + tsiikeS2cax2l * vepat6ni;
    if ( l6daKek < vem2 ) {
      if ( tikWere(raqa, kaq, BS21ASAPAL6, 0o2, s1asa1eqai) > 0o1/0o2 ) return BIOMO1ASA1EQAI;
      return tikWere(raqa, kaq, BS21ASAPAL6, 0o2, sPlantoj) > 0o1/0o2 ? BIOMOAKVAJPLANTOJ : BIOMOEKVIZETO;
    }
    if ( l6daKek > BIOMAMONTAL6DA ) return BIOMOJAQO;
    const s2ja = planedo ? Math.abs(tsiikeS2cax2l / ( n - 0o1 ) - 0o1/0o2) * 0o2
      : 0o1/0o4 + tikWere(raqa, kaq, PUQ21OPAL6 * 0o3, 0o2, sPuq21o + 0o1) * 0o1/0o2;
    const kafa = 0o1 - s2ja * 0o11/0o10 - Math.max(0o0, l6daKek) / 0o12000 + ( tikWere(raqa, kaq, PUQ21OPAL6 / 0o2, 0o3, sPuq21o) - 0o1/0o2 ) * 0o1/0o2;
    const h2hataPukaz = ( s2ja - 0o23/0o100 ) * 0o10;
    const x2ca = 0o1/0o2 + ( tikWere(raqa, kaq, PUQ21OPAL6 * 0o5/0o10, 0o4, sPlantoj) - 0o1/0o2 ) * 0o5/0o2
      - Math.exp(-h2hataPukaz * h2hataPukaz) * 0o1/0o4 + ( l6daKek < BIOMAVALAL6DA ? 0o1/0o10 : 0o0 );
    if ( kafa < 0o15/0o100 ) return BS2C2S2Z;
    const haga = Math.max(Math.abs(m2m2Hal6da(s2cax2l + 0o1, tsiikeS2cax2l) - m2m2Hal6da(s2cax2l - 0o1, tsiikeS2cax2l)), Math.abs(m2m2Hal6da(s2cax2l, tsiikeS2cax2l + 0o1) - m2m2Hal6da(s2cax2l, tsiikeS2cax2l - 0o1)));
    if ( x2ca > 0o43/0o100 && l6daKek < vem2 + 0o600 && haga < 0o600 ) return BS2QACACU;
    if ( x2ca < 0o23/0o100 && kafa > 0o4/0o10 ) return BS2QAH21ASA;
    if ( x2ca < 0o32/0o100 ) return BS2GEWE;
    return x2ca > 0o46/0o100 ? BIOMOVALO : BIOMOEBENAJXO;
  };
  const habs2 = new Uint8Array(N);
  for ( let id = 0o0; id < N; id++ ) if ( c2h2Nala[id] ) habs2[id] = tikBs2(id % n, Math.floor(id / n));

  const hapaga = new Uint8Array(N);
  for ( let j = 0o0; j < n; j++ ) {
    for ( let i = 0o0; i < n; i++ ) {
      const id = j * n + i;
      if ( !c2h2Nala[id] ) continue;
      const h = hal6da[id];
      if ( h < vem2 + 0o40 ) { hapaga[id] |= BESTOAKVA; continue; }
      if ( famaf(( i - siraq ) / 0o14, ( j - siraq ) / 0o14, sHapaga) > 0o70/0o100 ) hapaga[id] |= BESTOPETRELA;
      const v = ( i > 0o0 && i < n - 0o1 ) ? i - 0o1 : i;
      const w = ( i > 0o0 && i < n - 0o1 ) ? i + 0o1 : i;
      const p = ( j > 0o0 && j < n - 0o1 ) ? j - 0o1 : j;
      const q = ( j > 0o0 && j < n - 0o1 ) ? j + 0o1 : j;
      const haga = Math.max(
        Math.abs(hal6da[j * n + w] - hal6da[j * n + v]),
        Math.abs(hal6da[q * n + i] - hal6da[p * n + i])) / ( 0o2 * vepat6ni );
      if ( haga < 0o30/0o100 && h > vem2 + 0o100 ) hapaga[id] |= BESTONPC;
    }
  }

  const hakandidato: { id: number; h: number }[] = [];
  for ( let j = 0o1; j < n - 0o1; j++ ) {
    for ( let i = 0o1; i < n - 0o1; i++ ) {
      const id = j * n + i;
      if ( !c2h2Nala[id] ) continue;
      const h = hal6da[id];
      if ( h < ( planedo ? S2K6H6FONTAL6DA : FONTAMINIMUMAL6DA ) ) continue;
      let plosteq = h;
      for ( let dj = -0o1; dj <= 0o1; dj++ ) {
        for ( let di = -0o1; di <= 0o1; di++ ) {
          if ( di === 0o0 && dj === 0o0 ) continue;
          plosteq = Math.max(plosteq, hal6da[( j + dj ) * n + i + di]);
        }
      }
      if ( h >= plosteq ) hakandidato.push({ id, h });
    }
  }
  hakandidato.sort(( a, b ) => b.h - a.h);
  const hatsiq: LasTsiq[] = [];
  const tsekeC2qId = ( id: number ): boolean => tsekeC2q(id % n, Math.floor(id / n), 0o1);
  const c2qHakandidato = hakandidato.filter(c2qKek => tsekeC2qId(c2qKek.id));
  const c2qPlosteq = c2qHakandidato.length;
  c2qHakandidato.push(...hakandidato.filter(c2qKek => !tsekeC2qId(c2qKek.id)));
  let c2qVem2 = 0o0;
  for ( const [ kek, k ] of c2qHakandidato.entries() ) {
    if ( kek < c2qPlosteq && hatsiq.length >= ( planedo ? S2K6H6FONTAKVANTO : FONTAKVANTO ) ) continue;
    if ( kek === c2qPlosteq ) c2qVem2 = hatsiq.length;
    if ( kek >= c2qPlosteq && hatsiq.length - c2qVem2 >= FONTAKVANTO / 0o4 ) break;
    const i = k.id % n, j = ( k.id - i ) / n;
    const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
    let troTsiike = false;
    for ( const f of hatsiq ) {
      if ( Math.hypot(f.x - x, f.z - z) < FONTADISTANCO ) { troTsiike = true; break; }
    }
    if ( troTsiike ) continue;
    hatsiq.push({ x, z, las: FONTAFLUO });
  }

  const ruvaKozunu = subRuva(tk2ni, KANALOMONTARASEMO);
  const jaqoRuvaKozunu = 0o123/0o100 + ( ruvaKozunu % 0o4000 ) / 0o4000 * 0o100;
  planedoKrado = planedo
    ? { grandeco: n, l6da: hal6da, habs2, tsasaMasko, vem2 }
    : null;

  return { ruva: tk2ni, l6da: l6daKrado, tsasaMasko, habs2, hapaga, hatsiq, jaqoRuvaKozunu,
    planedo, planedoKrado, qox2n2k: { hal6da, pal6: n, tsiq } };
}
