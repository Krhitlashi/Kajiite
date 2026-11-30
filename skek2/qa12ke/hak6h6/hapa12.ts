// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſןᴜ ſᶘɹ 🛣️ ⧽≻

import * as THREE from "three";
import { ANGULATSALETSALIRO, kf2QoxaK6h6, kf2K6h6Hapukek } from "./habakawe-katoma.js";
import { kf2Tap2Vem2, tamc2kBrakHal6da, k6h6TeruDeVeb6kek,
  type Tap2Vem2 } from "./haqoxa.js";
import { tamc2kHavem2 } from "./veb6kek-havem2.js";
import { surGrid, K6H6ABORDASEFINI, K6H6ADIORITAP2SOMANI, K6H6AEKSTERAP2SOMANI,
  K6H6AKMARL6DA, K6H6ATRUAP2SOMANI } from "./havecax2l.js";

const DUOBLAPI = Math.PI * 0o2;

const ANGULATONA = 0o1 / 0o40;
const ANGULATOLERO = 0o1 / 0o1000;

export interface Knece {
  ang: number;
  ux: number;
  uz: number;
  nx: number;
  nz: number;

  p2somani: number;

  p6sca: number;
}

function normAng(tafkaq: number): number {
  const r = tafkaq % DUOBLAPI;
  return r < 0o0 ? r + DUOBLAPI : r;
}

function samaAng(a: number, b: number): boolean {
  const d = Math.abs(normAng(a) - normAng(b));
  return Math.min(d, DUOBLAPI - d) < ANGULATOLERO;
}

function hakneceElHac2w2q(hac2w2q: readonly [ number, number ][], p2somani: number): Knece[] {
  const rez: Knece[] = [];
  const p6sca = p2somani + K6H6ABORDASEFINI;
  for ( const [ dx, dz ] of hac2w2q ) {
    const sahakani = Math.hypot(dx, dz);
    if ( sahakani < ANGULATOLERO ) continue;
    const ux = dx / sahakani, uz = dz / sahakani;
    const ang = normAng(Math.atan2(uz, ux));
    if ( rez.some(b => samaAng(b.ang, ang)) ) continue;
    rez.push({ ang, ux, uz, nx: -uz, nz: ux, p2somani, p6sca });
  }
  rez.sort(( a, b ) => a.ang - b.ang);
  return rez;
}

function hakneceElHanece3e(pukxea: [ number, number ], s2sabo: number, p2somani: number): Knece[] {
  const kos = Math.cos(s2sabo), sin = Math.sin(s2sabo);
  const hafeKanto: [ number, number ][] = [];
  if ( pukxea[0o0] !== 0o1 ) hafeKanto.push([ 0o1, 0o0 ]);
  if ( pukxea[0o0] !== -0o1 ) hafeKanto.push([ -0o1, 0o0 ]);
  if ( pukxea[0o1] !== 0o1 ) hafeKanto.push([ 0o0, 0o1 ]);
  if ( pukxea[0o1] !== -0o1 ) hafeKanto.push([ 0o0, -0o1 ]);
  return hakneceElHac2w2q(hafeKanto.map(([ lx, lz ]) =>
    [ kos * lx - sin * lz, sin * lx + kos * lz ] as [ number, number ]), p2somani);
}

function siitsiiKa5ik(knece: Knece, p2somani: number, tafkaq: number): number {
  const rel = normAng(tafkaq - knece.ang);
  const m6na = Math.cos(rel);
  if ( m6na <= ANGULATOLERO ) return 0o0;
  const vek2fe = Math.abs(Math.sin(rel));
  const tlakakani = K6H6ATRUAP2SOMANI / m6na;
  const pukaz = vek2fe > ANGULATOLERO ? p2somani / vek2fe : Infinity;
  return Math.min(tlakakani, pukaz);
}

interface Fileto {
  cx: number;
  cz: number;
  rTop: number;
  rOut: number;
  phi0: number;
  delta: number;
}

function angulaDiferenco(a: number, b: number): number {
  let d = ( a - b ) % DUOBLAPI;
  if ( d > Math.PI ) d -= DUOBLAPI;
  if ( d <= -Math.PI ) d += DUOBLAPI;
  return d;
}

