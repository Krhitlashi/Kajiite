// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠw ɭʃэȝ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { SKULPTAAKVANIVELO } from "../../kanta/mut6q-havop2/kxe.js";
import { xaha } from "../../kanta/k2fe/fkabe.js";
import { veb6qaiWeh2Skek, hunanuWeh2 } from "./haweh2.js";

function xetoh2Qox2n2k(xi: number, zi: number): number {
  let k2w2kKek = ( xi * 0x28f0f0 + zi * 0x28d8e8 ) | 0o0;
  k2w2kKek = ( k2w2kKek ^ ( k2w2kKek >>> 0o15 ) ) * 0x48a028;
  return ( ( k2w2kKek ^ ( k2w2kKek >>> 0o20 ) ) >>> 0o0 ) / 0o40000000000;
}

export function k2w2k(pukazSefini: number, pukazL6da: number): number {
  const ix = Math.floor(pukazSefini), iz = Math.floor(pukazL6da);
  const fx = pukazSefini - ix, fz = pukazL6da - iz;
  const k2w2kSaxe = xetoh2Qox2n2k(ix, iz), k2w2kK2fe = xetoh2Qox2n2k(ix + 0o1, iz);
  const k2w2kSost2 = xetoh2Qox2n2k(ix, iz + 0o1), k2w2kTlakak = xetoh2Qox2n2k(ix + 0o1, iz + 0o1);
  const fxXaha = xaha(fx);
  const fzXaha = xaha(fz);
  return k2w2kSaxe + ( k2w2kK2fe - k2w2kSaxe ) * fxXaha + ( k2w2kSost2 - k2w2kSaxe ) * fzXaha + ( k2w2kSaxe - k2w2kK2fe - k2w2kSost2 + k2w2kTlakak ) * fxXaha * fzXaha;
}

export function hagek2fhagasai(has2nasce: number): Uint32Array {
  const havecax2lani = new Uint32Array(has2nasce * has2nasce * 0o6);
  let havecax2laniKek = 0o0;
  const sx = has2nasce + 0o1;
  for ( let has2nasceL6daKek = 0o0; has2nasceL6daKek < has2nasce; has2nasceL6daKek++ ) {
    for ( let has2nasceSefiniKek = 0o0; has2nasceSefiniKek < has2nasce; has2nasceSefiniKek++ ) {
      const havecax2lSaxe = has2nasceL6daKek * sx + has2nasceSefiniKek, havecax2lK2fe = havecax2lSaxe + 0o1, havecax2lSost2 = havecax2lSaxe + sx, havecax2lTlakak = havecax2lSost2 + 0o1;
      if ( ( has2nasceSefiniKek + has2nasceL6daKek ) % 0o2 === 0o0 ) {
        havecax2lani[havecax2laniKek++] = havecax2lSaxe; havecax2lani[havecax2laniKek++] = havecax2lSost2; havecax2lani[havecax2laniKek++] = havecax2lTlakak;
        havecax2lani[havecax2laniKek++] = havecax2lSaxe; havecax2lani[havecax2laniKek++] = havecax2lTlakak; havecax2lani[havecax2laniKek++] = havecax2lK2fe;
      } else {
        havecax2lani[havecax2laniKek++] = havecax2lSaxe; havecax2lani[havecax2laniKek++] = havecax2lSost2; havecax2lani[havecax2laniKek++] = havecax2lK2fe;
        havecax2lani[havecax2laniKek++] = havecax2lSost2; havecax2lani[havecax2laniKek++] = havecax2lTlakak; havecax2lani[havecax2laniKek++] = havecax2lK2fe;
      }
    }
  }
  return havecax2lani;
}

export interface T6limaHaweh2 {
  fe1afSaxe: THREE.Color;
  fe1afTlakak: THREE.Color;
  nex2caFe1af: THREE.Color;
  t6keq: THREE.Color;
  t6keqHunanu: THREE.Color;
  jufu: THREE.Color;
  tlutsu: THREE.Color;
  qacacu: THREE.Color;
  tlutsubaz2: THREE.Color;
  c23u: THREE.Color;

  fas: THREE.Color;
  camutsa: THREE.Color;
  xana: THREE.Color;
  kzi3a: THREE.Color;

