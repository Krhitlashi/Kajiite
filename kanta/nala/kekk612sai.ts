// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɔ ſɭƽэ ſᶘɹ j͑ʃᴜꞇ 📃 ⧽≻

import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena,
  Neq2qObjekto } from "./kaxte/hahunaq.js";
import type { GeneritaT6lima } from "./csararuvasai.js";
import { kf2Qox2n2kB6vakanta } from "./qox2n2k/b6vakanta.js";
import { sukf2qiQox2n2kK2pojn, s2l2meTerePunkto } from "./qox2n2k/kxawa.js";
import { qox2n2kSef4 } from "./qox2n2k/qox2n2k-sef4.js";
import type { TereK2pa, Qox2n2kK2pa, Qox2n2kB6vakanta } from "./qox2n2k/hahunaq.js";
import { vek2feTsasa, tsasaJe, vem2Je, px01oBikuba, type LasKek2 } from "./1asa-vek2fe.js";
import { subRuva } from "./ruva.js";
import { SKULPTA, SKULPTAPASO, SKULPTAORIGINO } from "../mut6q-havop2/kxe.js";

const K6SIZAFRAQA = 0o1;
const K6SIZAFHAKAXTE = 0o2;
const K6SIZAFKROMPO = 0o3;
const K6SIZAFORNAMO = 0o4;

const VAPAT6H6KUNI = 0o4000;
const CATU5EKPLOTEQ = 0o40000;
const K2W2KPUKAZ = 0o10000;
const PUKAZH6KUNI = 0o24000;
const K2W2KL6DA = 0o1200;
const TSEL2SAIJUFU = 0o600;
const VEM2PLOTEQ = 0o2100;

const KAXTETONASAXE = 0o30;
const KAXTETONAP2SA = 0o40;

const QAKAJ2H6KUNISAXE = 0o10000;
const QAKAJ2H6KUNITLAKAK = 0o70000;
const QAKAJ2H6KUNIPUKAZ = 0o20000;
const QAKAJ2K2FE = 0o3;
const QAKAJ2JUFU = 0o2000;
const QAKAJ2VAPAT6 = 0o1200;
const DOKSERCADISTANCO = 0o70000;
const KRADOCENTRO = SKULPTAORIGINO[0o0] + ( SKULPTA - 0o1 ) * SKULPTAPASO / 0o2;
const KRADODUONO = ( SKULPTA - 0o1 ) * SKULPTAPASO / 0o2;

