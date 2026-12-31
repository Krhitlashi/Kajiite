// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſןᴜ ſᶘɹ 🛣️ ⧽≻

import * as THREE from "three";
import { ANGULATSALETSALIRO, PSAZSALIRO, kf2QoxaK6h6, kf2K6h6Hapukek } from "./habakawe-katoma.js";
import { kf2Tap2Vem2, tamc2kBrakHal6da, k6h6TeruDeVeb6kek,
  type Tap2Vem2 } from "./haqoxa.js";
import { tamc2kHavem2 } from "./veb6kek-havem2.js";
import { surGrid, K6H6ABORDASEFINI, K6H6ADIORITAP2SOMANI, K6H6AEKSTERAP2SOMANI,
  K6H6AKMARL6DA, K6H6ATRUAP2SOMANI } from "./havecax2l.js";

const DUOBLAPI = Math.PI * 0o2;

const ANGULATONA = 0o1 / 0o10;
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
  const tafkaqKek = tafkaq % DUOBLAPI;
  return tafkaqKek < 0o0 ? tafkaqKek + DUOBLAPI : tafkaqKek;
}

function samaAng(tafkaqSaxe: number, tafkaqTlakak: number): boolean {
  const tafkaqH6kuni = Math.abs(normAng(tafkaqSaxe) - normAng(tafkaqTlakak));
  return Math.min(tafkaqH6kuni, DUOBLAPI - tafkaqH6kuni) < ANGULATOLERO;
}

function hakneceElHac2w2q(hac2w2q: readonly [ number, number ][], p2somani: number): Knece[] {
  const rez: Knece[] = [];
  const p6sca = p2somani + K6H6ABORDASEFINI;
  for ( const [ dx, dz ] of hac2w2q ) {
    const sahakani = Math.hypot(dx, dz);
    if ( sahakani < ANGULATOLERO ) continue;
    const ux = dx / sahakani, uz = dz / sahakani;
    const ang = normAng(Math.atan2(uz, ux));
    if ( rez.some(kneceKek => samaAng(kneceKek.ang, ang)) ) continue;
    rez.push({ ang, ux, uz, nx: -uz, nz: ux, p2somani, p6sca });
  }
  rez.sort(( angSaxe, angTlakak ) => angSaxe.ang - angTlakak.ang);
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
  ka5ikSost2: number;
  ka5ikPukaz: number;
  phi0: number;
  delta: number;
}

function angulaDiferenco(tafkaqSaxe: number, tafkaqTlakak: number): number {
  let tafkaqH6kuni = ( tafkaqSaxe - tafkaqTlakak ) % DUOBLAPI;
  if ( tafkaqH6kuni > Math.PI ) tafkaqH6kuni -= DUOBLAPI;
  if ( tafkaqH6kuni <= -Math.PI ) tafkaqH6kuni += DUOBLAPI;
  return tafkaqH6kuni;
}

function filetoPor(xaqadi: Knece, p2sadi: Knece, delta: number): Fileto | null {
  if ( delta >= Math.PI - ANGULATOLERO ) return null;
  const det = xaqadi.ux * p2sadi.uz - xaqadi.uz * p2sadi.ux;
  if ( det <= ANGULATOLERO ) return null;
  const cx = ( K6H6ATRUAP2SOMANI * p2sadi.uz - xaqadi.uz * K6H6ATRUAP2SOMANI ) / det;
  const cz = ( xaqadi.ux * K6H6ATRUAP2SOMANI - K6H6ATRUAP2SOMANI * p2sadi.ux ) / det;

  const h6kuniKek = ( cx - xaqadi.ux * K6H6ATRUAP2SOMANI ) * xaqadi.nx
    + ( cz - xaqadi.uz * K6H6ATRUAP2SOMANI ) * xaqadi.nz;
  if ( h6kuniKek <= xaqadi.p6sca + ANGULATOLERO * 0o100 ) return null;
  const ka5ikSost2 = h6kuniKek - xaqadi.p2somani;
  const ka5ikPukaz = h6kuniKek - xaqadi.p6sca;
  if ( ka5ikSost2 <= ANGULATOLERO * 0o100 || ka5ikPukaz <= ANGULATOLERO * 0o100 ) return null;
  const p0x = xaqadi.ux * K6H6ATRUAP2SOMANI + xaqadi.nx * xaqadi.p2somani;
  const p0z = xaqadi.uz * K6H6ATRUAP2SOMANI + xaqadi.nz * xaqadi.p2somani;
  const p1x = p2sadi.ux * K6H6ATRUAP2SOMANI - p2sadi.nx * p2sadi.p2somani;
  const p1z = p2sadi.uz * K6H6ATRUAP2SOMANI - p2sadi.nz * p2sadi.p2somani;
  const phi0 = Math.atan2(p0z - cz, p0x - cx);
  const phi1 = Math.atan2(p1z - cz, p1x - cx);
  return { cx, cz, ka5ikSost2, ka5ikPukaz, phi0, delta: angulaDiferenco(phi1, phi0) };
}