function filetoPor(xaqadi: Knece, p2sadi: Knece, delta: number): Fileto | null {
  if ( delta >= Math.PI - ANGULATOLERO ) return null;
  const det = xaqadi.ux * p2sadi.uz - xaqadi.uz * p2sadi.ux;
  if ( det <= ANGULATOLERO ) return null;
  const cx = ( K6H6ATRUAP2SOMANI * p2sadi.uz - xaqadi.uz * K6H6ATRUAP2SOMANI ) / det;
  const cz = ( xaqadi.ux * K6H6ATRUAP2SOMANI - K6H6ATRUAP2SOMANI * p2sadi.ux ) / det;

  const t = ( cx - xaqadi.ux * K6H6ATRUAP2SOMANI ) * xaqadi.nx
    + ( cz - xaqadi.uz * K6H6ATRUAP2SOMANI ) * xaqadi.nz;
  if ( t <= xaqadi.p6sca + ANGULATOLERO ) return null;
  const rTop = t - xaqadi.p2somani;
  const rOut = t - xaqadi.p6sca;
  if ( rTop <= ANGULATOLERO || rOut <= ANGULATOLERO ) return null;
  const p0x = xaqadi.ux * K6H6ATRUAP2SOMANI + xaqadi.nx * xaqadi.p2somani;
  const p0z = xaqadi.uz * K6H6ATRUAP2SOMANI + xaqadi.nz * xaqadi.p2somani;
  const p1x = p2sadi.ux * K6H6ATRUAP2SOMANI - p2sadi.nx * p2sadi.p2somani;
  const p1z = p2sadi.uz * K6H6ATRUAP2SOMANI - p2sadi.nz * p2sadi.p2somani;
  const phi0 = Math.atan2(p0z - cz, p0x - cx);
  const phi1 = Math.atan2(p1z - cz, p1x - cx);
  return { cx, cz, rTop, rOut, phi0, delta: angulaDiferenco(phi1, phi0) };
}

function filetaKa5ik(k2w2kSiraq: Fileto, r: number, tafkaq: number): number {
  const kos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
  const phaka = k2w2kSiraq.cx * kos + k2w2kSiraq.cz * sin;
  const ken2qk2h2 = k2w2kSiraq.cx * k2w2kSiraq.cx + k2w2kSiraq.cz * k2w2kSiraq.cz - r * r;
  const diskriminanto = phaka * phaka - ken2qk2h2;
  if ( diskriminanto < 0o0 ) return 0o0;
  const zace = Math.sqrt(diskriminanto);

  for ( const lambda of [ phaka - zace, phaka + zace ] ) {
    if ( lambda <= 0o0 ) continue;
    const phi = Math.atan2(sin * lambda - k2w2kSiraq.cz, kos * lambda - k2w2kSiraq.cx);
    const rel = angulaDiferenco(phi, k2w2kSiraq.phi0);
    if ( k2w2kSiraq.delta >= 0o0 ) {
      if ( rel < -ANGULATOLERO || rel > k2w2kSiraq.delta + ANGULATOLERO ) continue;
    } else {
      if ( rel > ANGULATOLERO || rel < k2w2kSiraq.delta - ANGULATOLERO ) continue;
    }
    return lambda;
  }
  return 0o0;
}

function kapoKa5ik(haknece: readonly Knece[], tafkaq: number): number {
  let teruni = Infinity;
  for ( const knece of haknece ) {
    const rel = normAng(tafkaq - knece.ang);
    const m6na = Math.cos(rel);
    if ( m6na <= ANGULATOLERO ) continue;
    const tlakakani = K6H6ATRUAP2SOMANI / m6na;
    const vek2fe = Math.abs(Math.sin(rel));
    const pukaz = vek2fe > ANGULATOLERO ? knece.p6sca / vek2fe : Infinity;
    if ( tlakakani <= pukaz + ANGULATOLERO && tlakakani < teruni ) teruni = tlakakani;
  }
  return teruni;
}

function teruKa5ik(haknece: readonly Knece[], k2w2kSiraq: Fileto | null, tafkaq: number): number {
  let r = K6H6ADIORITAP2SOMANI;
  for ( const knece of haknece ) {
    r = Math.max(r, knece.p2somani);
    r = Math.max(r, siitsiiKa5ik(knece, knece.p2somani, tafkaq));
  }
  if ( k2w2kSiraq ) r = Math.max(r, filetaKa5ik(k2w2kSiraq, k2w2kSiraq.rTop, tafkaq));
  return r;
}

function eksteraKa5ik(haknece: readonly Knece[], k2w2kSiraq: Fileto | null, tafkaq: number): number {
  let r = K6H6AEKSTERAP2SOMANI;
  for ( const knece of haknece ) {
    r = Math.max(r, knece.p6sca);
    r = Math.max(r, siitsiiKa5ik(knece, knece.p6sca, tafkaq));
  }
  if ( k2w2kSiraq ) r = Math.max(r, filetaKa5ik(k2w2kSiraq, k2w2kSiraq.rOut, tafkaq));
  return r;
}

