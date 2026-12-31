// ≺⧼ ʃᴜ j͐ʃɹ j͑ʃᴜꞇ ʌ j͑ʃƽɔ ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { CAK2P2KUFU3OHENI, SOST2PAL6 } from "../tahaq/scena/cak2p2.js";
import { tikKozuL6da } from "./l6da-qoxa.js";

const SKEK2VEK2FE = CAK2P2KUFU3OHENI || SOST2PAL6 ? 0o4000 : 0o10000;
const SKEK2KEK = CAK2P2KUFU3OHENI || SOST2PAL6 ? 0o4 : 0o2;
const SKEK2KEKVEK2FE = SKEK2VEK2FE * SKEK2KEK;
const SKEK2H6KUNI = 0o377, SKEK2VEPAT6 = 0o14, SKEK2TAPU = 0o21;
export const SKEK2SAXE = SKEK2VEPAT6 / SKEK2H6KUNI;
const SKEK2L6DA = 0o60, SKEK2KOZU = 0o4;
const SKEK2HAGA = 0o1/0o4;
const KOTOVEK2FE = 0o1000, KOTOVEPAT6 = 0o40;

let hah6kuni: Uint8Array | null = null;
let hakek: Uint16Array | null = null;
let hakoto: Float32Array | null = null;
let hal6da: Float32Array | null = null;
let pal6 = 0o1;
let kuG2sai = false;

export const skek2Unihaqoxa = {
  h6kuni: { value: kf2Skek2Cac2sex(new Uint8Array([ SKEK2H6KUNI ]), 0o1) },
  raqa: { value: new THREE.Vector4(0o0, 0o0, 0o1, 0o10000) },
};

function kf2Skek2Cac2sex( vop2: Uint8Array, vek2fe: number ): THREE.DataTexture {
  const cac2sex = new THREE.DataTexture(vop2, vek2fe, vek2fe, THREE.RedFormat);
  cac2sex.minFilter = THREE.LinearFilter;
  cac2sex.magFilter = THREE.LinearFilter;
  cac2sex.needsUpdate = true;
  return cac2sex;
}

export function saxeSkek2Raqa(): void {
  hah6kuni = new Uint8Array(SKEK2VEK2FE * SKEK2VEK2FE).fill(SKEK2H6KUNI);
  hakek = new Uint16Array(SKEK2VEK2FE * SKEK2VEK2FE);
  pal6 = SKULPTA * SKULPTAPASO / SKEK2KEKVEK2FE;
  hakoto = kf2Hakoto();
  hal6da = new Float32Array(SKEK2VEK2FE * SKEK2VEK2FE).fill(NaN);
}

// ⟨ j͐ʃэ ɭ(ᴜ ʌ ſɭɜ ſɭ,w 📃 ⟩
function kf2Hakoto(): Float32Array {
  const kotoPal6 = SKULPTA * SKULPTAPASO / KOTOVEK2FE, [ raqaSaxe, kaqSaxe ] = SKULPTAORIGINO;
  const kotoL6da = new Float32Array(KOTOVEK2FE * KOTOVEK2FE);
  for ( let kek = 0o0; kek < kotoL6da.length; kek++ ) kotoL6da[kek] = tikKozuL6da(raqaSaxe + ( kek % KOTOVEK2FE + 0o1/0o2 ) * kotoPal6, kaqSaxe + ( Math.floor(kek / KOTOVEK2FE) + 0o1/0o2 ) * kotoPal6);
  const kotoKek = new Float32Array(kotoL6da.length);
  for ( let kek = 0o0; kek < kotoL6da.length; kek++ ) {
    let koto = -Infinity;
    for ( let siraqKaq = -KOTOVEK2FE; siraqKaq <= KOTOVEK2FE; siraqKaq += KOTOVEK2FE ) {
      for ( let siraq = -0o1; siraq <= 0o1; siraq++ ) koto = Math.max(koto, kotoL6da[kek + siraqKaq + siraq] ?? -Infinity);
    }
    kotoKek[kek] = koto + KOTOVEPAT6 + SKEK2L6DA;
  }
  return kotoKek;
}

function tikKoto( raqa: number, kaq: number ): number {
  const kotoPal6 = SKULPTA * SKULPTAPASO / KOTOVEK2FE;
  const sefini = Math.floor(( raqa - SKULPTAORIGINO[0o0] ) / kotoPal6), kaqKek = Math.floor(( kaq - SKULPTAORIGINO[0o1] ) / kotoPal6);
  return sefini < 0o0 || kaqKek < 0o0 || sefini >= KOTOVEK2FE || kaqKek >= KOTOVEK2FE ? -Infinity : hakoto![kaqKek * KOTOVEK2FE + sefini];
}

