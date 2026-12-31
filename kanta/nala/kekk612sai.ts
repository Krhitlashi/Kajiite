// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɔ ſɭƽэ ſᶘɹ j͑ʃᴜꞇ 📃 ⧽≻

import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena,
  Neq2qObjekto } from "./kaxte/hahunaq.js";
import type { GeneritaT6lima } from "./csararuvasai.js";
import { kf2Qox2n2kB6vakanta } from "./qox2n2k/b6vakanta.js";
import { sukf2qiQox2n2kK2pojn, tikSexiHac2kanu, s2l2meTerePunkto } from "./qox2n2k/kxawa.js";
import { qox2n2kSef4 } from "./qox2n2k/qox2n2k-sef4.js";
import { nek2resaiVop2 } from "./qox2n2k/teru.js";
import { sexiHak6h6Sahakani, sexiHatlakak } from "./qox2n2k/sexi-qox2n2k.js";
import type { K6liqPal6, TereK2pa, Qox2n2kK2pa, Qox2n2kB6vakanta } from "./qox2n2k/hahunaq.js";
import { CAQA1ASAKA5IK } from "../../skek2/w2ta/caqa1asa.js";
import { tsasaJe, vem2Je, px01oBikuba, type LasKek2 } from "./1asa-vek2fe.js";
import { subRuva } from "./ruva.js";
import { kf2KaxteKsaka } from "./kaxte-ksaka.js";
import { kradaN2k, kradaN2kX, kradaN2kZ } from "./krado.js";
import { kf2TsasaMut6q, tikPukazL6da } from "./tsasa-mut6q.js";
import { kf2XahaKaxteKozu, kf2XahaK6h6Kozu } from "./xaha-kozu.js";
import { SKULPTA, SKULPTAPASO, SKULPTAORIGINO } from "../mut6q-havop2/kxe.js";

const K6SIZAFRAQA = 0o1;
const K6SIZAFHAKAXTE = 0o2;
const K6SIZAFKROMPO = 0o3;
const K6SIZAFORNAMO = 0o4;
const K6SIZAFKSAKA = 0o5;

const VAPAT6H6KUNI = 0o4000;
const CATU5EKPLOTEQ = 0o40000;
const KAXTEPLOSTEQ = 0o50000;
const K2W2KPUKAZ = 0o10000;
const PUKAZH6KUNI = 0o24000;
const K2W2KL6DA = 0o1200;
const TSEL2SAIJUFU = 0o600;
const VEM2PLOTEQ = 0o2100;

const SEXIK2POJNVEM2 = 0o54;
const SEXIK6H6SAHAKANI = 0o200000;
const KAXTETONASAXE = 0o30;
const KAXTETONAP2SA = 0o40;

const QAKAJ2H6KUNISAXE = 0o10000;
const QAKAJ2H6KUNITLAKAK = 0o34000;
const QAKAJ2H6KUNIPUKAZ = 0o20000;
const QAKAJ2K2FE = 0o3;
const QAKAJ2SIRAQH6KUNI = 0o4000;
const QAKAJ2SIRAQVEM2 = 0o20;
const QAKAJ2JUFU = 0o2000;
const QAKAJ2VAPAT6 = 0o1200;
const DOKSERCADISTANCO = 0o70000;
const KRADOCENTRO = -0o1 * SKULPTAPASO / 0o2;
const KRADODUONO = 0o277 * SKULPTAPASO / 0o2;

const TSIJETONA = 0o6000;
const TSIJEVASAKA = 0o500;
const LAMPOKROMO = 0o140;
const DISLAMPOSEPS = 0o3000;
const DISLAMPORADIO = 0o50000;
const DISLAMPOJ = 0o40;
const LAMPOPROVOJ = 0o2000;

const SAKOKRADO = 0o1000;
const SAKOSEPS = 0o600;
const SAKOSEPSPROK = 0o1400;
const SAKOPARALELA = 0o7/0o10;
const S2KAJ2H6KUNI = 0o1000;

const SEKCIA = 0o340;
const K6H6MARXO = SEKCIA / 0o2 + 0o60;
const K6H6MALPROKSIMA = SEKCIA / 0o2 + 0o40;

const TU5EKKRADO = 0o3000;
const TU5EKKRADOKROMO = 0o1200;

const VOJOPASO = 0o400;
const VOJORANDO = 0o12000;
const VOJOHXESUR = 0o54/0o100;
const K6H6HAGA = 0o10;
const K6H6HAGAPLOSTEQ = 0o20;

const C2KANUVEK2FE = 0o7;
const C2KANUSAXEVEM2 = 0o4000;
const C2KANUP6ZUKANI = 0o3;
const C2KANUL6DA = 0o500;
const C2KANUTSASAL6DA = 0o60;

const KAXTEH6KUNI = 0o22000;
const QAKAJ2K6H6PLOSTEQ = 0o40000;
const KAXTETSASAH6KUNI = 0o6000;
const KAXTEBS2: Readonly<Record<number, number>> = { 0o1: -0o4000, 0o7: -0o4000, 0o10: -0o4000, 0o11: -0o14000 };
const KAXTEHAGAPLOSTEQ = 0o1000;
const KAXTEVEK2FE = 0o4;
const KAXTETU5EKH6KUNI = 0o6000;
const KAXTESAKPUKAZ = 0o500;
const KAXTEPAQPUKAZ = 0o1000;
const TERUPAL6 = 0o1000;
const TERUTSASAVEM2 = 0o3;

export interface GeneritaSetlejo {
  hakaxte: Knat6keqanuKuba[];
  hak6h6: Knat6keqanuK6h6N2k[];
  haqakaj2: Knat6keqanuTap2S2qena[];
  hazace: Neq2qObjekto[];
}

export interface SetlejajHasukf2qani {
  vem2: number;
  enQoxa: ( raqa: number, kaq: number ) => boolean;
  pukazDeQoxa: ( raqa: number, kaq: number ) => number;
  proksimeDeRando?: ( raqa: number, kaq: number ) => boolean;
  limigita?: boolean;
}

interface Tereno {
  l6da: ( raqa: number, kaq: number ) => number;
  vem2: ( raqa: number, kaq: number ) => number;
  tsasa: ( raqa: number, kaq: number ) => boolean;
  enQoxa: ( raqa: number, kaq: number ) => boolean;
  bs2: ( raqa: number, kaq: number ) => number;
}

interface Tu5eko {
  x: number; z: number; hw: number; hd: number; kos: number; sin: number; domo: number;
}

interface RondaTu5eko {
  x: number; z: number; r: number;
}

interface Tu5ekKrado {
  tu5ekoj: Tu5eko[];
  rondoj: RondaTu5eko[];
  krado: Map<number, number[]>;
  kradoRondoj: Map<number, number[]>;
}

interface K6h6Segmento {
  ax: number; az: number; bx: number; bz: number;
}

interface SakoKrado {
  sakoj: K6h6Segmento[];
  krado: Map<number, number[]>;
}

interface VojaKunteksto {
  tereno: Tereno;
  hasukf2qani: SetlejajHasukf2qani;
  tu5ekKrado: Tu5ekKrado;
  sakoKrado: SakoKrado;
}

interface VojoRezulto {
  saxe: { x: number; z: number };
  vojo: [ number, number ][];
}

interface DomoNoto {
  x: number; z: number; sin: number; cos: number;
}

interface KajoKandidato {
  x: number; z: number; nx: number; nz: number; dist: number;
}

function hazardo( semo: number, indekso: number ): number {
  return ( subRuva(Math.abs(Math.floor(semo)) + 0o1, Math.floor(indekso)) % 0o10000 ) / 0o10000;
}

function krudecoDe(
  tereno: Tereno, raqa: number, kaq: number, p2somani: number,
): number {
  let kmaPsazai = Infinity, kmaAlta = -Infinity;
  for ( const [ dx, dz ] of [ [ 0o0, 0o0 ], [ p2somani, 0o0 ], [ -p2somani, 0o0 ], [ 0o0, p2somani ], [ 0o0, -p2somani ],
    [ p2somani, p2somani ], [ -p2somani, p2somani ], [ p2somani, -p2somani ], [ -p2somani, -p2somani ] ] ) {
    const l6da = tereno.l6da(raqa + dx, kaq + dz);
    if ( l6da < kmaPsazai ) kmaPsazai = l6da;
    if ( l6da > kmaAlta ) kmaAlta = l6da;
  }
  return kmaAlta - kmaPsazai;
}

function surSekuraT6lima(
  tereno: Tereno, vem2: number, raqa: number, kaq: number,
): boolean {
  return s2l2meTerePunkto(tereno, raqa, kaq)
    && tereno.l6da(raqa, kaq) > vem2 + TSEL2SAIJUFU
    && Math.max(krudecoDe(tereno, raqa, kaq, K2W2KPUKAZ), 0o0) < K2W2KL6DA;
}

function n2kDeEjo(
  tereno: Tereno, hasukf2qani: SetlejajHasukf2qani, raqa: number, kaq: number, sakxo: number,
): number {
  const l6da = tereno.l6da(raqa, kaq);
  const kma = l6da - hasukf2qani.vem2;
  const krudo = krudecoDe(tereno, raqa, kaq, K2W2KPUKAZ);
  let n2k = -krudo * 0o4;
  if ( kma < TSEL2SAIJUFU ) n2k -= ( TSEL2SAIJUFU - kma ) * 0o12;
  if ( l6da > VEM2PLOTEQ ) n2k -= ( l6da - VEM2PLOTEQ ) * 0o4;
  n2k += KAXTEBS2[tereno.bs2(raqa, kaq)] ?? 0o0;
  for ( let kek = 0o0; kek < 0o10; kek++ ) {
    const tafkaq = kek * Math.PI / 0o4;
    if ( !tereno.tsasa(raqa + Math.cos(tafkaq) * KAXTETSASAH6KUNI, kaq + Math.sin(tafkaq) * KAXTETSASAH6KUNI) ) continue;
    n2k += 0o3000;
    break;
  }
  n2k += sakxo;
  return n2k;
}

function trovuEjon(
  tk2ni: number, tereno: Tereno, hasukf2qani: SetlejajHasukf2qani,
  malpermesoj: [ number, number, number ][],
  s2l2meEjo?: ( raqa: number, kaq: number ) => boolean,
  randoMargeno = PUKAZH6KUNI,
): { x: number; z: number } | null {
  const famaf = ( k2feK2pa: number ): number =>
    ( ( subRuva(tk2ni, k2feK2pa) % 0o1000 ) / 0o1000 - 0o1/0o2 ) * 0o400;
  let kmaXobe: { x: number; z: number } | null = null;
  let kmaN2k = -Infinity;
  let s2t2bakano: { x: number; z: number } | null = null;
  let rezervaN2k = -Infinity;
  let k2feK2pa = 0o0;
  const plosteq = hasukf2qani.limigita ? CATU5EKPLOTEQ : KAXTEPLOSTEQ;
  for ( let kaq = -plosteq; kaq <= plosteq; kaq += VAPAT6H6KUNI ) {
    for ( let raqa = -plosteq; raqa <= plosteq; raqa += VAPAT6H6KUNI ) {
      k2feK2pa++;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( hasukf2qani.pukazDeQoxa(raqa, kaq) > -randoMargeno ) continue;
      let tsiike = false;
      for ( const [ mx, mz, mr ] of malpermesoj ) {
        if ( Math.hypot(raqa - mx, kaq - mz) < mr ) { tsiike = true; break; }
      }
      if ( tsiike ) continue;
      const tsel2sai = surSekuraT6lima(tereno, hasukf2qani.vem2, raqa, kaq);
      const n2k = n2kDeEjo(tereno, hasukf2qani, raqa, kaq, famaf(k2feK2pa));
      if ( s2l2meEjo ) {
        if ( s2l2meEjo(raqa, kaq) && n2k > kmaN2k ) { kmaN2k = n2k; kmaXobe = { x: raqa, z: kaq }; }
      } else if ( tsel2sai && n2k > kmaN2k ) {
        kmaN2k = n2k; kmaXobe = { x: raqa, z: kaq };
      }
      if ( tsel2sai && n2k > rezervaN2k ) { rezervaN2k = n2k; s2t2bakano = { x: raqa, z: kaq }; }
    }
  }
  return kmaXobe ?? s2t2bakano;
}