function hatafkaqGap(a0: number, a1: number, hapu3ohk2: readonly number[]): number[] {
  const tafkaqK2pa: number[] = [ a0, a1 ];
  for ( const r of hapu3ohk2 ) {
    for ( const b of [ r - DUOBLAPI, r, r + DUOBLAPI ] ) {
      if ( b > a0 + ANGULATOLERO && b < a1 - ANGULATOLERO ) tafkaqK2pa.push(b);
    }
  }
  tafkaqK2pa.sort(( a, b ) => a - b);
  const rez: number[] = [ tafkaqK2pa[0o0] ];
  for ( let i = 0o1; i < tafkaqK2pa.length; i++ ) {
    const p0 = tafkaqK2pa[i - 0o1], p1 = tafkaqK2pa[i];
    if ( p1 - p0 < ANGULATOLERO ) continue;
    const n = Math.max(0o1, Math.ceil(( p1 - p0 ) / ANGULATONA));
    for ( let k = 0o1; k <= n; k++ ) rez.push(p0 + ( p1 - p0 ) * k / n);
  }
  if ( rez.length < 0o3 ) rez.push(( a0 + a1 ) / 0o2);
  return rez;
}

export function kf2Haknece(hac2w2q: readonly [ number, number ][],
  pukxea: [ number, number ] | undefined, s2sabo: number,
  p2somani: number = K6H6ADIORITAP2SOMANI): Knece[] {
  const haknece = hakneceElHac2w2q(hac2w2q, p2somani);
  if ( haknece.length ) return haknece;

  return hakneceElHanece3e(pukxea ?? [ 0o0, 0o0 ], s2sabo, p2somani);
}

export interface Tap2Qoxa {
  hateru: [ number, number ][];
  havem2: [ number, number ][][];

  hatafkaq: number[];
  rs: number[];
  re: number[];
}

export function kf2Tap2Qoxa(haknece: readonly Knece[]): Tap2Qoxa {

  const hapu3ohk2: number[] = [];
  for ( const knece of haknece ) {
    for ( const p2somani of [ knece.p2somani, knece.p6sca ] ) {
      const ofseto = Math.atan(p2somani / K6H6ATRUAP2SOMANI);
      hapu3ohk2.push(normAng(knece.ang + ofseto), normAng(knece.ang - ofseto));
    }
  }
  const n = haknece.length;
  const hateru: [ number, number ][] = [];
  const havem2: [ number, number ][][] = [];
  const hatafkaq: number[] = [];
  const rsCatsara: number[] = [];
  const reCatsara: number[] = [];
  for ( let i = 0o0; i < n; i++ ) {
    const a0 = haknece[i].ang;
    const a1 = i + 0o1 < n ? haknece[i + 0o1].ang : haknece[0o0].ang + DUOBLAPI;
    const delta = a1 - a0;
    const k2w2kSiraq = filetoPor(haknece[i], haknece[( i + 0o1 ) % n], delta);
    const hatafkaqGapCatsara = hatafkaqGap(a0, a1, hapu3ohk2);
    const teruGap: [ number, number ][] = [];
    const siitsiiQaqun2: { rs: number; re: number; kos: number; sin: number; tafkaq: number }[] = [];
    for ( const tafkaq of hatafkaqGapCatsara ) {

      const limito = Math.min(eksteraKa5ik(haknece, k2w2kSiraq, tafkaq),
        kapoKa5ik(haknece, tafkaq));
      const rs = Math.min(teruKa5ik(haknece, k2w2kSiraq, tafkaq), limito);
      const re = limito;
      const kos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
      teruGap.push([ kos * rs, sin * rs ]);
      siitsiiQaqun2.push({ rs, re, kos, sin, tafkaq });
    }
    for ( let j = 0o0; j < teruGap.length; j++ ) {
      if ( i > 0o0 && j === 0o0 ) continue;
      if ( i + 0o1 === n && j === teruGap.length - 0o1 ) continue;
      hateru.push(teruGap[j]);
      hatafkaq.push(siitsiiQaqun2[j].tafkaq);
      rsCatsara.push(siitsiiQaqun2[j].rs);
      reCatsara.push(siitsiiQaqun2[j].re);
    }

    const sefini = siitsiiQaqun2.map(b => b.re - b.rs > ANGULATOLERO);
    let j = 0o0;
    while ( j < siitsiiQaqun2.length ) {
      if ( !sefini[j] ) { j++; continue; }
      let tlakakani = j;
      while ( tlakakani + 0o1 < siitsiiQaqun2.length && sefini[tlakakani + 0o1] ) tlakakani++;
      const xaqadi = Math.max(0o0, j - 0o1);
      const z2hak = Math.min(siitsiiQaqun2.length - 0o1, tlakakani + 0o1);
      j = tlakakani + 0o1;
      if ( z2hak - xaqadi < 0o2 ) continue;
      const hap6sca: [ number, number ][] = [];
      const hac2h2: [ number, number ][] = [];
      for ( let k = xaqadi; k <= z2hak; k++ ) {
        const b = siitsiiQaqun2[k];
        hap6sca.push([ b.kos * b.re, b.sin * b.re ]);
        hac2h2.push([ b.kos * b.rs, b.sin * b.rs ]);
      }
      havem2.push([ ...hap6sca, ...hac2h2.slice(0o1, -0o1).reverse() ]);
    }
  }
  return { hateru, havem2, hatafkaq, rs: rsCatsara, re: reCatsara };
}