function tlunakN2k( raqa: number, kaq: number, l6daKozunu: number, l6daKoto: number ): void {
  const sefini = Math.floor(( raqa - SKULPTAORIGINO[0o0] ) / pal6), kaqKek = Math.floor(( kaq - SKULPTAORIGINO[0o1] ) / pal6);
  if ( sefini < 0o0 || kaqKek < 0o0 || sefini >= SKEK2KEKVEK2FE || kaqKek >= SKEK2KEKVEK2FE ) return;
  const c2ta = Math.floor(kaqKek / SKEK2KEK) * SKEK2VEK2FE + Math.floor(sefini / SKEK2KEK);
  const kek = 0o1 << ( kaqKek % SKEK2KEK * SKEK2KEK + sefini % SKEK2KEK );
  if ( ( hakek![c2ta] & kek ) !== 0o0 ) return;
  if ( Number.isNaN(hal6da![c2ta]) ) hal6da![c2ta] = tikKozuL6da(raqa, kaq);
  if ( l6daKozunu > hal6da![c2ta] + SKEK2L6DA + KOTOVEPAT6 || l6daKoto < hal6da![c2ta] - SKEK2KOZU - KOTOVEPAT6 ) return;
  const l6da = tikKozuL6da(raqa, kaq);
  if ( l6daKozunu > l6da + SKEK2L6DA || l6daKoto < l6da - SKEK2KOZU ) return;
  hakek![c2ta] |= kek;
  kuG2sai = true;
}

function tlunakX2pa( n2k: Float32Array, kozunuKek: number, kotoKek: number, tapu: boolean, l6daKozunu: number, l6daKoto: number ): void {
  const raqa = n2k[kozunuKek], l6da = n2k[kozunuKek + 0o1], kaq = n2k[kozunuKek + 0o2];
  const raqaH6kuni = n2k[kotoKek] - raqa, l6daH6kuni = n2k[kotoKek + 0o1] - l6da, kaqH6kuni = n2k[kotoKek + 0o2] - kaq;
  const vek2fe = Math.max(0o1, Math.ceil(Math.max(Math.abs(raqaH6kuni), Math.abs(kaqH6kuni)) / pal6));
  for ( let kek = 0o0; kek <= vek2fe; kek++ ) {
    const vem2 = kek / vek2fe, l6daKek = l6da + l6daH6kuni * vem2;
    tlunakN2k(raqa + raqaH6kuni * vem2, kaq + kaqH6kuni * vem2, tapu ? l6daKozunu : l6daKek, tapu ? l6daKoto : l6daKek);
  }
}