/* ŋᷠw ɭʃэȝ ʌ ſᶘɹ ſɭɔ
@returns ŋᷠw ɭʃэȝ */
function kf2SiraqTeru( tereno: Tereno, saxe: { x: number; z: number } ): ( raqa: number, kaq: number ) => boolean {
  const pal6 = Math.floor(SKULPTA * SKULPTAPASO / TERUPAL6);
  const tikKek = ( n2k: number, tsiq: number ): number => Math.round(( n2k - tsiq ) / TERUPAL6);
  const siraq = new Uint8Array(pal6 * pal6);
  const tsekeTeru = ( sefini: number, kaq: number ): boolean => sefini >= 0o0 && kaq >= 0o0 && sefini < pal6 && kaq < pal6
    && s2l2meTerePunkto(tereno, SKULPTAORIGINO[0o0] + sefini * TERUPAL6, SKULPTAORIGINO[0o1] + kaq * TERUPAL6);
  const hakek: [ number, number ][] = [ [ tikKek(saxe.x, SKULPTAORIGINO[0o0]), tikKek(saxe.z, SKULPTAORIGINO[0o1]) ] ];
  siraq[hakek[0o0][0o1] * pal6 + hakek[0o0][0o0]] = 0o1;
  while ( hakek.length ) {
    const [ sefini, kaq ] = hakek.pop()!;
    for ( const [ siraqSefini, siraqKaq ] of [ [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ] ) {
      for ( let vek2fe = 0o1; vek2fe <= TERUTSASAVEM2; vek2fe++ ) {
        const sefiniKek = sefini + siraqSefini * vek2fe, kaqKek = kaq + siraqKaq * vek2fe;
        if ( !tsekeTeru(sefiniKek, kaqKek) ) continue;
        if ( !siraq[kaqKek * pal6 + sefiniKek] ) { siraq[kaqKek * pal6 + sefiniKek] = 0o1; hakek.push([ sefiniKek, kaqKek ]); }
        break;
      }
    }
  }
  return ( raqa, kaq ) => siraq[tikKek(kaq, SKULPTAORIGINO[0o1]) * pal6 + tikKek(raqa, SKULPTAORIGINO[0o0])] === 0o1;
}

// ⟨ ɭʃw ſɭˬɔƽ ʌ ſɭэ ʌ j͑ʃᴜ ƣ̋ ſɭэ 📃 ⟩

function tu5ekSx( ix: number, iz: number ): number {
  return ix * 0o100000 + iz;
}

function kf2Tu5ekKradon(): Tu5ekKrado {
  return { tu5ekoj: [], rondoj: [], krado: new Map(), kradoRondoj: new Map() };
}

function aldoniTu5ekon(
  krado: Tu5ekKrado, x: number, z: number, hw: number, hd: number, rot: number, domo = -0o1,
): void {
  const indekso = krado.tu5ekoj.length;
  krado.tu5ekoj.push({ x, z, hw, hd, kos: Math.cos(rot), sin: Math.sin(rot), domo });
  const r = Math.hypot(hw, hd) + TU5EKKRADOKROMO;
  const ix0 = Math.floor(( x - r ) / TU5EKKRADO), ix1 = Math.floor(( x + r ) / TU5EKKRADO);
  const iz0 = Math.floor(( z - r ) / TU5EKKRADO), iz1 = Math.floor(( z + r ) / TU5EKKRADO);
  for ( let ix = ix0; ix <= ix1; ix++ ) {
    for ( let iz = iz0; iz <= iz1; iz++ ) {
      const sx = tu5ekSx(ix, iz);
      let listo = krado.krado.get(sx);
      if ( !listo ) { listo = []; krado.krado.set(sx, listo); }
      listo.push(indekso);
    }
  }
}

function aldoniRondanTu5ekon( krado: Tu5ekKrado, x: number, z: number, r: number ): void {
  const indekso = krado.rondoj.length;
  krado.rondoj.push({ x, z, r });
  const rando = r + TU5EKKRADOKROMO;
  const ix0 = Math.floor(( x - rando ) / TU5EKKRADO), ix1 = Math.floor(( x + rando ) / TU5EKKRADO);
  const iz0 = Math.floor(( z - rando ) / TU5EKKRADO), iz1 = Math.floor(( z + rando ) / TU5EKKRADO);
  for ( let ix = ix0; ix <= ix1; ix++ ) {
    for ( let iz = iz0; iz <= iz1; iz++ ) {
      const sx = tu5ekSx(ix, iz);
      let listo = krado.kradoRondoj.get(sx);
      if ( !listo ) { listo = []; krado.kradoRondoj.set(sx, listo); }
      listo.push(indekso);
    }
  }
}

function tu5ekoSekura( t: Tu5eko, px: number, pz: number, krom: number ): boolean {
  const dx = px - t.x, dz = pz - t.z;
  const r = Math.hypot(t.hw, t.hd) + krom;
  if ( dx * dx + dz * dz > r * r ) return true;
  const lx = t.kos * dx - t.sin * dz, lz = t.sin * dx + t.kos * dz;
  const qx = Math.max(0o0, Math.abs(lx) - t.hw), qz = Math.max(0o0, Math.abs(lz) - t.hd);
  return qx * qx + qz * qz >= krom * krom;
}

function qun2Punkto(
  krado: Tu5ekKrado, px: number, pz: number, krom: number, ignoriDomo = -0o1,
): boolean {
  const ix0 = Math.floor(( px - krom ) / TU5EKKRADO), ix1 = Math.floor(( px + krom ) / TU5EKKRADO);
  const iz0 = Math.floor(( pz - krom ) / TU5EKKRADO), iz1 = Math.floor(( pz + krom ) / TU5EKKRADO);
  for ( let ix = ix0; ix <= ix1; ix++ ) {
    for ( let iz = iz0; iz <= iz1; iz++ ) {
      const sx = tu5ekSx(ix, iz);
      const listo = krado.krado.get(sx);
      if ( listo ) {
        for ( const indekso of listo ) {
          const t = krado.tu5ekoj[indekso];
          if ( ignoriDomo >= 0o0 && t.domo === ignoriDomo ) continue;
          if ( !tu5ekoSekura(t, px, pz, krom) ) return false;
        }
      }
      const listoR = krado.kradoRondoj.get(sx);
      if ( listoR ) {
        for ( const indekso of listoR ) {
          const t = krado.rondoj[indekso];
          const dx = px - t.x, dz = pz - t.z;
          const r = t.r + krom;
          if ( dx * dx + dz * dz < r * r ) return false;
        }
      }
    }
  }
  return true;
}

function qun2PunktoTutaj(
  krado: Tu5ekKrado, px: number, pz: number, krom: number, ignoriDomo = -0o1,
): boolean {
  for ( const t of krado.tu5ekoj ) {
    if ( ignoriDomo >= 0o0 && t.domo === ignoriDomo ) continue;
    if ( !tu5ekoSekura(t, px, pz, krom) ) return false;
  }
  for ( const t of krado.rondoj ) {
    if ( Math.hypot(px - t.x, pz - t.z) < t.r + krom ) return false;
  }
  return true;
}

// ⟨ ſɭэ ʌ ſɭᴜ ſȷɔ ʌ ſɟɔ ſןᴜȝ 📃 ⟩

function k6h6K6kuni( px: number, pz: number, sakoj: K6h6Segmento[] ): number {
  let kma = Infinity;
  for ( const s of sakoj ) {
    const sx = s.bx - s.ax, sz = s.bz - s.az;
    const l2 = sx * sx + sz * sz;
    const t = l2 > 0o1 / 0o10 ? Math.max(0o0, Math.min(0o1, (( px - s.ax ) * sx + ( pz - s.az ) * sz) / l2)) : 0o0;
    const dx = s.ax + sx * t - px, dz = s.az + sz * t - pz;
    const d2 = dx * dx + dz * dz;
    if ( d2 < kma ) kma = d2;
  }
  return Math.sqrt(kma);
}

function kf2SakoKradon(): SakoKrado {
  return { sakoj: [], krado: new Map() };
}

function aldoniSakonKraden( krado: SakoKrado, s: K6h6Segmento ): void {
  const indekso = krado.sakoj.length;
  krado.sakoj.push(s);
  const ix0 = Math.floor(( Math.min(s.ax, s.bx) - SAKOSEPS ) / SAKOKRADO);
  const ix1 = Math.floor(( Math.max(s.ax, s.bx) + SAKOSEPS ) / SAKOKRADO);
  const iz0 = Math.floor(( Math.min(s.az, s.bz) - SAKOSEPS ) / SAKOKRADO);
  const iz1 = Math.floor(( Math.max(s.az, s.bz) + SAKOSEPS ) / SAKOKRADO);
  for ( let ix = ix0; ix <= ix1; ix++ ) {
    for ( let iz = iz0; iz <= iz1; iz++ ) {
      const sx = tu5ekSx(ix, iz);
      let listo = krado.krado.get(sx);
      if ( !listo ) { listo = []; krado.krado.set(sx, listo); }
      listo.push(indekso);
    }
  }
}

function kf2SakoKradonDeSakoj( sakoj: K6h6Segmento[] ): SakoKrado {
  const krado = kf2SakoKradon();
  for ( const s of sakoj ) aldoniSakonKraden(krado, s);
  return krado;
}

function sakoProksimaParalele(
  krado: SakoKrado, px: number, pz: number, dirX: number, dirZ: number,
): boolean {
  const ix0 = Math.floor(( px - SAKOSEPS ) / SAKOKRADO), ix1 = Math.floor(( px + SAKOSEPS ) / SAKOKRADO);
  const iz0 = Math.floor(( pz - SAKOSEPS ) / SAKOKRADO), iz1 = Math.floor(( pz + SAKOSEPS ) / SAKOKRADO);
  for ( let ix = ix0; ix <= ix1; ix++ ) {
    for ( let iz = iz0; iz <= iz1; iz++ ) {
      const listo = krado.krado.get(tu5ekSx(ix, iz));
      if ( !listo ) continue;
      for ( const indekso of listo ) {
        const s = krado.sakoj[indekso];
        const sx = s.bx - s.ax, sz = s.bz - s.az;
        const l2 = sx * sx + sz * sz;
        if ( l2 < 0o1 / 0o10 ) continue;
        const len = Math.sqrt(l2);
        const t = Math.max(0o0, Math.min(0o1, (( px - s.ax ) * sx + ( pz - s.az ) * sz ) / l2));
        const dx = s.ax + sx * t - px, dz = s.az + sz * t - pz;
        if ( dx * dx + dz * dz >= SAKOSEPS * SAKOSEPS ) continue;
        if ( Math.abs(( dirX * sx + dirZ * sz ) / len) > SAKOPARALELA ) return true;
      }
    }
  }
  return false;
}

// ⟨ ſᶘɹ ſɭɔ ʌ ſɭэ ֭ſɭэ 📃 ⟩
function tsekeK6h6Tsiike( krado: SakoKrado, raqa: number, kaq: number, h6kuni: number ): boolean {
  for ( let raqaKek = Math.floor(( raqa - h6kuni ) / SAKOKRADO); raqaKek <= Math.floor(( raqa + h6kuni ) / SAKOKRADO); raqaKek++ ) {
    for ( let kaqKek = Math.floor(( kaq - h6kuni ) / SAKOKRADO); kaqKek <= Math.floor(( kaq + h6kuni ) / SAKOKRADO); kaqKek++ ) {
      const hatKek = krado.krado.get(tu5ekSx(raqaKek, kaqKek));
      if ( hatKek && k6h6K6kuni(raqa, kaq, hatKek.map(kek => krado.sakoj[kek])) < h6kuni ) return true;
    }
  }
  return false;
}

function aldoniK6h6Sakojn( sakoj: K6h6Segmento[], n2k: readonly ( readonly [ number, number ] )[],
  sakoKrado?: SakoKrado ): void {
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    const s = { ax: n2k[i][0o0], az: n2k[i][0o1], bx: n2k[i + 0o1][0o0], bz: n2k[i + 0o1][0o1] };
    sakoj.push(s);
    if ( sakoKrado ) aldoniSakonKraden(sakoKrado, s);
  }
}

// ⟨ ɭʃэ ֭ſɭэ ʌ ſɟɹ ᶅſɹȝ 📃 ⟩

function segmentoLibera(
  kunteksto: VojaKunteksto, ax: number, az: number, bx: number, bz: number,
  ignoriDomo: number, kromBaro: number, kontroliLarĝon: boolean,
): boolean {
  const { tereno, tu5ekKrado } = kunteksto;
  const len = Math.hypot(bx - ax, bz - az);
  const paŝoj = Math.max(0o1, Math.ceil(len / 0o100));
  const nx = len > 0o1 / 0o1000 ? -( bz - az ) / len : 0o0;
  const nz = len > 0o1 / 0o1000 ? ( bx - ax ) / len : 0o0;
  const rando = SEKCIA / 0o2 + 0o10;
  for ( let i = 0o0; i <= paŝoj; i++ ) {
    const t = i / paŝoj;
    const raqa = ax + ( bx - ax ) * t, kaq = az + ( bz - az ) * t;
    if ( !s2l2meTerePunkto(tereno, raqa, kaq) ) return false;
    if ( kontroliLarĝon ) {
      if ( !s2l2meTerePunkto(tereno, raqa + nx * rando, kaq + nz * rando) ) return false;
      if ( !s2l2meTerePunkto(tereno, raqa - nx * rando, kaq - nz * rando) ) return false;
    }
    if ( !qun2Punkto(tu5ekKrado, raqa, kaq, kromBaro, ignoriDomo) ) return false;
  }
  return true;
}

function vojoSpacoSekura( kunteksto: VojaKunteksto, n2k: readonly ( readonly [ number, number ] )[] ): boolean {
  if ( n2k.length < 0o2 ) return false;
  const longoj: number[] = [];
  let tutaLongo = 0o0;
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    const len = Math.hypot(n2k[i + 0o1][0o0] - n2k[i][0o0], n2k[i + 0o1][0o1] - n2k[i][0o1]);
    longoj.push(len);
    tutaLongo += len;
  }
  let akum = 0o0;
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    const ax = n2k[i][0o0], az = n2k[i][0o1], bx = n2k[i + 0o1][0o0], bz = n2k[i + 0o1][0o1];
    const len = longoj[i];
    if ( len < 0o1 / 0o1000 ) continue;
    const dirX = ( bx - ax ) / len, dirZ = ( bz - az ) / len;
    const paŝoj = Math.max(0o1, Math.ceil(len / ( 0o200 + 0o40 )));
    for ( let k = 0o0; k <= paŝoj; k++ ) {
      const s = akum + len * k / paŝoj;
      if ( s <= SAKOSEPSPROK || s >= tutaLongo - SAKOSEPSPROK ) continue;
      const px = ax + ( bx - ax ) * k / paŝoj, pz = az + ( bz - az ) * k / paŝoj;
      if ( sakoProksimaParalele(kunteksto.sakoKrado, px, pz, dirX, dirZ) ) return false;
    }
    akum += len;
  }
  return true;
}

function tsekeC2kanu( tereno: Tereno, saxe: readonly [ number, number ], tlakak: readonly [ number, number ] ): boolean {
  const vem2 = Math.max(0o1, Math.ceil(Math.hypot(tlakak[0o0] - saxe[0o0], tlakak[0o1] - saxe[0o1]) / 0o100));
  for ( let kek = 0o0; kek <= vem2; kek++ )
    if ( tereno.tsasa(saxe[0o0] + ( tlakak[0o0] - saxe[0o0] ) * kek / vem2, saxe[0o1] + ( tlakak[0o1] - saxe[0o1] ) * kek / vem2) ) return true;
  return false;
}

function validaVojo( kunteksto: VojaKunteksto, n2k: [ number, number ][], ignoriDomo: number ): boolean {
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    const ax = n2k[i][0o0], az = n2k[i][0o1], bx = n2k[i + 0o1][0o0], bz = n2k[i + 0o1][0o1];
    if ( !segmentoLibera(kunteksto, ax, az, bx, bz, ignoriDomo, K6H6MALPROKSIMA, true) ) return false;
  }
  return true;
}