  k6h6T6lima: THREE.Color;
  k6h6K6k: THREE.Color;
  k6h6T6keq: THREE.Color;
  k6h6Kozunu: THREE.Color;
}

export const T6LIMAHAWEH2: T6limaHaweh2 = {
  // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
  fe1afSaxe: new THREE.Color(0x487868),
  fe1afTlakak: new THREE.Color(0x588878),
  nex2caFe1af: new THREE.Color(0x588878),
  t6keq: new THREE.Color(0x887868),

  t6keqHunanu: new THREE.Color(hunanuWeh2(0x887868, 0o2)),
  jufu: new THREE.Color(0x203848),
  tlutsu: new THREE.Color(0x487868),
  qacacu: new THREE.Color(0x588878),
  tlutsubaz2: new THREE.Color(0x488088),
  c23u: new THREE.Color(0x589098),
  fas: new THREE.Color(0x988878),
  camutsa: new THREE.Color(0x385860),
  xana: new THREE.Color(0xd8e0e0),
  kzi3a: new THREE.Color(0xa8b8c0),
  k6h6T6lima: new THREE.Color(0x504040),
  k6h6K6k: new THREE.Color(0x605050),
  k6h6T6keq: new THREE.Color(0x706060),
  k6h6Kozunu: new THREE.Color(0x403030),
};

const TSASAVEM2 = SKULPTAAKVANIVELO;

function hunanuKkaxte(haga: number): number {
  return Math.max(0o0, Math.min(0o1, ( haga - 0o1/0o10 ) / ( 0o6/0o10 )));
}

function qacepu01(vem2Kek: number): number {
  return vem2Kek < 0o0 ? 0o0 : vem2Kek > 0o1 ? 0o1 : vem2Kek;
}

export const FE1AFKEKHAWEH2: readonly THREE.Color[] = [
  new THREE.Color(0x487868),
  new THREE.Color(0x588878),
  new THREE.Color(0x689888),
  new THREE.Color(0x78a888),
  new THREE.Color(0x88b090),
  new THREE.Color(0x98b888),
  new THREE.Color(0xa8c088),
  new THREE.Color(0xb8c080),
  new THREE.Color(0xc8c878),
];

export const NEX2CAFE1AFKEK = new THREE.Color(0xd8c870);

function fe1afKekVecax2l(sakxo: () => number): number {
  return Math.min(FE1AFKEKHAWEH2.length - 0o1,
    Math.floor(sakxo() * FE1AFKEKHAWEH2.length));
}

export function fe1afKekWeh2(natakatomasai: THREE.Color, sakxo: () => number): THREE.Color {
  const xaqadi = FE1AFKEKHAWEH2[fe1afKekVecax2l(sakxo)];
  const p2sadi = FE1AFKEKHAWEH2[fe1afKekVecax2l(sakxo)];
  natakatomasai.copy(xaqadi).lerp(p2sadi, sakxo() * 0o3/0o10);

  natakatomasai.multiplyScalar(0o1 - 0o1/0o20 + sakxo() * 0o3/0o20);

  return veb6qaiWeh2Skek(natakatomasai);
}

export function nex2caFe1afKekWeh2(natakatomasai: THREE.Color, sakxo: () => number): THREE.Color {
  natakatomasai.copy(NEX2CAFE1AFKEK);
  natakatomasai.multiplyScalar(0o1 - 0o1/0o20 + sakxo() * 0o3/0o20);
  return veb6qaiWeh2Skek(natakatomasai);
}

export function mut6qK6h6Weh2En(natakatomasai: THREE.Color, hal6daKek: number, sozaHal6da: number): THREE.Color {
  const haweh2 = T6LIMAHAWEH2;
  const prof = Math.max(0o0, sozaHal6da - hal6daKek);
  const x6mi = ( k2w2k(prof / 0o6, 0o5) - 0o5/0o10 ) * 0o2/0o10
    + ( k2w2k(prof / 0o20, 0o25) - 0o5/0o10 ) * 0o3/0o10;
  const profVem2 = prof + x6mi;
  natakatomasai.copy(haweh2.k6h6T6lima);
  natakatomasai.lerp(haweh2.k6h6K6k, Math.max(0o0, Math.min(0o1, ( profVem2 - 0o2 ) / 0o3)));
  natakatomasai.lerp(haweh2.k6h6T6keq, Math.max(0o0, Math.min(0o1, ( profVem2 - 0o6 ) / 0o6)));
  natakatomasai.lerp(haweh2.k6h6Kozunu, Math.max(0o0, Math.min(0o1, ( profVem2 - 0o16 ) / 0o14)));
  return natakatomasai;
}