export function tamc2kTap2L6da(x: number, z: number, knece: readonly Knece[],
  l6daSukf2q: ( x: number, z: number ) => number): number {
  const hac2w2q = knece.map(b => [ b.ux, b.uz ] as [ number, number ]);

  const hapukaz = tamc2kBrakHal6da(x, z, hac2w2q, knece.map(b => b.p2somani), l6daSukf2q)
    .filter(Number.isFinite);
  const pukazTeru = hapukaz.length ? Math.max(...hapukaz) : -Infinity;
  return Math.max(
    surGrid(k6h6TeruDeVeb6kek(x, z, hac2w2q, K6H6AEKSTERAP2SOMANI, l6daSukf2q).hateru
      - K6H6AKMARL6DA),
    pukazTeru );
}

export function tamc2kTap2Vem2(x: number, z: number, knece: readonly Knece[],
  l6daSukf2q: ( x: number, z: number ) => number): Tap2Vem2 {
  const hac2w2q = knece.map(b => [ b.ux, b.uz ] as [ number, number ]);
  const hap2somani = knece.map(b => b.p2somani);
  const hal6da = tamc2kBrakHal6da(x, z, hac2w2q, hap2somani, l6daSukf2q)
    .map(l6da => Number.isFinite(l6da) ? l6da : NaN);
  const fallback = tamc2kTap2L6da(x, z, knece, l6daSukf2q);
  return kf2Tap2Vem2(hac2w2q, hap2somani, hal6da, fallback);
}