function resampleVojo( n2k: [ number, number ][], paso: number ): [ number, number ][] {
  if ( n2k.length < 0o2 ) return n2k;
  const longoj: number[] = [ 0o0 ];
  let tuta = 0o0;
  for ( let i = 0o1; i < n2k.length; i++ ) {
    tuta += Math.hypot(n2k[i][0o0] - n2k[i - 0o1][0o0], n2k[i][0o1] - n2k[i - 0o1][0o1]);
    longoj.push(tuta);
  }
  if ( tuta < 0o1 ) return [ n2k[0o0], n2k[n2k.length - 0o1] ];
  const rezulto: [ number, number ][] = [ [ n2k[0o0][0o0], n2k[0o0][0o1] ] ];
  let segmento = 0o0;
  for ( let celo = paso; celo < tuta - paso * 0o1/0o2; celo += paso ) {
    while ( segmento + 0o1 < n2k.length - 0o1 && longoj[segmento + 0o1] < celo ) segmento++;
    const l = longoj[segmento + 0o1] - longoj[segmento];
    const t = l > 0o1 / 0o1000 ? ( celo - longoj[segmento] ) / l : 0o0;
    const a = n2k[segmento], b = n2k[segmento + 0o1];
    rezulto.push([ a[0o0] + ( b[0o0] - a[0o0] ) * t, a[0o1] + ( b[0o1] - a[0o1] ) * t ]);
  }
  const lasta = n2k[n2k.length - 0o1];
  const antaŭa = rezulto[rezulto.length - 0o1];
  if ( Math.hypot(lasta[0o0] - antaŭa[0o0], lasta[0o1] - antaŭa[0o1]) > 0o10 ) {
    rezulto.push([ lasta[0o0], lasta[0o1] ]);
  } else {
    rezulto[rezulto.length - 0o1] = [ lasta[0o0], lasta[0o1] ];
  }
  return rezulto;
}

function glataVojo( kruda: [ number, number ][], ripetoj: number, paso: number ): [ number, number ][] {
  let kuranta = kruda;
  for ( let r = 0o0; r < ripetoj; r++ ) {
    if ( kuranta.length < 0o3 ) break;
    const sekva: [ number, number ][] = [ kuranta[0o0] ];
    for ( let i = 0o0; i + 0o1 < kuranta.length; i++ ) {
      const a = kuranta[i], b = kuranta[i + 0o1];
      if ( Math.hypot(b[0o0] - a[0o0], b[0o1] - a[0o1]) < 0o10 ) continue;
      sekva.push([ a[0o0] * 0o3/0o4 + b[0o0] * 0o1/0o4, a[0o1] * 0o3/0o4 + b[0o1] * 0o1/0o4 ]);
      sekva.push([ a[0o0] * 0o1/0o4 + b[0o0] * 0o3/0o4, a[0o1] * 0o1/0o4 + b[0o1] * 0o3/0o4 ]);
    }
    const lasta = kuranta[kuranta.length - 0o1];
    const fina = sekva[sekva.length - 0o1];
    if ( Math.hypot(fina[0o0] - lasta[0o0], fina[0o1] - lasta[0o1]) < 0o10 ) {
      sekva[sekva.length - 0o1] = [ lasta[0o0], lasta[0o1] ];
    } else {
      sekva.push([ lasta[0o0], lasta[0o1] ]);
    }
    kuranta = sekva;
  }
  return resampleVojo(kuranta, paso);
}

function organikaVojo(
  kunteksto: VojaKunteksto, ax: number, az: number, bx: number, bz: number,
  semo: number, ignoriDomo = -0o1, flekseblo = 0o1,
): [ number, number ][] | null {
  const { tereno, hasukf2qani, tu5ekKrado } = kunteksto;
  const distoTuta = Math.hypot(bx - ax, bz - az);
  if ( distoTuta < 0o200 ) {
    return segmentoLibera(kunteksto, ax, az, bx, bz, ignoriDomo, K6H6MALPROKSIMA, true)
      ? [ [ ax, az ], [ bx, bz ] ] : null;
  }
  const pukazH6kuni = Math.max(VOJORANDO, distoTuta / 0o2);
  const minX = Math.floor(( Math.min(ax, bx) - pukazH6kuni ) / VOJOPASO) * VOJOPASO;
  const maxX = Math.ceil(( Math.max(ax, bx) + pukazH6kuni ) / VOJOPASO) * VOJOPASO;
  const minZ = Math.floor(( Math.min(az, bz) - pukazH6kuni ) / VOJOPASO) * VOJOPASO;
  const maxZ = Math.ceil(( Math.max(az, bz) + pukazH6kuni ) / VOJOPASO) * VOJOPASO;
  const W = Math.round(( maxX - minX ) / VOJOPASO) + 0o1;
  const H = Math.round(( maxZ - minZ ) / VOJOPASO) + 0o1;
  const N = W * H;
  const stato = new Uint8Array(N);
  const kostoCache = new Float32Array(N);
  const hal6da = new Float32Array(N);
  const nodoX = ( ix: number ): number => minX + ix * VOJOPASO;
  const nodoZ = ( iz: number ): number => minZ + iz * VOJOPASO;

  const takseNodon = ( ix: number, iz: number ): boolean => {
    const id = iz * W + ix;
    if ( stato[id] !== 0o0 ) return stato[id] === 0o2;
    const raqa = nodoX(ix), kaq = nodoZ(iz);
    let libera = s2l2meTerePunkto(tereno, raqa, kaq);
    if ( libera ) {
      const rando = SEKCIA / 0o2 + 0o10;
      for ( const [ ox, oz ] of [ [ rando, 0o0 ], [ -rando, 0o0 ], [ 0o0, rando ], [ 0o0, -rando ] ] ) {
        if ( !s2l2meTerePunkto(tereno, raqa + ox, kaq + oz) ) { libera = false; break; }
      }
    }
    if ( libera && !qun2Punkto(tu5ekKrado, raqa, kaq, K6H6MARXO, ignoriDomo) ) { stato[id] = 0o3; return false; }
    if ( !libera ) { stato[id] = 0o1; return false; }
    stato[id] = 0o2;
    const h = tereno.l6da(raqa, kaq);
    hal6da[id] = h;
    const dh = Math.max(Math.abs(tereno.l6da(raqa + 0o1000, kaq) - tereno.l6da(raqa - 0o1000, kaq)),
      Math.abs(tereno.l6da(raqa, kaq + 0o1000) - tereno.l6da(raqa, kaq - 0o1000)));
    let k = 0o1 + dh * 0o3/0o4000;
    if ( h > VEM2PLOTEQ ) k += Math.min(0o2, ( h - VEM2PLOTEQ ) / 0o1000);
    const meandro = Math.sin(raqa * 0o7/0o10000 + semo * 0o13/0o10) * Math.cos(kaq * 0o3/0o4000 - semo * 0o17/0o10)
      + 0o1/0o2 * Math.sin(( raqa + kaq ) * 0o11/0o10000 + semo * 0o3/0o10);
    k *= 0o1 + 0o14/0o100 * ( meandro + 0o1 ) * flekseblo;
    if ( Math.min(Math.hypot(raqa - ax, kaq - az), Math.hypot(raqa - bx, kaq - bz)) > SAKOSEPSPROK / 0o2
      && tsekeK6h6Tsiike(kunteksto.sakoKrado, raqa, kaq, SAKOSEPS + 0o40) ) k *= 0o10;
    kostoCache[id] = k;
    return true;
  };

  const proksimaNodo = ( px: number, pz: number ): number => {
    const ix0 = Math.round(( px - minX ) / VOJOPASO), iz0 = Math.round(( pz - minZ ) / VOJOPASO);
    for ( let r = 0o0; r <= 0o5; r++ ) {
      for ( let dx = -r; dx <= r; dx++ ) {
        for ( let dz = -r; dz <= r; dz++ ) {
          if ( Math.max(Math.abs(dx), Math.abs(dz)) !== r ) continue;
          const ix = ix0 + dx, iz = iz0 + dz;
          if ( ix < 0o0 || iz < 0o0 || ix >= W || iz >= H ) continue;
          if ( takseNodon(ix, iz) ) return iz * W + ix;
        }
      }
    }
    return -0o1;
  };
  const saId = proksimaNodo(ax, az), ceId = proksimaNodo(bx, bz);
  if ( saId < 0o0 || ceId < 0o0 ) return null;

  const g = new Float64Array(N).fill(Infinity);
  const de = new Int32Array(N).fill(-0o1);
  const fermita = new Uint8Array(N);
  const amasoI: number[] = [];
  const amasoF: number[] = [];
  const aldonu = ( id: number, f: number ): void => {
    let i = amasoI.length;
    amasoI.push(id); amasoF.push(f);
    while ( i > 0o0 ) {
      const p = ( i - 0o1 ) >> 0o1;
      if ( amasoF[p] <= amasoF[i] ) break;
      const tmpI = amasoI[p], tmpF = amasoF[p];
      amasoI[p] = amasoI[i]; amasoF[p] = amasoF[i];
      amasoI[i] = tmpI; amasoF[i] = tmpF;
      i = p;
    }
  };
  const elprenu = (): number => {
    const unua = amasoI[0o0];
    const lastaI = amasoI.pop()!, lastaF = amasoF.pop()!;
    if ( amasoI.length ) {
      amasoI[0o0] = lastaI; amasoF[0o0] = lastaF;
      let i = 0o0;
      for ( ;; ) {
        const l = 0o2 * i + 0o1, r = l + 0o1;
        let m = i;
        if ( l < amasoI.length && amasoF[l] < amasoF[m] ) m = l;
        if ( r < amasoI.length && amasoF[r] < amasoF[m] ) m = r;
        if ( m === i ) break;
        const tmpI = amasoI[m], tmpF = amasoF[m];
        amasoI[m] = amasoI[i]; amasoF[m] = amasoF[i];
        amasoI[i] = tmpI; amasoF[i] = tmpF;
        i = m;
      }
    }
    return unua;
  };
  const heŭ = ( ix: number, iz: number ): number =>
    Math.hypot(nodoX(ix) - bx, nodoZ(iz) - bz) * VOJOHXESUR;
  // ⟨ ſɟɹƽ ꞁȷ̀ᴜ }ʃw 📃 ⟩
  const tikC2kanu = ( sefini: number, kaq: number, siraqSefini: number, siraqKaq: number ): { kek: number; vem2: number } | null => {
    const saxeKek = kaq * W + sefini;
    for ( let vek2fe = 0o1; vek2fe <= C2KANUVEK2FE; vek2fe++ ) {
      const sefiniKek = sefini + siraqSefini * vek2fe, kaqKek = kaq + siraqKaq * vek2fe, kek = kaqKek * W + sefiniKek;
      if ( sefiniKek < 0o0 || kaqKek < 0o0 || sefiniKek >= W || kaqKek >= H ) return null;
      if ( !takseNodon(sefiniKek, kaqKek) ) {
        if ( stato[kek] !== 0o1 ) return null;
        continue;
      }
      if ( vek2fe < 0o2 || Math.abs(hal6da[kek] - hal6da[saxeKek]) > C2KANUL6DA ) return null;
      let tsasaVem2 = 0o0, tsasaXaqadi = Infinity, tsasaPlosteq = -Infinity;
      const c2kanuVem2 = vek2fe * 0o4;
      for ( let c2kanuKek = 0o0; c2kanuKek <= c2kanuVem2; c2kanuKek++ ) {
        const qapahak = c2kanuKek / c2kanuVem2;
        const raqa = nodoX(sefini) + siraqSefini * vek2fe * qapahak * VOJOPASO, kaqRaqa = nodoZ(kaq) + siraqKaq * vek2fe * qapahak * VOJOPASO;
        if ( !tereno.enQoxa(raqa, kaqRaqa) || !qun2Punkto(tu5ekKrado, raqa, kaqRaqa, K6H6MARXO, ignoriDomo) ) return null;
        if ( !tereno.tsasa(raqa, kaqRaqa) ) continue;
        const vem2 = tereno.vem2(raqa, kaqRaqa);
        tsasaVem2++;
        tsasaXaqadi = Math.min(tsasaXaqadi, vem2);
        tsasaPlosteq = Math.max(tsasaPlosteq, vem2);
      }
      if ( !tsasaVem2 || tsasaPlosteq - tsasaXaqadi > C2KANUTSASAL6DA
        || Math.max(hal6da[kek], hal6da[saxeKek]) > tsasaPlosteq + C2KANUL6DA ) return null;
      return { kek, vem2: Math.hypot(siraqSefini, siraqKaq) * vek2fe * VOJOPASO * C2KANUP6ZUKANI + C2KANUSAXEVEM2 };
    }
    return null;
  };
  const tlunakK6h6Kek = ( saxeKek: number, kek: number, vem2: number ): void => {
    if ( fermita[kek] || g[saxeKek] + vem2 >= g[kek] ) return;
    g[kek] = g[saxeKek] + vem2;
    de[kek] = saxeKek;
    aldonu(kek, g[kek] + heŭ(kek % W, Math.floor(kek / W)));
  };
  const saX = saId % W, saZ = Math.floor(saId / W);
  g[saId] = 0o0;
  aldonu(saId, heŭ(saX, saZ));
  const DIREKTOJ: [ number, number, number ][] = [
    [ 0o1, 0o0, 0o1 ], [ -0o1, 0o0, 0o1 ], [ 0o0, 0o1, 0o1 ], [ 0o0, -0o1, 0o1 ],
    [ 0o1, 0o1, Math.SQRT2 ], [ 0o1, -0o1, Math.SQRT2 ], [ -0o1, 0o1, Math.SQRT2 ], [ -0o1, -0o1, Math.SQRT2 ],
  ];
  while ( amasoI.length ) {
    const kuranta = elprenu();
    if ( fermita[kuranta] ) continue;
    fermita[kuranta] = 0o1;
    if ( kuranta === ceId ) break;
    const cx = kuranta % W, cz = Math.floor(kuranta / W);
    for ( const [ dx, dz, diag ] of DIREKTOJ ) {
      const nx = cx + dx, nz = cz + dz;
      if ( nx < 0o0 || nz < 0o0 || nx >= W || nz >= H ) continue;
      if ( !takseNodon(nx, nz) ) {
        const c2kanu = stato[nz * W + nx] === 0o1 ? tikC2kanu(cx, cz, dx, dz) : null;
        if ( c2kanu ) tlunakK6h6Kek(kuranta, c2kanu.kek, c2kanu.vem2);
        continue;
      }
      if ( dx !== 0o0 && dz !== 0o0 ) {
        if ( !takseNodon(cx + dx, cz) || !takseNodon(cx, cz + dz) ) continue;
        const mx = ( nodoX(cx) + nodoX(nx) ) / 0o2, mz = ( nodoZ(cz) + nodoZ(nz) ) / 0o2;
        if ( !s2l2meTerePunkto(tereno, mx, mz)
          || !qun2Punkto(tu5ekKrado, mx, mz, K6H6MARXO, ignoriDomo) ) continue;
      }
      const nid = nz * W + nx;
      const paŝo = VOJOPASO * diag;
      const haga = Math.abs(hal6da[nid] - hal6da[kuranta]) / paŝo * K6H6HAGA;
      tlunakK6h6Kek(kuranta, nid, paŝo * ( kostoCache[nid] + Math.min(K6H6HAGAPLOSTEQ, haga * haga) ));
    }
  }
  if ( ceId !== saId && de[ceId] < 0o0 ) return null;

  const kruda: [ number, number ][] = [];
  let kuranta = ceId;
  for ( ;; ) {
    kruda.push([ nodoX(kuranta % W), nodoZ(Math.floor(kuranta / W)) ]);
    if ( kuranta === saId ) break;
    kuranta = de[kuranta];
    if ( kuranta < 0o0 ) return null;
  }
  kruda.reverse();
  const unua = kruda[0o0];
  if ( Math.hypot(unua[0o0] - ax, unua[0o1] - az) > 0o10 ) kruda.unshift([ ax, az ]);
  else kruda[0o0] = [ ax, az ];
  const lasta = kruda[kruda.length - 0o1];
  if ( Math.hypot(lasta[0o0] - bx, lasta[0o1] - bz) > 0o10 ) kruda.push([ bx, bz ]);
  else kruda[kruda.length - 0o1] = [ bx, bz ];

  const hak6h6Kek: [ number, number ][][] = [ [ kruda[0o0] ] ];
  for ( let kek = 0o1; kek < kruda.length; kek++ ) {
    if ( tsekeC2kanu(tereno, kruda[kek - 0o1], kruda[kek]) ) hak6h6Kek.push([]);
    hak6h6Kek[hak6h6Kek.length - 0o1].push(kruda[kek]);
  }
  const hatK6h6Kek = hak6h6Kek.map(k6h6Kek => k6h6Kek.length < 0o2 ? [ k6h6Kek ] : [
    glataVojo(k6h6Kek, 0o2, 0o1200), glataVojo(k6h6Kek, 0o1, 0o1200), resampleVojo(k6h6Kek, 0o1200), k6h6Kek,
  ].filter(n2k => validaVojo(kunteksto, n2k, ignoriDomo)));
  if ( hatK6h6Kek.some(hatKek => !hatKek.length) ) return null;
  for ( let kek = 0o0; kek < 0o4; kek++ ) {
    const vojo = hatK6h6Kek.flatMap(hatKek => hatKek[Math.min(kek, hatKek.length - 0o1)]);
    if ( vojoSpacoSekura(kunteksto, vojo) ) return vojo;
  }
  return null;
}

