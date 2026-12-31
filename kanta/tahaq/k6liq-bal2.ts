// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭэ j͐ʃꞇȝ ʌ ʃᴜ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { XA3ETANEKSAK } from "../../skek2/pudal/xa3e/fe1af/fe1af.js";
import { kf23ak2Xa3e } from "../../skek2/pudal/xa3e/fe1af/g2b2.js";
import { ts2na } from "../s2cel2f/12na.js";
import { kobeKol2, kobeSaxe } from "./kobe.js";
import { skakefS2k2p2ni, lap2lHapx01o } from "./s2k2p2ni.js";
import { CAK2P2KUFU3OHENI } from "./scena/cak2p2.js";
import { mut6qWeh2, k2w2k } from "../../skek2/p6kpu/mut6q-haweh2.js";
import { tbo } from "../k2fe/s2cax2l.js";
import { ksan2KaxteKsaka } from "../gawe/baskakefani.js";
import { KOZUNUQOXA } from "./scena.js";
import { tlak2Kix2 } from "../s2cel2f/kix2-12na.js";
import { QOXASUKF2QJ, qoxaPukazN2k, type QoxaSukf2q, type Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { kf2GeneritaT6lima, kf2GeneritaSetlejo, tsekePlanedaMondo, C2QPAL6, C2QTSIQ } from "../mut6q-havop2/3ohk2ni52sai.js";
import { SKULPTAPASO, SKULPTAAKVANIVELO } from "../mut6q-havop2/kxe.js";
import type { PlanedaKrado } from "../nala/csararuvasai.js";
import type { GeneritaSetlejo } from "../nala/kekk612sai.js";
import { kf2Qox2n2kB6vakanta } from "../nala/qox2n2k/b6vakanta.js";
import { nek2resaiVop2 } from "../nala/qox2n2k/teru.js";
import { l6da as nalaL6da, tikTsiikeNala, tsasa as nalaTsasa, tsasaVem2 as nalaTsasaVem2, kf2Akva,
  SKULPTA, SKULPTAORIGINO } from "../nala/mut6q-soza.js";
import { px01oX2pa2 } from "../nala/1asa-vek2fe.js";
import { bikubaPx01o } from "../k2fe/fkabe.js";
import { mut6qBs2Weh2 } from "../../skek2/p6kpu/bs2-haweh2.js";
import { hunanuWeh2, tsijeWeh2, veb6qaiRgba, weh2Ruva } from "../../skek2/p6kpu/haweh2.js";
import { XANAWEH2 } from "../../skek2/p6kpu/q21o.js";
import { S2K6H6PAL6, S2K6H6SOST2, BASABOSEFINI, tboS2k6h6, tikS2k6h6Hasost2 } from "../nala/s2k6h6.js";
import type { S2k6h6Sost2 } from "../nala/s2k6h6.js";

const PLANEDOKV = 0o4000;
const PLANEDOKH = 0o2000;
const PLANEDOGLOBO = 0o2000;
const EE_A1 = 0o12561561250/0o10000000000;
const EE_A2 = -0o514153470/0o10000000000;
const EE_A3 = 0o3520603/0o10000000000;
const EE_A4 = 0o17430624/0o10000000000;
const EE_M = Math.sqrt(0o3) / 0o2;
const EE_MAKSX = Math.PI / ( EE_M * EE_A1 );
const EE_MAKSY = 0o12423725744/0o10000000000;

const DETALZOMO = 0o2;
const DETALDUONO = 0o22000;
const DETALPASO = 0o2;

interface LokalaPaqo {
  x: number; z: number; w: number; d: number; rot: number;
  speco: string; kuk: boolean;
}
interface LokalaVojo {
  n2k: [ number, number ][];
  w: number;
  kajo: boolean;
}
interface LokalaTrajtoj {
  paqoj: LokalaPaqo[];
  vojoj: LokalaVojo[];
  lampoj: { x: number; z: number }[];
  sipetoj: { x: number; z: number; rot: number }[];
  nomoj: { x: number; z: number; ksaka: string }[];
}

function kf2LokulajnTrajtojn( setlejo: GeneritaSetlejo ): LokalaTrajtoj {
  const paqoj: LokalaPaqo[] = [];
  const vojoj: LokalaVojo[] = [];
  const lampoj: { x: number; z: number }[] = [];
  const sipetoj: { x: number; z: number; rot: number }[] = [];
  const nomoj: { x: number; z: number; ksaka: string }[] = [];
  for ( const kaxte of setlejo.hakaxte ) {
    nomoj.push({ x: kaxte.ofsX, z: kaxte.ofsZ, ksaka: kaxte.ksaka });
    const lokaTere = {
      l6da: ( x: number, z: number ) => nalaL6da(kaxte.ofsX + x, kaxte.ofsZ + z),
      vem2: ( x: number, z: number ) => nalaTsasaVem2(kaxte.ofsX + x, kaxte.ofsZ + z),
      tsasa: ( x: number, z: number ) => nalaTsasa(kaxte.ofsX + x, kaxte.ofsZ + z),
    };
    const b6vakanta = kf2Qox2n2kB6vakanta(
      { ptaluPal6: kaxte.ptaluPal6, k6liqPal6: kaxte.k6liqPal6,
        kekufxeso: !!kaxte.kekufxeso, hahufwuk2: kaxte.hahufwuk2 !== false },
      nek2resaiVop2(kaxte.hateru), kaxte.tlunakHak6liq ?? [], lokaTere);
    for ( const kak of b6vakanta.paq ) {
      paqoj.push({ x: kaxte.ofsX + kak.x, z: kaxte.ofsZ + kak.z,
        w: 0o1000, d: 0o1000, rot: kak.rot, speco: kak.hunaq, kuk: kak.kuk });
    }
    for ( const han2k of b6vakanta.hak6h6Fkabe ) {
      vojoj.push({ n2k: han2k.map(( [ raqa, kaq ] ): [ number, number ] => [ kaxte.ofsX + raqa, kaxte.ofsZ + kaq ]), w: 0o340, kajo: false });
    }
    for ( const kozunu of b6vakanta.hakozunu ) lampoj.push({ x: kaxte.ofsX + kozunu.x, z: kaxte.ofsZ + kozunu.z });
    for ( const seg of b6vakanta.hak6h6 ) {
      const n2k: [ number, number ][] = seg.kanto === "EW"
        ? [ [ kaxte.ofsX + seg.l6, kaxte.ofsZ + seg.haxekuxa ], [ kaxte.ofsX + seg.sai, kaxte.ofsZ + seg.haxekuxa ] ]
        : [ [ kaxte.ofsX + seg.haxekuxa, kaxte.ofsZ + seg.l6 ], [ kaxte.ofsX + seg.haxekuxa, kaxte.ofsZ + seg.sai ] ];
      vojoj.push({ n2k, w: 0o340, kajo: false });
    }
  }
  for ( const vojo of setlejo.hak6h6 ) {
    vojoj.push({ n2k: vojo.n2k, w: 0o340, kajo: false });
  }
  for ( const kajo of setlejo.haqakaj2 ) {
    const rot = kajo.s2sabo ?? 0o0;
    const sin = Math.sin(rot), cos = Math.cos(rot);
    const duono = kajo.jufu / 0o2;
    vojoj.push({
      n2k: [ [ kajo.x + sin * duono, kajo.z + cos * duono ],
        [ kajo.x - sin * duono, kajo.z - cos * duono ] ],
      w: 0o220, kajo: true,
    });
  }
  for ( const zace of setlejo.hazace ) {
    if ( zace.pudal === "kap2" || zace.pudal === "geqqa" || zace.pudal === "kasafeo" ) {
      paqoj.push({ x: zace.x, z: zace.z, w: 0o1000, d: 0o1000,
        rot: zace.s2sabo ?? 0o0, speco: zace.pudal, kuk: false });
    } else if ( zace.pudal === "hxeuxfoPa12" || zace.pudal === "hxeuxfo" || zace.pudal === "hxeuxfoC2na" ) {
      lampoj.push({ x: zace.x, z: zace.z });
    } else if ( zace.pudal === "s2kaj2" ) {
      sipetoj.push({ x: zace.x, z: zace.z, rot: zace.s2sabo ?? 0o0 });
    }
  }
  return { paqoj, vojoj, lampoj, sipetoj, nomoj };
}
function linearAlSrgb(valoro: number): number {
  const x = Math.max(0o0, Math.min(0o1, valoro));
  return Math.round(( x <= ( 0o146456/0o100000000 ) ? x * ( 0o14727024/0o1000000 ) : ( 0o1034122/0o1000000 ) * Math.pow(x, 0o1 / ( 0o14/0o5 )) - ( 0o34122/0o1000000 ) ) * 0o377);
}

// ⟨ ᶅſɔ ֭ſɭɹ ʌ ſᶘᴜ j͑ʃᴜ 📃 ⟩
const BAL2TSASAWEH2 = 0x98c8e0;
const BAL2HATSASA: readonly ( readonly [ jufu: number, hunanuKek: number ] )[] = [
  [ 0o0, 0o0 ], [ 0o60, 0o2 ], [ 0o300, 0o4 ], [ 0o700, 0o6 ], [ 0o1400, 0o7 ], [ 0o2200, 0o10 ],
];
const BAL2K6SIWEH2 = hunanuWeh2(BAL2TSASAWEH2, 0o3);
const BAL2XALWEH2 = hunanuWeh2(BAL2TSASAWEH2, 0o11);
const BAL2FASWEH2 = 0xc8b898;
const BAL2JAQO = 0o2700;

function tikTsasaWeh2( jufu: number ): number {
  let hunanuKek = 0o0;
  for ( const [ jufuKek, hunanuN2k ] of BAL2HATSASA ) if ( jufu >= jufuKek ) hunanuKek = hunanuN2k;
  return hunanuWeh2(BAL2TSASAWEH2, hunanuKek);
}

// ⟨ ſɟᴜ }ʃᴜ ʌ ſɭɜ ſɭ,w 📃 ⟩
function tikHagaWeh2( weh2: number, haga: number, l6daKek: number ): number {
  const tsijeKek = Math.round(Math.max(-0o1, Math.min(0o1, haga * 0o3/0o2)) * 0o3 + Math.min(0o4, l6daKek / 0o400) * 0o1/0o4);
  return tsijeKek < 0o0 ? hunanuWeh2(weh2, -tsijeKek) : tsijeWeh2(weh2, tsijeKek);
}

// ⟨ ſɟɔ ɭʃɹ ʌ ı],ᴜ }ʃᴜ 📃 ⟩
function tikXanaWeh2( weh2: number, kaq: number, l6daKek: number ): number {
  const pukazKaq = Math.min(0o1, Math.abs(kaq - S2K6H6SOST2) / ( S2K6H6PAL6 / 0o2 ));
  const xana = l6daKek + Math.max(0o0, pukazKaq - 0o5/0o10) * 0o14000;
  if ( xana <= BAL2JAQO + 0o400 ) return weh2;
  return xana > BAL2JAQO + 0o1000 ? XANAWEH2 : hunanuWeh2(XANAWEH2, 0o3);
}

// ⟨ ᶅſɔ ֭ſɭɹ ʌ ŋᷠw ɭʃэȝ 📃 ⟩
function kf2PlanedaHaweh2( krado: PlanedaKrado ): Float32Array {
  const { grandeco: pal6, l6da: hal6da, vem2 } = krado;
  const haweh2 = new Float32Array(pal6 * pal6 * 0o3);
  const weh2 = new THREE.Color();
  for ( let kek = 0o0; kek < pal6 * pal6; kek++ ) {
    const raqa = C2QTSIQ[0o0] + ( kek % pal6 ) * SKULPTAPASO, kaq = C2QTSIQ[0o1] + Math.floor(kek / pal6) * SKULPTAPASO;
    const l6daKek = Math.max(vem2 + 0o140, hal6da[kek]);
    mut6qWeh2(weh2, l6daKek, raqa, kaq, 0o0, () => vem2);
    mut6qBs2Weh2(weh2, l6daKek, raqa, kaq, 0o0, vem2);
    haweh2.set([ linearAlSrgb(weh2.r), linearAlSrgb(weh2.g), linearAlSrgb(weh2.b) ], kek * 0o3);
  }
  return haweh2;
}

/* ʃᴜ j͐ʃɹ j͑ʃᴜꞇ ʌ j͑ʃɹ ſɭэ ֭ſɭэ
@returns ʃᴜ j͐ʃɹ */
function kf2PlanedaEkvTeksto( krado: PlanedaKrado ): HTMLCanvasElement {
  const sefiniPal6 = PLANEDOKV, l6daPal6 = PLANEDOKH;
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = sefiniPal6; qa5esc2.height = l6daPal6;
  const k2f2 = qa5esc2.getContext("2d")!;
  const tahaq = k2f2.createImageData(sefiniPal6, l6daPal6);
  const pal6 = krado.grandeco, haweh2 = kf2PlanedaHaweh2(krado), vem2 = krado.vem2;
  const akva = kf2Akva();

  // ⟨ ſɭɜ ſɭ,w ʌ ſᶘᴜ j͑ʃᴜ 📃 ⟩
  const hal6da = new Float32Array(sefiniPal6 * l6daPal6), hak6si = new Uint8Array(sefiniPal6 * l6daPal6);
  for ( let kek = 0o0; kek < hal6da.length; kek++ ) {
    const sefini = kek % sefiniPal6, kaq = ( kek - sefini ) / sefiniPal6;
    const sefiniN2k = ( sefini + 0o1/0o2 ) / sefiniPal6 * ( pal6 - 0o1 ), kaqN2k = ( 0o1 - ( kaq + 0o1/0o2 ) / l6daPal6 ) * ( pal6 - 0o1 );
    hal6da[kek] = bikubaPx01o(krado.l6da, pal6, sefiniN2k, kaqN2k)
      + ( k2w2k(sefiniN2k * 0o3/0o2, kaqN2k * 0o3/0o2) - 0o1/0o2 ) * 0o60;
    if ( !akva ) continue;
    const raqa = C2QTSIQ[0o0] + sefiniN2k * SKULPTAPASO, kaqRaqa = C2QTSIQ[0o1] + kaqN2k * SKULPTAPASO;
    hak6si[kek] = px01oX2pa2(akva.k6liqani, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaqRaqa) > 0o3/0o10 ? 0o1 : 0o0;
  }

  const vepat6ni = ( pal6 - 0o1 ) * SKULPTAPASO / sefiniPal6;
  for ( let kek = 0o0; kek < hal6da.length; kek++ ) {
    const sefini = kek % sefiniPal6, kaq = ( kek - sefini ) / sefiniPal6;
    const tikL6da = ( siraqSefini: number, siraqKaq: number ): number =>
      hal6da[Math.max(0o0, Math.min(l6daPal6 - 0o1, kaq + siraqKaq)) * sefiniPal6 + ( sefini + siraqSefini + sefiniPal6 ) % sefiniPal6];
    const l6daKek = hal6da[kek];
    const were = k2w2k(sefini / 0o30, kaq / 0o30) - 0o1/0o2;
    const sefiniN2k = ( sefini + 0o1/0o2 ) / sefiniPal6 * ( pal6 - 0o1 ), kaqN2k = ( 0o1 - ( kaq + 0o1/0o2 ) / l6daPal6 ) * ( pal6 - 0o1 );
    // ⟨ ſᶘᴜ j͑ʃᴜ 📃 ⟩
    let weh2 = tikTsasaWeh2(vem2 - l6daKek + were * 0o60);
    if ( l6daKek >= vem2 ) {
      // ⟨ ŋᷠw ɭʃэȝ 📃 ⟩
      const raqaWere = sefiniN2k + were * 0o3/0o2, kaqWere = kaqN2k + ( k2w2k(sefini / 0o30 + 0o37, kaq / 0o30 + 0o13) - 0o1/0o2 ) * 0o3/0o2;
      const saxeSefini = Math.floor(raqaWere), saxeKaq = Math.max(0o0, Math.min(pal6 - 0o2, Math.floor(kaqWere)));
      const sefiniW2d2 = raqaWere - saxeSefini, kaqW2d2 = Math.max(0o0, Math.min(0o1, kaqWere - saxeKaq));
      const tikWeh2 = ( kanal: number ): number => {
        const tik = ( siraqSefini: number, siraqKaq: number ): number =>
          haweh2[( ( saxeKaq + siraqKaq ) * pal6 + ( saxeSefini + siraqSefini + pal6 - 0o1 ) % ( pal6 - 0o1 ) ) * 0o3 + kanal];
        return ( tik(0o0, 0o0) * ( 0o1 - sefiniW2d2 ) + tik(0o1, 0o0) * sefiniW2d2 ) * ( 0o1 - kaqW2d2 )
          + ( tik(0o0, 0o1) * ( 0o1 - sefiniW2d2 ) + tik(0o1, 0o1) * sefiniW2d2 ) * kaqW2d2;
      };
      weh2 = ( tikWeh2(0o0) << 0o20 ) | ( tikWeh2(0o1) << 0o10 ) | tikWeh2(0o2);
      weh2 = tikXanaWeh2(weh2, C2QTSIQ[0o1] + kaqN2k * SKULPTAPASO, l6daKek - vem2 + were * 0o400);
      const haga = ( tikL6da(0o2, 0o2) - tikL6da(-0o2, -0o2) ) / ( vepat6ni * 0o5 );
      weh2 = tikHagaWeh2(weh2, haga, l6daKek - vem2);
      if ( hak6si[kek] ) weh2 = BAL2K6SIWEH2;
      else if ( l6daKek < vem2 + 0o60 ) weh2 = BAL2FASWEH2;
    }
    // ⟨ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ 📃 ⟩
    const teruSef4 = l6daKek >= vem2;
    if ( [ [ 0o1, 0o0 ], [ 0o0, 0o1 ] ].some(([ siraqSefini, siraqKaq ]) => tikL6da(siraqSefini, siraqKaq) >= vem2 !== teruSef4) ) weh2 = BAL2XALWEH2;
    tahaq.data.set([ weh2 >> 0o20, ( weh2 >> 0o10 ) & 0o377, weh2 & 0o377, 0o377 ], kek * 0o4);
  }
  k2f2.putImageData(tahaq, 0o0, 0o0);
  return qa5esc2;
}

function kf2PlataTeksto( ekvDat: ImageData ): HTMLCanvasElement {
  const src = ekvDat.data;
  const W = PLANEDOKV, H = PLANEDOKH;
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = W; qa5esc2.height = H;
  const k2f2 = qa5esc2.getContext("2d")!;
  const tahaq = k2f2.createImageData(W, H);
  const dat = tahaq.data;
  for ( let y = 0o0; y < H; y++ ) {
    const yy = ( 0o1/0o2 - ( y + 0o1/0o2 ) / H ) * 0o2 * EE_MAKSY;
    let psi = yy;
    for ( let i = 0o0; i < 0o14; i++ ) {
      const p2 = psi * psi, p6 = p2 * p2 * p2;
      const f = psi * ( EE_A1 + EE_A2 * p2 + p6 * ( EE_A3 + EE_A4 * p2 ) ) - yy;
      const fp = EE_A1 + 0o3 * EE_A2 * p2 + p6 * ( 0o7 * EE_A3 + 0o11 * EE_A4 * p2 );
      const delta = f / fp;
      psi -= delta;
      if ( Math.abs(delta) < 0o1 / 0o1000000000000 ) break;
    }
    const p2 = psi * psi, p6 = p2 * p2 * p2;
    const sinPhi = Math.sin(psi) / EE_M;
    if ( Math.abs(sinPhi) > 0o1 ) continue;
    const cosPsi = Math.cos(psi);
    if ( cosPsi < 0o1 / 0o1000000000000 ) continue;
    const D = EE_A1 + 0o3 * EE_A2 * p2 + p6 * ( 0o7 * EE_A3 + 0o11 * EE_A4 * p2 );
    const faktoro = EE_M * D / cosPsi;
    const lat = Math.asin(Math.max(-0o1, Math.min(0o1, sinPhi)));
    const v = Math.max(0o0, Math.min(H - 0o1, Math.floor(( 0o1/0o2 - lat / Math.PI ) * H)));
    for ( let x = 0o0; x < W; x++ ) {
      const xx = ( ( x + 0o1/0o2 ) / W * 0o2 - 0o1 ) * EE_MAKSX;
      const lon = xx * faktoro;
      if ( Math.abs(lon) > Math.PI ) continue;
      const u = Math.max(0o0, Math.min(W - 0o1,
        Math.floor(( lon / ( Math.PI * 0o2 ) + 0o1/0o2 ) * W)));
      const p = ( v * W + u ) * 0o4;
      const o = ( y * W + x ) * 0o4;
      dat[o] = src[p]; dat[o + 0o1] = src[p + 0o1];
      dat[o + 0o2] = src[p + 0o2]; dat[o + 0o3] = 0o377;
    }
  }
  k2f2.putImageData(tahaq, 0o0, 0o0);
  return qa5esc2;
}

function kf2GloboTeksto( ekvDat: ImageData, lon0: number, lat0: number ): HTMLCanvasElement {
  const S = PLANEDOGLOBO;
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = S; qa5esc2.height = S;
  const k2f2 = qa5esc2.getContext("2d")!;
  const tahaq = k2f2.createImageData(S, S);
  const dat = tahaq.data;
  const src = ekvDat.data;
  const sw = ekvDat.width, sh = ekvDat.height;
  const cl = Math.cos(lat0), sl = Math.sin(lat0);
  const co = Math.cos(lon0), so = Math.sin(lon0);
  const fx = cl * co, fy = sl, fz = cl * so;
  const rx = -so, ry = 0o0, rz = co;
  const ux = -sl * co, uy = cl, uz = -sl * so;
  for ( let y = 0o0; y < S; y++ ) {
    const ny = 0o1 - ( y + 0o1/0o2 ) / S * 0o2;
    for ( let x = 0o0; x < S; x++ ) {
      const nx = ( x + 0o1/0o2 ) / S * 0o2 - 0o1;
      const rad = nx * nx + ny * ny;
      if ( rad > 0o1 ) continue;
      const nz = Math.sqrt(Math.max(0o0, 0o1 - rad));
      const px = rx * nx + ux * ny + fx * nz;
      const py = ry * nx + uy * ny + fy * nz;
      const pz = rz * nx + uz * ny + fz * nz;
      const lat = Math.asin(Math.max(-0o1, Math.min(0o1, py)));
      const lon = Math.atan2(pz, px);
      const uf = ( lon / ( Math.PI * 0o2 ) + 0o1/0o2 ) * sw - 0o1/0o2;
      const vf = ( 0o1/0o2 - lat / Math.PI ) * sh - 0o1/0o2;
      const u0 = Math.floor(uf), fu = uf - u0;
      const ua = (( u0 % sw ) + sw ) % sw, ub = ( ua + 0o1 ) % sw;
      const v0 = Math.floor(vf), fv = vf - v0;
      const va = Math.max(0o0, Math.min(sh - 0o1, v0));
      const vb = Math.max(0o0, Math.min(sh - 0o1, v0 + 0o1));
      const ia = ( va * sw + ua ) * 0o4, ib = ( va * sw + ub ) * 0o4;
      const ic = ( vb * sw + ua ) * 0o4, id = ( vb * sw + ub ) * 0o4;
      const w00 = ( 0o1 - fu ) * ( 0o1 - fv ), w10 = fu * ( 0o1 - fv );
      const w01 = ( 0o1 - fu ) * fv, w11 = fu * fv;
      const o = ( y * S + x ) * 0o4;
      // ⟨ ſɟᴜ }ʃᴜ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
      const so12 = nz * 0o6/0o10 + ny * 0o4/0o10 - nx * 0o4/0o10;
      const so12N2k = so12 * 0o6, so12Cel2nu = Math.floor(so12N2k);
      const hunanuKek = ( 0o4 - so12Cel2nu - Math.min(0o1, ( so12N2k - so12Cel2nu ) * 0o14) ) * 0x10;
      const cana = Math.min(0o7/0o10, Math.max(0o0, Math.ceil(( rad - 0o13/0o20 ) * 0o14)) * 0o1/0o10);
      for ( let kanal = 0o0; kanal < 0o3; kanal++ ) {
        const weh2Kek = src[ia + kanal] * w00 + src[ib + kanal] * w10 + src[ic + kanal] * w01 + src[id + kanal] * w11 - hunanuKek;
        dat[o + kanal] = Math.round(weh2Kek + ( ( ( BAL2TSASAWEH2 >> ( 0o20 - kanal * 0o10 ) ) & 0o377 ) - weh2Kek ) * cana);
      }
      dat[o + 0o3] = Math.round(0o377 * Math.min(0o1, ( 0o1 - Math.sqrt(rad) ) * S / 0o2));
    }
  }
  k2f2.putImageData(tahaq, 0o0, 0o0);
  return qa5esc2;
}

export interface BAL2HASUKF2QANI {
  qena: THREE.Scene;
  k2fcakuk: THREE.WebGLRenderer;
  miniBal2: HTMLCanvasElement;
  cac2w2q: HTMLElement;
  can2k: HTMLElement;
  kubapuc2qx2t2: HTMLElement;
  bal2Pal6: number;
  bal2Qoxa: Bal2Qoxa;
  sakOxemani: {
    hanpco: { hate: THREE.Object3D }[];
    hat6keqSak: { x: number; z: number; group: THREE.Object3D }[];
    hapaga: { hapaga: { hate2: THREE.Object3D }[] };
    hatemek: { hatemek: { hate2: THREE.Object3D }[] };
  };
  skakef: ( ca3aq: string ) => string;
  k2reiVacepu: () => void;
}

export interface Bal2 {
  tlak2(b2d2Sefini: number, b2d2L6da: number, sost2X: number, sost2Z: number): void;
  tsekeSax0ba(): boolean;
  mal2(): void;
  sax0ba(): Promise<void>;
  tsekeCe3e(): boolean;
  ce3e(): void;
  nece3e(): void;
  k2fRadar(): void;
  k2fPuf2Bal2(): void;
}

export function kf2Bal2(hasukf2qani: BAL2HASUKF2QANI): Bal2 {
  const { qena, k2fcakuk, miniBal2, cac2w2q, can2k, kubapuc2qx2t2,
    bal2Pal6, bal2Qoxa, skakef, k2reiVacepu } = hasukf2qani;
  const { hanpco, hat6keqSak, hapaga, hatemek } = hasukf2qani.sakOxemani;

  let bal2Ce3e = false;
  let puf2Bal2Qa5esc2: HTMLCanvasElement | null = null;
  let puf2Bal2Kuns2bana: CanvasRenderingContext2D | null = null;
  let xokafitaBal2: HTMLCanvasElement | null = null;
  let bal2Xokaf2 = false;
  let bal2Malsukces = false;
  let bal2Sax0ba = false;
  let ce3eAmal = false;
  let bal2Sefini = 0o0, bal2L6da = 0o0;
  let b2d2Sefini = 0o0, b2d2L6da = 0o0;

  const tom6nuLumo = window.matchMedia("(prefers-color-scheme: light)");
  let tom6nuTsije = tom6nuLumo.matches;
  function weh2Saxe(): string { return tom6nuTsije ? "#000000" : "#ffffff"; }
  function weh2Sost2(): string { return tom6nuTsije ? "#ffffff" : "#000000"; }
  function weh2SaxeAlfa( alfa: number ): string {
    const kanalo = tom6nuTsije ? 0o0 : 0o377;
    return `rgba(${kanalo},${kanalo},${kanalo},${alfa})`;
  }

  const RADARP2SOMANI = 0o6000;
  const PUF2BAL2P2SOMANI = Math.round(bal2Pal6 * 0o11/0o10);
  const AP2SOMANISAXE = 0o1000;
  const AP2SOMANIPLOSTEQ = Math.round(PUF2BAL2P2SOMANI * 0o5/0o4);
  const BAL2XOKAFP2SOMANI = 0o300000;

  const BAL2XOKAFQOXA = Math.min(CAK2P2KUFU3OHENI ? 0o4000 : 0o6000,
    k2fcakuk.capabilities.maxTextureSize);

  const MONDOXC = C2QTSIQ[0o0] + ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
  const MONDOZC = C2QTSIQ[0o1] + ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
  const MONDOD = ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
  function latLonMondo( x: number, z: number ): [ number, number ] {
    const lat = Math.max(-0o1, Math.min(0o1, ( z - MONDOZC ) / MONDOD)) * Math.PI / 0o2;
    const lon = ( x - MONDOXC ) / MONDOD * Math.PI;
    return [ lat, lon ];
  }

  let puf2Bal2P2somani = PUF2BAL2P2SOMANI;
  let bal2QoxaSukf2q: QoxaSukf2q = ( QOXASUKF2QJ.find(sukf2q => sukf2q.ruva === bal2Qoxa) ?? QOXASUKF2QJ[0o0] ).ruva;
  let bal2P2somaniKxe = BAL2XOKAFP2SOMANI;
  let bal2XokafQoxaKxe = BAL2XOKAFQOXA;
  let bal2PanSefini = 0o0;
  let bal2PanL6da = 0o0;

  let planedaKrado: PlanedaKrado | null = null;
  let planedaModo: "globo" | "plata" = "globo";
  let planedaZomo = 0o1;
  let planedaPanX = 0o0, planedaPanY = 0o0;
  let globoLon = 0o0, globoLat = 0o1/0o4;
  let planedaEkv: HTMLCanvasElement | null = null;
  let planedaEkvDat: ImageData | null = null;
  let planedaPlata: HTMLCanvasElement | null = null;
  let planedaGlobo: HTMLCanvasElement | null = null;
  let planedaGloboKlosilo = "";
  let lokalaAktiva = false;
  let lokalaCx = 0o0, lokalaCz = 0o0;
  let lokalaTrajtoj: LokalaTrajtoj | null = null;
  let lokalaTrajtojFonto: GeneritaSetlejo | null = null;
  let lokalaTeroKanvaso: HTMLCanvasElement | null = null;
  let lokalaTeroKlosilo = "";

  const MAHATSIE = "#f0f0f0";
  const MAHAHUNA = "#102020";

  const cac2w2qQa5esc2 = document.getElementById("kubapuc2qx2t2Cac2w2qQa5esc2") as HTMLCanvasElement | null;
  const cac2w2qKuns2bana = cac2w2qQa5esc2?.getContext("2d") ?? null;

  const PUF2BAL2STIH2 = 0o43/0o400;
  let tlakakaiPuf2Bal2Tif = -Infinity;
  function s2kantaPuf2Bal2(): void { tlakakaiPuf2Bal2Tif = -Infinity; }
  tom6nuLumo.addEventListener("change", ( kekCal ) => {
    tom6nuTsije = kekCal.matches;
    s2kantaPuf2Bal2();
  });
  function planedaZomoMaks(): number { return planedaModo === "globo" ? 0o4 : 0o6; }
  function kaltokPlataPan(): void {
    if ( planedaModo !== "plata" ) return;
    const sefini = puf2Bal2Qa5esc2?.clientWidth || innerWidth;
    const l6da = puf2Bal2Qa5esc2?.clientHeight || innerHeight;
    const aspekto = ( 0o2 * EE_MAKSY ) / ( 0o2 * EE_MAKSX );
    const largho = Math.min(sefini * 0o56/0o64, l6da * 0o52/0o64 / aspekto) * planedaZomo;
    const alto = largho * aspekto;
    const maksX = Math.max(0o0, ( largho - sefini ) / 0o2);
    const maksY = Math.max(0o0, ( alto - l6da ) / 0o2);
    planedaPanX = Math.max(-maksX, Math.min(maksX, planedaPanX));
    planedaPanY = Math.max(-maksY, Math.min(maksY, planedaPanY));
  }

  function kf2Bal2Catahaq(): THREE.OrthographicCamera {
    const p2somani = BAL2XOKAFP2SOMANI;
    const bal2Catahaq = new THREE.OrthographicCamera(-p2somani, p2somani, p2somani, -p2somani, 0o100, 0o23000);
    bal2Catahaq.up.set(0o0, 0o0, 0o1);
    bal2Catahaq.position.set(0o0, 0o13000, 0o0);
    bal2Catahaq.lookAt(0o0, 0o0, 0o0);
    return bal2Catahaq;
  }

  // ⟨ ŋᷠᴜ j͐ʃɹ j͐ʃ ʌ j͑ʃɔ ʃᴜ j͐ʃɹ ʌ ſ͕ɭɔ }ʃᴜ ⟅ 📃 ⟩
  function mal2Bal2Qena(): () => void {
    const kobeHatoxemani: { oxemani: THREE.Object3D; ot2basai: boolean }[] = [];
    const kobe = ( oxemani: THREE.Object3D ): void => {
      kobeHatoxemani.push({ oxemani, ot2basai: oxemani.visible });
      oxemani.visible = false;
    };

    const maha = qena.fog;
    let nekalaMaha = (): void => {};
    let nekalaKozuPukek = (): void => {};
    const b6kxeWeh2 = new THREE.Color();
    const b6kxeW2d2Vem2 = k2fcakuk.getClearAlpha();
    k2fcakuk.getClearColor(b6kxeWeh2);
    const nekala = (): void => {
      nekalaMaha();
      nekalaKozuPukek();
      k2fcakuk.setClearColor(b6kxeWeh2, b6kxeW2d2Vem2);
      k2fcakuk.setRenderTarget(null);
      for ( const kek of kobeHatoxemani ) kek.oxemani.visible = kek.ot2basai;
      kobeSaxe();
      kf23ak2Xa3e();
    };
    try {
      if ( maha instanceof THREE.FogExp2 ) {
        const mahaVem2 = maha.density;
        maha.density = 0o0;
        nekalaMaha = (): void => { maha.density = mahaVem2; };
      } else if ( maha ) {
        const tsiike = maha.near, kobesai = maha.far;
        maha.near = 0o10000000;
        maha.far = 0o10000000 + 0o100;
        nekalaMaha = (): void => { maha.near = tsiike; maha.far = kobesai; };
      }

      kobeKol2();
      // ⟨ ꞙɭц j͑ʃᴜꞇ ʌ ſɭɹ ſןᴜ ⟅ 📃 ⟩
      for ( const oxemaniKek of qena.children ) {
        const cakamahaKek = oxemaniKek as THREE.Mesh;
        if ( ( oxemaniKek as THREE.Sprite ).isSprite || ( oxemaniKek as THREE.Points ).isPoints ) { kobe(oxemaniKek); continue; }
        if ( cakamahaKek.isMesh && cakamahaKek.geometry?.type === "SphereGeometry" ) { kobe(oxemaniKek); }
      }
      // ⟨ ꞙɭɩ j͑ʃᴜꞇ ʌ ſɭɹ ſןᴜ ⟅ 📃 ⟩
      k2fcakuk.setClearColor(0x3a5c68, 0o1);
      for ( const oxemaniKek of qena.children ) {
        const cakamahaKek = oxemaniKek as THREE.Mesh;
        if ( cakamahaKek.isMesh && cakamahaKek.geometry?.getAttribute("aPukazPuf2") && cakamahaKek.geometry?.getAttribute("aPukazK6liq") ) {
          const vecax2l = cakamahaKek.geometry;
          if ( !vecax2l.boundingBox ) vecax2l.computeBoundingBox();
          const kuba = vecax2l.boundingBox!;
          if ( kuba.max.x - kuba.min.x > 0o75000 && kuba.max.z - kuba.min.z > 0o75000 ) kobe(oxemaniKek);
        }
        if ( oxemaniKek.name !== XA3ETANEKSAK && oxemaniKek.name !== KOZUNUQOXA ) continue;
        kobe(oxemaniKek);
      }
      const kozuHacakamaha: THREE.Mesh[] = [];
      for ( const oxemaniKek of qena.children ) {
        const cakamahaKek = oxemaniKek as THREE.Mesh;
        if ( cakamahaKek.isMesh && cakamahaKek.geometry?.userData?.kozuC2ta === true ) kozuHacakamaha.push(cakamahaKek);
      }
      if ( kozuHacakamaha.length > 0o0 ) {
        const kozuKanta: { cakamaha: THREE.Mesh; weh2: THREE.BufferAttribute; haxekuxa: THREE.BufferAttribute;
          xaqadiPukek: THREE.Material | THREE.Material[]; xaqadiWeh2: Float32Array }[] = [];
        for ( const kozuCakamaha of kozuHacakamaha ) {
          const kozuWeh2 = kozuCakamaha.geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
          const kozuHaxekuxa = kozuCakamaha.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
          if ( !kozuWeh2 || !kozuHaxekuxa ) continue;
          kozuKanta.push({ cakamaha: kozuCakamaha, weh2: kozuWeh2, haxekuxa: kozuHaxekuxa,
            xaqadiPukek: kozuCakamaha.material, xaqadiWeh2: new Float32Array(kozuWeh2.array as Float32Array) });
        }
        if ( kozuKanta.length > 0o0 ) {
          const kozuPukekKek = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0o1, 0o1, 0o1) });
          nekalaKozuPukek = (): void => {
            for ( const kek of kozuKanta ) {
              ( kek.weh2.array as Float32Array ).set(kek.xaqadiWeh2);
              kek.weh2.needsUpdate = true;
              kek.cakamaha.material = kek.xaqadiPukek;
            }
            kozuPukekKek.dispose();
          };
          for ( const kek of kozuKanta ) {
            kek.cakamaha.material = kozuPukekKek;
            const kozuSakc2w2qai = kek.cakamaha.geometry.getAttribute("normal") as THREE.BufferAttribute | undefined;
            const kozuVek2fe = kek.weh2.count;
            for ( let n2kKek = 0o0; n2kKek < kozuVek2fe; n2kKek++ ) {
              let t6fani = 0o1;
              if ( kozuSakc2w2qai ) {
                const tsijeVem2 = kozuSakc2w2qai.getX(n2kKek) * (-0o4/0o10)
                  + kozuSakc2w2qai.getY(n2kKek) * (0o7/0o10)
                  + kozuSakc2w2qai.getZ(n2kKek) * (-0o5/0o10);
                t6fani = 0o43/0o100 + 0o53/0o100 * Math.max(0o0, Math.min(0o1, tsijeVem2));
              }
              kek.weh2.setXYZ(n2kKek,
                Math.min(0o1, kek.xaqadiWeh2[n2kKek * 0o3] * t6fani),
                Math.min(0o1, kek.xaqadiWeh2[n2kKek * 0o3 + 0o1] * t6fani),
                Math.min(0o1, kek.xaqadiWeh2[n2kKek * 0o3 + 0o2] * t6fani));
            }
            kek.weh2.needsUpdate = true;
          }
        }
      }
      let ks2buCakamaha: THREE.Mesh | null = null;
      for ( const oxemaniKek of qena.children ) {
        const cakamahaKek = oxemaniKek as THREE.Mesh;
        if ( !cakamahaKek.isMesh || !cakamahaKek.geometry?.getAttribute("color") ) continue;
        if ( !( cakamahaKek.material as THREE.MeshStandardMaterial ).isMeshStandardMaterial ) continue;
        const vecax2l = cakamahaKek.geometry;
        if ( !vecax2l.boundingBox ) vecax2l.computeBoundingBox();
        const kuba = vecax2l.boundingBox!;
        if ( kuba.max.x - kuba.min.x > 0o400000 && kuba.max.z - kuba.min.z > 0o400000 ) { ks2buCakamaha = cakamahaKek; break; }
      }
      if ( ks2buCakamaha ) {
        const ks2buXaqadiPukek = ks2buCakamaha.material;
        const ks2buPukekKek = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0o1, 0o1, 0o1) });
        const b6kxeNekala = nekalaKozuPukek;
        nekalaKozuPukek = (): void => {
          b6kxeNekala();
          ks2buCakamaha!.material = ks2buXaqadiPukek;
          ks2buPukekKek.dispose();
        };
        ks2buCakamaha.material = ks2buPukekKek;
      }
      for ( const n2kKek of hanpco ) kobe(n2kKek.hate);
      for ( const hat6keqKek of hat6keqSak ) kobe(hat6keqKek.group);
      for ( const hapagaKek of hapaga.hapaga ) kobe(hapagaKek.hate2);
      for ( const hatemekKek of hatemek.hatemek ) kobe(hatemekKek.hate2);
    } catch ( tlohk2nik2p2 ) {
      nekala();
      throw tlohk2nik2p2;
    }
    return nekala;
  }

  // ⟨ j͑ʃƽᴜ ſɭɔʞ ꞁȷ̀ᴜͷ̗ ʌ j͑ʃɔ ʃᴜ j͐ʃɹ ʌ j͑ʃɹ ſɭɹ ſןɹ }ʃꞇ ⟅ 📃 ⟩
  function mal2(): void {
    const tahaqKuba = new THREE.WebGLRenderTarget(0o1, 0o1);
    const nekala = mal2Bal2Qena();
    try {
      k2fcakuk.setRenderTarget(tahaqKuba);
      skakefS2k2p2ni(k2fcakuk, qena, kf2Bal2Catahaq(), lap2lHapx01o([ qena ], true));
    } finally {
      nekala();
      tahaqKuba.dispose();
    }
  }

  // ⟨ ʃᴜ j͐ʃɹ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
  function kf2S2k6h6Cac2sex( cac2sex: HTMLCanvasElement ): HTMLCanvasElement {
    if ( !tsekePlanedaMondo() ) return cac2sex;
    const teru = document.createElement("canvas");
    teru.width = teru.height = cac2sex.width;
    const k2f2 = teru.getContext("2d", { willReadFrequently: true })!;
    k2f2.drawImage(cac2sex, 0o0, 0o0);
    const p6zukani = cac2sex.width / ( 0o2 * bal2P2somaniKxe );
    const tlakakKaq = C2QTSIQ[0o1] + S2K6H6PAL6;
    const tikSaxe = ( n2k: number ): number => Math.ceil(( bal2P2somaniKxe - n2k - S2K6H6PAL6 ) * p6zukani);
    const saxe = tikSaxe(C2QTSIQ[0o0]), saxeKaq = tikSaxe(C2QTSIQ[0o1]), pal6 = Math.floor(S2K6H6PAL6 * p6zukani) - 0o1;
    for ( const basaboKaq of [ null, C2QTSIQ[0o1], tlakakKaq ] ) {
      for ( let k6ne = -0o2; k6ne <= 0o2; k6ne++ ) {
        const siraq = k6ne * S2K6H6PAL6;
        if ( basaboKaq !== null ) k2f2.setTransform(-0o1, 0o0, 0o0, -0o1,
          Math.round(( 0o2 * bal2P2somaniKxe - BASABOSEFINI - siraq ) * p6zukani), Math.round(( bal2P2somaniKxe - basaboKaq ) * 0o2 * p6zukani));
        else k2f2.setTransform(0o1, 0o0, 0o0, 0o1, -Math.round(siraq * p6zukani), 0o0);
        k2f2.drawImage(cac2sex, saxe, saxeKaq, pal6, pal6, saxe - 0o1, saxeKaq - 0o1, pal6 + 0o3, pal6 + 0o3);
      }
    }
    return teru;
  }

  async function k2fBal2Cac2sex(): Promise<HTMLCanvasElement | null> {
    const xokafQoxa = BAL2XOKAFQOXA;
    bal2P2somaniKxe = BAL2XOKAFP2SOMANI;
    bal2XokafQoxaKxe = xokafQoxa;
    const tahaqKuba = new THREE.WebGLRenderTarget(xokafQoxa, xokafQoxa, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    });
    try {
      tahaqKuba.texture.colorSpace = THREE.SRGBColorSpace;
      const nekala = mal2Bal2Qena();
      try {
        k2fcakuk.setRenderTarget(tahaqKuba);
        k2fcakuk.render(qena, kf2Bal2Catahaq());
      } finally {
        nekala();
      }
      const haxekuxaKuba = new Uint8Array(xokafQoxa * xokafQoxa * 0o4);
      // ſɭɜ ŋᷠɹ ʌ ɭʃᴜ ֭ſɭᴜȝ ⟅
      if ( typeof k2fcakuk.readRenderTargetPixelsAsync === "function" )
        await k2fcakuk.readRenderTargetPixelsAsync(tahaqKuba, 0o0, 0o0, xokafQoxa, xokafQoxa, haxekuxaKuba);
      else k2fcakuk.readRenderTargetPixels(tahaqKuba, 0o0, 0o0, xokafQoxa, xokafQoxa, haxekuxaKuba);
      const haxekuxaVop2 = new Uint8Array(xokafQoxa * 0o4);
      for ( let xokafQoxaL6daKek = 0o0; xokafQoxaL6daKek < ( xokafQoxa >> 0o1 ); xokafQoxaL6daKek++ ) {
        const teru = xokafQoxaL6daKek * xokafQoxa * 0o4, qun2Tik = ( xokafQoxa - 0o1 - xokafQoxaL6daKek ) * xokafQoxa * 0o4;
        haxekuxaVop2.set(haxekuxaKuba.subarray(teru, teru + xokafQoxa * 0o4));
        haxekuxaKuba.copyWithin(teru, qun2Tik, qun2Tik + xokafQoxa * 0o4);
        haxekuxaKuba.set(haxekuxaVop2, qun2Tik);
      }
      const tahaq = new ImageData(new Uint8ClampedArray(haxekuxaKuba.buffer), xokafQoxa, xokafQoxa);
      const qa5esc2Kek = document.createElement("canvas");
      qa5esc2Kek.width = qa5esc2Kek.height = xokafQoxa;
      qa5esc2Kek.getContext("2d", { willReadFrequently: true })!.putImageData(tahaq, 0o0, 0o0);
      return kf2S2k6h6Cac2sex(qa5esc2Kek);
    } catch ( tlohk2nik2p2 ) {
      console.warn("( ʃэ ɭʃɔ }ʃᴜ }ʃꞇ ) ſןᴜ j͐ʃэ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ" , tlohk2nik2p2);
      return null;
    } finally {

      tahaqKuba.dispose();
    }
  }

  function k2fBal2Tavola(k2f2: CanvasRenderingContext2D, qa5esc2Tahaq: HTMLCanvasElement, cx: number, cz: number, hw: number, hh: number, sefini: number, l6da: number): void {
    const xokafQoxa = bal2XokafQoxaKxe, p2somani = bal2P2somaniKxe;
    const sx = ( p2somani - ( cx + hw ) ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sy = ( p2somani - ( cz + hh ) ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sw = ( 0o2 * hw ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sh = ( 0o2 * hh ) / ( 0o2 * p2somani ) * xokafQoxa;
    k2f2.drawImage(qa5esc2Tahaq, sx, sy, sw, sh, 0o0, 0o0, sefini, l6da);
  }

  function nalaBal2(pukazSefini: number, pukazL6da: number, cx: number, cz: number, hw: number, hh: number, sefini: number, l6da: number): [ number, number ] {
    return [ ( ( cx + hw ) - pukazSefini ) / ( 0o2 * hw ) * sefini, ( ( cz + hh ) - pukazL6da ) / ( 0o2 * hh ) * l6da ];
  }

  function k2fQot2xeCibe(k2f2: CanvasRenderingContext2D, radio: number): void {
    const verticoj: [ number, number ][] = [
      [ 0o0, -radio ],
      [ radio * Math.sqrt(0o3) / 0o2, radio / 0o2 ],
      [ -radio * Math.sqrt(0o3) / 0o2, radio / 0o2 ],
    ];
    const rondo = radio * 0o30/0o100;
    k2f2.beginPath();
    for ( let indekso = 0o0; indekso < 0o3; indekso++ ) {
      const vertico = verticoj[indekso];
      const saxeVertico = verticoj[( indekso + 0o2 ) % 0o3];
      const k2feVertico = verticoj[( indekso + 0o1 ) % 0o3];
      const saxeLongo = Math.hypot(saxeVertico[0o0] - vertico[0o0],
        saxeVertico[0o1] - vertico[0o1]) || 0o1;
      const k2feLongo = Math.hypot(k2feVertico[0o0] - vertico[0o0],
        k2feVertico[0o1] - vertico[0o1]) || 0o1;
      const saxeX = vertico[0o0] + ( saxeVertico[0o0] - vertico[0o0] ) / saxeLongo * rondo;
      const saxeY = vertico[0o1] + ( saxeVertico[0o1] - vertico[0o1] ) / saxeLongo * rondo;
      const k2feX = vertico[0o0] + ( k2feVertico[0o0] - vertico[0o0] ) / k2feLongo * rondo;
      const k2feY = vertico[0o1] + ( k2feVertico[0o1] - vertico[0o1] ) / k2feLongo * rondo;
      if ( indekso === 0o0 ) k2f2.moveTo(saxeX, saxeY); else k2f2.lineTo(saxeX, saxeY);
      k2f2.quadraticCurveTo(vertico[0o0], vertico[0o1], k2feX, k2feY);
    }
    k2f2.closePath();
  }

  function k2fCan2k(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number, cx: number, cz: number, hw: number, hh: number): void {
    const [ ludX, ludY ] = nalaBal2(bal2Sefini, bal2L6da, cx, cz, hw, hh, sefini, l6da);
    k2f2.save();
    k2f2.translate(ludX, ludY);
    k2f2.rotate(Math.atan2(-b2d2Sefini, b2d2L6da));
    k2f2.fillStyle = weh2Saxe();
    k2f2.strokeStyle = weh2Sost2();
    k2f2.lineWidth = 0o2 + 0o1/0o2;
    k2f2.lineJoin = "round";
    k2fQot2xeCibe(k2f2, 0o17);
    k2f2.fill();
    k2f2.stroke();
    k2f2.restore();
  }

  interface SakOpcioj {
    markilo?: number;
    radara?: boolean;
  }

  function k2fSakHan2k(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number,
    sost2Sefini: number, sost2L6da: number, raqaSefini: number, raqaL6da: number,
    opcioj: SakOpcioj = {}): void {
    const markilo = opcioj.markilo ?? 0o1;
    const radara = opcioj.radara === true;
    const p6zukSefini = sefini / ( 0o2 * raqaSefini ), p6zukL6da = l6da / ( 0o2 * raqaL6da );
    const pukazSefini = sost2Sefini + raqaSefini, pukazL6da = sost2L6da + raqaL6da;
    const pukazPlosteqSefini = sefini + 0o4, pukazPlosteqL6da = l6da + 0o4;
    const baza = Math.max(0o14/0o10, Math.min(0o3, p6zukSefini * 0o200)) * markilo;
    const tikMapo = ( raqa: number, kaq: number ): [ number, number ] => {
      const tsiike = tikTsiikeNala(raqa, kaq, sost2Sefini, sost2L6da);
      return [ ( pukazSefini - tsiike.raqa ) * p6zukSefini, ( pukazL6da - tsiike.kaq ) * p6zukL6da ];
    };
    const enMapo = ( x: number, y: number ): boolean =>
      x >= -0o4 && x <= pukazPlosteqSefini && y >= -0o4 && y <= pukazPlosteqL6da;
    k2f2.lineWidth = Math.max(0o1, markilo);
    k2f2.lineJoin = "round";
    k2f2.strokeStyle = weh2Sost2();
    k2f2.fillStyle = weh2Saxe();
    if ( radara || p6zukSefini >= 0o1/0o40 ) {
      for ( const kmoKek of hat6keqSak ) {
        const [ x, y ] = tikMapo(kmoKek.x, kmoKek.z);
        if ( !enMapo(x, y) ) continue;
        k2f2.beginPath();
        k2f2.arc(x, y, baza * 0o7/0o10, 0o0, Math.PI * 0o2);
        k2f2.fill(); k2f2.stroke();
      }
    }
    if ( radara || p6zukSefini >= 0o7/0o500 ) {
      for ( const kaj2Kek of hapaga.hapaga ) {
        const raqaKek = kaj2Kek.hate2.position;
        const [ x, y ] = tikMapo(raqaKek.x, raqaKek.z);
        if ( !enMapo(x, y) ) continue;
        const r = baza;
        k2f2.beginPath();
        k2f2.moveTo(x, y - r); k2f2.lineTo(x + r, y); k2f2.lineTo(x, y + r); k2f2.lineTo(x - r, y);
        k2f2.closePath();
        k2f2.fill(); k2f2.stroke();
      }
    }
    if ( radara || p6zukSefini >= 0o7/0o400 ) {
      for ( const kekPal6 of hanpco ) {
        const raqaKek = kekPal6.hate.position;
        const [ x, y ] = tikMapo(raqaKek.x, raqaKek.z);
        if ( !enMapo(x, y) ) continue;
        k2f2.beginPath();
        k2f2.arc(x, y, baza * 0o7/0o10, 0o0, Math.PI * 0o2);
        k2f2.fill(); k2f2.stroke();
      }
    }
  }

  const radarKuns2bana = miniBal2.getContext("2d");
  function k2fRadar(): void {
    const k2f2 = radarKuns2bana;
    if ( !k2f2 || !xokafitaBal2 ) return;
    const qa5esc2 = miniBal2.width;
    k2f2.imageSmoothingEnabled = true;
    k2f2.imageSmoothingQuality = "high";
    k2f2.clearRect(0o0, 0o0, qa5esc2, qa5esc2);
    k2fBal2Tavola(k2f2, xokafitaBal2, bal2Sefini, bal2L6da, RADARP2SOMANI, RADARP2SOMANI, qa5esc2, qa5esc2);
    k2fSakHan2k(k2f2, qa5esc2, qa5esc2, bal2Sefini, bal2L6da, RADARP2SOMANI, RADARP2SOMANI,
      { markilo: 0o22/0o10, radara: true });
    const ludCentro = qa5esc2 / 0o2;
    k2f2.save();
    k2f2.translate(ludCentro, ludCentro);
    k2f2.rotate(Math.atan2(-b2d2Sefini, b2d2L6da));
    k2f2.fillStyle = weh2Saxe();
    k2f2.strokeStyle = weh2Sost2();
    k2f2.lineWidth = 0o7;
    k2f2.lineJoin = "round";
    k2fQot2xeCibe(k2f2, 0o40);
    k2f2.fill();
    k2f2.stroke();
    k2f2.restore();
  }

  function k2fCac2w2q(nordo: string): void {
    if ( !cac2w2qQa5esc2 || !cac2w2qKuns2bana ) return;
    const puf2Vem2 = Math.min(0o2, Math.max(0o1, devicePixelRatio || 0o1));
    const bazoGrandeco = cac2w2qQa5esc2.clientWidth || 0o120;
    const grandeco = Math.round(bazoGrandeco * puf2Vem2);
    if ( grandeco <= 0o0 ) return;
    if ( cac2w2qQa5esc2.width !== grandeco || cac2w2qQa5esc2.height !== grandeco ) {
      cac2w2qQa5esc2.width = grandeco;
      cac2w2qQa5esc2.height = grandeco;
    }
    const k2f2 = cac2w2qKuns2bana;
    k2f2.setTransform(puf2Vem2, 0o0, 0o0, puf2Vem2, 0o0, 0o0);
    k2f2.clearRect(0o0, 0o0, bazoGrandeco, bazoGrandeco);
    const centro = bazoGrandeco / 0o2;
    const longeco = centro * 0o34/0o100;
    k2f2.fillStyle = weh2Saxe();
    k2f2.strokeStyle = weh2Sost2();
    k2f2.lineWidth = 0o1 + 0o1/0o2;
    k2f2.lineJoin = "round";
    const pinto = ( angulo: number, pintoLongeco: number, pintoLargho: number ): void => {
      const kosinuso = Math.cos(angulo);
      const sinuso = Math.sin(angulo);
      const ortaX = -sinuso;
      const ortaY = kosinuso;
      k2f2.beginPath();
      k2f2.moveTo(centro + kosinuso * pintoLongeco, centro + sinuso * pintoLongeco);
      k2f2.lineTo(centro + ortaX * pintoLargho, centro + ortaY * pintoLargho);
      k2f2.lineTo(centro - kosinuso * pintoLongeco * 0o3/0o10,
        centro - sinuso * pintoLongeco * 0o3/0o10);
      k2f2.lineTo(centro - ortaX * pintoLargho, centro - ortaY * pintoLargho);
      k2f2.closePath();
      k2f2.fill();
      k2f2.stroke();
    };
    pinto(0o0, longeco * 0o44/0o100, longeco * 0o11/0o100);
    pinto(Math.PI, longeco * 0o44/0o100, longeco * 0o11/0o100);
    pinto(Math.PI / 0o2, longeco * 0o50/0o100, longeco * 0o12/0o100);
    pinto(-Math.PI / 0o2, longeco, longeco * 0o14/0o100);
    k2f2.beginPath();
    k2f2.arc(centro, centro, 0o2 + 0o1/0o2, 0o0, Math.PI * 0o2);
    k2f2.fillStyle = weh2Sost2();
    k2f2.fill();
    k2f2.lineWidth = 0o1;
    k2f2.strokeStyle = weh2Saxe();
    k2f2.stroke();
    k2f2.font = "12px " + ( getComputedStyle(cac2w2qQa5esc2).fontFamily || "sans-serif" );
    k2f2.textAlign = "center";
    k2f2.textBaseline = "alphabetic";
    k2f2.lineWidth = 0o3;
    k2f2.lineJoin = "round";
    k2f2.strokeStyle = weh2Sost2();
    const etikedoBazo = bazoGrandeco * 0o14/0o100;
    k2f2.strokeText(nordo, centro, etikedoBazo);
    k2f2.fillStyle = weh2Saxe();
    k2f2.fillText(nordo, centro, etikedoBazo);
  }

  function k2fPlataPunkto(lat: number, lon: number): [ number, number ] {
    const sinPsi = Math.max(-0o1, Math.min(0o1, EE_M * Math.sin(lat)));
    const psi = Math.asin(sinPsi);
    const p2 = psi * psi, p6 = p2 * p2 * p2;
    const D = EE_A1 + 0o3 * EE_A2 * p2 + p6 * ( 0o7 * EE_A3 + 0o11 * EE_A4 * p2 );
    const nx = ( lon * Math.cos(psi) / ( EE_M * D )) / EE_MAKSX;
    const ny = psi * ( EE_A1 + EE_A2 * p2 + p6 * ( EE_A3 + EE_A4 * p2 )) / EE_MAKSY;
    return [ nx, ny ];
  }

  function mondoDeLatLon( lat: number, lon: number ): [ number, number ] {
    const x = MONDOXC + lon / Math.PI * MONDOD;
    const z = MONDOZC + lat / ( Math.PI / 0o2 ) * MONDOD;
    return [ Math.max(MONDOXC - MONDOD, Math.min(MONDOXC + MONDOD, x)),
      Math.max(MONDOZC - MONDOD, Math.min(MONDOZC + MONDOD, z)) ];
  }

  function latLonDePlata( nx: number, ny: number ): [ number, number ] | null {
    if ( Math.abs(nx) > 0o1 || Math.abs(ny) > 0o1 ) return null;
    const yy = ny * EE_MAKSY;
    let psi = yy;
    for ( let i = 0o0; i < 0o14; i++ ) {
      const p2 = psi * psi, p6 = p2 * p2 * p2;
      const f = psi * ( EE_A1 + EE_A2 * p2 + p6 * ( EE_A3 + EE_A4 * p2 )) - yy;
      const fp = EE_A1 + 0o3 * EE_A2 * p2 + p6 * ( 0o7 * EE_A3 + 0o11 * EE_A4 * p2 );
      const delta = f / fp;
      psi -= delta;
      if ( Math.abs(delta) < 0o1 / 0o1000000000000 ) break;
    }
    const p2 = psi * psi, p6 = p2 * p2 * p2;
    const sinPhi = Math.sin(psi) / EE_M;
    if ( Math.abs(sinPhi) > 0o1 ) return null;
    const cosPsi = Math.cos(psi);
    if ( cosPsi < 0o1 / 0o1000000000000 ) return null;
    const D = EE_A1 + 0o3 * EE_A2 * p2 + p6 * ( 0o7 * EE_A3 + 0o11 * EE_A4 * p2 );
    const lon = nx * EE_MAKSX * EE_M * D / cosPsi;
    if ( Math.abs(lon) > Math.PI ) return null;
    return [ Math.asin(Math.max(-0o1, Math.min(0o1, sinPhi))), lon ];
  }

  function inversaPlataDeEkran( sefini: number, l6da: number ): [ number, number ] | null {
    const centroX = sefini / 0o2, centroY = l6da / 0o2;
    const aspekto = ( 0o2 * EE_MAKSY ) / ( 0o2 * EE_MAKSX );
    const largho = Math.min(sefini * 0o56/0o64, l6da * 0o52/0o64 / aspekto) * planedaZomo;
    const alto = largho * aspekto;
    const x0 = centroX + planedaPanX - largho / 0o2;
    const y0 = centroY + planedaPanY - alto / 0o2;
    const nx = ( centroX - x0 ) / largho * 0o2 - 0o1;
    const ny = 0o1 - ( centroY - y0 ) / alto * 0o2;
    const latlon = latLonDePlata(nx, ny);
    if ( !latlon ) return null;
    return mondoDeLatLon(latlon[0o0], latlon[0o1]);
  }

  function centrigiPlanedon( cx: number, cz: number, sefini: number, l6da: number ): void {
    const [ lat, lon ] = latLonMondo(cx, cz);
    if ( planedaModo === "globo" ) {
      globoLon = lon;
      globoLat = Math.max(-0o15/0o20 * Math.PI / 0o2,
        Math.min(0o15/0o20 * Math.PI / 0o2, lat));
      planedaGloboKlosilo = "";
      return;
    }
    const centroX = sefini / 0o2, centroY = l6da / 0o2;
    const aspekto = ( 0o2 * EE_MAKSY ) / ( 0o2 * EE_MAKSX );
    const largho = Math.min(sefini * 0o56/0o64, l6da * 0o52/0o64 / aspekto) * planedaZomo;
    const alto = largho * aspekto;
    const x0 = centroX + planedaPanX - largho / 0o2;
    const y0 = centroY + planedaPanY - alto / 0o2;
    const [ nx, ny ] = k2fPlataPunkto(lat, lon);
    const px = x0 + ( nx + 0o1 ) / 0o2 * largho;
    const py = y0 + ( 0o1 - ( ny + 0o1 ) / 0o2 ) * alto;
    planedaPanX += centroX - px;
    planedaPanY += centroY - py;
    kaltokPlataPan();
  }

  function certiLokalan( sefini: number, l6da: number ): void {
    const aktiva = planedaZomo >= DETALZOMO;
    if ( aktiva ) {
      if ( !lokalaAktiva ) {
        let centro: [ number, number ] | null = null;
        if ( planedaModo === "globo" ) centro = mondoDeLatLon(globoLat, globoLon);
        else centro = inversaPlataDeEkran(sefini, l6da);
        if ( centro ) { lokalaCx = centro[0o0]; lokalaCz = centro[0o1]; }
        lokalaAktiva = true;
      }
    } else if ( lokalaAktiva ) {
      centrigiPlanedon(lokalaCx, lokalaCz, sefini, l6da);
      lokalaAktiva = false;
    }
  }

  function kf2LokalaTeroKanvaso( sefini: number, l6da: number,
    halfW: number, halfH: number ): HTMLCanvasElement | null {
    if ( !planedaKrado ) return null;
    const skalo = Math.max(DETALPASO, Math.sqrt(( sefini * l6da ) / 0o1000000));
    const W = Math.max(0o1, Math.ceil(sefini / skalo));
    const H = Math.max(0o1, Math.ceil(l6da / skalo));
    const klosilo = lokalaCx.toFixed(0o1) + "|" + lokalaCz.toFixed(0o1) + "|"
      + halfH.toFixed(0o2) + "|" + W + "x" + H;
    if ( lokalaTeroKanvaso && lokalaTeroKlosilo === klosilo ) return lokalaTeroKanvaso;
    const qa5esc2 = document.createElement("canvas");
    qa5esc2.width = W; qa5esc2.height = H;
    const k2f2 = qa5esc2.getContext("2d");
    if ( !k2f2 ) return null;
    const tahaq = k2f2.createImageData(W, H);
    const dat = tahaq.data;
    const n = planedaKrado.grandeco;
    const hal = planedaKrado.l6da;
    const x0 = C2QTSIQ[0o0], z0 = C2QTSIQ[0o1], paso = SKULPTAPASO;
    const rawH = ( wx: number, wz: number ): number => {
      const s2k6h6 = tboS2k6h6(wx, wz);
      return bikubaPx01o(hal, n, ( s2k6h6.raqa - x0 ) / paso, ( s2k6h6.kaq - z0 ) / paso);
    };
    const koloro = new THREE.Color();
    for ( let py = 0o0; py < H; py++ ) {
      const wz = lokalaCz + halfH - ( py + 0o1/0o2 ) / H * ( 0o2 * halfH );
      for ( let px = 0o0; px < W; px++ ) {
        const wx = lokalaCx - halfW + ( px + 0o1/0o2 ) / W * ( 0o2 * halfW );
        const { raqa, kaq } = tboS2k6h6(wx, wz);
        let weh2: number;
        if ( nalaTsasa(raqa, kaq) ) {
          const vem2 = nalaTsasaVem2(raqa, kaq);
          weh2 = tikTsasaWeh2(( Number.isFinite(vem2) ? vem2 : SKULPTAAKVANIVELO ) - nalaL6da(raqa, kaq));
        } else {
          const l6daKek = rawH(wx, wz);
          mut6qWeh2(koloro, l6daKek, raqa, kaq, 0o0);
          mut6qBs2Weh2(koloro, l6daKek, raqa, kaq, 0o0, SKULPTAAKVANIVELO);
          weh2 = ( linearAlSrgb(koloro.r) << 0o20 ) | ( linearAlSrgb(koloro.g) << 0o10 ) | linearAlSrgb(koloro.b);
          weh2 = tikXanaWeh2(weh2, kaq, l6daKek - SKULPTAAKVANIVELO);
          weh2 = tikHagaWeh2(weh2, ( rawH(wx + 0o200, wz - 0o200) - rawH(wx - 0o200, wz + 0o200) ) / 0o500, l6daKek - SKULPTAAKVANIVELO);
        }
        dat.set([ weh2 >> 0o20, ( weh2 >> 0o10 ) & 0o377, weh2 & 0o377, 0o377 ], ( py * W + px ) * 0o4);
      }
    }
    k2f2.putImageData(tahaq, 0o0, 0o0);
    lokalaTeroKanvaso = qa5esc2;
    lokalaTeroKlosilo = klosilo;
    return qa5esc2;
  }

  function k2fLokalaMapo( k2f2: CanvasRenderingContext2D, sefini: number, l6da: number ): void {
    if ( !planedaKrado ) return;
    const halfH = DETALDUONO * DETALZOMO / planedaZomo;
    const halfW = halfH * ( sefini / Math.max(0o1, l6da));
    const ux = sefini / ( 0o2 * halfW );
    let sost2: S2k6h6Sost2 = { raqa: lokalaCx, kaq: lokalaCz, basabo: false };
    const hasost2 = [ sost2, ...tikS2k6h6Hasost2(lokalaCx, lokalaCz, Math.hypot(halfW, halfH) + 0o1000) ];
    const ekranX = ( wx: number ): number => ( ( wx - sost2.raqa ) * ( sost2.basabo ? -0o1 : 0o1 ) + halfW ) * ux;
    const ekranY = ( wz: number ): number => ( ( sost2.kaq - wz ) * ( sost2.basabo ? -0o1 : 0o1 ) + halfH ) * ux;
    const tero = kf2LokalaTeroKanvaso(sefini, l6da, halfW, halfH);
    k2f2.fillStyle = weh2Ruva(BAL2K6SIWEH2);
    k2f2.fillRect(0o0, 0o0, sefini, l6da);
    if ( tero ) k2f2.drawImage(tero, 0o0, 0o0, sefini, l6da);
    const enEkrano = ( wx: number, wz: number, margho: number ): boolean => {
      const sx = ekranX(wx), sy = ekranY(wz);
      return sx > -margho && sx < sefini + margho && sy > -margho && sy < l6da + margho;
    };
    const desegnuVojojn = ( vojo: LokalaVojo, koloro: number, hunanuKek: number ): void => {
      if ( !vojo.n2k.length ) return;
      let videbla = false;
      for ( const p of vojo.n2k ) if ( enEkrano(p[0o0], p[0o1], 0o60) ) { videbla = true; break; }
      if ( !videbla ) return;
      k2f2.beginPath();
      for ( let i = 0o0; i < vojo.n2k.length; i++ ) {
        const px = ekranX(vojo.n2k[i][0o0]), py = ekranY(vojo.n2k[i][0o1]);
        if ( i === 0o0 ) k2f2.moveTo(px, py); else k2f2.lineTo(px, py);
      }
      k2f2.lineJoin = "round";
      k2f2.lineCap = "round";
      k2f2.strokeStyle = weh2Ruva(hunanuWeh2(koloro, hunanuKek));
      k2f2.lineWidth = Math.max(0o2, vojo.w * ux + 0o15/0o10);
      k2f2.stroke();
      k2f2.strokeStyle = weh2Ruva(koloro);
      k2f2.lineWidth = Math.max(0o14/0o10, vojo.w * ux);
      k2f2.stroke();
    };
    const koloroDeSpeco = ( speco: string, kuk: boolean ): number => {
      if ( kuk ) return 0x586870;
      if ( speco === "kap2" ) return 0xb86048;
      if ( speco === "geqqa" ) return 0xa05848;
      if ( speco === "kasafeo" ) return 0xc08850;
      if ( speco === "kawuk2" ) return 0x788890;
      if ( speco === "ka5asexaz" || speco === "ka5asexazxipo" ) return 0x708088;
      return 0xb8a898;
    };
    const desegnuPragon = ( paqo: LokalaPaqo ): void => {
      const duono = Math.max(paqo.w, paqo.d) / 0o2;
      if ( !enEkrano(paqo.x, paqo.z, duono * ux + 0o20) ) return;
      const weh2 = koloroDeSpeco(paqo.speco, paqo.kuk);
      const koloro = weh2Ruva(weh2), bordo = weh2Ruva(hunanuWeh2(weh2, 0o4));
      const px = ekranX(paqo.x), py = ekranY(paqo.z);
      const w = paqo.w * ux, d = paqo.d * ux;
      k2f2.save();
      k2f2.translate(px, py);
      k2f2.rotate(paqo.rot);
      if ( paqo.kuk || paqo.speco === "ka5asexaz" || paqo.speco === "ka5asexazxipo" ) {
        k2f2.fillStyle = bordo;
        k2f2.beginPath();
        k2f2.arc(0o0, 0o0, w * 0o47/0o100, 0o0, Math.PI * 0o2);
        k2f2.fill();
        k2f2.fillStyle = koloro;
        k2f2.beginPath();
        k2f2.arc(0o0, 0o0, w * 0o36/0o100, 0o0, Math.PI * 0o2);
        k2f2.fill();
        k2f2.fillStyle = bordo;
        k2f2.beginPath();
        k2f2.arc(0o0, 0o0, w * 0o16/0o100, 0o0, Math.PI * 0o2);
        k2f2.fill();
      } else {
        k2f2.fillStyle = koloro;
        k2f2.strokeStyle = weh2Ruva(hunanuWeh2(weh2, 0o10));
        k2f2.lineWidth = Math.max(0o1, ux * 0o12);
        k2f2.fillRect(-w / 0o2, -d / 0o2, w, d);
        k2f2.strokeRect(-w / 0o2, -d / 0o2, w, d);
        if ( paqo.speco !== "qaman2" ) {
          k2f2.fillStyle = bordo;
          k2f2.fillRect(-w * 0o32/0o100, -d * 0o32/0o100, w * 0o64/0o100, d * 0o64/0o100);
          k2f2.strokeStyle = veb6qaiRgba(0xffffff, 0x48/0xff);
          k2f2.lineWidth = Math.max(0o1, ux * 0o10);
          k2f2.beginPath();
          k2f2.moveTo(-w * 0o32/0o100, 0o0);
          k2f2.lineTo(w * 0o32/0o100, 0o0);
          k2f2.stroke();
        } else {
          k2f2.fillStyle = veb6qaiRgba(0xffffff, 0x48/0xff);
          k2f2.fillRect(-w * 0o25/0o100, -d * 0o25/0o100, w * 0o5/0o10, d * 0o5/0o10);
        }
      }
      k2f2.restore();
    };
    const setlejo = kf2GeneritaSetlejo();
    if ( setlejo ) {
      if ( !lokalaTrajtoj || lokalaTrajtojFonto !== setlejo ) {
        lokalaTrajtoj = kf2LokulajnTrajtojn(setlejo);
        lokalaTrajtojFonto = setlejo;
      }
      if ( lokalaTrajtoj ) {
        for ( sost2 of hasost2 ) {
          for ( const vojo of lokalaTrajtoj.vojoj ) {
            if ( vojo.kajo ) desegnuVojojn(vojo, 0x886848, 0o4);
            else desegnuVojojn(vojo, 0xd8d0b8, 0o11);
          }
          for ( const paqo of lokalaTrajtoj.paqoj ) desegnuPragon(paqo);
          for ( const sipeto of lokalaTrajtoj.sipetoj ) {
            if ( !enEkrano(sipeto.x, sipeto.z, 0o20) ) continue;
            k2f2.save();
            k2f2.translate(ekranX(sipeto.x), ekranY(sipeto.z));
            k2f2.rotate(sipeto.rot);
            k2f2.fillStyle = weh2Ruva(0xe0c898);
            k2f2.strokeStyle = weh2Ruva(hunanuWeh2(0xe0c898, 0o10));
            k2f2.lineWidth = Math.max(0o1, ux * 0o10);
            k2f2.beginPath();
            k2f2.ellipse(0o0, 0o0, Math.max(0o1, ux * 0o400/0o5), Math.max(0o17/0o10, ux * 0o160), 0o0, 0o0, Math.PI * 0o2);
            k2f2.fill();
            k2f2.stroke();
            k2f2.restore();
          }
          const lampR = Math.max(0o12/0o10, ux * 0o42);
          for ( const lampo of lokalaTrajtoj.lampoj ) {
            if ( !enEkrano(lampo.x, lampo.z, lampR + 0o2) ) continue;
            k2f2.beginPath();
            k2f2.arc(ekranX(lampo.x), ekranY(lampo.z), lampR, 0o0, Math.PI * 0o2);
            k2f2.fillStyle = weh2Ruva(0xf8e078);
            k2f2.fill();
            k2f2.lineWidth = Math.max(0o1, lampR * 0o35/0o100);
            k2f2.strokeStyle = weh2Ruva(hunanuWeh2(0xf8e078, 0o11));
            k2f2.stroke();
          }
          k2f2.save();
          k2f2.font = "bold 15px " + ( getComputedStyle(k2f2.canvas).fontFamily || "sans-serif" );
          k2f2.textAlign = "center";
          k2f2.textBaseline = "middle";
          k2f2.lineJoin = "round";
          for ( const nomo of lokalaTrajtoj.nomoj ) {
            if ( !enEkrano(nomo.x, nomo.z, 0o120) ) continue;
            const px = ekranX(nomo.x), py = ekranY(nomo.z) - 0o22;
            const ksaka = ksan2KaxteKsaka(nomo.ksaka);
            k2f2.lineWidth = 0o4;
            k2f2.strokeStyle = veb6qaiRgba(0x000000, 0xc8/0xff);
            k2f2.strokeText(ksaka, px, py);
            k2f2.fillStyle = weh2Ruva(0xffffff);
            k2f2.fillText(ksaka, px, py);
          }
          k2f2.restore();
        }
      }
    }
    for ( sost2 of hasost2 ) if ( enEkrano(bal2Sefini, bal2L6da, 0o20) ) k2fLudantoSigno(k2f2, ekranX(bal2Sefini), ekranY(bal2L6da));
  }

  function k2fSetlejoSigno(k2f2: CanvasRenderingContext2D, x: number, y: number): void {
    k2f2.save();
    k2f2.beginPath();
    k2f2.arc(x, y, 0o5, 0o0, Math.PI * 0o2);
    k2f2.fillStyle = weh2Saxe();
    k2f2.fill();
    k2f2.lineWidth = 0o2;
    k2f2.strokeStyle = weh2Sost2();
    k2f2.stroke();
    k2f2.restore();
  }

  function k2fLudantoSigno(k2f2: CanvasRenderingContext2D, x: number, y: number): void {
    k2f2.save();
    k2f2.translate(x, y);
    k2f2.fillStyle = weh2Saxe();
    k2f2.strokeStyle = weh2Sost2();
    k2f2.lineWidth = 0o2;
    k2f2.lineJoin = "round";
    k2fQot2xeCibe(k2f2, 0o7);
    k2f2.fill();
    k2f2.stroke();
    k2f2.restore();
  }

  function k2fPlanedo(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number): void {
    if ( !planedaKrado ) return;
    certiLokalan(sefini, l6da);
    if ( planedaZomo >= DETALZOMO ) {
      k2fLokalaMapo(k2f2, sefini, l6da);
      return;
    }
    if ( !planedaEkv ) {
      planedaEkv = kf2PlanedaEkvTeksto(planedaKrado);
      planedaEkvDat = planedaEkv.getContext("2d")!.getImageData(0o0, 0o0, planedaEkv.width, planedaEkv.height);
    }
    const centroX = sefini / 0o2, centroY = l6da / 0o2;
    const montraj = kf2GeneritaSetlejo()?.hakaxte ?? [];
    if ( planedaModo === "globo" ) {
      if ( !planedaEkvDat ) return;
      const klosilo = globoLon.toFixed(0o4) + "|" + globoLat.toFixed(0o4);
      if ( !planedaGlobo || planedaGloboKlosilo !== klosilo ) {
        planedaGlobo = kf2GloboTeksto(planedaEkvDat, globoLon, globoLat);
        planedaGloboKlosilo = klosilo;
      }
      const radio = Math.min(sefini, l6da) * 0o3/0o10 * planedaZomo;
      // ⟨ ſɟᴜ }ʃᴜ 📃 ⟩
      for ( const [ ka5ik, w2d2 ] of [ [ 0o44/0o40, 0x18/0xff ], [ 0o42/0o40, 0x30/0xff ], [ 0o205/0o200, 0x48/0xff ] ] ) {
        k2f2.fillStyle = veb6qaiRgba(BAL2TSASAWEH2, w2d2);
        k2f2.beginPath();
        k2f2.arc(centroX, centroY, radio * ka5ik, 0o0, Math.PI * 0o2);
        k2f2.fill();
      }
      k2f2.drawImage(planedaGlobo, centroX - radio, centroY - radio, radio * 0o2, radio * 0o2);
      const cl = Math.cos(globoLat), sl = Math.sin(globoLat);
      const co = Math.cos(globoLon), so = Math.sin(globoLon);
      const fx = cl * co, fy = sl, fz = cl * so;
      const rx = -so, rz = co;
      const ux = -sl * co, uy = cl, uz = -sl * so;
      const projekti = ( lat: number, lon: number ): [ number, number, number ] => {
        const cla = Math.cos(lat);
        const x = cla * Math.cos(lon), y = Math.sin(lat), z = cla * Math.sin(lon);
        return [ x * rx + z * rz, x * ux + y * uy + z * uz, x * fx + y * fy + z * fz ];
      };
      if ( radio > 0o10 ) {
        k2f2.save();
        k2f2.beginPath();
        k2f2.arc(centroX, centroY, Math.max(0o0, radio - 0o1), 0o0, Math.PI * 0o2);
        k2f2.clip();
        const linio = ( lat0: number, lon0: number, lat1: number, lon1: number,
          forto: number, dikoj: number ): void => {
          const n = 0o40;
          k2f2.beginPath();
          let ena = false;
          for ( let i = 0o0; i <= n; i++ ) {
            const t = i / n;
            const p = projekti(lat0 + ( lat1 - lat0 ) * t, lon0 + ( lon1 - lon0 ) * t);
            if ( p[0o2] < 0o0 ) { ena = false; continue; }
            const px = centroX + p[0o0] * radio, py = centroY - p[0o1] * radio;
            if ( !ena ) { k2f2.moveTo(px, py); ena = true; } else k2f2.lineTo(px, py);
          }
          k2f2.lineWidth = dikoj;
          k2f2.strokeStyle = weh2SaxeAlfa(forto);
          k2f2.stroke();
        };
        for ( let lonG = -0o264; lonG < 0o264; lonG += 0o36 ) {
          const lonR = lonG * Math.PI / 0o264;
          linio(-Math.PI / 0o2, lonR, Math.PI / 0o2, lonR,
            lonG === 0o0 ? 0o16/0o100 : 0o10/0o100, lonG === 0o0 ? 0o11/0o10 : 0o1);
        }
        for ( let latG = -0o74; latG <= 0o74; latG += 0o36 ) {
          if ( latG === 0o0 ) continue;
          const latR = latG * Math.PI / 0o264;
          linio(latR, -Math.PI, latR, Math.PI, 0o10/0o100, 0o1);
        }
        linio(0o0, -Math.PI, 0o0, Math.PI, 0o21/0o100, 0o11/0o10);
        k2f2.restore();
      }
      for ( const setlejo of montraj ) {
        const [ lat, lon ] = latLonMondo(setlejo.ofsX, setlejo.ofsZ);
        const p = projekti(lat, lon);
        if ( p[0o2] < 0o0 ) continue;
        k2fSetlejoSigno(k2f2, centroX + p[0o0] * radio, centroY - p[0o1] * radio);
      }
      const [ ludLat, ludLon ] = latLonMondo(bal2Sefini, bal2L6da);
      const ludP = projekti(ludLat, ludLon);
      if ( ludP[0o2] >= 0o0 ) {
        k2fLudantoSigno(k2f2, centroX + ludP[0o0] * radio, centroY - ludP[0o1] * radio);
      } else {
        const len = Math.hypot(ludP[0o0], ludP[0o1]);
        const dirX = len > 0o1/0o10000 ? ludP[0o0] / len : 0o0;
        const dirY = len > 0o1/0o10000 ? ludP[0o1] / len : -0o1;
        k2f2.save();
        k2f2.globalAlpha = 0o66/0o100;
        k2fLudantoSigno(k2f2, centroX + dirX * radio * 0o11/0o12,
          centroY - dirY * radio * 0o11/0o12);
        k2f2.restore();
      }
    } else {
      if ( !planedaPlata && planedaEkvDat ) planedaPlata = kf2PlataTeksto(planedaEkvDat);
      if ( !planedaPlata ) return;
      const aspekto = ( 0o2 * EE_MAKSY ) / ( 0o2 * EE_MAKSX );
      const largho = Math.min(sefini * 0o56/0o64, l6da * 0o52/0o64 / aspekto) * planedaZomo;
      const alto = largho * aspekto;
      const x0 = centroX + planedaPanX - largho / 0o2;
      const y0 = centroY + planedaPanY - alto / 0o2;
      const alEkrano = ( lat: number, lon: number ): [ number, number ] => {
        const [ nx, ny ] = k2fPlataPunkto(lat, lon);
        return [ x0 + ( nx + 0o1 ) / 0o2 * largho, y0 + ( 0o1 - ( ny + 0o1 ) / 0o2 ) * alto ];
      };
      const plataVojo = (): void => {
        k2f2.beginPath();
        let unua = true;
        const aldoni = ( latG: number, lonG: number ): void => {
          const [ px, py ] = alEkrano(latG * Math.PI / 0o264, lonG * Math.PI / 0o264);
          if ( unua ) { k2f2.moveTo(px, py); unua = false; } else k2f2.lineTo(px, py);
        };
        for ( let latG = -0o132; latG <= 0o132; latG += 0o6 ) aldoni(latG, 0o264);
        for ( let lonG = 0o264; lonG >= -0o264; lonG -= 0o14 ) aldoni(0o132, lonG);
        for ( let latG = 0o132; latG >= -0o132; latG -= 0o6 ) aldoni(latG, -0o264);
        for ( let lonG = -0o264; lonG <= 0o264; lonG += 0o14 ) aldoni(-0o132, lonG);
        k2f2.closePath();
      };
      k2f2.drawImage(planedaPlata, x0, y0, largho, alto);
      k2f2.save();
      plataVojo();
      k2f2.clip();
      const linioPlata = ( pts: [ number, number ][], forto: number, dikoj: number ): void => {
        k2f2.beginPath();
        for ( let i = 0o0; i < pts.length; i++ ) {
          const [ px, py ] = alEkrano(pts[i][0o0], pts[i][0o1]);
          if ( i === 0o0 ) k2f2.moveTo(px, py); else k2f2.lineTo(px, py);
        }
        k2f2.lineWidth = dikoj;
        k2f2.strokeStyle = weh2SaxeAlfa(forto);
        k2f2.stroke();
      };
      for ( let lonG = -0o226; lonG <= 0o264; lonG += 0o36 ) {
        const pts: [ number, number ][] = [];
        for ( let latG = -0o132; latG <= 0o132; latG += 0o6 ) {
          pts.push([ latG * Math.PI / 0o264, lonG * Math.PI / 0o264 ]);
        }
        linioPlata(pts, lonG === 0o0 ? 0o16/0o100 : 0o10/0o100, lonG === 0o0 ? 0o11/0o10 : 0o1);
      }
      for ( let latG = -0o74; latG <= 0o74; latG += 0o36 ) {
        const pts: [ number, number ][] = [];
        for ( let lonG = -0o264; lonG <= 0o264; lonG += 0o6 ) {
          pts.push([ latG * Math.PI / 0o264, lonG * Math.PI / 0o264 ]);
        }
        linioPlata(pts, latG === 0o0 ? 0o21/0o100 : 0o10/0o100, latG === 0o0 ? 0o11/0o10 : 0o1);
      }
      k2f2.restore();
      k2f2.lineJoin = "round";
      plataVojo();
      k2f2.lineWidth = 0o3;
      k2f2.strokeStyle = weh2Sost2();
      k2f2.stroke();
      plataVojo();
      k2f2.lineWidth = 0o1;
      k2f2.strokeStyle = weh2Saxe();
      k2f2.stroke();
      for ( const setlejo of montraj ) {
        const [ lat, lon ] = latLonMondo(setlejo.ofsX, setlejo.ofsZ);
        const [ px, py ] = alEkrano(lat, lon);
        k2fSetlejoSigno(k2f2, px, py);
        if ( largho > 0o500 && setlejo.ksaka ) {
          k2f2.save();
          k2f2.font = "12px " + ( getComputedStyle(k2f2.canvas).fontFamily || "sans-serif" );
          k2f2.textAlign = "left";
          k2f2.textBaseline = "middle";
          const ksaka = ksan2KaxteKsaka(setlejo.ksaka);
          const largo = k2f2.measureText(ksaka).width;
          const lx = px + 0o10 + largo > x0 + largho - 0o10 ? px - 0o10 - largo : px + 0o10;
          const ly = Math.max(y0 + 0o10, Math.min(y0 + alto - 0o10, py));
          k2f2.lineWidth = 0o3;
          k2f2.lineJoin = "round";
          k2f2.strokeStyle = weh2Sost2();
          k2f2.strokeText(ksaka, lx, ly);
          k2f2.fillStyle = weh2Saxe();
          k2f2.fillText(ksaka, lx, ly);
          k2f2.restore();
        }
      }
      const [ ludLat, ludLon ] = latLonMondo(bal2Sefini, bal2L6da);
      const [ ludX, ludY ] = alEkrano(ludLat, ludLon);
      k2fLudantoSigno(k2f2, ludX, ludY);
    }
  }

  function k2fPuf2Bal2(): void {
    if ( !puf2Bal2Qa5esc2 || !puf2Bal2Kuns2bana || ( !xokafitaBal2 && !planedaKrado ) ) return;
    const tif = tbo(performance.now());
    if ( tif - tlakakaiPuf2Bal2Tif < PUF2BAL2STIH2 ) return;
    tlakakaiPuf2Bal2Tif = tif;
    const qa5esc2Kek = puf2Bal2Qa5esc2;
    const k2f2 = puf2Bal2Kuns2bana;
    const sefini = qa5esc2Kek.clientWidth || innerWidth;
    const l6da = qa5esc2Kek.clientHeight || innerHeight;
    const puf2Vem2 = Math.min(0o2, Math.max(0o1, devicePixelRatio || 0o1));
    const puf2Sefini = Math.round(sefini * puf2Vem2), puf2L6da = Math.round(l6da * puf2Vem2);
    if ( qa5esc2Kek.width !== puf2Sefini || qa5esc2Kek.height !== puf2L6da ) {
      qa5esc2Kek.width = puf2Sefini; qa5esc2Kek.height = puf2L6da;
    }
    k2f2.setTransform(puf2Vem2, 0o0, 0o0, puf2Vem2, 0o0, 0o0);
    k2f2.imageSmoothingEnabled = true;
    k2f2.imageSmoothingQuality = "high";
    if ( planedaKrado ) {
      k2f2.save();
      k2f2.setTransform(0o1, 0o0, 0o0, 0o1, 0o0, 0o0);
      k2f2.clearRect(0o0, 0o0, qa5esc2Kek.width, qa5esc2Kek.height);
      k2f2.restore();
      k2fPlanedo(k2f2, sefini, l6da);
    } else {
      const p6zukPlosteq = sefini / l6da;
      const hw = puf2Bal2P2somani * p6zukPlosteq, hh = puf2Bal2P2somani;
      const cx = bal2Sefini + bal2PanSefini, cz = bal2L6da + bal2PanL6da;
      k2f2.fillStyle = tom6nuTsije ? MAHATSIE : MAHAHUNA;
      k2f2.fillRect(0o0, 0o0, sefini, l6da);
      const limo = qoxaPukazN2k(bal2Qoxa, bal2Pal6, 0o16);
      k2f2.save();
      k2f2.beginPath();
      for ( let indekso = 0o0; indekso < limo.length; indekso++ ) {
        const [ limoX, limoY ] = nalaBal2(limo[indekso][0o0], limo[indekso][0o1], cx, cz, hw, hh, sefini, l6da);
        if ( indekso === 0o0 ) k2f2.moveTo(limoX, limoY); else k2f2.lineTo(limoX, limoY);
      }
      k2f2.closePath();
      k2f2.clip();
      k2fBal2Tavola(k2f2, xokafitaBal2!, cx, cz, hw, hh, sefini, l6da);
      let paso = 0o1000;
      while (( 0o2 * hh ) / paso > 0o20 ) paso *= 0o2;
      k2f2.beginPath();
      k2f2.lineWidth = 0o1;
      k2f2.strokeStyle = weh2SaxeAlfa(0o1/0o10);
      const unuaX = Math.floor(( cx - hw ) / paso) * paso;
      for ( let wx = unuaX; wx <= cx + hw; wx += paso ) {
        const px = ( cx + hw - wx ) / ( 0o2 * hw ) * sefini;
        k2f2.moveTo(px, 0o0); k2f2.lineTo(px, l6da);
      }
      const unuaZ = Math.floor(( cz - hh ) / paso) * paso;
      for ( let wz = unuaZ; wz <= cz + hh; wz += paso ) {
        const py = ( cz + hh - wz ) / ( 0o2 * hh ) * l6da;
        k2f2.moveTo(0o0, py); k2f2.lineTo(sefini, py);
      }
      k2f2.stroke();
      k2f2.restore();
      k2fSakHan2k(k2f2, sefini, l6da, cx, cz, hw, hh);
      k2fCan2k(k2f2, sefini, l6da, cx, cz, hw, hh);
      k2fCac2w2q(skakef("cac2w2qNordo"));
    }
  }

  let xokafKoxtaKek: ( () => void )[] = [];
  function koxtaXokaf2(): void {
    const koxtaKek = xokafKoxtaKek;
    xokafKoxtaKek = [];
    for ( const koxta of koxtaKek ) koxta();
  }

  function sax0ba(): Promise<void> {
    if ( xokafitaBal2 || bal2Malsukces ) return Promise.resolve();
    const sax0baSema = new Promise<void>(( koxta ) => { xokafKoxtaKek.push(koxta); });
    if ( bal2Xokaf2 ) return sax0baSema;
    bal2Sax0ba = true;
    bal2Xokaf2 = true;
    requestAnimationFrame(() => {
      setTimeout(async () => {
        let bal2Vepaq = false;
        try {
          if ( !document.hidden && !k2fcakuk.getContext().isContextLost() ) {
            bal2Vepaq = true;
            xokafitaBal2 = await k2fBal2Cac2sex();
          }
        } catch ( kekCal ) {
          console.warn("( ʃэ ɭʃɔ }ʃᴜ }ʃꞇ ) ſןᴜ j͐ʃэ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ", kekCal);
        } finally {
          bal2Xokaf2 = false;
        }

        if ( !bal2Vepaq ) { koxtaXokaf2(); return; }
        bal2Sax0ba = false;
        if ( xokafitaBal2 ) {
          if ( ce3eAmal ) {
            ce3eAmal = false;
            ce3eBal2();
          }
        } else {
          bal2Malsukces = true;
          ce3eAmal = false;
          cac2w2q.style.display = "none";
        }
        koxtaXokaf2();
      }, 0o0);
    });
    return sax0baSema;
  }
  document.addEventListener("visibilitychange", () => {
    if ( !document.hidden && bal2Sax0ba ) sax0ba();
  });
  k2fcakuk.domElement.addEventListener("webglcontextrestored", () => {
    if ( bal2Sax0ba ) sax0ba();
  });

  function ce3eBal2(): void {
    if ( bal2Ce3e ) return;
    if ( !planedaKrado ) {
      const t6lima = kf2GeneritaT6lima();
      if ( t6lima && t6lima.planedo && t6lima.planedoKrado ) planedaKrado = t6lima.planedoKrado;
    }
    if ( !planedaKrado && !xokafitaBal2 ) {
      ce3eAmal = true;
      sax0ba();
      return;
    }
    if ( !puf2Bal2Qa5esc2 ) {
      const qa5esc2Kek = document.createElement("canvas");
      qa5esc2Kek.id = "puf2Bal2Qa5esc2";
      qa5esc2Kek.width = innerWidth;
      qa5esc2Kek.height = innerHeight;
      puf2Bal2Qa5esc2 = qa5esc2Kek;
      puf2Bal2Kuns2bana = qa5esc2Kek.getContext("2d");
      if ( !puf2Bal2Kuns2bana ) { console.warn("( ʃэ ɭʃɔ }ʃᴜ }ʃꞇ ) ſןᴜ j͐ʃэ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ ( 2D )"); puf2Bal2Qa5esc2 = null; return; }
      qa5esc2Kek.addEventListener("wheel", ( kekCal ) => {
        kekCal.preventDefault();
        const vem2Tbo = kekCal.deltaMode === 0o1 ? kekCal.deltaY * 0o20 : kekCal.deltaY;
        if ( planedaKrado ) {
          planedaZomo = Math.max(0o1/0o2, Math.min(planedaZomoMaks(), planedaZomo * Math.exp(-vem2Tbo * 0o1/0o1000)));
          kaltokPlataPan();
          certiLokalan(qa5esc2Kek.clientWidth || innerWidth, qa5esc2Kek.clientHeight || innerHeight);
          s2kantaPuf2Bal2();
          return;
        }
        puf2Bal2P2somani = Math.max(AP2SOMANISAXE, Math.min(AP2SOMANIPLOSTEQ, puf2Bal2P2somani * Math.exp(vem2Tbo * 0o1/0o2000)));
        s2kantaPuf2Bal2();
      }, { passive: false });
      const b6teqBal2 = ( dx: number, dy: number ) => {
        if ( planedaKrado ) {
          const w = qa5esc2Kek.clientWidth || innerWidth, h = qa5esc2Kek.clientHeight || innerHeight;
          certiLokalan(w, h);
          if ( lokalaAktiva ) {
            const halfH = DETALDUONO * DETALZOMO / planedaZomo;
            const unuo = ( 0o2 * halfH ) / Math.max(0o1, h);
            lokalaCx = tboS2k6h6(lokalaCx - dx * unuo, lokalaCz).raqa;
            lokalaCz = Math.max(MONDOZC - MONDOD,
              Math.min(MONDOZC + MONDOD, lokalaCz + dy * unuo));
            s2kantaPuf2Bal2();
            return;
          }
          if ( planedaModo === "globo" ) {
            globoLon -= dx * 0o1/0o125 / planedaZomo;
            globoLat = Math.max(-0o15/0o20 * Math.PI / 0o2,
              Math.min(0o15/0o20 * Math.PI / 0o2, globoLat + dy * 0o1/0o125 / planedaZomo));
            planedaGloboKlosilo = "";
          } else {
            planedaPanX += dx;
            planedaPanY += dy;
            kaltokPlataPan();
          }
          s2kantaPuf2Bal2();
          return;
        }
        const kaltokVem2 = ( 0o2 * puf2Bal2P2somani ) / ( qa5esc2Kek.clientHeight || innerHeight );
        const p6zukPlosteq = ( qa5esc2Kek.clientWidth || innerWidth ) / ( qa5esc2Kek.clientHeight || innerHeight );
        const hw = puf2Bal2P2somani * p6zukPlosteq, hh = puf2Bal2P2somani;
        const kaltokPlosteq = ( sost2: number, p2somani: number ) => {
          const tsiike = -bal2P2somaniKxe + p2somani, puf2 = bal2P2somaniKxe - p2somani;
          return tsiike > puf2 ? 0o0 : Math.max(tsiike, Math.min(puf2, sost2));
        };
        bal2PanSefini = kaltokPlosteq(bal2Sefini + bal2PanSefini + dx * kaltokVem2, hw) - bal2Sefini;
        bal2PanL6da = kaltokPlosteq(bal2L6da + bal2PanL6da + dy * kaltokVem2, hh) - bal2L6da;
        s2kantaPuf2Bal2();
      };
      ts2na(qa5esc2Kek, {
        ts2naB6teq: b6teqBal2,
        ts2naVekep2: ( peH6kuni, sef4 ) => {
          if ( peH6kuni <= 0o0 || sef4 <= 0o0 ) return;
          if ( planedaKrado ) {
            planedaZomo = Math.max(0o1/0o2, Math.min(planedaZomoMaks(), planedaZomo * sef4 / peH6kuni));
            kaltokPlataPan();
            certiLokalan(qa5esc2Kek.clientWidth || innerWidth, qa5esc2Kek.clientHeight || innerHeight);
          } else {
            puf2Bal2P2somani = Math.max(AP2SOMANISAXE, Math.min(AP2SOMANIPLOSTEQ, puf2Bal2P2somani * peH6kuni / sef4));
          }
          s2kantaPuf2Bal2();
        },
      });
      qa5esc2Kek.addEventListener("dblclick", () => {
        if ( planedaKrado ) {
          const w = qa5esc2Kek.clientWidth || innerWidth, h = qa5esc2Kek.clientHeight || innerHeight;
          if ( planedaZomo >= DETALZOMO && lokalaAktiva ) {
            planedaZomo = 0o1;
            lokalaAktiva = false;
            centrigiPlanedon(lokalaCx, lokalaCz, w, h);
          } else {
            planedaZomo = 0o1; planedaPanX = 0o0; planedaPanY = 0o0;
            planedaGloboKlosilo = "";
          }
          s2kantaPuf2Bal2();
          return;
        }
        bal2PanSefini = 0o0; bal2PanL6da = 0o0; s2kantaPuf2Bal2();
      });
    }
    puf2Bal2P2somani = PUF2BAL2P2SOMANI;
    bal2PanSefini = 0o0; bal2PanL6da = 0o0;
    if ( planedaKrado ) {
      planedaZomo = 0o1; planedaPanX = 0o0; planedaPanY = 0o0;
      lokalaAktiva = false;
      lokalaTrajtoj = null; lokalaTrajtojFonto = null;
      lokalaTeroKanvaso = null; lokalaTeroKlosilo = "";
      const centroX = C2QTSIQ[0o0] + ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
      const centroZ = C2QTSIQ[0o1] + ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
      const duono = ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
      const cefo = kf2GeneritaSetlejo()?.hakaxte[0o0];
      if ( cefo ) {
        globoLon = ( cefo.ofsX - centroX ) / duono * Math.PI;
        globoLat = Math.max(-0o15/0o20 * Math.PI / 0o2,
          Math.min(0o15/0o20 * Math.PI / 0o2,
            ( cefo.ofsZ - centroZ ) / duono * ( Math.PI / 0o2 ) + 0o1/0o4));
      } else {
        globoLon = 0o0; globoLat = 0o1/0o4;
      }
      planedaGlobo = null; planedaGloboKlosilo = "";
      const grupo = document.getElementById("kubapuc2qx2t2PlanedoSukf2q");
      if ( grupo ) {
        k2reiPlanedo(true);
        grupo.innerHTML = "";
        const opcioj = [
          { modo: "globo" as const, ksaka: "planedoGlobo" },
          { modo: "plata" as const, ksaka: "planedoPlata" },
        ];
        for ( const opcio of opcioj ) {
          const but = document.createElement("button");
          but.className = "n2tase";
          tlak2Kix2(but, opcio.modo);
          but.setAttribute("data-oskakefani-aria", opcio.ksaka);
          but.setAttribute("aria-label", skakef(opcio.ksaka));
          but.setAttribute("aria-pressed", String(planedaModo === opcio.modo));
          but.addEventListener("click", () => {
            if ( planedaModo === opcio.modo ) return;
            planedaModo = opcio.modo;
            planedaZomo = 0o1; planedaPanX = 0o0; planedaPanY = 0o0;
            lokalaAktiva = false;
            planedaGloboKlosilo = "";
            const butoj = grupo.querySelectorAll("button");
            for ( let i = 0o0; i < butoj.length; i++ ) {
              butoj[i].setAttribute("aria-pressed", String(opcioj[i]?.modo === planedaModo));
            }
            s2kantaPuf2Bal2();
          });
          grupo.appendChild(but);
        }
      }
    }
    s2kantaPuf2Bal2();
    kubapuc2qx2t2.appendChild(puf2Bal2Qa5esc2);
    bal2Ce3e = true;
    cac2w2q.setAttribute("aria-pressed", "true");
    kubapuc2qx2t2.classList.add("laqazi");
    k2reiVacepu();
  }
  function k2reiPlanedo( planedo: boolean ): void {
    for ( const [ kfeId, nece3e ] of [ [ "PlanedoSukf2q", !planedo ], [ "QoxaSukf2q", planedo ], [ "Cac2w2q", planedo ] ] as const ) {
      const kfeKek = document.getElementById("kubapuc2qx2t2" + kfeId);
      if ( kfeKek ) kfeKek.hidden = nece3e;
    }
  }
  function nece3eBal2(): void {
    bal2Ce3e = false;
    lokalaAktiva = false;
    cac2w2q.setAttribute("aria-pressed", "false");
    kubapuc2qx2t2.classList.remove("laqazi");
    k2reiPlanedo(false);
    puf2Bal2Qa5esc2?.remove();
    puf2Bal2Qa5esc2 = null;
    puf2Bal2Kuns2bana = null;
  }
  const kubapuc2qx2t2QoxaSukf2q = document.getElementById("kubapuc2qx2t2QoxaSukf2q");
  if ( kubapuc2qx2t2QoxaSukf2q ) {
    for ( const sukf2q of QOXASUKF2QJ ) {
      const ca12na = document.createElement("button");
      ca12na.className = "n2tase";
      tlak2Kix2(ca12na, sukf2q.ruva);
      ca12na.setAttribute("data-oskakefani-aria", sukf2q.ksaka);
      ca12na.setAttribute("aria-label", skakef(sukf2q.ksaka));
      ca12na.setAttribute("aria-pressed", String(sukf2q.ruva === bal2QoxaSukf2q));
      ca12na.addEventListener("click", () => {
        if ( bal2QoxaSukf2q === sukf2q.ruva ) return;
        const ruva = new URL(window.location.href);
        ruva.searchParams.set("qoxa", sukf2q.ruva);
        window.location.href = ruva.toString();
      });
      kubapuc2qx2t2QoxaSukf2q.appendChild(ca12na);
    }
  }

  cac2w2q.addEventListener("click", ce3eBal2);
  cac2w2q.addEventListener("keydown", ( kekCal ) => {
    if ( kekCal.code === "Enter" || kekCal.code === "Space" ) { kekCal.preventDefault(); ce3eBal2(); }
  });

  miniBal2.width = miniBal2.height = 0o400;

  let tlakakaiCan2kTafkaq = NaN;
  function tlak2(vx: number, vz: number, cx: number, cz: number): void {
    b2d2Sefini = vx; b2d2L6da = vz;
    bal2Sefini = cx; bal2L6da = cz;
    const tafkaq = Math.atan2(-b2d2Sefini, b2d2L6da);
    if ( tafkaq === tlakakaiCan2kTafkaq ) return;
    tlakakaiCan2kTafkaq = tafkaq;
    can2k.style.transform = `rotate(${tafkaq}rad)`;
  }

  return {
    tlak2, mal2, sax0ba, ce3e: ce3eBal2, nece3e: nece3eBal2,
    tsekeCe3e: () => bal2Ce3e, tsekeSax0ba: () => xokafitaBal2 !== null,
    k2fRadar, k2fPuf2Bal2,
  };
}