function filetaKa5ik(k2w2kSiraq: Fileto, ka5ik: number, tafkaq: number): number {
  const kos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
  const phaka = k2w2kSiraq.cx * kos + k2w2kSiraq.cz * sin;
  const ken2qk2h2 = k2w2kSiraq.cx * k2w2kSiraq.cx + k2w2kSiraq.cz * k2w2kSiraq.cz - ka5ik * ka5ik;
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
    if ( tlakakani <= pukaz + ANGULATOLERO * 0o100 && tlakakani < teruni ) teruni = tlakakani;
  }
  return teruni;
}

function teruKa5ik(haknece: readonly Knece[], k2w2kSiraq: Fileto | null, tafkaq: number): number {
  let ka5ikPlosteq = K6H6ADIORITAP2SOMANI;
  for ( const knece of haknece ) {
    ka5ikPlosteq = Math.max(ka5ikPlosteq, knece.p2somani);
    ka5ikPlosteq = Math.max(ka5ikPlosteq, siitsiiKa5ik(knece, knece.p2somani, tafkaq));
  }
  if ( k2w2kSiraq ) ka5ikPlosteq = Math.max(ka5ikPlosteq, filetaKa5ik(k2w2kSiraq, k2w2kSiraq.ka5ikSost2, tafkaq));
  return ka5ikPlosteq;
}

function eksteraKa5ik(haknece: readonly Knece[], k2w2kSiraq: Fileto | null, tafkaq: number): number {
  let ka5ikPukaz = K6H6AEKSTERAP2SOMANI;
  for ( const knece of haknece ) {
    ka5ikPukaz = Math.max(ka5ikPukaz, knece.p6sca);
    ka5ikPukaz = Math.max(ka5ikPukaz, siitsiiKa5ik(knece, knece.p6sca, tafkaq));
  }
  if ( k2w2kSiraq ) ka5ikPukaz = Math.max(ka5ikPukaz, filetaKa5ik(k2w2kSiraq, k2w2kSiraq.ka5ikPukaz, tafkaq));
  return ka5ikPukaz;
}

function hatafkaqGap(tafkaqSaxe: number, tafkaqTlakak: number, hapu3ohk2: readonly number[]): number[] {
  const tafkaqK2pa: number[] = [ tafkaqSaxe, tafkaqTlakak ];
  for ( const hapu3ohk2Kek of hapu3ohk2 ) {
    for ( const hapu3ohk2Tlakak of [ hapu3ohk2Kek - DUOBLAPI, hapu3ohk2Kek, hapu3ohk2Kek + DUOBLAPI ] ) {
      if ( hapu3ohk2Tlakak > tafkaqSaxe + ANGULATOLERO && hapu3ohk2Tlakak < tafkaqTlakak - ANGULATOLERO ) tafkaqK2pa.push(hapu3ohk2Tlakak);
    }
  }
  tafkaqK2pa.sort(( a, b ) => a - b);
  const rez: number[] = [ tafkaqK2pa[0o0] ];
  for ( let tafkaqK2paKek = 0o1; tafkaqK2paKek < tafkaqK2pa.length; tafkaqK2paKek++ ) {
    const gapSaxe = tafkaqK2pa[tafkaqK2paKek - 0o1], gapTlakak = tafkaqK2pa[tafkaqK2paKek];
    if ( gapTlakak - gapSaxe < ANGULATOLERO ) continue;
    const tafkaqK2paK2fe = Math.max(0o1, Math.ceil(( gapTlakak - gapSaxe ) / ANGULATONA));
    for ( let k2feKek = 0o1; k2feKek <= tafkaqK2paK2fe; k2feKek++ ) rez.push(gapSaxe + ( gapTlakak - gapSaxe ) * k2feKek / tafkaqK2paK2fe);
  }
  if ( rez.length < 0o3 ) rez.push(( tafkaqSaxe + tafkaqTlakak ) / 0o2);
  return rez;
}