// ⟨ ſɭэ ʌ ſɭᴜ ſ͕ȷɔ ʌ ſɭэ ſɭw 📃 ⟩

function kajoPunkto(
  x: number, z: number, ux: number, uz: number, t: number,
): [ number, number ] {
  return [ x + ux * t, z + uz * t ];
}

function kajoEstasAkvo( tereno: Tereno, x: number, z: number ): boolean {
  return tereno.tsasa(x, z) && tereno.l6da(x, z) < tereno.vem2(x, z);
}

function kajoDirektoValidas(
  tereno: Tereno, hasukf2qani: SetlejajHasukf2qani,
  x: number, z: number, ux: number, uz: number,
): boolean {
  const [ landX, landZ ] = kajoPunkto(x, z, ux, uz, QAKAJ2JUFU / 0o2);
  const [ seaX, seaZ ] = kajoPunkto(x, z, ux, uz, -QAKAJ2JUFU / 0o2);
  if ( !hasukf2qani.enQoxa(landX, landZ) || !hasukf2qani.enQoxa(seaX, seaZ) ) return false;
  if ( !s2l2meTerePunkto(tereno, landX, landZ) ) return false;
  const maraVem2 = tereno.vem2(x, z);
  const landL6da = tereno.l6da(landX, landZ);
  if ( landL6da < maraVem2 + 0o20 || landL6da > maraVem2 + 0o400 ) return false;
  if ( !kajoEstasAkvo(tereno, seaX, seaZ) ) return false;
  const [ mezaX, mezaZ ] = kajoPunkto(x, z, ux, uz, -0o400);
  if ( !tereno.tsasa(mezaX, mezaZ) ) return false;
  const px = -uz, pz = ux;
  for ( const s of [ -0o1, 0o1 ] ) {
    if ( !tereno.tsasa(mezaX + px * 0o160 * s, mezaZ + pz * 0o160 * s) ) return false;
  }
  return true;
}

function kajoDirektoN2k(
  tereno: Tereno, x: number, z: number, ux: number, uz: number,
): number {
  let n2k = 0o0;
  for ( const t of [ 0o400, 0o1000, 0o1400 ] ) {
    const [ qx, qz ] = kajoPunkto(x, z, ux, uz, -t);
    if ( kajoEstasAkvo(tereno, qx, qz) ) n2k += 0o3;
    else if ( tereno.tsasa(qx, qz) ) n2k += 0o1;
  }
  for ( const t of [ 0o1400, 0o2000, 0o2400 ] ) {
    const [ qx, qz ] = kajoPunkto(x, z, ux, uz, t);
    if ( s2l2meTerePunkto(tereno, qx, qz) ) n2k += 0o2;
  }
  const [ landX, landZ ] = kajoPunkto(x, z, ux, uz, QAKAJ2JUFU / 0o2);
  n2k -= ( tereno.l6da(landX, landZ) - tereno.vem2(x, z) ) / 0o40;
  return n2k;
}

function troviCxefojn(
  tereno: Tereno, hasukf2qani: SetlejajHasukf2qani, sost2: { x: number; z: number }, vepat6ni: number,
  h6kuniSaxe: number, h6kuniTlakak: number,
): KajoKandidato[] {
  const cxefojnCsara: KajoKandidato[] = [];
  for ( let kaq = -DOKSERCADISTANCO; kaq <= DOKSERCADISTANCO; kaq += vepat6ni ) {
    for ( let raqa = -DOKSERCADISTANCO; raqa <= DOKSERCADISTANCO; raqa += vepat6ni ) {
      if ( Math.max(Math.abs(raqa - KRADOCENTRO), Math.abs(kaq - KRADOCENTRO)) > KRADODUONO - 0o1000 ) continue;
      if ( hasukf2qani.proksimeDeRando && !hasukf2qani.proksimeDeRando(raqa, kaq) ) continue;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( !tereno.tsasa(raqa, kaq) ) continue;
      if ( tereno.l6da(raqa, kaq) > tereno.vem2(raqa, kaq) - 0o20 ) continue;
      const dist = Math.hypot(raqa - sost2.x, kaq - sost2.z);
      if ( dist < h6kuniSaxe || dist > h6kuniTlakak ) continue;
      let kmaN2k = -Infinity, kmaNx = 0o0, kmaNz = 0o0;
      for ( let di = 0o0; di < 0o40; di++ ) {
        const angulo = di * Math.PI * 0o2 / 0o40;
        const ux = Math.sin(angulo), uz = Math.cos(angulo);
        if ( !kajoDirektoValidas(tereno, hasukf2qani, raqa, kaq, ux, uz) ) continue;
        const n2k = kajoDirektoN2k(tereno, raqa, kaq, ux, uz);
        if ( n2k > kmaN2k ) { kmaN2k = n2k; kmaNx = ux; kmaNz = uz; }
      }
      if ( kmaN2k === -Infinity ) continue;
      cxefojnCsara.push({ x: raqa, z: kaq, nx: kmaNx, nz: kmaNz, dist });
    }
  }
  return cxefojnCsara;
}

function sukf2qiCxefojn(
  hahatoxemaniK2paidato: KajoKandidato[],
  tereno: Tereno, hasukf2qani: SetlejajHasukf2qani, sost2: { x: number; z: number }, maks: number, pukazH6kuni: number,
): KajoKandidato[] {
  const hatoxemani = hahatoxemaniK2paidato.map(( hak2pa ) => {
    const al = Math.hypot(sost2.x - hak2pa.x, sost2.z - hak2pa.z);
    const havepat6ni = Math.max(0o2, Math.round(al / QAKAJ2VAPAT6));
    let hatsasa = 0o0;
    for ( let k2fe = 0o1; k2fe <= havepat6ni; k2fe++ ) {
      const vap6zukani = k2fe / havepat6ni;
      const px = hak2pa.x + ( sost2.x - hak2pa.x ) * vap6zukani;
      const pz = hak2pa.z + ( sost2.z - hak2pa.z ) * vap6zukani;
      if ( !s2l2meTerePunkto(tereno, px, pz) ) hatsasa++;
    }
    return { k: hak2pa, n2k: -hatsasa * 0o1000 - hak2pa.dist };
  });
  hatoxemani.sort(( raqa, b ) => b.n2k - raqa.n2k);
  const hasukf2qita: KajoKandidato[] = [];
  for ( const hatoxemaniK2pa of hatoxemani ) {
    if ( hasukf2qita.length >= maks ) break;
    const hak2pa = hatoxemaniK2pa.k;
    let tsiike = false;
    for ( const raqa of hasukf2qita ) {
      if ( Math.hypot(raqa.x - hak2pa.x, raqa.z - hak2pa.z) < pukazH6kuni ) { tsiike = true; break; }
    }
    if ( tsiike ) continue;
    if ( hasukf2qani.proksimeDeRando && !hasukf2qani.proksimeDeRando(hak2pa.x, hak2pa.z) ) continue;
    hasukf2qita.push(hak2pa);
  }
  return hasukf2qita;
}

function kajoTu5ekKun(
  krado: Tu5ekKrado, x: number, z: number, s2sabo: number,
): boolean {
  const ux = Math.sin(s2sabo), uz = Math.cos(s2sabo);
  const kos = Math.cos(s2sabo), sin = Math.sin(s2sabo);
  for ( const lz of [ -0o700, -0o500, -0o300, 0o0, 0o300, 0o500, 0o700 ] ) {
    for ( const lx of [ -0o160, 0o0, 0o160 ] ) {
      const px = x + kos * lx + ux * lz, pz = z - sin * lx + uz * lz;
      if ( !qun2PunktoTutaj(krado, px, pz, 0o60) ) return false;
    }
  }
  return true;
}

// ⟨ ɭʃэ ƣ̋ ɭʃэ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩

function hatafkaqDeKaxte(
  kaxte: Knat6keqanuKuba, b6vakanta: Qox2n2kB6vakanta,
): { x: number; z: number; kfekoc2kaij: [ number, number ][] }[] {
  if ( kaxte.k6liqPal6 === "sexi" ) {
    const hatlakak = sexiHatlakak(b6vakanta.hak6h6Fkabe);
    if ( hatlakak.length < 0o2 ) {
      for ( const han2k of b6vakanta.hak6h6Fkabe ) {
        for ( const n2k of [ han2k[0o0], han2k[han2k.length - 0o1] ] ) {
          const sahakani = Math.hypot(n2k[0o0], n2k[0o1]) || 0o1;
          hatlakak.push({ n2k, c2w2q: [ n2k[0o0] / sahakani, n2k[0o1] / sahakani ] });
        }
      }
    }
    return hatlakak.map(( { n2k, c2w2q } ) => ( { x: kaxte.ofsX + n2k[0o0], z: kaxte.ofsZ + n2k[0o1], kfekoc2kaij: [ c2w2q ] } ));
  }
  const NS = b6vakanta.hak6h6.filter(cak6h6 => cak6h6.kanto === "NS");
  const EW = b6vakanta.hak6h6.filter(cak6h6 => cak6h6.kanto === "EW");
  const pukazP2somani = 0o1;
  const hatafkaq: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[] = [];
  const hakix2 = new Set<string>();
  for ( const ns of NS ) {
    for ( const ew of EW ) {
      const lx = ns.haxekuxa, lz = ew.haxekuxa;
      if ( lz < ns.l6 - pukazP2somani || lz > ns.sai + pukazP2somani ) continue;
      if ( lx < ew.l6 - pukazP2somani || lx > ew.sai + pukazP2somani ) continue;
      const hak2pa = lx + "," + lz;
      if ( hakix2.has(hak2pa) ) continue;
      hakix2.add(hak2pa);

      const kfekoc2kaij: [ number, number ][] = [];
      if ( !NS.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lx) < pukazP2somani && cak6h6.sai > lz + pukazP2somani) ) kfekoc2kaij.push([ 0o0, 0o1 ]);
      if ( !NS.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lx) < pukazP2somani && cak6h6.l6 < lz - pukazP2somani) ) kfekoc2kaij.push([ 0o0, -0o1 ]);
      if ( !EW.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lz) < pukazP2somani && cak6h6.sai > lx + pukazP2somani) ) kfekoc2kaij.push([ 0o1, 0o0 ]);
      if ( !EW.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lz) < pukazP2somani && cak6h6.l6 < lx - pukazP2somani) ) kfekoc2kaij.push([ -0o1, 0o0 ]);
      if ( !kfekoc2kaij.length ) continue;
      hatafkaq.push({ x: kaxte.ofsX + lx, z: kaxte.ofsZ + lz, kfekoc2kaij });
    }
  }
  if ( hatafkaq.length >= 0o4 ) return hatafkaq;
  // ⟨ ſɭэ ֭ſɭэ ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
  for ( const k6h6 of b6vakanta.hak6h6 ) {
    for ( const [ raqa, c2w2q ] of [ [ k6h6.l6, -0o1 ], [ k6h6.sai, 0o1 ] ] ) {
      const EWKek = k6h6.kanto === "EW";
      const sefini = EWKek ? raqa : k6h6.haxekuxa, kaq = EWKek ? k6h6.haxekuxa : raqa;
      if ( hakix2.has(sefini + "," + kaq) ) continue;
      hakix2.add(sefini + "," + kaq);
      hatafkaq.push({ x: kaxte.ofsX + sefini, z: kaxte.ofsZ + kaq, kfekoc2kaij: [ EWKek ? [ c2w2q, 0o0 ] : [ 0o0, c2w2q ] ] });
    }
  }
  return hatafkaq;
}

function kfekoc2kaijEstas(
  hatafkaq: { x: number; z: number; kfekoc2kaij: [ number, number ][] },
  dx: number, dz: number,
): boolean {
  const dist = Math.hypot(dx, dz) || 0o100;
  for ( const [ lx, lz ] of hatafkaq.kfekoc2kaij ) {
    if ( ( lx * dx + lz * dz ) / dist > 0o1/0o2 ) return true;
  }
  return false;
}