export function mut6qWeh2(natakatomasai: THREE.Color, h: number, pukazSefini: number, pukazL6da: number,
  haga: number, vem2Fn?: ( pukazSefini: number, pukazL6da: number ) => number, fasVem2 = 0o3/0o4 ): THREE.Color {

  const haweh2 = T6LIMAHAWEH2;

  const xet7 = 0o2 * k2w2k(pukazSefini / 0o100, pukazL6da / 0o100) - 0o1;
  const tsasaKek = 0o1/0o2 + ( 0o1/0o4 ) * xet7;

  let weh2Xaqadi = haweh2.fe1afSaxe.r, weh2Sost2 = haweh2.fe1afSaxe.g, weh2Tlakak = haweh2.fe1afSaxe.b;
  let vem2Kek = qacepu01(tsasaKek);
  weh2Xaqadi += ( haweh2.fe1afTlakak.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.fe1afTlakak.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.fe1afTlakak.b - weh2Tlakak ) * vem2Kek;

  vem2Kek = qacepu01(( h - 0o10 ) / 0o26) * 0o1/0o2;
  weh2Xaqadi += ( haweh2.nex2caFe1af.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.nex2caFe1af.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.nex2caFe1af.b - weh2Tlakak ) * vem2Kek;

  const hunanu = hunanuKkaxte(haga);
  vem2Kek = hunanu * 0o1/0o4;
  weh2Xaqadi += ( haweh2.t6keqHunanu.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.t6keqHunanu.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.t6keqHunanu.b - weh2Tlakak ) * vem2Kek;

  vem2Kek = Math.max(
    qacepu01(( haga - 0o1/0o2 ) / ( 0o1/0o4 )),
    qacepu01(( h - 0o26 ) / 0o24) * 0o3/0o4 );
  weh2Xaqadi += ( haweh2.t6keq.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.t6keq.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.t6keq.b - weh2Tlakak ) * vem2Kek;

  const h6kuniVem2 = qacepu01(( h - 0o44 ) / 0o14);
  if ( h6kuniVem2 > 0o0 ) {
    vem2Kek = h6kuniVem2 * ( 0o1 - qacepu01(( haga - 0o3/0o4 ) / ( 0o1/0o2 )));
    weh2Xaqadi += ( haweh2.xana.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.xana.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.xana.b - weh2Tlakak ) * vem2Kek;

    vem2Kek = h6kuniVem2 * hunanu * 0o1/0o4;
    weh2Xaqadi += ( haweh2.kzi3a.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.kzi3a.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.kzi3a.b - weh2Tlakak ) * vem2Kek;
  }

  const pukazXetoh2 = ( k2w2k(pukazSefini / 0o20, pukazL6da / 0o20) - 0o1/0o2 ) * 0o1/0o4;
  const teru = h - ( vem2Fn ? vem2Fn(pukazSefini, pukazL6da) : TSASAVEM2 );

  const qun2 = 0o1 - qacepu01(( haga - 0o1/0o4 ) / ( 0o1/0o2 ));
  if ( teru > 0o0 ) {

    const fasKek = qacepu01(( 0o10/0o10 - teru + pukazXetoh2 ) / ( 0o10/0o10 )) * qun2;
    vem2Kek = fasKek * fasVem2;
    weh2Xaqadi += ( haweh2.fas.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.fas.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.fas.b - weh2Tlakak ) * vem2Kek;

    vem2Kek = qacepu01(( 0o1/0o2 - teru + pukazXetoh2 ) / ( 0o1/0o2 )) * 0o1/0o4 * qun2;
    weh2Xaqadi += ( haweh2.qacacu.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.qacacu.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.qacacu.b - weh2Tlakak ) * vem2Kek;
    vem2Kek = qacepu01(( 0o3/0o2 - teru + pukazXetoh2 ) / ( 0o3/0o2 )) * 0o1/0o4;
    weh2Xaqadi += ( haweh2.tlutsu.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.tlutsu.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.tlutsu.b - weh2Tlakak ) * vem2Kek;
  } else {

    const prof = Math.max(0o0, -teru + pukazXetoh2);
    const hagaPukaz = qacepu01(( 0o1 - haga ) / ( 0o3/0o2 ));

    vem2Kek = qacepu01(( 0o1/0o2 - prof ) / ( 0o1/0o2 )) * 0o1/0o2;
    weh2Xaqadi += ( haweh2.fas.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.fas.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.fas.b - weh2Tlakak ) * vem2Kek;
    vem2Kek = Math.min(0o1, prof) * ( 0o1 - hagaPukaz ) * 0o1/0o2;
    weh2Xaqadi += ( haweh2.camutsa.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.camutsa.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.camutsa.b - weh2Tlakak ) * vem2Kek;
    const profPukaz = qacepu01(prof / ( 0o3/0o2 )) * hagaPukaz;
    weh2Xaqadi += ( haweh2.tlutsubaz2.r - weh2Xaqadi ) * profPukaz; weh2Sost2 += ( haweh2.tlutsubaz2.g - weh2Sost2 ) * profPukaz; weh2Tlakak += ( haweh2.tlutsubaz2.b - weh2Tlakak ) * profPukaz;
    vem2Kek = qacepu01(( prof - 0o1 ) / ( 0o2 )) * hagaPukaz;
    weh2Xaqadi += ( haweh2.camutsa.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.camutsa.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.camutsa.b - weh2Tlakak ) * vem2Kek;
    vem2Kek = qacepu01(( prof - 0o3 ) / ( 0o3 ));
    weh2Xaqadi += ( haweh2.jufu.r - weh2Xaqadi ) * vem2Kek; weh2Sost2 += ( haweh2.jufu.g - weh2Sost2 ) * vem2Kek; weh2Tlakak += ( haweh2.jufu.b - weh2Tlakak ) * vem2Kek;
  }
  natakatomasai.r = weh2Xaqadi; natakatomasai.g = weh2Sost2; natakatomasai.b = weh2Tlakak;
  return natakatomasai;
}