const TSIJETONA = 0o6000;
const TSIJEVASAKA = 0o500;
const LAMPOKROMO = 0o140;
const DISLAMPOSEPS = 0o5000;
const DISLAMPORADIO = 0o50000;
const DISLAMPOJ = 0o20;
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
  for ( let kaq = -CATU5EKPLOTEQ; kaq <= CATU5EKPLOTEQ; kaq += VAPAT6H6KUNI ) {
    for ( let raqa = -CATU5EKPLOTEQ; raqa <= CATU5EKPLOTEQ; raqa += VAPAT6H6KUNI ) {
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
  const paŝoj = Math.max(1, Math.ceil(len / 0o100));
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
    const paŝoj = Math.max(1, Math.ceil(len / ( 0o200 + 0o40 )));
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

function validaVojo( kunteksto: VojaKunteksto, n2k: [ number, number ][], ignoriDomo: number ): boolean {
  if ( n2k.length < 0o2 ) return false;
  for ( let i = 0o0; i + 0o1 < n2k.length; i++ ) {
    const ax = n2k[i][0o0], az = n2k[i][0o1], bx = n2k[i + 0o1][0o0], bz = n2k[i + 0o1][0o1];
    if ( !segmentoLibera(kunteksto, ax, az, bx, bz, ignoriDomo, K6H6MALPROKSIMA, true) ) return false;
  }
  return vojoSpacoSekura(kunteksto, n2k);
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
  const minX = Math.floor(( Math.min(ax, bx) - VOJORANDO ) / VOJOPASO) * VOJOPASO;
  const maxX = Math.ceil(( Math.max(ax, bx) + VOJORANDO ) / VOJOPASO) * VOJOPASO;
  const minZ = Math.floor(( Math.min(az, bz) - VOJORANDO ) / VOJOPASO) * VOJOPASO;
  const maxZ = Math.ceil(( Math.max(az, bz) + VOJORANDO ) / VOJOPASO) * VOJOPASO;
  const W = Math.round(( maxX - minX ) / VOJOPASO) + 0o1;
  const H = Math.round(( maxZ - minZ ) / VOJOPASO) + 0o1;
  const N = W * H;
  const stato = new Uint8Array(N);
  const kostoCache = new Float32Array(N);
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
    if ( libera && !qun2Punkto(tu5ekKrado, raqa, kaq, K6H6MARXO, ignoriDomo) ) libera = false;
    if ( !libera ) { stato[id] = 0o1; return false; }
    stato[id] = 0o2;
    const h = tereno.l6da(raqa, kaq);
    const dh = Math.max(Math.abs(tereno.l6da(raqa + 0o1000, kaq) - tereno.l6da(raqa - 0o1000, kaq)),
      Math.abs(tereno.l6da(raqa, kaq + 0o1000) - tereno.l6da(raqa, kaq - 0o1000)));
    let k = 0o1 + dh * 0o7/0o4000;
    if ( h > VEM2PLOTEQ ) k += Math.min(0o2, ( h - VEM2PLOTEQ ) / 0o1000);
    const meandro = Math.sin(raqa * 0o7/0o10000 + semo * 0o13/0o10) * Math.cos(kaq * 0o3/0o4000 - semo * 0o17/0o10)
      + 0o1/0o2 * Math.sin(( raqa + kaq ) * 0o11/0o10000 + semo * 0o3/0o10);
    k *= 0o1 + 0o25/0o100 * ( meandro + 0o1 ) * flekseblo;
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
        const l = 2 * i + 0o1, r = l + 0o1;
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
      if ( dx !== 0o0 && dz !== 0o0 ) {
        if ( !takseNodon(cx + dx, cz) || !takseNodon(cx, cz + dz) ) continue;
        const mx = ( nodoX(cx) + nodoX(nx) ) / 0o2, mz = ( nodoZ(cz) + nodoZ(nz) ) / 0o2;
        if ( !s2l2meTerePunkto(tereno, mx, mz)
          || !qun2Punkto(tu5ekKrado, mx, mz, K6H6MARXO, ignoriDomo) ) continue;
      }
      if ( !takseNodon(nx, nz) ) continue;
      const nid = nz * W + nx;
      if ( fermita[nid] ) continue;
      const paŝo = VOJOPASO * diag;
      const ng = g[kuranta] + paŝo * kostoCache[nid];
      if ( ng < g[nid] ) {
        g[nid] = ng;
        de[nid] = kuranta;
        aldonu(nid, ng + heŭ(nx, nz));
      }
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

  const kandidatoj: [ number, number ][][] = [
    glataVojo(kruda, 0o2, 0o1200),
    glataVojo(kruda, 0o1, 0o1200),
    resampleVojo(kruda, 0o1200),
  ];
  for ( const kandidato of kandidatoj ) {
    if ( validaVojo(kunteksto, kandidato, ignoriDomo) ) return kandidato;
  }
  if ( validaVojo(kunteksto, kruda, ignoriDomo) ) return kruda;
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
      if ( dist < QAKAJ2H6KUNISAXE || dist > QAKAJ2H6KUNITLAKAK ) continue;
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
  hahaca1araK2paidato: KajoKandidato[],
  tereno: Tereno, hasukf2qani: SetlejajHasukf2qani, sost2: { x: number; z: number }, maks: number,
): KajoKandidato[] {
  const haca1ara = hahaca1araK2paidato.map(( hak2pa ) => {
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
  haca1ara.sort(( raqa, b ) => b.n2k - raqa.n2k);
  const hasukf2qita: KajoKandidato[] = [];
  for ( const haca1araK2pa of haca1ara ) {
    if ( hasukf2qita.length >= maks ) break;
    const hak2pa = haca1araK2pa.k;
    let tsiike = false;
    for ( const raqa of hasukf2qita ) {
      if ( Math.hypot(raqa.x - hak2pa.x, raqa.z - hak2pa.z) < QAKAJ2H6KUNIPUKAZ ) { tsiike = true; break; }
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
): VojoRezulto | null {
  const kandidatoj = hatafkaq.map( raqa => {
    const dx = celo.x - raqa.x, dz = celo.z - raqa.z;
    const dist = Math.hypot(dx, dz);
    let n2k = dist;
    if ( uzitaj.has(raqa.x + "," + raqa.z) ) n2k += 0o20000;
    if ( kfekoc2kaijEstas(raqa, dx, dz) ) n2k -= 0o10000;
    return { raqa, dist, n2k };
  }).filter(k => k.dist >= 0o100).sort(( a, b ) => a.n2k - b.n2k);
  for ( const k of kandidatoj.slice(0o0, 0o12) ) {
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
  for ( const p of paroj.slice(0o0, 0o10) ) {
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
  ptalu: { ptaluPal6: number; k6liqPal6: "vakox2qita" | "kvar" },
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
  domaroj: DomoNoto[], lampoj: { x: number; z: number }[], x: number, z: number,
): boolean {
  if ( !lampoLokoValidas(tereno, krado, sakoj, domaroj, lampoj, x, z) ) return false;
  lampoj.push({ x, z });
  hazace.push({ x, z, pudal: "hxeuxfoPa12", s2sabo: Math.PI / 0o4 });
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
    if ( metiLampon(hazace, tereno, krado, sakoj, domaroj, lampoj, x, z) ) metitaj++;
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
  const akva: LasKek2 = vek2feTsasa(SKULPTA, SKULPTAPASO, tsiq,
    ( raqa, kaq ) => mut6q.l6da(raqa, kaq), hasukf2qani.enQoxa,
    mut6q.hatsiq, mut6q.tsasaMasko,
    { vem2: hasukf2qani.vem2, tsofLas: true });
  const kozuL6da = ( raqa: number, kaq: number ): number =>
    mut6q.l6da(raqa, kaq) - px01oBikuba(akva.hah6k6, SKULPTA, SKULPTAPASO, tsiq, raqa, kaq);
  const kozuTsasa = ( raqa: number, kaq: number ): boolean =>
    tsasaJe(akva, SKULPTA, SKULPTAPASO, tsiq, raqa, kaq);
  const kozuVem2 = ( raqa: number, kaq: number ): number => {
    const vem2 = vem2Je(akva, SKULPTA, SKULPTAPASO, tsiq, raqa, kaq);
    return Number.isFinite(vem2) ? vem2 : hasukf2qani.vem2;
  };
  const tereno: Tereno = { l6da: kozuL6da, vem2: kozuVem2, tsasa: kozuTsasa, enQoxa: hasukf2qani.enQoxa };

  const cefaGpukaz = 0o2 + ruvaHakaxte % 0o2;
  const cefaTona = KAXTETONASAXE;
  const ptaluG = { ptaluPal6: cefaGpukaz, k6liqPal6: "vakox2qita" as const };
  const ptaluD = { ptaluPal6: 0o2 + ( ruvaHakaxte >>> 0o4 ) % 0o2, k6liqPal6: "kvar" as const };

  const s2l2meK2pojnPor = ( ptalu: { ptaluPal6: number; k6liqPal6: "vakox2qita" | "kvar" }, x: number, z: number ): Qox2n2kK2pa[] =>
    sukf2qiQox2n2kK2pojn({ ptaluPal6: ptalu.ptaluPal6, k6liqPal6: ptalu.k6liqPal6 }, lokaTere(tereno, x, z));

  let cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [], ( x, z ) => s2l2meK2pojnPor(ptaluG, x, z).length >= 0o5);
  if ( !cefa ) cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [], ( x, z ) => s2l2meK2pojnPor(ptaluG, x, z).length >= 0o1);
  if ( !cefa ) cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [],
    ( x, z ) => s2l2meK2pojnPor(ptaluG, x, z).length >= 0o5, 0o10000);
  if ( !cefa ) cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [],
    ( x, z ) => s2l2meK2pojnPor(ptaluG, x, z).length >= 0o1, 0o10000);
  if ( !cefa ) return { hakaxte, hak6h6, haqakaj2, hazace };

  const gelesK2poj = s2l2meK2pojnPor(ptaluG, cefa.x, cefa.z);
  if ( !gelesK2poj.length ) return { hakaxte, hak6h6, haqakaj2, hazace };
  const kukEjo = troviKukEjon(ptaluG, gelesK2poj, tereno, cefa.x, cefa.z, ruvaHakaxte);
  hakaxte.push({
    ksaka: "Geles",
    ptaluPal6: cefaGpukaz,
    k6liqPal6: "vakox2qita",
    ofsX: cefa.x,
    ofsZ: cefa.z,
    kekufxeso: ruvaHakaxte % 0o3 !== 0o0,
    hahufwuk2: true,

    tlunakHak6liq: kukEjo ? [ {
      x: kukEjo.x, z: kukEjo.z,
      hunaq: "qaman2", rot: Math.PI, c2w2q: "sost2", kuk: true, c2k: true,
    } ] : [],
  });
  if ( kukEjo ) hazace.push({ x: cefa.x + kukEjo.x, z: cefa.z + kukEjo.z, pudal: "spacosxipo" });

  if ( ruvaHakaxte % 0o4 === 0o1 ) {
    let p2sadi = trovuEjon(subRuva(tk2ni, K6SIZAFRAQA + 0o20), tereno, hasukf2qani,
      [ [ cefa.x, cefa.z, 0o40000 ] ], ( x, z ) => s2l2meK2pojnPor(ptaluD, x, z).length >= 0o4);
    if ( !p2sadi ) {
      p2sadi = trovuEjon(subRuva(tk2ni, K6SIZAFRAQA + 0o20), tereno, hasukf2qani,
        [ [ cefa.x, cefa.z, 0o40000 ] ], ( x, z ) => s2l2meK2pojnPor(ptaluD, x, z).length >= 0o1);
    }
    if ( p2sadi ) {
      hakaxte.push({
        ksaka: "Dua",
        ptaluPal6: ptaluD.ptaluPal6,
        k6liqPal6: "kvar",
        ofsX: p2sadi.x,
        ofsZ: p2sadi.z,
        kekufxeso: false,
        hahufwuk2: true,
        tlunakHak6liq: [],
      });
    }
  }

  const b6vakantoj: Qox2n2kB6vakanta[] = hakaxte.map(kaxte => kf2Qox2n2kB6vakanta(
    { ptaluPal6: kaxte.ptaluPal6, k6liqPal6: kaxte.k6liqPal6 },
    undefined, kaxte.tlunakHak6liq ?? [], lokaTere(tereno, kaxte.ofsX, kaxte.ofsZ)));

  const tu5ekKrado = kf2Tu5ekKradon();
  const sakoj: K6h6Segmento[] = [];
  const domaroj: DomoNoto[] = [];
  for ( let ti = 0o0; ti < hakaxte.length; ti++ ) {
    const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
    for ( const kak of b6vakanta.paq ) {
      const duono = kak.kuk ? 0o700 : 0o400;
      aldoniTu5ekon(tu5ekKrado, kaxte.ofsX + kak.x, kaxte.ofsZ + kak.z, duono, duono, kak.rot);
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
  const kunteksto: VojaKunteksto = { tereno, hasukf2qani, tu5ekKrado, sakoKrado };

  const hatafkaq = hakaxte.map(( kaxte, ti ) => hatafkaqDeKaxte(kaxte, b6vakantoj[ti]));
  const sost2 = hakaxte[0o0];
  const uzitajHatafkaq = new Set<string>();
  const k2fNala = ( raqa: { x: number; z: number } ): void => {
    uzitajHatafkaq.add(raqa.x + "," + raqa.z);
  };

  // ⟨ ſɭэ ʌ ſ͕ȷɔ 📃 ⟩
  const hasoza = troviCxefojn(tereno, hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ }, 0o1000);
  const pukazCsara = sukf2qiCxefojn(hasoza, tereno, hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ }, 0o6);
  let akceptitajKajoj = 0o0;
  for ( let k2feK2pa = 0o0; k2feK2pa < pukazCsara.length && akceptitajKajoj < QAKAJ2K2FE; k2feK2pa++ ) {
    const hak2pa = pukazCsara[k2feK2pa];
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
    const rez = vojoDeHatafkaq(kunteksto, hatafkaq[0o0], uzitajHatafkaq,
      { x: antauSefini, z: antauL6da }, ruvaKrompo + k2feK2pa * 0o7);
    if ( !rez ) continue;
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
      const n = Math.max(1, Math.ceil(len / 0o1 / 0o200));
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
    hak6h6.push({
      ksaka: "Cutfa " + akceptitajKajoj.toString(0o10),
      sefini: SEKCIA,
      n2k: rez.vojo,
    });
    aldoniK6h6Sakojn(sakoj, rez.vojo, sakoKrado);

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

  // ⟨ ſɭэ ʌ ſɭɔ ſɭƽэ ſɭɹ ʌ ſɭэ 📃 ⟩
  const ejoDeAvenuo = (): { x: number; z: number } | null => {
    let kmaXobe: { x: number; z: number } | null = null;
    let kmaN2k = -Infinity;
    for ( let si = 0o0; si < 0o40; si++ ) {
      const h6kuniHash = subRuva(ruvaKrompo, si);
      const tafkaq = ( h6kuniHash % 0o1000 ) / 0o1000 * Math.PI * 0o2;
      const h6kuni = ( 0o300 + ( h6kuniHash >>> 0o10 ) % 0o300 ) * 0o100;
      const raqa = sost2.ofsX + Math.cos(tafkaq) * h6kuni;
      const kaq = sost2.ofsZ + Math.sin(tafkaq) * h6kuni;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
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

  if ( hakaxte.length >= 0o2 ) {
    const paro = vojoInterKaxtej(kunteksto, hatafkaq[0o0], hatafkaq[0o1], uzitajHatafkaq, ruvaKrompo);
    if ( paro ) {
      k2fNala(paro.saxe);
      k2fNala(paro.fino);
      hak6h6.push({ ksaka: "K6h6 inter hakaxte", sefini: SEKCIA, n2k: paro.vojo });
      aldoniK6h6Sakojn(sakoj, paro.vojo, sakoKrado);
    }
  } else {
    const celo = ejoDeAvenuo();
    if ( celo ) {
      const rez = vojoDeHatafkaq(kunteksto, hatafkaq[0o0], uzitajHatafkaq, celo, ruvaKrompo + 0o100);
      if ( rez ) {
        k2fNala(rez.saxe);
        hak6h6.push({ ksaka: "Avenuo", sefini: SEKCIA, n2k: rez.vojo });
        aldoniK6h6Sakojn(sakoj, rez.vojo, sakoKrado);
      }
    }
  }

  // ⟨ ſɭᴜ ſןɹ ʌ ſɭэ 📃 ⟩
  const domKvanto = 0o6 + ruvaOrnamo % 0o3;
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
  for ( const hk of hatafkaq[0o0] ) aldoniLigilon(hk.x, hk.z, -0o1);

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
      const dist = minD + ( h2 % 0o1000 ) / 0o1000 * ( maxD - minD );
      const x = sost2.ofsX + Math.cos(angulo) * dist;
      const z = sost2.ofsZ + Math.sin(angulo) * dist;
      if ( !hasukf2qani.enQoxa(x, z) ) continue;
      if ( hasukf2qani.pukazDeQoxa(x, z) > -0o1000 ) continue;
      if ( !s2l2meDomoTere(tereno, x, z) ) continue;
      const h = tereno.l6da(x, z);
      if ( h > VEM2PLOTEQ + 0o1600 ) continue;
      if ( krudecoDe(tereno, x, z, 0o3000) > krudecoLimito ) continue;
      if ( enTeritorio(x, z, 0o1000) ) continue;
      if ( !qun2PunktoTutaj(tu5ekKrado, x, z, 0o1000, -0o1) ) continue;
      if ( k6h6K6kuni(x, z, sakoj) < 0o1000 + 0o40 ) continue;
      const ankroj = ligitaj.map(a => ( { x: a.x, z: a.z, domo: a.domo, domoX: a.domoX, domoZ: a.domoZ, d: Math.hypot(a.x - x, a.z - z) } ))
        .sort(( a, b ) => a.d - b.d);
      for ( const ankro of ankroj.slice(0o0, 0o4) ) {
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
            const n = Math.max(1, Math.ceil(len / 0o1 / 0o200));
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
    aldoniK6h6Sakojn(sakoj, ejo.vojo, sakoKrado);
    hak6h6.push({
      ksaka: speco.pudal === "kap2" ? "Vojo " + ( k - 0o1 ).toString(0o10)
        : speco.pudal === "geqqa" ? "Vojo Geqqa" : "Vojo Kasafeo",
      sefini: SEKCIA,
      n2k: ejo.vojo,
    });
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
      if ( metiLampon(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, px, pz) ) break;
    }
  }
  plantiDissantajnLampojn(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj,
    hasukf2qani, ruvaOrnamo + 0o321);

  return { hakaxte, hak6h6, haqakaj2, hazace };
}