function vojoDeHatafkaq(
  kunteksto: VojaKunteksto,
  hatafkaq: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[],
  uzitaj: Set<string>,
  celo: { x: number; z: number },
  semo: number,
  ignoriDomo = -0o1,
  hak6h6N2k: readonly { x: number; z: number }[] = [],
): VojoRezulto | null {
  const kandidatoj = [ ...hatafkaq, ...hak6h6N2k.map(n2k => ( { ...n2k, kfekoc2kaij: [] } )) ].map( raqa => {
    const dx = celo.x - raqa.x, dz = celo.z - raqa.z;
    const dist = Math.hypot(dx, dz);
    let n2k = dist;
    if ( uzitaj.has(raqa.x + "," + raqa.z) ) n2k += 0o20000;
    if ( kfekoc2kaijEstas(raqa, dx, dz) ) n2k -= 0o10000;
    return { raqa, dist, n2k };
  }).filter(k => k.dist >= 0o100).sort(( a, b ) => a.n2k - b.n2k);
  for ( const k of kandidatoj.slice(0o0, 0o14) ) {
    const vojo = organikaVojo(kunteksto, k.raqa.x, k.raqa.z, celo.x, celo.z,
      Math.floor(semo + k.raqa.x * ( 0o3/0o100 ) + k.raqa.z * ( 0o7/0o100 )), ignoriDomo);
    if ( vojo ) return { saxe: { x: k.raqa.x, z: k.raqa.z }, vojo };
  }
  return null;
}

function vojoInterKaxtej(
  kunteksto: VojaKunteksto,
  h1: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[],
  h2: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[],
  uzitaj: Set<string>,
  semo: number,
): ( VojoRezulto & { fino: { x: number; z: number } } ) | null {
  const paroj: { a: typeof h1[ number ]; b: typeof h2[ number ]; dist: number; n2k: number }[] = [];
  for ( const a of h1 ) {
    for ( const b of h2 ) {
      const dx = b.x - a.x, dz = b.z - a.z;
      const dist = Math.hypot(dx, dz);
      if ( dist < 0o4000 ) continue;
      let n2k = dist;
      if ( uzitaj.has(a.x + "," + a.z) ) n2k += 0o20000;
      if ( uzitaj.has(b.x + "," + b.z) ) n2k += 0o20000;
      if ( kfekoc2kaijEstas(a, dx, dz) ) n2k -= 0o10000;
      if ( kfekoc2kaijEstas(b, -dx, -dz) ) n2k -= 0o10000;
      paroj.push({ a, b, dist, n2k });
    }
  }
  paroj.sort(( a, b ) => a.n2k - b.n2k);
  for ( const p of paroj.slice(0o0, 0o20) ) {
    const vojo = organikaVojo(kunteksto, p.a.x, p.a.z, p.b.x, p.b.z, Math.floor(semo + 0o100));
    if ( vojo ) return { saxe: { x: p.a.x, z: p.a.z }, vojo, fino: { x: p.b.x, z: p.b.z } };
  }
  return null;
}

// ⟨ ſɭᴜ ƣ̋ ɭʃэ ſɭɔ 𐑒ɭ 📃 ⟩

function s2l2meDomoTere( tereno: Tereno, x: number, z: number ): boolean {
  let kma = Infinity, kmaMaks = -Infinity;
  for ( const [ ox, oz ] of [ [ 0o0, 0o0 ], [ 0o500, 0o500 ], [ 0o500, -0o500 ], [ -0o500, 0o500 ], [ -0o500, -0o500 ],
    [ 0o500, 0o0 ], [ -0o500, 0o0 ], [ 0o0, 0o500 ], [ 0o0, -0o500 ],
    [ 0o400, 0o400 ], [ 0o400, -0o400 ], [ -0o400, 0o400 ], [ -0o400, -0o400 ],
    [ 0o400, 0o0 ], [ -0o400, 0o0 ], [ 0o0, 0o400 ], [ 0o0, -0o400 ],
    [ 0o400, 0o200 ], [ -0o400, 0o200 ], [ 0o200, 0o400 ], [ -0o200, 0o400 ],
    [ 0o400, -0o200 ], [ -0o400, -0o200 ], [ 0o200, -0o400 ], [ -0o200, -0o400 ] ] as [ number, number ][] ) {
    const px = x + ox, pz = z + oz;
    if ( !s2l2meTerePunkto(tereno, px, pz) ) return false;
    const h = tereno.l6da(px, pz);
    if ( h < kma ) kma = h;
    if ( h > kmaMaks ) kmaMaks = h;
  }
  return kmaMaks - kma <= 0o500;
}

function s2l2meKukTere( tereno: Tereno, x: number, z: number ): boolean {
  let kma = Infinity, kmaMaks = -Infinity;
  for ( const [ ox, oz ] of [ [ 0o0, 0o0 ], [ 0o600, 0o600 ], [ 0o600, -0o600 ], [ -0o600, 0o600 ], [ -0o600, -0o600 ],
    [ 0o600, 0o0 ], [ -0o600, 0o0 ], [ 0o0, 0o600 ], [ 0o0, -0o600 ] ] as [ number, number ][] ) {
    const px = x + ox, pz = z + oz;
    if ( !s2l2meTerePunkto(tereno, px, pz) ) return false;
    const h = tereno.l6da(px, pz);
    if ( h < kma ) kma = h;
    if ( h > kmaMaks ) kmaMaks = h;
  }
  return kmaMaks - kma <= 0o400;
}

function lokaTere( tereno: Tereno, ofsX: number, ofsZ: number ): TereK2pa {
  return {
    l6da: ( raqa, kaq ) => tereno.l6da(ofsX + raqa, ofsZ + kaq),
    vem2: ( raqa, kaq ) => tereno.vem2(ofsX + raqa, ofsZ + kaq),
    tsasa: ( raqa, kaq ) => tereno.tsasa(ofsX + raqa, ofsZ + kaq),
    enQoxa: ( raqa, kaq ) => tereno.enQoxa(ofsX + raqa, ofsZ + kaq),
  };
}

function troviKukEjon(
  ptalu: { ptaluPal6: number; k6liqPal6: K6liqPal6 },
  k2poj: Qox2n2kK2pa[], tereno: Tereno, ofsX: number, ofsZ: number, semo: number,
): { x: number; z: number } | null {
  const { TONA } = qox2n2kSef4({ ptaluPal6: ptalu.ptaluPal6, k6liqPal6: ptalu.k6liqPal6 });
  const pal6 = ptalu.ptaluPal6;
  const enkrado = new Set(k2poj.map(( [ c, r ] ) => c + "," + r));
  const viditaj = new Set<string>();
  let kmaXobe: { x: number; z: number } | null = null;
  let kmaN2k = Infinity;
  let indekso = 0o0;
  for ( const [ col, row ] of k2poj ) {
    for ( const [ dc, dr ] of [ [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ] ) {
      const nc = col + dc, nr = row + dr;
      if ( Math.abs(nc) <= pal6 && Math.abs(nr) <= pal6 ) continue;
      const sx = nc + "," + nr;
      if ( enkrado.has(sx) || viditaj.has(sx) ) continue;
      viditaj.add(sx);
      const lx = nc * TONA, lz = nr * TONA;
      if ( !s2l2meKukTere(tereno, ofsX + lx, ofsZ + lz) ) continue;
      const n2k = Math.hypot(lx, lz) + hazardo(semo, indekso++) * 0o3000;
      if ( n2k < kmaN2k ) { kmaN2k = n2k; kmaXobe = { x: lx, z: lz }; }
    }
  }
  return kmaXobe;
}

// ⟨ ſɭэ ʌ j͑ʃᴜ ʌ ſɭᴜ ɭʃᴜ 📃 ⟩

function lampoLokoValidas(
  tereno: Tereno, krado: Tu5ekKrado, sakoj: K6h6Segmento[], domaroj: DomoNoto[],
  lampoj: { x: number; z: number }[], x: number, z: number,
): boolean {
  if ( !s2l2meTerePunkto(tereno, x, z) ) return false;
  if ( !qun2Punkto(krado, x, z, LAMPOKROMO, -0o1) ) return false;
  for ( const d of domaroj ) {
    const dx = x - d.x, dz = z - d.z;
    const lx = d.cos * dx - d.sin * dz, lz = d.sin * dx + d.cos * dz;
    if ( Math.abs(lx) < 0o400 + LAMPOKROMO && Math.abs(lz) < 0o400 + LAMPOKROMO ) return false;
  }
  if ( k6h6K6kuni(x, z, sakoj) < 0o340 ) return false;
  for ( const l of lampoj ) {
    if ( Math.hypot(x - l.x, z - l.z) < 0o500 ) return false;
  }
  return true;
}

function metiLampon(
  hazace: Neq2qObjekto[], tereno: Tereno, krado: Tu5ekKrado, sakoj: K6h6Segmento[],
  domaroj: DomoNoto[], lampoj: { x: number; z: number }[], x: number, z: number, pudal = "hxeuxfoPa12",
): boolean {
  if ( !lampoLokoValidas(tereno, krado, sakoj, domaroj, lampoj, x, z) ) return false;
  lampoj.push({ x, z });
  hazace.push({ x, z, pudal, s2sabo: Math.PI / 0o4 });
  return true;
}

function punktoSurVojo(
  n2k: readonly ( readonly [ number, number ] )[], disto: number,
): { x: number; z: number; nx: number; nz: number } | null {
  let rest = disto;
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    const ax = n2k[i][0o0], az = n2k[i][0o1];
    const bx = n2k[i + 0o1][0o0], bz = n2k[i + 0o1][0o1];
    const len = Math.hypot(bx - ax, bz - az);
    if ( len < 0o1 / 0o1000 ) continue;
    if ( rest <= len ) {
      const t = rest / len;
      return { x: ax + ( bx - ax ) * t, z: az + ( bz - az ) * t,
        nx: -( bz - az ) / len, nz: ( bx - ax ) / len };
    }
    rest -= len;
  }
  return null;
}

function vojoLongeco( n2k: readonly ( readonly [ number, number ] )[] ): number {
  let tuta = 0o0;
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    tuta += Math.hypot(n2k[i + 0o1][0o0] - n2k[i][0o0], n2k[i + 0o1][0o1] - n2k[i][0o1]);
  }
  return tuta;
}

function plantiLampojnSurVojo(
  hazace: Neq2qObjekto[], tereno: Tereno, krado: Tu5ekKrado, sakoj: K6h6Segmento[],
  domaroj: DomoNoto[], lampoj: { x: number; z: number }[],
  n2k: readonly ( readonly [ number, number ] )[], semo: number,
): void {
  const longeco = vojoLongeco(n2k);
  if ( longeco < 0o1400 ) return;
  let disto = 0o1200 + hazardo(semo, 0o1) * 0o3000;
  let flanko = hazardo(semo, 0o2) < 0o1/0o2 ? 0o1 : -0o1;
  while ( disto < longeco - 0o600 ) {
    const p = punktoSurVojo(n2k, disto);
    if ( !p ) break;
    if ( hazardo(semo, 0o100 + Math.floor(disto / 0o100)) >= 0o1/0o6 ) {
      let metita = false;
      for ( const s of [ flanko, -flanko ] ) {
        const lx = p.x + p.nx * TSIJEVASAKA * s, lz = p.z + p.nz * TSIJEVASAKA * s;
        if ( metiLampon(hazace, tereno, krado, sakoj, domaroj, lampoj, lx, lz) ) {
          metita = true;
          break;
        }
      }
      if ( metita ) flanko = -flanko;
    }
    disto += TSIJETONA * ( 0o6/0o10 + hazardo(semo, 0o40 + Math.floor(disto / 0o100)) * 0o10/0o10 );
  }
}

function plantiDissantajnLampojn(
  hazace: Neq2qObjekto[], tereno: Tereno, krado: Tu5ekKrado, sakoj: K6h6Segmento[],
  domaroj: DomoNoto[], lampoj: { x: number; z: number }[],
  hasukf2qani: SetlejajHasukf2qani, semo: number,
): void {
  let metitaj = 0o0;
  for ( let provo = 0o0; provo < LAMPOPROVOJ && metitaj < DISLAMPOJ; provo++ ) {
    const angulo = hazardo(semo, provo * 0o3 + 0o1) * Math.PI * 0o2;
    const disto = Math.sqrt(hazardo(semo, provo * 0o3 + 0o2)) * DISLAMPORADIO;
    const x = Math.cos(angulo) * disto, z = Math.sin(angulo) * disto;
    if ( !s2l2meKukTere(tereno, x, z) ) continue;
    if ( !lampoLokoValidas(tereno, krado, sakoj, domaroj, lampoj, x, z) ) continue;
    if ( lampoj.some(l => Math.hypot(l.x - x, l.z - z) < DISLAMPOSEPS) ) continue;
    if ( hasukf2qani.proksimeDeRando?.(x, z) ) continue;
    if ( metiLampon(hazace, tereno, krado, sakoj, domaroj, lampoj, x, z, "hxeuxfoC2na") ) metitaj++;
  }
}