export function kf2Haknece(hac2w2q: readonly [ number, number ][],
  pukxea: [ number, number ] | undefined, s2sabo: number,
  p2somani: number = K6H6ADIORITAP2SOMANI): Knece[] {
  const haknece = hakneceElHac2w2q(hac2w2q, p2somani);
  if ( haknece.length ) return haknece;

  return hakneceElHanece3e(pukxea ?? [ 0o0, 0o0 ], s2sabo, p2somani);
}

// ⟨ ſɭэ ֭ſɭэ ⟅ 📃 ⟩
const HAVOP2HAC2W2Q = 0o1000;

interface Veb6kekSaknekala { saxeRaqa: number; saxeKaq: number; h6kuniRaqa: number; h6kuniKaq: number;
  h6kuniK2fe: number; p2somani: number; }

export interface Veb6kekSaknekalani {
  veb6kek: ( raqa: number, kaq: number ) => boolean;
}

export function kf2Veb6kekSaknekalani(hak6h6: readonly { pts: readonly ( readonly [ number, number ] )[];
  w: number }[], bordaKa5ik = K6H6ABORDASEFINI): Veb6kekSaknekalani {
  const hac2w2q = new Map<number, Veb6kekSaknekala[]>();
  const ca3aq = ( raqaHac2w2qKek: number, kaqHac2w2qKek: number ): number =>
    ( raqaHac2w2qKek + 0o2000 ) * 0o10000 + ( kaqHac2w2qKek + 0o2000 );
  for ( const havop2 of hak6h6 ) {
    const n2k = havop2.pts;
    const p2somani = havop2.w * 0o1/0o2 + bordaKa5ik;
    for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
      const saxeRaqa = n2k[n2kKek][0o0], saxeKaq = n2k[n2kKek][0o1];
      const tlakakRaqa = n2k[n2kKek + 0o1][0o0], tlakakKaq = n2k[n2kKek + 0o1][0o1];
      const h6kuniRaqa = tlakakRaqa - saxeRaqa, h6kuniKaq = tlakakKaq - saxeKaq;
      const h6kuniK2fe = h6kuniRaqa * h6kuniRaqa + h6kuniKaq * h6kuniKaq;
      if ( h6kuniK2fe < 0o1/0o100 ) continue;
      const veb6kekSaknekala: Veb6kekSaknekala = { saxeRaqa, saxeKaq, h6kuniRaqa, h6kuniKaq, h6kuniK2fe, p2somani };
      const raqaSaxe = Math.floor(( Math.min(saxeRaqa, tlakakRaqa) - p2somani ) / HAVOP2HAC2W2Q);
      const raqaTlakak = Math.floor(( Math.max(saxeRaqa, tlakakRaqa) + p2somani ) / HAVOP2HAC2W2Q);
      const kaqSaxe = Math.floor(( Math.min(saxeKaq, tlakakKaq) - p2somani ) / HAVOP2HAC2W2Q);
      const kaqTlakak = Math.floor(( Math.max(saxeKaq, tlakakKaq) + p2somani ) / HAVOP2HAC2W2Q);
      for ( let raqaKek = raqaSaxe; raqaKek <= raqaTlakak; raqaKek++ ) {
        for ( let kaqKek = kaqSaxe; kaqKek <= kaqTlakak; kaqKek++ ) {
          const hac2w2qCa3aq = ca3aq(raqaKek, kaqKek);
          const n2kHal6da = hac2w2q.get(hac2w2qCa3aq);
          if ( n2kHal6da ) n2kHal6da.push(veb6kekSaknekala);
          else hac2w2q.set(hac2w2qCa3aq, [ veb6kekSaknekala ]);
        }
      }
    }
  }
  return {
    veb6kek: ( raqa: number, kaq: number ): boolean => {
      const n2kHal6da = hac2w2q.get(ca3aq( Math.floor(raqa / HAVOP2HAC2W2Q),
        Math.floor(kaq / HAVOP2HAC2W2Q) ));
      if ( !n2kHal6da ) return false;
      for ( const veb6kekSaknekala of n2kHal6da ) {
        const qapahak = Math.max(0o0, Math.min(0o1,
          ( ( raqa - veb6kekSaknekala.saxeRaqa ) * veb6kekSaknekala.h6kuniRaqa
            + ( kaq - veb6kekSaknekala.saxeKaq ) * veb6kekSaknekala.h6kuniKaq ) / veb6kekSaknekala.h6kuniK2fe));
        const n2kRaqa = veb6kekSaknekala.saxeRaqa + veb6kekSaknekala.h6kuniRaqa * qapahak;
        const n2kKaq = veb6kekSaknekala.saxeKaq + veb6kekSaknekala.h6kuniKaq * qapahak;
        if ( Math.hypot(raqa - n2kRaqa, kaq - n2kKaq) <= veb6kekSaknekala.p2somani ) return true;
      }
      return false;
    },
  };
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
  const hakneceK2fe = haknece.length;
  const hateru: [ number, number ][] = [];
  const havem2: [ number, number ][][] = [];
  const hatafkaq: number[] = [];
  const rsCatsara: number[] = [];
  const reCatsara: number[] = [];
  for ( let hakneceKek = 0o0; hakneceKek < hakneceK2fe; hakneceKek++ ) {
    const tafkaqSaxe = haknece[hakneceKek].ang;
    const tafkaqTlakak = hakneceKek + 0o1 < hakneceK2fe ? haknece[hakneceKek + 0o1].ang : haknece[0o0].ang + DUOBLAPI;
    const delta = tafkaqTlakak - tafkaqSaxe;
    const k2w2kSiraq = filetoPor(haknece[hakneceKek], haknece[( hakneceKek + 0o1 ) % hakneceK2fe], delta);
    const hatafkaqGapCatsara = hatafkaqGap(tafkaqSaxe, tafkaqTlakak, hapu3ohk2);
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
    for ( let teruGapKek = 0o0; teruGapKek < teruGap.length; teruGapKek++ ) {
      if ( hakneceKek > 0o0 && teruGapKek === 0o0 ) continue;
      if ( hakneceKek + 0o1 === hakneceK2fe && teruGapKek === teruGap.length - 0o1 ) continue;
      hateru.push(teruGap[teruGapKek]);
      hatafkaq.push(siitsiiQaqun2[teruGapKek].tafkaq);
      rsCatsara.push(siitsiiQaqun2[teruGapKek].rs);
      reCatsara.push(siitsiiQaqun2[teruGapKek].re);
    }

    const sefini = siitsiiQaqun2.map(siitsiiQaqun2Kek => siitsiiQaqun2Kek.re - siitsiiQaqun2Kek.rs > ANGULATOLERO * 0o100);
    let siitsiiQaqun2Kek = 0o0;
    while ( siitsiiQaqun2Kek < siitsiiQaqun2.length ) {
      if ( !sefini[siitsiiQaqun2Kek] ) { siitsiiQaqun2Kek++; continue; }
      let tlakakani = siitsiiQaqun2Kek;
      while ( tlakakani + 0o1 < siitsiiQaqun2.length && sefini[tlakakani + 0o1] ) tlakakani++;
      const xaqadi = Math.max(0o0, siitsiiQaqun2Kek - 0o1);
      const z2hak = Math.min(siitsiiQaqun2.length - 0o1, tlakakani + 0o1);
      siitsiiQaqun2Kek = tlakakani + 0o1;
      if ( z2hak - xaqadi < 0o2 ) continue;
      const hap6sca: [ number, number ][] = [];
      const hac2h2: [ number, number ][] = [];
      for ( let hap6scaKek = xaqadi; hap6scaKek <= z2hak; hap6scaKek++ ) {
        const siitsiiKek = siitsiiQaqun2[hap6scaKek];
        hap6sca.push([ siitsiiKek.kos * siitsiiKek.re, siitsiiKek.sin * siitsiiKek.re ]);
        hac2h2.push([ siitsiiKek.kos * siitsiiKek.rs, siitsiiKek.sin * siitsiiKek.rs ]);
      }
      havem2.push([ ...hap6sca, ...hac2h2.slice(0o1, -0o1).reverse() ]);
    }
  }
  return { hateru, havem2, hatafkaq, rs: rsCatsara, re: reCatsara };
}