function tlunakQotawa( n2k: Float32Array, saxe: number, sost2: number, koto: number ): void {
  const saxeRaqa = n2k[saxe], saxeL6da = n2k[saxe + 0o1], saxeKaq = n2k[saxe + 0o2];
  const sost2Raqa = n2k[sost2], sost2L6da = n2k[sost2 + 0o1], sost2Kaq = n2k[sost2 + 0o2];
  const kotoRaqa = n2k[koto], kotoL6da = n2k[koto + 0o1], kotoKaq = n2k[koto + 0o2];
  const raqaKozunu = Math.min(saxeRaqa, sost2Raqa, kotoRaqa), raqaKoto = Math.max(saxeRaqa, sost2Raqa, kotoRaqa);
  const kaqKozunu = Math.min(saxeKaq, sost2Kaq, kotoKaq), kaqKoto = Math.max(saxeKaq, sost2Kaq, kotoKaq);
  const l6daKozunu = Math.min(saxeL6da, sost2L6da, kotoL6da), l6daKoto = Math.max(saxeL6da, sost2L6da, kotoL6da);
  const raqaSefini = raqaKoto - raqaKozunu, kaqSefini = kaqKoto - kaqKozunu;
  if ( raqaSefini < pal6 && kaqSefini < pal6 ) {
    tlunakN2k(( raqaKozunu + raqaKoto ) / 0o2, ( kaqKozunu + kaqKoto ) / 0o2, l6daKozunu, l6daKoto);
    return;
  }
  const qotawa = ( sost2Raqa - saxeRaqa ) * ( kotoKaq - saxeKaq ) - ( kotoRaqa - saxeRaqa ) * ( sost2Kaq - saxeKaq );
  const tapu = Math.abs(qotawa) < SKEK2HAGA * ( l6daKoto - l6daKozunu ) * Math.hypot(raqaSefini, kaqSefini);
  tlunakX2pa(n2k, saxe, sost2, tapu, l6daKozunu, l6daKoto);
  tlunakX2pa(n2k, sost2, koto, tapu, l6daKozunu, l6daKoto);
  tlunakX2pa(n2k, koto, saxe, tapu, l6daKozunu, l6daKoto);
  if ( tapu || Math.abs(qotawa) < pal6 * pal6 ) return;
  const raqaSaxe = SKULPTAORIGINO[0o0], kaqSaxe = SKULPTAORIGINO[0o1];
  const sefiniKozunu = Math.floor(( raqaKozunu - raqaSaxe ) / pal6), sefiniKoto = Math.floor(( raqaKoto - raqaSaxe ) / pal6);
  const jufuKoto = Math.floor(( kaqKoto - kaqSaxe ) / pal6);
  for ( let jufu = Math.floor(( kaqKozunu - kaqSaxe ) / pal6); jufu <= jufuKoto; jufu++ ) {
    const kaq = kaqSaxe + ( jufu + 0o1/0o2 ) * pal6;
    for ( let sefini = sefiniKozunu; sefini <= sefiniKoto; sefini++ ) {
      const raqa = raqaSaxe + ( sefini + 0o1/0o2 ) * pal6;
      const sost2Vem2 = ( ( raqa - saxeRaqa ) * ( kotoKaq - saxeKaq ) - ( kotoRaqa - saxeRaqa ) * ( kaq - saxeKaq ) ) / qotawa;
      const kotoVem2 = ( ( sost2Raqa - saxeRaqa ) * ( kaq - saxeKaq ) - ( raqa - saxeRaqa ) * ( sost2Kaq - saxeKaq ) ) / qotawa;
      if ( sost2Vem2 < 0o0 || kotoVem2 < 0o0 || sost2Vem2 + kotoVem2 > 0o1 ) continue;
      const l6da = saxeL6da + ( sost2L6da - saxeL6da ) * sost2Vem2 + ( kotoL6da - saxeL6da ) * kotoVem2;
      tlunakN2k(raqa, kaq, l6da, l6da);
    }
  }
}

const raqaQoxa = new THREE.Matrix4(), kekQoxa = new THREE.Matrix4();
const c2qN2k = new THREE.Sphere();
let tikHan2k = new Float32Array(0o0);

function tlunakCakamaha( cakamaha: THREE.Mesh ): void {
  const { geometry } = cakamaha, haxekuxa = geometry.getAttribute("position");
  if ( !haxekuxa || haxekuxa.count < 0o3 ) return;
  if ( !geometry.boundingSphere ) geometry.computeBoundingSphere();
  const vecax2lani = geometry.getIndex(), vek2fe = vecax2lani ? vecax2lani.count : haxekuxa.count;
  if ( tikHan2k.length < haxekuxa.count * 0o3 ) tikHan2k = new Float32Array(haxekuxa.count * 0o3);
  const hatVek2fe = cakamaha instanceof THREE.InstancedMesh ? cakamaha.count : 0o1;
  for ( let tom6K2fe = 0o0; tom6K2fe < hatVek2fe; tom6K2fe++ ) {
    raqaQoxa.copy(cakamaha.matrixWorld);
    if ( cakamaha instanceof THREE.InstancedMesh ) {
      cakamaha.getMatrixAt(tom6K2fe, kekQoxa);
      raqaQoxa.multiply(kekQoxa);
    }
    c2qN2k.copy(geometry.boundingSphere!).applyMatrix4(raqaQoxa);
    const { center, radius } = c2qN2k;
    if ( radius < KOTOVEPAT6 && center.y - radius > tikKoto(center.x, center.z) ) continue;
    if ( radius < pal6 ) {
      tlunakN2k(center.x, center.z, center.y - radius, center.y + radius);
      continue;
    }
    const vop2 = raqaQoxa.elements;
    for ( let n2kK2fe = 0o0; n2kK2fe < haxekuxa.count; n2kK2fe++ ) {
      const raqa = haxekuxa.getX(n2kK2fe), l6da = haxekuxa.getY(n2kK2fe), kaq = haxekuxa.getZ(n2kK2fe), kek = n2kK2fe * 0o3;
      tikHan2k[kek] = vop2[0o0] * raqa + vop2[0o4] * l6da + vop2[0o10] * kaq + vop2[0o14];
      tikHan2k[kek + 0o1] = vop2[0o1] * raqa + vop2[0o5] * l6da + vop2[0o11] * kaq + vop2[0o15];
      tikHan2k[kek + 0o2] = vop2[0o2] * raqa + vop2[0o6] * l6da + vop2[0o12] * kaq + vop2[0o16];
    }
    for ( let kek = 0o0; kek + 0o2 < vek2fe; kek += 0o3 ) {
      const saxe = ( vecax2lani ? vecax2lani.getX(kek) : kek ) * 0o3, sost2 = ( vecax2lani ? vecax2lani.getX(kek + 0o1) : kek + 0o1 ) * 0o3;
      const koto = ( vecax2lani ? vecax2lani.getX(kek + 0o2) : kek + 0o2 ) * 0o3;
      if ( Math.min(tikHan2k[saxe + 0o1], tikHan2k[sost2 + 0o1], tikHan2k[koto + 0o1]) > tikKoto(tikHan2k[saxe], tikHan2k[saxe + 0o2]) ) continue;
      tlunakQotawa(tikHan2k, saxe, sost2, koto);
    }
  }
}