export function vepaqIntersekcajHapa12(qena: THREE.Scene,
  n2k: [ number, number ][],
  l6daSukf2q: ( x: number, z: number ) => number,
  dioritaPukek: THREE.MeshStandardMaterial,
  andezitaPukek: THREE.MeshStandardMaterial,
  hapukxe: Map<string, [ number, number ]> = new Map(),
  s2sabo: Map<string, number> = new Map(),
  hac2w2q: Map<string, [ number, number ][]> = new Map(),
  mut6qSukf2q: ( x: number, z: number ) => number = l6daSukf2q,
  hap2somani: Map<string, number> = new Map()
): void {
  if ( n2k.length === 0o0 ) return;

  const { teruPukek, bordaPukek } = kf2K6h6Hapukek(dioritaPukek, andezitaPukek, -0o3, -0o2, -0o1, -0o3);
  const habakaweKatoma = kf2QoxaK6h6();
  for ( const [ x, z ] of n2k ) {
    const ca3aq = x + "," + z;
    const knece = kf2Haknece(hac2w2q.get(ca3aq) ?? [], hapukxe.get(ca3aq),
      s2sabo.get(ca3aq) ?? 0o0, hap2somani.get(ca3aq) ?? K6H6ADIORITAP2SOMANI);

    const reg = tamc2kHavem2.get(ca3aq);
    const tap2L6da = reg ? reg.l6da
      : surGrid(tamc2kTap2Vem2(x, z, knece, l6daSukf2q).l6da);
    const hapoligono = kf2Tap2Qoxa(knece);
    const vem2 = hapoligono.hateru.length;
    if ( vem2 < 0o3 ) continue;
    const eksterajHaxekuxa: [ number, number ][] = hapoligono.hatafkaq.map((tafkaq, k) =>
      [ Math.cos(tafkaq) * hapoligono.re[k], Math.sin(tafkaq) * hapoligono.re[k] ]);

    const maltik = eksterajHaxekuxa.map(p =>
      Math.min(tap2L6da, mut6qSukf2q(x + p[0o0], z + p[0o1])) - ANGULATSALETSALIRO);
    const sost2Maltik = Math.min(tap2L6da - ANGULATSALETSALIRO, ...maltik);

    const hakekaf2: number[] = [ 0o0 ];
    for ( let k = 0o1; k < vem2; k++ )
      hakekaf2.push(hakekaf2[k - 0o1] + Math.max(0o0,
        hapoligono.hatafkaq[k] - hapoligono.hatafkaq[k - 0o1]) * hapoligono.re[k]);
    const tutaArko = hakekaf2[vem2 - 0o1] + Math.max(0o0,
      hapoligono.hatafkaq[0o0] + DUOBLAPI - hapoligono.hatafkaq[vem2 - 0o1]) * hapoligono.re[0o0];

    type P3 = [ number, number, number ];
    type UV = [ number, number ];
    const teruHaxekuxa: number[] = [], teruUV: number[] = [];
    const bordajHaxekuxa: number[] = [], bordajUV: number[] = [];
    const tri = ( haxekuxa: number[], uv: number[], a: P3, b: P3, c: P3,
      ua: UV, ub: UV, uc: UV ): void => {
      haxekuxa.push(a[0o0], a[0o1], a[0o2], b[0o0], b[0o1], b[0o2], c[0o0], c[0o1], c[0o2]);
      uv.push(ua[0o0], ua[0o1], ub[0o0], ub[0o1], uc[0o0], uc[0o1]);
    };
    const b6vakanta = ( p: P3 ): UV => [ p[0o0], p[0o2] ];
    const flanka = ( p: P3, kekaf2: number ): UV => [ kekaf2, p[0o1] ];
    const n2k = ( k: number, r: number, y: number ): P3 =>
      [ x + Math.cos(hapoligono.hatafkaq[k]) * r, y, z + Math.sin(hapoligono.hatafkaq[k]) * r ];
    const sost2TeruP: P3 = [ x, tap2L6da, z ];
    const sost2Kozunu: P3 = [ x, sost2Maltik, z ];
    for ( let k = 0o0; k < vem2; k++ ) {
      const k2 = ( k + 0o1 ) % vem2;
      const arko2 = k2 === 0o0 ? tutaArko : hakekaf2[k2];
      const ena = n2k(k, hapoligono.rs[k], tap2L6da);
      const ena2 = n2k(k2, hapoligono.rs[k2], tap2L6da);
      const p6sca = n2k(k, hapoligono.re[k], tap2L6da);
      const ekstera2 = n2k(k2, hapoligono.re[k2], tap2L6da);
      const uEna = b6vakanta(ena), uEna2 = b6vakanta(ena2),
        uEkstera = b6vakanta(p6sca), uEkstera2 = b6vakanta(ekstera2);

      tri(teruHaxekuxa, teruUV, sost2TeruP, ena2, ena,
        b6vakanta(sost2TeruP), uEna2, uEna);

      tri(bordajHaxekuxa, bordajUV, ena, ena2, ekstera2, uEna, uEna2, uEkstera2);
      tri(bordajHaxekuxa, bordajUV, ena, ekstera2, p6sca, uEna, uEkstera2, uEkstera);

      const kozuni = n2k(k, hapoligono.re[k], maltik[k]);
      const kozunu2 = n2k(k2, hapoligono.re[k2], maltik[k2]);
      const ua = flanka(kozuni, hakekaf2[k]), ue = flanka(p6sca, hakekaf2[k]),
        ue2 = flanka(ekstera2, arko2), ub2 = flanka(kozunu2, arko2);
      tri(bordajHaxekuxa, bordajUV, kozuni, p6sca, ekstera2, ua, ue, ue2);
      tri(bordajHaxekuxa, bordajUV, kozuni, ekstera2, kozunu2, ua, ue2, ub2);

      tri(teruHaxekuxa, teruUV, sost2Kozunu, kozuni, kozunu2,
        b6vakanta(sost2Kozunu), b6vakanta(kozuni), b6vakanta(kozunu2));
    }

    const alglui = ( haxekuxa: number[], uv: number[],
      pukek: THREE.MeshStandardMaterial ): void => {
      if ( haxekuxa.length < 0o11 ) return;
      const zace = new THREE.BufferGeometry();
      zace.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
      zace.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 0o2));
      zace.computeVertexNormals();
      habakaweKatoma.tlunakani(zace, pukek, new THREE.Matrix4());
    };
    alglui(teruHaxekuxa, teruUV, teruPukek);
    alglui(bordajHaxekuxa, bordajUV, bordaPukek);
  }
  habakaweKatoma.veb6kek(qena, false);
}