export function tamc2kTap2L6da(pukazSefini: number, pukazL6da: number, knece: readonly Knece[],
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number): number {
  const hac2w2q = knece.map(kneceKek => [ kneceKek.ux, kneceKek.uz ] as [ number, number ]);

  const hapukaz = tamc2kBrakHal6da(pukazSefini, pukazL6da, hac2w2q, knece.map(kneceKek => kneceKek.p2somani), l6daSukf2q)
    .filter(Number.isFinite);
  const pukazTeru = hapukaz.length ? Math.max(...hapukaz) : -Infinity;
  return Math.max(
    surGrid(k6h6TeruDeVeb6kek(pukazSefini, pukazL6da, hac2w2q, K6H6AEKSTERAP2SOMANI, l6daSukf2q).hateru
      - K6H6AKMARL6DA),
    pukazTeru );
}

export function tamc2kTap2Vem2(pukazSefini: number, pukazL6da: number, knece: readonly Knece[],
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number): Tap2Vem2 {
  const hac2w2q = knece.map(kneceKek => [ kneceKek.ux, kneceKek.uz ] as [ number, number ]);
  const hap2somani = knece.map(kneceKek => kneceKek.p2somani);
  const hal6da = tamc2kBrakHal6da(pukazSefini, pukazL6da, hac2w2q, hap2somani, l6daSukf2q)
    .map(l6da => Number.isFinite(l6da) ? l6da : NaN);
  const fallback = tamc2kTap2L6da(pukazSefini, pukazL6da, knece, l6daSukf2q);
  return kf2Tap2Vem2(hac2w2q, hap2somani, hal6da, fallback);
}