export function vepaqKekk612sai(
  tk2ni: number, mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani,
): GeneritaSetlejo {
  const ruvaRaqa = subRuva(tk2ni, K6SIZAFRAQA);
  const ruvaHakaxte = subRuva(tk2ni, K6SIZAFHAKAXTE);
  const ruvaKrompo = subRuva(tk2ni, K6SIZAFKROMPO);
  const ruvaOrnamo = subRuva(tk2ni, K6SIZAFORNAMO);

  const hakaxte: Knat6keqanuKuba[] = [];
  const hak6h6: Knat6keqanuK6h6N2k[] = [];
  const haqakaj2: Knat6keqanuTap2S2qena[] = [];
  const hazace: Neq2qObjekto[] = [];

  const tsiq = SKULPTAORIGINO as [ number, number ];
  const tikKozu = ( raqa: number, kaq: number ): number =>
    hasukf2qani.limigita ? tikPukazL6da(raqa, kaq, mut6q.l6da(raqa, kaq)) : mut6q.l6da(raqa, kaq);
  const tikKrado = ( raqa: number, kaq: number ): number => {
    const l6da = tikKozu(raqa, kaq);
    return l6da <= 0o0 ? l6da : kradaN2k(l6da, 0o100, 0o0);
  };
  const hatsasaTsiq = mut6q.hatsiq.map(tsiqLas => ( { ...tsiqLas, x: kradaN2kX(tsiqLas.x), z: kradaN2kZ(tsiqLas.z) } ));
  const tikAkva = (): LasKek2 => kf2TsasaMut6q(tikKozu, hatsasaTsiq, mut6q.tsasaMasko, !hasukf2qani.limigita, true);
  let akva = tikAkva();
  const kozuL6da = ( raqa: number, kaq: number ): number =>
    tikKrado(raqa, kaq) - px01oBikuba(akva.hah6k6, SKULPTA, SKULPTAPASO, tsiq, raqa, kaq);
  const kozuTsasa = ( raqa: number, kaq: number ): boolean =>
    tsasaJe(akva, SKULPTA, SKULPTAPASO, tsiq, raqa, kaq);
  const kozuVem2 = ( raqa: number, kaq: number ): number => {
    const vem2 = vem2Je(akva, SKULPTA, SKULPTAPASO, tsiq, raqa, kaq);
    return Number.isFinite(vem2) ? vem2 : hasukf2qani.vem2;
  };
  const kozuBs2 = ( raqa: number, kaq: number ): number =>
    mut6q.habs2[Math.floor(( kaq - tsiq[0o1] ) / SKULPTAPASO) * SKULPTA + Math.floor(( raqa - tsiq[0o0] ) / SKULPTAPASO)] ?? 0o0;
  const tsekeC2h2 = ( raqa: number, kaq: number ): boolean => hasukf2qani.enQoxa(raqa, kaq)
    && ( hasukf2qani.limigita === true || Math.max(Math.abs(raqa - KRADOCENTRO), Math.abs(kaq - KRADOCENTRO)) < KRADODUONO - 0o400 );
  const tereno: Tereno = { l6da: kozuL6da, vem2: kozuVem2, tsasa: kozuTsasa, enQoxa: tsekeC2h2, bs2: kozuBs2 };

  const tikKsaka = ( raqa: number, kaq: number ): string => kf2KaxteKsaka(tereno, raqa, kaq, hasukf2qani.vem2,
    subRuva(tk2ni, K6SIZAFKSAKA + hakaxte.length * 0o20), hakaxte.map(kaxte => kaxte.ksaka));

  const cefaGpukaz = 0o2 + ruvaHakaxte % 0o2;
  const cefaTona = KAXTETONASAXE;
  const ptaluG = { ptaluPal6: cefaGpukaz, k6liqPal6: "vakox2qita" as const };
  const ptaluS = { ptaluPal6: cefaGpukaz, k6liqPal6: "sexi" as const };
  const ptaluD = { ptaluPal6: 0o2 + ( ruvaHakaxte >>> 0o4 ) % 0o2, k6liqPal6: "kvar" as const };

  const s2l2meK2pojnPor = ( ptalu: { ptaluPal6: number; k6liqPal6: K6liqPal6 }, x: number, z: number ): Qox2n2kK2pa[] =>
    sukf2qiQox2n2kK2pojn({ ptaluPal6: ptalu.ptaluPal6, k6liqPal6: ptalu.k6liqPal6 }, { ...lokaTere(tereno, x, z), vem2: () => hasukf2qani.vem2, hagaPlosteq: KAXTEHAGAPLOSTEQ });

  // ⟨ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
  const tikK2pojnVem2 = ( kaxte: Knat6keqanuKuba ): number =>
    sukf2qiQox2n2kK2pojn({ ptaluPal6: kaxte.ptaluPal6, k6liqPal6: kaxte.k6liqPal6 }, lokaTere(tereno, kaxte.ofsX, kaxte.ofsZ)).length;
  const tikKaxteP2somani = ( kaxte: Knat6keqanuKuba ): { raqa: number; kaq: number; p2somani: number } => {
    const { laqN2k, TONA } = qox2n2kSef4({ ptaluPal6: kaxte.ptaluPal6, k6liqPal6: kaxte.k6liqPal6 });
    return { raqa: kaxte.ofsX, kaq: kaxte.ofsZ, p2somani: laqN2k + TONA };
  };
  const tikB6vakanta = ( kaxte: Knat6keqanuKuba ): Qox2n2kB6vakanta => kf2Qox2n2kB6vakanta({ ptaluPal6: kaxte.ptaluPal6, k6liqPal6: kaxte.k6liqPal6 },
    nek2resaiVop2(kaxte.hateru), kaxte.tlunakHak6liq ?? [], lokaTere(tereno, kaxte.ofsX, kaxte.ofsZ));
  const tikK6h6Vem2 = ( kaxte: Knat6keqanuKuba ): number => {
    const { hak6h6: hak6h6Kek, hak6h6Fkabe } = tikB6vakanta(kaxte);
    return kaxte.k6liqPal6 === "sexi" ? Math.floor(sexiHak6h6Sahakani(hak6h6Fkabe) / 0o10) : hak6h6Kek.length;
  };
  const tsekeK6h6 = ( kaxte: Knat6keqanuKuba ): boolean =>
    tikK6h6Vem2(kaxte) > ( kaxte.k6liqPal6 === "sexi" ? SEXIK6H6SAHAKANI / 0o10 : 0o0 );
  const tlunakKaxte = ( kaxte: Knat6keqanuKuba, k2pojnVem2: number ): boolean => {
    const ve3aqani = { hal6da: mut6q.qox2n2k.hal6da.slice(), akva };
    const hak2pojnVem2 = hakaxte.map(tikK2pojnVem2);
    kf2XahaKaxteKozu(mut6q.qox2n2k, [ tikKaxteP2somani(kaxte) ], kozuTsasa);
    akva = tikAkva();
    if ( tikK2pojnVem2(kaxte) >= k2pojnVem2 && ( k2pojnVem2 < 0o4 || tsekeK6h6(kaxte) ) && hakaxte.every(( haxekuxa, kek ) => tikK2pojnVem2(haxekuxa) >= hak2pojnVem2[kek]) ) {
      hakaxte.push(kaxte);
      return true;
    }
    mut6q.qox2n2k.hal6da.set(ve3aqani.hal6da);
    akva = ve3aqani.akva;
    return false;
  };

  const hatu5ekani: [ number, number, number ][] = [];
  // ⟨ j͑ʃɔ ı],ꞇ ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
  for ( let vek2fe = 0o0; vek2fe < KAXTEVEK2FE && !hakaxte.length && ( ruvaHakaxte >>> 0o6 ) % 0o2 === 0o0; vek2fe++ ) {
    const tsekeSexi = ( raqa: number, kaq: number ): boolean => s2l2meK2pojnPor(ptaluS, raqa, kaq).length >= SEXIK2POJNVEM2;
    const raqa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, hatu5ekani, tsekeSexi, 0o10000);
    if ( !raqa || !tsekeSexi(raqa.x, raqa.z) ) break;
    if ( !tlunakKaxte({ ksaka: tikKsaka(raqa.x, raqa.z), ...ptaluS, ofsX: raqa.x, ofsZ: raqa.z, kekufxeso: true, hahufwuk2: true,
      tlunakHak6liq: [], hateru: { "0,0": "ka5asexaz" } }, SEXIK2POJNVEM2) ) hatu5ekani.push([ raqa.x, raqa.z, KAXTETU5EKH6KUNI ]);
  }
  if ( !hakaxte.length ) hatu5ekani.length = 0o0;
  for ( const [ k2pojnVem2, randoMargeno ] of [ [ 0o10, PUKAZH6KUNI ], [ 0o10, 0o10000 ], [ 0o4, PUKAZH6KUNI ], [ 0o4, 0o10000 ], [ 0o1, 0o10000 ] ] ) {
    for ( let vek2fe = 0o0; vek2fe < KAXTEVEK2FE && !hakaxte.length; vek2fe++ ) {
      const raqa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, hatu5ekani,
        ( x, z ) => s2l2meK2pojnPor(ptaluG, x, z).length >= k2pojnVem2, randoMargeno);
      if ( !raqa || s2l2meK2pojnPor(ptaluG, raqa.x, raqa.z).length < k2pojnVem2 ) break;
      if ( !tlunakKaxte({
        ksaka: tikKsaka(raqa.x, raqa.z),
        ptaluPal6: cefaGpukaz,
        k6liqPal6: "vakox2qita",
        ofsX: raqa.x,
        ofsZ: raqa.z,
        kekufxeso: ruvaHakaxte % 0o3 !== 0o0,
        hahufwuk2: true,
        tlunakHak6liq: [],
      }, k2pojnVem2) ) hatu5ekani.push([ raqa.x, raqa.z, KAXTETU5EKH6KUNI ]);
    }
  }
  if ( !hakaxte.length ) return { hakaxte, hak6h6, haqakaj2, hazace };
  const cefa = { x: hakaxte[0o0].ofsX, z: hakaxte[0o0].ofsZ };

  // ⟨ ֭ſɭᴜ ſɭᴜ ı],ƨɔ 📃 ⟩
  const tsekeSiraqTeru = kf2SiraqTeru(tereno, cefa);
  const kaxteVem2 = hasukf2qani.limigita ? 0o1 + ruvaHakaxte % 0o2 : 0o3 + ruvaHakaxte % 0o2;
  for ( let kaxteKek = 0o1; kaxteKek < kaxteVem2; kaxteKek++ ) {
    const ptalu = { ...ptaluD, ptaluPal6: 0o2 + ( ruvaHakaxte >>> ( kaxteKek + 0o3 ) ) % 0o2 };
    const tsekeRaqa = ( k2pojnVem2: number, siraq: boolean ) => ( raqa: number, kaq: number ): boolean =>
      ( !siraq || tsekeSiraqTeru(raqa, kaq) ) && s2l2meK2pojnPor(ptalu, raqa, kaq).length >= k2pojnVem2;
    for ( const [ k2pojnVem2, siraq ] of [ [ 0o10, true ], [ 0o4, true ], [ 0o10, false ], [ 0o4, false ] ] as [ number, boolean ][] ) {
      for ( let vek2fe = 0o0; vek2fe < KAXTEVEK2FE && hakaxte.length <= kaxteKek; vek2fe++ ) {
        const raqa = trovuEjon(subRuva(tk2ni, K6SIZAFRAQA + kaxteKek * 0o20), tereno, hasukf2qani,
          [ ...hatu5ekani, ...hakaxte.map(( kaxte ): [ number, number, number ] => [ kaxte.ofsX, kaxte.ofsZ, KAXTEH6KUNI ]) ], tsekeRaqa(k2pojnVem2, siraq));
        if ( !raqa || !tsekeRaqa(k2pojnVem2, siraq)(raqa.x, raqa.z) ) break;
        if ( !tlunakKaxte({
          ksaka: tikKsaka(raqa.x, raqa.z),
          ptaluPal6: ptalu.ptaluPal6,
          k6liqPal6: "kvar",
          ofsX: raqa.x,
          ofsZ: raqa.z,
          kekufxeso: false,
          hahufwuk2: true,
          tlunakHak6liq: [],
        }, k2pojnVem2) ) hatu5ekani.push([ raqa.x, raqa.z, KAXTETU5EKH6KUNI ]);
      }
    }
  }

  const kaxteP2somani = hakaxte.map(tikKaxteP2somani);
  const kukEjo = hakaxte[0o0].k6liqPal6 === "sexi" ? null : troviKukEjon(ptaluG, sukf2qiQox2n2kK2pojn(ptaluG, lokaTere(tereno, cefa.x, cefa.z)),
    tereno, cefa.x, cefa.z, ruvaHakaxte);
  if ( kukEjo ) {
    hakaxte[0o0].tlunakHak6liq = [ { x: kukEjo.x, z: kukEjo.z,
      hunaq: "qaman2", rot: Math.PI, c2w2q: "sost2", kuk: true, c2k: true } ];
    hazace.push({ x: cefa.x + kukEjo.x, z: cefa.z + kukEjo.z, pudal: "spacosxipo" });
  }

  if ( hakaxte[0o0].k6liqPal6 === "sexi" ) hazace.push({ x: cefa.x, z: cefa.z, pudal: "spacosxipo" });

  const b6vakantoj: Qox2n2kB6vakanta[] = hakaxte.map(tikB6vakanta);

  const tu5ekKrado = kf2Tu5ekKradon();
  const sakoj: K6h6Segmento[] = [];
  const domaroj: DomoNoto[] = [];
  for ( let ti = 0o0; ti < hakaxte.length; ti++ ) {
    const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
    for ( const kak of b6vakanta.paq ) {
      const duono = kak.kuk ? 0o700 : 0o400;
      aldoniTu5ekon(tu5ekKrado, kaxte.ofsX + kak.x, kaxte.ofsZ + kak.z, duono, duono, kak.rot);
    }
    for ( const { x, z, p6zukani } of b6vakanta.hacaqa1asa ) {
      aldoniTu5ekon(tu5ekKrado, kaxte.ofsX + x, kaxte.ofsZ + z, CAQA1ASAKA5IK * p6zukani, CAQA1ASAKA5IK * p6zukani, 0o0);
    }
    for ( const han2k of b6vakanta.hak6h6Fkabe ) {
      for ( let kek = 0o1; kek < han2k.length; kek++ ) sakoj.push({ ax: kaxte.ofsX + han2k[kek - 0o1][0o0], az: kaxte.ofsZ + han2k[kek - 0o1][0o1],
        bx: kaxte.ofsX + han2k[kek][0o0], bz: kaxte.ofsZ + han2k[kek][0o1] });
    }
    for ( const seg of b6vakanta.hak6h6 ) {
      if ( seg.kanto === "EW" ) {
        sakoj.push({ ax: kaxte.ofsX + seg.l6, az: kaxte.ofsZ + seg.haxekuxa,
          bx: kaxte.ofsX + seg.sai, bz: kaxte.ofsZ + seg.haxekuxa });
      } else {
        sakoj.push({ ax: kaxte.ofsX + seg.haxekuxa, az: kaxte.ofsZ + seg.l6,
          bx: kaxte.ofsX + seg.haxekuxa, bz: kaxte.ofsZ + seg.sai });
      }
    }
  }
  const sakoKrado = kf2SakoKradonDeSakoj(sakoj);
  const kaxteSakoKrado = kf2SakoKradonDeSakoj(sakoj.slice());
  const kunteksto: VojaKunteksto = { tereno, hasukf2qani, tu5ekKrado, sakoKrado };

  const hatafkaq = hakaxte.map(( kaxte, ti ) => hatafkaqDeKaxte(kaxte, b6vakantoj[ti]));
  const sost2 = hakaxte[0o0];
  const uzitajHatafkaq = new Set<string>();
  const k2fNala = ( raqa: { x: number; z: number } ): void => {
    uzitajHatafkaq.add(raqa.x + "," + raqa.z);
  };

  const hak6h6N2k: { x: number; z: number }[] = [];
  let c2kanuVem2 = 0o0;
  const neq2qK6h6 = ( ksaka: string, vojo: [ number, number ][] ): void => {
    let n2k: [ number, number ][] = [ vojo[0o0] ];
    const tlunakN2k = ( ksakaKek: string ): void => { if ( n2k.length >= 0o2 ) hak6h6.push({ ksaka: ksakaKek, sefini: SEKCIA, n2k }); };
    for ( let kek = 0o1; kek < vojo.length; kek++ ) {
      const c2kanu = tsekeC2kanu(tereno, vojo[kek - 0o1], vojo[kek]);
      if ( c2kanu ) {
        tlunakN2k(ksaka);
        n2k = [ vojo[kek - 0o1], vojo[kek] ];
        tlunakN2k("C2kanu " + ( ++c2kanuVem2 ).toString(0o10));
        n2k = [ vojo[kek] ];
      } else {
        n2k.push(vojo[kek]);
        if ( kek > 0o1 && kek < vojo.length - 0o1 ) hak6h6N2k.push({ x: vojo[kek][0o0], z: vojo[kek][0o1] });
      }
    }
    tlunakN2k(ksaka);
    aldoniK6h6Sakojn(sakoj, vojo, sakoKrado);
  };

  // ⟨ }ʃɹƽ ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
  for ( const kaxte of hakaxte ) {
    if ( kaxte.k6liqPal6 !== "sexi" ) continue;
    for ( const han2k of tikSexiHac2kanu(lokaTere(tereno, kaxte.ofsX, kaxte.ofsZ)) )
      neq2qK6h6("K6h6 0", han2k.map(( [ raqa, kaq ] ): [ number, number ] => [ kaxte.ofsX + raqa, kaxte.ofsZ + kaq ]));
  }

  // ⟨ ſɭэ ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
  for ( let kaxteKek = 0o1; kaxteKek < hakaxte.length; kaxteKek++ ) {
    const haxekuxa = [ ...Array(kaxteKek).keys() ].sort(( xaqadi, p2sadi ) =>
      Math.hypot(hakaxte[xaqadi].ofsX - hakaxte[kaxteKek].ofsX, hakaxte[xaqadi].ofsZ - hakaxte[kaxteKek].ofsZ)
      - Math.hypot(hakaxte[p2sadi].ofsX - hakaxte[kaxteKek].ofsX, hakaxte[p2sadi].ofsZ - hakaxte[kaxteKek].ofsZ));
    for ( const kaxte of haxekuxa ) {
      const vojo = vojoInterKaxtej(kunteksto, hatafkaq[kaxteKek], hatafkaq[kaxte], uzitajHatafkaq, ruvaKrompo + kaxteKek);
      if ( !vojo ) continue;
      k2fNala(vojo.saxe);
      k2fNala(vojo.fino);
      neq2qK6h6("K6h6 " + kaxteKek.toString(0o10), vojo.vojo);
      break;
    }
  }

  // ⟨ ſɭэ ʌ ſ͕ȷɔ 📃 ⟩
  let akceptitajKajoj = 0o0;
  for ( let kaxteQakaj2 = 0o0; kaxteQakaj2 < hakaxte.length * ( akceptitajKajoj ? 0o1 : 0o2 ); kaxteQakaj2++ ) {
  const kaxteKek = kaxteQakaj2 % hakaxte.length, siraq = kaxteQakaj2 >= hakaxte.length;
  const qakaj2Hasukf2qani = siraq ? { ...hasukf2qani, proksimeDeRando: undefined } : hasukf2qani;
  const sost2 = hakaxte[kaxteKek], qakaj2Plosteq = akceptitajKajoj + ( kaxteQakaj2 ? 0o1 : QAKAJ2K2FE );
  const hasoza = troviCxefojn(tereno, qakaj2Hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ }, siraq ? 0o400 : 0o1000,
    siraq ? QAKAJ2SIRAQH6KUNI : QAKAJ2H6KUNISAXE, siraq ? DOKSERCADISTANCO : QAKAJ2H6KUNITLAKAK);
  const pukazCsara = sukf2qiCxefojn(hasoza, tereno, qakaj2Hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ },
    siraq ? QAKAJ2SIRAQVEM2 : 0o6, siraq ? QAKAJ2SIRAQH6KUNI : QAKAJ2H6KUNIPUKAZ);
  for ( let k2feK2pa = 0o0; k2feK2pa < pukazCsara.length && akceptitajKajoj < qakaj2Plosteq; k2feK2pa++ ) {
    const hak2pa = pukazCsara[k2feK2pa];
    if ( haqakaj2.some(qakaj2 => Math.hypot(qakaj2.x - hak2pa.x, qakaj2.z - hak2pa.z) < QAKAJ2H6KUNIPUKAZ / 0o2) ) continue;
    const s2sabo = Math.atan2(hak2pa.nx, hak2pa.nz);
    const qakaj2Sefini = hak2pa.x + Math.sin(s2sabo) * ( QAKAJ2JUFU / 0o2 );
    const qakaj2L6da = hak2pa.z + Math.cos(s2sabo) * ( QAKAJ2JUFU / 0o2 );
    const tsasaSefini = hak2pa.x - Math.sin(s2sabo) * S2KAJ2H6KUNI;
    const tsasaL6da = hak2pa.z - Math.cos(s2sabo) * S2KAJ2H6KUNI;

    if ( !hasukf2qani.enQoxa(qakaj2Sefini, qakaj2L6da) ) continue;
    if ( !s2l2meTerePunkto(tereno, qakaj2Sefini, qakaj2L6da) ) continue;
    if ( !tereno.tsasa(hak2pa.x, hak2pa.z) ) continue;
    if ( !kajoEstasAkvo(tereno, tsasaSefini, tsasaL6da) ) continue;
    if ( !qun2Punkto(tu5ekKrado, qakaj2Sefini, qakaj2L6da, K6H6MARXO, -0o1) ) continue;
    if ( !kajoTu5ekKun(tu5ekKrado, hak2pa.x, hak2pa.z, s2sabo) ) continue;

    const antauSefini = hak2pa.x + Math.sin(s2sabo) * ( QAKAJ2JUFU / 0o2 + 0o300 );
    const antauL6da = hak2pa.z + Math.cos(s2sabo) * ( QAKAJ2JUFU / 0o2 + 0o300 );
    if ( !s2l2meTerePunkto(tereno, antauSefini, antauL6da) ) continue;
    if ( !qun2Punkto(tu5ekKrado, antauSefini, antauL6da, K6H6MARXO, -0o1) ) continue;
    const rez = vojoDeHatafkaq(kunteksto, hatafkaq[kaxteKek], uzitajHatafkaq,
      { x: antauSefini, z: antauL6da }, ruvaKrompo + k2feK2pa * 0o7, -0o1, hak6h6N2k);
    if ( !rez || vojoLongeco(rez.vojo) > QAKAJ2K6H6PLOSTEQ * ( siraq ? 0o2 : 0o1 ) ) continue;
    const antaŭLasta = rez.vojo[rez.vojo.length - 0o1];
    if ( Math.hypot(qakaj2Sefini - antaŭLasta[0o0], qakaj2L6da - antaŭLasta[0o1]) > 0o10 ) {
      if ( !segmentoLibera(kunteksto, antaŭLasta[0o0], antaŭLasta[0o1], qakaj2Sefini, qakaj2L6da,
        -0o1, K6H6MALPROKSIMA, true) ) continue;
      rez.vojo.push([ qakaj2Sefini, qakaj2L6da ]);
    }
    if ( !vojoSpacoSekura(kunteksto, rez.vojo) ) continue;
    const kajoKos = Math.cos(s2sabo), kajoSin = Math.sin(s2sabo);
    let kajoSekura = true;
    for ( let vi = 0o0; vi + 0o1 < rez.vojo.length && kajoSekura; vi++ ) {
      const ax = rez.vojo[vi][0o0], az = rez.vojo[vi][0o1];
      const bx = rez.vojo[vi + 0o1][0o0], bz = rez.vojo[vi + 0o1][0o1];
      const len = Math.hypot(bx - ax, bz - az);
      const n = Math.max(0o1, Math.ceil(len / 0o1 / 0o200));
      for ( let k = 0o0; k <= n; k++ ) {
        const px = ax + ( bx - ax ) * k / n, pz = az + ( bz - az ) * k / n;
        const dx = px - ( hak2pa.x - kajoSin * 0o100 ), dz = pz - ( hak2pa.z - kajoKos * 0o100 );
        const lx = kajoKos * dx - kajoSin * dz, lz = kajoSin * dx + kajoKos * dz;
        const qx = Math.max(0o0, Math.abs(lx) - 0o100 - 0o5), qz = Math.max(0o0, Math.abs(lz) - 0o700);
        if ( Math.hypot(qx, qz) < SEKCIA / 0o2 + 0o4 ) { kajoSekura = false; break; }
      }
    }
    if ( !kajoSekura ) continue;

    akceptitajKajoj++;
    k2fNala(rez.saxe);
    haqakaj2.push({ x: hak2pa.x, z: hak2pa.z, jufu: QAKAJ2JUFU, s2sabo });
    neq2qK6h6("Cutfa " + akceptitajKajoj.toString(0o10), rez.vojo);

    const kajoX = hak2pa.x - Math.sin(s2sabo) * 0o100, kajoZ = hak2pa.z - Math.cos(s2sabo) * 0o100;
    aldoniTu5ekon(tu5ekKrado, kajoX, kajoZ, 0o200, 0o700 + 0o40, s2sabo);

    if ( kajoEstasAkvo(tereno, tsasaSefini, tsasaL6da) ) {
      hazace.push({ x: tsasaSefini, z: tsasaL6da, pudal: "s2kaj2", s2sabo: s2sabo + Math.PI, haxe: "satala" });
      const duaH6kuni = S2KAJ2H6KUNI + 0o260;
      const duaX = hak2pa.x - Math.sin(s2sabo) * duaH6kuni;
      const duaZ = hak2pa.z - Math.cos(s2sabo) * duaH6kuni;
      const duaFlanko = 0o220;
      const flankX = Math.cos(s2sabo) * duaFlanko, flankZ = -Math.sin(s2sabo) * duaFlanko;
      const duaPx = duaX + flankX, duaPz = duaZ + flankZ;
      if ( kajoEstasAkvo(tereno, duaPx, duaPz) ) {
        hazace.push({ x: duaPx, z: duaPz, pudal: "s2kaj2",
          s2sabo: s2sabo + Math.PI + 0o7 / 0o100, haxe: "satala" });
      }
    }
  }
  }

  // ⟨ ſɭэ ʌ ſɭɔ ſɭƽэ ſɭɹ ʌ ſɭэ 📃 ⟩
  const ejoDeAvenuo = (): { x: number; z: number } | null => {
    let kmaXobe: { x: number; z: number } | null = null;
    let kmaN2k = -Infinity;
    for ( let si = 0o0; si < 0o40; si++ ) {
      const h6kuniHash = subRuva(ruvaKrompo, si);
      const tafkaq = ( h6kuniHash % 0o1000 ) / 0o1000 * Math.PI * 0o2;
      const h6kuni = ( 0o140 + ( h6kuniHash >>> 0o10 ) % 0o100 ) * 0o100;
      const raqa = sost2.ofsX + Math.cos(tafkaq) * h6kuni;
      const kaq = sost2.ofsZ + Math.sin(tafkaq) * h6kuni;
      if ( !hasukf2qani.enQoxa(raqa, kaq) || hasukf2qani.proksimeDeRando?.(raqa, kaq) ) continue;
      if ( hasukf2qani.pukazDeQoxa(raqa, kaq) > -0o10000 ) continue;
      if ( !s2l2meDomoTere(tereno, raqa, kaq) ) continue;
      const l6da = tereno.l6da(raqa, kaq);
      if ( l6da > VEM2PLOTEQ ) continue;
      if ( !qun2Punkto(tu5ekKrado, raqa, kaq, K6H6MARXO, -0o1) ) continue;
      if ( k6h6K6kuni(raqa, kaq, sakoj) < SEKCIA / 0o2 + 0o1000 ) continue;
      let enTeritorio = false;
      for ( let ti = 0o0; ti < hakaxte.length; ti++ ) {
        const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
        const duono = b6vakanta.laqN2k + b6vakanta.TONA / 0o2 + 0o1000;
        if ( Math.abs(raqa - kaxte.ofsX) <= duono && Math.abs(kaq - kaxte.ofsZ) <= duono ) { enTeritorio = true; break; }
      }
      if ( enTeritorio ) continue;
      const n2k = h6kuni - l6da * 0o10;
      if ( n2k > kmaN2k ) { kmaN2k = n2k; kmaXobe = { x: raqa, z: kaq }; }
    }
    return kmaXobe;
  };

  if ( hakaxte.length < 0o2 ) {
    const celo = ejoDeAvenuo();
    const rez = celo && vojoDeHatafkaq(kunteksto, hatafkaq[0o0], uzitajHatafkaq, celo, ruvaKrompo + 0o100);
    if ( rez ) {
      k2fNala(rez.saxe);
      neq2qK6h6("Avenuo", rez.vojo);
    }
  }

  // ⟨ ſɭᴜ ſןɹ ʌ ſɭэ 📃 ⟩
  const domKvanto = 0o6 + ruvaOrnamo % 0o3 + ( hakaxte.length - 0o1 ) * 0o4;
  const maksDistanco = 0o42000;
  const ligitaj: { x: number; z: number; domo: number; domoX?: number; domoZ?: number }[] = [];
  const aldoniLigilon = ( x: number, z: number, domo: number, domoX?: number, domoZ?: number ): void => {
    if ( ligitaj.some(a => Math.hypot(a.x - x, a.z - z) < 0o200) ) return;
    ligitaj.push({ x, z, domo, domoX, domoZ });
  };
  for ( const seg of b6vakantoj[0o0].hak6h6 ) {
    if ( seg.kanto === "EW" ) {
      aldoniLigilon(sost2.ofsX + seg.l6, sost2.ofsZ + seg.haxekuxa, -0o1);
      aldoniLigilon(sost2.ofsX + seg.sai, sost2.ofsZ + seg.haxekuxa, -0o1);
    } else {
      aldoniLigilon(sost2.ofsX + seg.haxekuxa, sost2.ofsZ + seg.l6, -0o1);
      aldoniLigilon(sost2.ofsX + seg.haxekuxa, sost2.ofsZ + seg.sai, -0o1);
    }
  }
  for ( const hk of hatafkaq.flat() ) aldoniLigilon(hk.x, hk.z, -0o1);
  for ( const n2k of hak6h6N2k ) aldoniLigilon(n2k.x, n2k.z, -0o1);

  const enTeritorio = ( x: number, z: number, rando: number ): boolean => {
    for ( let ti = 0o0; ti < hakaxte.length; ti++ ) {
      const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
      const duono = b6vakanta.laqN2k + b6vakanta.TONA / 0o2 + 0o400 + rando;
      if ( Math.abs(x - kaxte.ofsX) <= duono && Math.abs(z - kaxte.ofsZ) <= duono ) return true;
    }
    return false;
  };

  let domaIdo = 0o0;
  const proviDomon = (
    indekso: number, bazaAngulo: number, minD: number, maxD: number,
    flekseblo: number, krudecoLimito: number,
  ): { x: number; z: number; s2sabo: number; vojo: [ number, number ][]; domo: number } | null => {
    if ( !ligitaj.length ) return null;
    for ( let provo = 0o0; provo < 0o100; provo++ ) {
      const h1 = subRuva(ruvaOrnamo, indekso * 0o200 + provo * 0o4 + 0o1);
      const h2 = subRuva(ruvaOrnamo, indekso * 0o200 + provo * 0o4 + 0o2);
      const h3 = subRuva(ruvaOrnamo, indekso * 0o200 + provo * 0o4 + 0o3);
      const angulo = bazaAngulo + (( h1 % 0o2000 ) / 0o2000 - 0o1/0o2 ) * 0o2;
      // ⟨ ſɭᴜ ſןɹ ʌ ſᶘɹ ſɭɔ ʌ ſɭэ ֭ſɭэ 📃 ⟩
      const k6h6Sost2 = provo % 0o4 && hak6h6N2k.length ? hak6h6N2k[h3 % hak6h6N2k.length] : null;
      const dist = k6h6Sost2 ? 0o1400 + ( h2 % 0o1000 ) * 0o3 : minD + ( h2 % 0o1000 ) / 0o1000 * ( maxD - minD );
      const x = ( k6h6Sost2?.x ?? sost2.ofsX ) + Math.cos(angulo) * dist;
      const z = ( k6h6Sost2?.z ?? sost2.ofsZ ) + Math.sin(angulo) * dist;
      if ( !hasukf2qani.enQoxa(x, z) || hasukf2qani.proksimeDeRando?.(x, z) ) continue;
      if ( hasukf2qani.pukazDeQoxa(x, z) > -0o1000 ) continue;
      if ( !s2l2meDomoTere(tereno, x, z) ) continue;
      const h = tereno.l6da(x, z);
      if ( h > VEM2PLOTEQ + 0o1600 || tereno.bs2(x, z) === 0o11 ) continue;
      if ( krudecoDe(tereno, x, z, 0o3000) > krudecoLimito ) continue;
      if ( enTeritorio(x, z, 0o1000) ) continue;
      if ( !qun2PunktoTutaj(tu5ekKrado, x, z, 0o1000, -0o1) ) continue;
      if ( k6h6K6kuni(x, z, sakoj) < 0o1000 + 0o40 ) continue;
      const ankroj = ligitaj.map(a => ( { x: a.x, z: a.z, domo: a.domo, domoX: a.domoX, domoZ: a.domoZ, d: Math.hypot(a.x - x, a.z - z) } ))
        .sort(( a, b ) => a.d - b.d);
      for ( const ankro of ankroj.slice(0o0, 0o6) ) {
        const s2sabo = Math.atan2(ankro.x - x, ankro.z - z)
          + (( h3 % 0o1000 ) / 0o1000 - 0o1/0o2 ) * 0o4/0o10;
        const sinP = Math.sin(s2sabo), cosP = Math.cos(s2sabo);
        const pordoX = x + sinP * 0o600;
        const pordoZ = z + cosP * 0o600;
        const celoX = x + sinP * 0o1100;
        const celoZ = z + cosP * 0o1100;
        if ( !s2l2meDomoTere(tereno, x, z) ) continue;
        if ( !s2l2meTerePunkto(tereno, pordoX, pordoZ) || !s2l2meTerePunkto(tereno, celoX, celoZ) ) continue;
        if ( !qun2Punkto(tu5ekKrado, pordoX, pordoZ, K6H6MALPROKSIMA, -0o1) ) continue;
        if ( !qun2Punkto(tu5ekKrado, celoX, celoZ, K6H6MALPROKSIMA, -0o1) ) continue;
        const pordoAnkro = ankro.domo >= 0o0 && ankro.domoX !== undefined && ankro.domoZ !== undefined;
        const saxoX = pordoAnkro ? ankro.x + ( ankro.x - ankro.domoX! ) * 0o1/0o2 : ankro.x;
        const saxoZ = pordoAnkro ? ankro.z + ( ankro.z - ankro.domoZ! ) * 0o1/0o2 : ankro.z;
        if ( !s2l2meTerePunkto(tereno, saxoX, saxoZ) ) continue;
        if ( !qun2Punkto(tu5ekKrado, saxoX, saxoZ, K6H6MALPROKSIMA, ankro.domo) ) continue;
        const vojo = organikaVojo(kunteksto, saxoX, saxoZ, celoX, celoZ,
          ruvaOrnamo + indekso * 0o17 + provo, ankro.domo, flekseblo);
        if ( !vojo ) continue;
        if ( pordoAnkro && Math.hypot(ankro.x - vojo[0o0][0o0], ankro.z - vojo[0o0][0o1]) > 0o1 ) {
          if ( !segmentoLibera(kunteksto, ankro.x, ankro.z, vojo[0o0][0o0], vojo[0o0][0o1],
            ankro.domo, K6H6MALPROKSIMA, true) ) continue;
          vojo.unshift([ ankro.x, ankro.z ]);
        }
        const lasta = vojo[vojo.length - 0o1];
        if ( Math.hypot(pordoX - lasta[0o0], pordoZ - lasta[0o1]) > 0o1 ) {
          if ( !segmentoLibera(kunteksto, lasta[0o0], lasta[0o1], pordoX, pordoZ,
            ankro.domo, K6H6MALPROKSIMA, true) ) continue;
          vojo.push([ pordoX, pordoZ ]);
        }
        if ( !vojoSpacoSekura(kunteksto, vojo) ) continue;
        const domSekura = ( centroX: number, centroZ: number, kos: number, sin: number ): boolean => {
          for ( let vi = 0o0; vi + 0o1 < vojo.length; vi++ ) {
            const ax = vojo[vi][0o0], az = vojo[vi][0o1], bx = vojo[vi + 0o1][0o0], bz = vojo[vi + 0o1][0o1];
            const len = Math.hypot(bx - ax, bz - az);
            const n = Math.max(0o1, Math.ceil(len / 0o1 / 0o200));
            for ( let k = 0o0; k <= n; k++ ) {
              const px = ax + ( bx - ax ) * k / n, pz = az + ( bz - az ) * k / n;
              const dx = px - centroX, dz = pz - centroZ;
              const lx = kos * dx - sin * dz, lz = sin * dx + kos * dz;
              const qx = Math.max(0o0, Math.abs(lx) - 0o400), qz = Math.max(0o0, Math.abs(lz) - 0o400);
              if ( Math.hypot(qx, qz) < SEKCIA / 0o2 + 0o4 ) return false;
            }
          }
          return true;
        };
        if ( !domSekura(x, z, Math.cos(s2sabo), Math.sin(s2sabo)) ) continue;
        if ( pordoAnkro ) {
          const frontX = ( ankro.x - ankro.domoX! ) / 0o600, frontZ = ( ankro.z - ankro.domoZ! ) / 0o600;
          if ( !domSekura(ankro.domoX!, ankro.domoZ!, frontZ, frontX) ) continue;
        }
        return { x, z, s2sabo, vojo, domo: domaIdo };
      }
    }
    return null;
  };

  const specoj: { pudal: string; minD: number; maxD: number }[] = [
    { pudal: "kasafeo", minD: 0o13000, maxD: 0o23000 },
    { pudal: "geqqa", minD: 0o13000, maxD: 0o26000 },
  ];
  for ( let k = 0o0; k < domKvanto; k++ ) {
    specoj.push({ pudal: "kap2", minD: 0o13000, maxD: 0o26000 });
  }
  for ( let k = 0o0; k < specoj.length; k++ ) {
    const speco = specoj[k];
    const bazaAngulo = k < 0o2
      ? ( ruvaOrnamo % 0o1000 ) / 0o1000 * Math.PI * 0o2 + k * 0o2
      : ( k - 0o2 ) / Math.max(0o1, domKvanto) * Math.PI * 0o2
        + ( ruvaKrompo % 0o100 ) / 0o100;
    let ejo: ReturnType<typeof proviDomon> = null;
    for ( let provo = 0o0; provo < 0o4 && !ejo; provo++ ) {
      const maxD = Math.min(maksDistanco, speco.maxD + provo * 0o4000);
      ejo = proviDomon(k * 0o20 + provo, bazaAngulo, speco.minD, maxD,
        0o1 + ( provo * 0o3 ) / 0o10, 0o500 + provo * 0o1000);
    }
    if ( !ejo ) continue;
    hazace.push({ x: ejo.x, z: ejo.z, pudal: speco.pudal, s2sabo: ejo.s2sabo });
    aldoniTu5ekon(tu5ekKrado, ejo.x, ejo.z, 0o400, 0o400, ejo.s2sabo, ejo.domo);
    domaroj.push({ x: ejo.x, z: ejo.z, sin: Math.sin(ejo.s2sabo), cos: Math.cos(ejo.s2sabo) });
    domaIdo++;
    aldoniLigilon(ejo.x + Math.sin(ejo.s2sabo) * 0o600, ejo.z + Math.cos(ejo.s2sabo) * 0o600, ejo.domo, ejo.x, ejo.z);
    neq2qK6h6(speco.pudal === "kap2" ? "Vojo " + ( k - 0o1 ).toString(0o10)
        : speco.pudal === "geqqa" ? "Vojo Geqqa" : "Vojo Kasafeo", ejo.vojo);
  }

  // ⟨ ſɭɜ ſɭᴜ ʌ ſɭᴜ ſ͕ɭɜ 📃 ⟩
  const lampoj: { x: number; z: number }[] = [];
  for ( let i = 0o0; i < hak6h6.length; i++ ) {
    plantiLampojnSurVojo(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj,
      hak6h6[i].n2k, ruvaOrnamo + i * 0o31);
  }
  for ( let ti = 0o0; ti < hakaxte.length; ti++ ) {
    const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
    for ( let si = 0o0; si < b6vakanta.hak6h6.length; si++ ) {
      const seg = b6vakanta.hak6h6[si];
      const n2k: [ number, number ][] = seg.kanto === "EW"
        ? [ [ kaxte.ofsX + seg.l6, kaxte.ofsZ + seg.haxekuxa ], [ kaxte.ofsX + seg.sai, kaxte.ofsZ + seg.haxekuxa ] ]
        : [ [ kaxte.ofsX + seg.haxekuxa, kaxte.ofsZ + seg.l6 ], [ kaxte.ofsX + seg.haxekuxa, kaxte.ofsZ + seg.sai ] ];
      const longeco = vojoLongeco(n2k);
      if ( longeco < 0o2400 ) continue;
      const semo = ruvaOrnamo + ti * 0o100 + si * 0o7 + 0o500;
      let disto = 0o1000 + hazardo(semo, 0o1) * 0o1000;
      let flanko = hazardo(semo, 0o2) < 0o1/0o2 ? 0o1 : -0o1;
      while ( disto < longeco - 0o400 ) {
        const p = punktoSurVojo(n2k, disto);
        if ( !p ) break;
        if ( hazardo(semo, 0o100 + Math.floor(disto / 0o100)) >= 0o1/0o5 ) {
          let metita = false;
          for ( const s of [ flanko, -flanko ] ) {
            const lx = p.x + p.nx * TSIJEVASAKA * s, lz = p.z + p.nz * TSIJEVASAKA * s;
            if ( metiLampon(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, lx, lz) ) {
              metita = true;
              break;
            }
          }
          if ( metita ) flanko = -flanko;
        }
        disto += TSIJETONA * ( 0o10/0o10 + hazardo(semo, 0o40 + Math.floor(disto / 0o100)) * 0o10/0o10 );
      }
    }
  }
  for ( const domoj of domaroj ) {
    for ( const s of [ -0o1, 0o1 ] ) {
      const lx = s * 0o340;
      const lz = 0o600;
      const px = domoj.x + domoj.cos * lx + domoj.sin * lz;
      const pz = domoj.z - domoj.sin * lx + domoj.cos * lz;
      if ( metiLampon(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, px, pz, "hxeuxfoC2na") ) break;
    }
  }
  plantiDissantajnLampojn(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj,
    hasukf2qani, ruvaOrnamo + 0o321);

  // ⟨ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w ʌ ſɭэ ֭ſɭэ 📃 ⟩
  const tsekeKaxteSiraq = ( raqa: number, kaq: number ): boolean => kaxteP2somani.some(kaxte =>
    Math.max(Math.abs(raqa - kaxte.raqa), Math.abs(kaq - kaxte.kaq)) < kaxte.p2somani + SKULPTAPASO * 0o2);
  const tsekeKaxte = ( raqa: number, kaq: number ): boolean => kaxteP2somani.some(( kaxte, kaxteKek ) =>
    Math.max(Math.abs(raqa - kaxte.raqa), Math.abs(kaq - kaxte.kaq)) < kaxte.p2somani
    && ( tsekeK6h6Tsiike(kaxteSakoKrado, raqa, kaq, KAXTESAKPUKAZ) || b6vakantoj[kaxteKek].paq.some(paq =>
      Math.max(Math.abs(raqa - kaxte.raqa - paq.x), Math.abs(kaq - kaxte.kaq - paq.z)) < KAXTEPAQPUKAZ) ));
  const xahaHak6h6 = ( hak6h6Kek: Knat6keqanuK6h6N2k[], tseke = tsekeKaxte ): void => {
    if ( !hak6h6Kek.length ) return;
    const ve3aqani = mut6q.qox2n2k.hal6da.slice();
    kf2XahaK6h6Kozu(mut6q.qox2n2k, hak6h6Kek, mut6q.l6da, kozuTsasa, tseke);
    if ( hakaxte.every(( kaxte, kek ) => tikK2pojnVem2(kaxte) >= hak2pojnVem2[kek]
      && tikK6h6Vem2(kaxte) >= hak6h6Vem2[kek]) ) return;
    mut6q.qox2n2k.hal6da.set(ve3aqani);
    if ( hak6h6Kek.length === 0o1 ) {
      if ( tseke === tsekeKaxte ) xahaHak6h6(hak6h6Kek, tsekeKaxteSiraq);
      return;
    }
    const sost2Kek = hak6h6Kek.length >> 0o1;
    xahaHak6h6(hak6h6Kek.slice(0o0, sost2Kek));
    xahaHak6h6(hak6h6Kek.slice(sost2Kek));
  };
  // ⟨ ſᶘᴜ j͑ʃᴜ 📃 ⟩
  mut6q.qox2n2k.tsasaHal6da = mut6q.qox2n2k.hal6da.slice();
  const hak2pojnVem2 = hakaxte.map(tikK2pojnVem2), hak6h6Vem2 = hakaxte.map(tikK6h6Vem2);
  xahaHak6h6(hak6h6);
  return { hakaxte, hak6h6, haqakaj2, hazace };
}