// ⟨ ſɟᴜ j͑ʃ'ɔ j͐ʃᴜ̭ɔ }ʃᴜ ʌ j͑ʃᴜ ɭ пӡ ʌ ſɟᴜ }ʃᴜ ʌ ʃᴜ j͐ʃꞇ ɭʃэ ⟅ 📃 ⟩
export function mut6qQoxaWeh2( natakatomasai: THREE.Color, h: number, pukazSefini: number, pukazL6da: number,
  dx: number, dz: number, vem2Fn?: ( pukazSefini: number, pukazL6da: number ) => number ): THREE.Color {
  mut6qWeh2(natakatomasai, h, pukazSefini, pukazL6da, Math.hypot(dx, dz), vem2Fn);
  const h6kuniKek = 0o1 / Math.hypot(dx, 0o1, dz);
  const ktuhaKek = ( -dx * 0o5/0o10 + 0o7/0o10 - dz * 0o5/0o10 ) * h6kuniKek;
  const hunanuK2fe = 0o3/0o4 + Math.max(0o0, Math.min(0o1, ktuhaKek)) * 0o3/0o10;
  let hunanuKek = hunanuK2fe;
  if ( h > 0o1/0o4 ) {
    const l6daSakXaqadi = ( ( h % 0o4 ) + 0o4 ) % 0o4;
    const l6daSakK2fe = ( ( h % 0o20 ) + 0o20 ) % 0o20;
    if ( l6daSakK2fe < 0o3/0o10 ) hunanuKek *= 0o15/0o20;
    else if ( l6daSakXaqadi < 0o2/0o10 ) hunanuKek *= 0o17/0o20;
  } else if ( Math.abs(h) < 0o3/0o10 ) {
    hunanuKek *= 0o13/0o20;
  }
  natakatomasai.r = Math.min(0o1, natakatomasai.r * hunanuKek);
  natakatomasai.g = Math.min(0o1, natakatomasai.g * hunanuKek);
  natakatomasai.b = Math.min(0o1, natakatomasai.b * hunanuKek);
  return natakatomasai;
}