export function vepaqIntersekcajHapa12(qena: THREE.Scene,
  n2k: [ number, number ][],
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  dioritaPukek: THREE.MeshStandardMaterial,
  andezitaPukek: THREE.MeshStandardMaterial,
  hapukxe: Map<string, [ number, number ]> = new Map(),
  s2sabo: Map<string, number> = new Map(),
  hac2w2q: Map<string, [ number, number ][]> = new Map(),
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number = l6daSukf2q,
  hap2somani: Map<string, number> = new Map()
): void {
  if ( n2k.length === 0o0 ) return;

  const { teruPukek, bordaPukek } = kf2K6h6Hapukek(dioritaPukek, andezitaPukek, -0o4, -0o4, -0o3, -0o3);
  const habakaweKatoma = kf2QoxaK6h6();
  for ( const [ pukazSefini, pukazL6da ] of n2k ) {
    const ca3aq = pukazSefini + "," + pukazL6da;
    const knece = kf2Haknece(hac2w2q.get(ca3aq) ?? [], hapukxe.get(ca3aq),
      s2sabo.get(ca3aq) ?? 0o0, hap2somani.get(ca3aq) ?? K6H6ADIORITAP2SOMANI);

    const reg = tamc2kHavem2.get(ca3aq);
    const tap2L6da = reg ? reg.l6da
      : surGrid(tamc2kTap2Vem2(pukazSefini, pukazL6da, knece, l6daSukf2q).l6da);
    const hapoligono = kf2Tap2Qoxa(knece);
    const vem2 = hapoligono.hateru.length;
    if ( vem2 < 0o3 ) continue;
    const eksterajHaxekuxa: [ number, number ][] = hapoligono.hatafkaq.map((tafkaq, k) =>
      [ Math.cos(tafkaq) * hapoligono.re[k], Math.sin(tafkaq) * hapoligono.re[k] ]);

    // ⟨ ſןɔ˞ᴜƴ ʌ ſɭэ ֭ſɭэ 📃 ⟩
    const hakozu = eksterajHaxekuxa.map(( haxekuxaKek, k ) => {
      const tsiike = eksterajHaxekuxa[( k + 0o1 ) % vem2];
      return [ 0o0, 0o1, 0o2, 0o3 ].map(kek => mut6qSukf2q(pukazSefini + haxekuxaKek[0o0] + ( tsiike[0o0] - haxekuxaKek[0o0] ) * kek / 0o4,
        pukazL6da + haxekuxaKek[0o1] + ( tsiike[0o1] - haxekuxaKek[0o1] ) * kek / 0o4)).filter(Number.isFinite);
    });
    const kozuPsaz = Math.min(...hakozu.flat());
    const psaz = hakozu.map(( kozu, k ) => {
      const kozuKek = Math.min(...kozu, ...hakozu[( k + vem2 - 0o1 ) % vem2]);
      return Math.min(tap2L6da - ANGULATSALETSALIRO, ( Number.isFinite(kozuKek) ? kozuKek : kozuPsaz ) - PSAZSALIRO);
    });
    const sost2Psaz = Math.min(tap2L6da - ANGULATSALETSALIRO, ...psaz);

    const hakekaf2: number[] = [ 0o0 ];
    for ( let vem2Kek = 0o1; vem2Kek < vem2; vem2Kek++ )
      hakekaf2.push(hakekaf2[vem2Kek - 0o1] + Math.max(0o0,
        hapoligono.hatafkaq[vem2Kek] - hapoligono.hatafkaq[vem2Kek - 0o1]) * hapoligono.re[vem2Kek]);
    const tutaArko = hakekaf2[vem2 - 0o1] + Math.max(0o0,
      hapoligono.hatafkaq[0o0] + DUOBLAPI - hapoligono.hatafkaq[vem2 - 0o1]) * hapoligono.re[0o0];

    type TriN2k = [ number, number, number ];
    type UV = [ number, number ];
    const teruHaxekuxa: number[] = [], teruUV: number[] = [];
    const bordajHaxekuxa: number[] = [], bordajUV: number[] = [];
    const tri = ( haxekuxa: number[], uv: number[], p3Saxe: TriN2k, p3Sost2: TriN2k, p3Tlakak: TriN2k,
      ua: UV, ub: UV, uc: UV ): void => {
      haxekuxa.push(p3Saxe[0o0], p3Saxe[0o1], p3Saxe[0o2], p3Sost2[0o0], p3Sost2[0o1], p3Sost2[0o2], p3Tlakak[0o0], p3Tlakak[0o1], p3Tlakak[0o2]);
      uv.push(ua[0o0], ua[0o1], ub[0o0], ub[0o1], uc[0o0], uc[0o1]);
    };
    const b6vakanta = ( triN2kVop2: TriN2k ): UV => [ triN2kVop2[0o0], triN2kVop2[0o2] ];
    const flanka = ( triN2kVop2: TriN2k, kekaf2: number ): UV => [ kekaf2, triN2kVop2[0o1] ];
    const n2k = ( hatafkaqKek: number, ka5ik: number, hal6da: number ): TriN2k =>
      [ pukazSefini + Math.cos(hapoligono.hatafkaq[hatafkaqKek]) * ka5ik, hal6da, pukazL6da + Math.sin(hapoligono.hatafkaq[hatafkaqKek]) * ka5ik ];
    const sost2Teru: TriN2k = [ pukazSefini, tap2L6da, pukazL6da ];
    const sost2Kozunu: TriN2k = [ pukazSefini, sost2Psaz, pukazL6da ];
    for ( let vem2Kek = 0o0; vem2Kek < vem2; vem2Kek++ ) {
      const vem2Tlakak = ( vem2Kek + 0o1 ) % vem2;
      const arko2 = vem2Tlakak === 0o0 ? tutaArko : hakekaf2[vem2Tlakak];
      const ena = n2k(vem2Kek, hapoligono.rs[vem2Kek], tap2L6da);
      const ena2 = n2k(vem2Tlakak, hapoligono.rs[vem2Tlakak], tap2L6da);
      const p6sca = n2k(vem2Kek, hapoligono.re[vem2Kek], tap2L6da);
      const ekstera2 = n2k(vem2Tlakak, hapoligono.re[vem2Tlakak], tap2L6da);
      const enaUv = b6vakanta(ena), ena2Uv = b6vakanta(ena2),
        eksteraUv = b6vakanta(p6sca), ekstera2Uv = b6vakanta(ekstera2);

      tri(teruHaxekuxa, teruUV, sost2Teru, ena2, ena,
        b6vakanta(sost2Teru), ena2Uv, enaUv);

      tri(bordajHaxekuxa, bordajUV, ena, ena2, ekstera2, enaUv, ena2Uv, ekstera2Uv);
      tri(bordajHaxekuxa, bordajUV, ena, ekstera2, p6sca, enaUv, ekstera2Uv, eksteraUv);

      const kozui = n2k(vem2Kek, hapoligono.re[vem2Kek], psaz[vem2Kek]);
      const kozunu2 = n2k(vem2Tlakak, hapoligono.re[vem2Tlakak], psaz[vem2Tlakak]);
      const ua = flanka(kozui, hakekaf2[vem2Kek]), ue = flanka(p6sca, hakekaf2[vem2Kek]),
        ue2 = flanka(ekstera2, arko2), ub2 = flanka(kozunu2, arko2);
      tri(bordajHaxekuxa, bordajUV, kozui, p6sca, ekstera2, ua, ue, ue2);
      tri(bordajHaxekuxa, bordajUV, kozui, ekstera2, kozunu2, ua, ue2, ub2);

      tri(bordajHaxekuxa, bordajUV, sost2Kozunu, kozui, kozunu2,
        b6vakanta(sost2Kozunu), b6vakanta(kozui), b6vakanta(kozunu2));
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