export function tlunakSkek2Raqa( hatoxemani: readonly THREE.Object3D[] ): void {
  if ( !hah6kuni ) saxeSkek2Raqa();
  for ( const hate of hatoxemani ) {
    hate.updateWorldMatrix(true, true);
    hate.traverseVisible(kek => { if ( kek instanceof THREE.Mesh ) tlunakCakamaha(kek); });
  }
}

export function k2reiSkek2Raqa(): void {
  if ( !hah6kuni || !hakek || !kuG2sai ) return;
  kuG2sai = false;
  const vop2 = hah6kuni, koto = SKEK2VEK2FE - 0o1;
  for ( let c2ta = 0o0; c2ta < vop2.length; c2ta++ ) {
    let kek = hakek[c2ta], vek2fe = 0o0;
    if ( kek === 0o0 ) continue;
    for ( ; kek !== 0o0; kek &= kek - 0o1 ) vek2fe++;
    vop2[c2ta] = Math.min(vop2[c2ta], Math.round(SKEK2VEPAT6 * ( 0o3/0o2 - vek2fe / ( SKEK2KEK * SKEK2KEK ) )));
  }
  for ( const c2w2q of [ 0o1, -0o1 ] ) {
    const kaqK6ne = -c2w2q * SKEK2VEK2FE;
    for ( let kaq = 0o1; kaq < koto; kaq++ ) {
      let c2ta = ( c2w2q > 0o0 ? kaq : koto - kaq ) * SKEK2VEK2FE + ( c2w2q > 0o0 ? 0o1 : koto - 0o1 );
      for ( let sefini = 0o1; sefini < koto; sefini++, c2ta += c2w2q ) {
        vop2[c2ta] = Math.min(vop2[c2ta], vop2[c2ta - c2w2q] + SKEK2VEPAT6, vop2[c2ta + kaqK6ne] + SKEK2VEPAT6,
          vop2[c2ta + kaqK6ne - 0o1] + SKEK2TAPU, vop2[c2ta + kaqK6ne + 0o1] + SKEK2TAPU);
      }
    }
  }
  skek2Unihaqoxa.h6kuni.value.dispose();
  skek2Unihaqoxa.h6kuni.value = kf2Skek2Cac2sex(vop2, SKEK2VEK2FE);
  const c2taPal6 = pal6 * SKEK2KEK;
  skek2Unihaqoxa.raqa.value.set(SKULPTAORIGINO[0o0], SKULPTAORIGINO[0o1], 0o1 / ( c2taPal6 * SKEK2VEK2FE ), c2taPal6 / SKEK2SAXE);
}

export function tikSkek2H6kuni( raqa: number, kaq: number ): number {
  if ( !hah6kuni ) return Infinity;
  const c2taPal6 = pal6 * SKEK2KEK;
  const sefini = Math.floor(( raqa - SKULPTAORIGINO[0o0] ) / c2taPal6), kaqKek = Math.floor(( kaq - SKULPTAORIGINO[0o1] ) / c2taPal6);
  if ( sefini < 0o0 || kaqKek < 0o0 || sefini >= SKEK2VEK2FE || kaqKek >= SKEK2VEK2FE ) return Infinity;
  return ( hah6kuni[kaqKek * SKEK2VEK2FE + sefini] / SKEK2VEPAT6 - 0o1 ) * c2taPal6;
}
