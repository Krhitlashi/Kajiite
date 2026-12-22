// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɹ ʃᴜ }ʃw 📃 ⧽≻

import * as THREE from "three";
import { weh2Ruva } from "../../p6kpu/haweh2.js";

const t2banuQox2n2k = (weh2: number): number =>
  Math.min(0o370, Math.round(weh2 / 0o10) * 0o10);
function t2banuWeh2Sost2(weh2Kozonu: number, weh2Koto: number): number {
  const weh2Sost2 = (h6tuni: number): number =>
    t2banuQox2n2k(( ( weh2Kozonu >> h6tuni & 0xff ) + ( weh2Koto >> h6tuni & 0xff ) ) / 0o2);
  return weh2Sost2(0o20) << 0o20 | weh2Sost2(0o10) << 0o10 | weh2Sost2(0o0);
}

export const T2BANUSEFINI = 0o11/0o400;
export const T2BANUL6DA = 0o14/0o1000;

export const T2BANUSEFIH6TUNI = 0o11/0o200;
export const T2BANUL6DAH6TUNI = -0o13/0o1000;
export const T2BANUJUFUH6TUNI = 0o117/0o1000;

export const TLAPIIWUPOSAIP2SOMANI = 0o24/0o1000;
export const TLAPIIWUPOSAIL6DA = 0o21/0o1000;
export const TLAPIIWUPOSAIFKABE = 0o6/0o1000;
export const TLAPIIWUPOSAISAK = 0o2/0o1000;
export const TLAPIIWUPOSAISEFINI = 0o6/0o1000;
export const TLAPIIWUPOSAIKOF = 0o2/0o1000;
export const TLAPIIWUPOSAICTA = -0o1/0o2000;
export const TU5EKANIT2BANUSAISEFINI = 0o3/0o1000;
export const TU5EKANIT2BANUSAIKOF = 0o2/0o1000;
export const TU5EKANIT2BANUSAICTA = -0o1/0o2000;
export const TEZSAKVEK2FE = 0o14;

export const W6QAP2SOMANI = 0o26/0o1000;
export const W6QATAFKAQ = -0o64/0o1000;
export const W6QASOST2 = -0o72/0o1000;
export const W6QASEFINI = 0o4/0o1000;
export const W6QAKOF = 0o2/0o1000;
export const W6QACTA = 0o1/0o1000;
export const W6QAVEPAT6 = 0o10;

export const T2BANUKOF = 0o1/0o200;
export const TU5EKANIT2BANUSAIPUF2 = 0o23/0o20;
export const TU5EKANIT2BANUSAIHAZACE = 0o1/0o400;

export const T2BANUP6KPUL6DA = T2BANUL6DAH6TUNI / Math.sqrt(
  T2BANUSEFIH6TUNI * T2BANUSEFIH6TUNI + T2BANUL6DAH6TUNI * T2BANUL6DAH6TUNI + T2BANUJUFUH6TUNI * T2BANUJUFUH6TUNI );

export const TU5EKANIT2BANUSAISAK = 0o14/0o1000;
export const TU5EKANIT2BANUSAIFATA = 0o1/0o40;
export const TU5EKANIT2BANUSAIK6H6H6TUNI = 0o33/0o10;
export const TU5EKANIT2BANUSAIK6H6SAHAK = 0o12/0o100;
export function t2banu12tani(vepat6: number): number {
  const kof = 0o3/0o2;
  return Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(vepat6), kof)), 0o1 / kof);
}
export interface T2banuSefi {
  ksaka: string;
  kof: number;
}

export const T2BANUSEFIJ: T2banuSefi[] = [
  { ksaka: "t2banuSefiK6h6", kof: 0o3/0o2 },
];

export function vefalT2banuSefi( idx: number ): T2banuSefi {
  const kol2nu = T2BANUSEFIJ.length;
  return T2BANUSEFIJ[( ( idx % kol2nu ) + kol2nu ) % kol2nu] || T2BANUSEFIJ[0o0];
}

function t2banuFkabeN2kK6h6(p2t6zo: CanvasRenderingContext2D, p2t6zoSefi: number,
  kof = 0o3/0o2): void {
  const VEPAT6VEK2FE = 0o40;
  const fkabe = ( vepat6: number ) => Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(vepat6), kof)), 0o1 / kof);
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 <= VEPAT6VEK2FE; bahaskek2++ ) {
    const vepat6 = -0o1 + bahaskek2 / VEPAT6VEK2FE * 0o2;
    const sefi = ( 0o1/0o2 + vepat6 * 0o1/0o2 ) * p2t6zoSefi;
    const l6da = ( 0o1/0o2 - fkabe(vepat6) ) * p2t6zoSefi;
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(sefi, l6da); else p2t6zo.lineTo(sefi, l6da);
  }
  for ( let bahaskek2 = VEPAT6VEK2FE; bahaskek2 >= 0o0; bahaskek2-- ) {
    const vepat6 = -0o1 + bahaskek2 / VEPAT6VEK2FE * 0o2;
    p2t6zo.lineTo(( 0o1/0o2 + vepat6 * 0o1/0o2 ) * p2t6zoSefi, ( 0o1/0o2 + fkabe(vepat6) ) * p2t6zoSefi);
  }
  p2t6zo.closePath();
}
function t2banuK6h6Fkabe(p2t6zo: CanvasRenderingContext2D, sefiSost2: number, l6daSost2: number,
  sefiH6tuni: number, l6daH6tuni: number, kof = 0o3/0o2): void {
  const vek2fe = 0o32;
  const fkabe = ( vepat6: number ) => Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(vepat6), kof)), 0o1 / kof);
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 <= vek2fe; bahaskek2++ ) {
    const vepat6 = -0o1 + 0o2 * bahaskek2 / vek2fe;
    const sefi = sefiSost2 + sefiH6tuni * vepat6;
    const l6da = l6daSost2 - l6daH6tuni * fkabe(vepat6);
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(sefi, l6da); else p2t6zo.lineTo(sefi, l6da);
  }
  for ( let bahaskek2 = vek2fe; bahaskek2 >= 0o0; bahaskek2-- ) {
    const vepat6 = -0o1 + 0o2 * bahaskek2 / vek2fe;
    p2t6zo.lineTo(sefiSost2 + sefiH6tuni * vepat6, l6daSost2 + l6daH6tuni * fkabe(vepat6));
  }
  p2t6zo.closePath();
}

export interface T2banuWeh2 {
  ksaka: string;
  weh2Cax2lo: [ number, number ];
}

export const T2BANUWEH2J: T2banuWeh2[] = [
  { ksaka: "t2banuWeh2Ciq1ine", weh2Cax2lo: [ 0x582888, 0x301850 ] },
  { ksaka: "t2banuWeh2Kohk6", weh2Cax2lo: [ 0x402810, 0x381848 ] },
  { ksaka: "t2banuWeh2C2s2k", weh2Cax2lo: [ 0x182848, 0x483818 ] },
  { ksaka: "t2banuWeh2T6kx2ce", weh2Cax2lo: [ 0x483818, 0x402810 ] },
];
const T2BANUWEH2CA1ARA: [ number, number ][] = T2BANUWEH2J.map( t2banu => t2banu.weh2Cax2lo );

export function vefalT2banuWeh2( idx: number ): T2banuWeh2 {
  const kol2nu = T2BANUWEH2J.length;
  return T2BANUWEH2J[( ( idx % kol2nu ) + kol2nu ) % kol2nu] || T2BANUWEH2J[0o0];
}

export const T2BANUSUKF2QO = [ 0o0, 0o0, 0o0, 0o1, 0o2, 0o3 ];

type T2banuWeh2Cax2lo = readonly [ number, number ];

const t2banuCac2sexStoko = new Map<string, THREE.CanvasTexture>();
function t2banuCac2sex(weh2Cax2lo: T2banuWeh2Cax2lo, sefiK2fe = 0o0): THREE.CanvasTexture {
  const ca3aq = weh2Cax2lo.join("-") + ":" + sefiK2fe;
  const cac2sexStoko = t2banuCac2sexStoko.get(ca3aq);
  if ( cac2sexStoko ) return cac2sexStoko;
  const sefiKof = vefalT2banuSefi(sefiK2fe).kof;
  const p2t6zoSefi = 0o400;
  const p2t6zoHakek = document.createElement("canvas");
  p2t6zoHakek.width = p2t6zoSefi; p2t6zoHakek.height = p2t6zoSefi;
  const p2t6zo = p2t6zoHakek.getContext("2d")!;
  const tu5ekanit2banusai = weh2Ruva(0x100808);

  p2t6zo.fillStyle = tu5ekanit2banusai;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);
  const [ teru, maltik ] = weh2Cax2lo;

  const sefiSost2 = p2t6zoSefi * 0o1/0o2, l6daSost2 = p2t6zoSefi * 0o1/0o2;
  const sefiH6tuni = p2t6zoSefi * 0o30/0o100, l6daH6tuni = p2t6zoSefi * 0o34/0o100;

  p2t6zo.save();
  t2banuFkabeN2kK6h6(p2t6zo, p2t6zoSefi, sefiKof);
  p2t6zo.clip();
  p2t6zo.fillStyle = weh2Ruva(0xf2ece0);
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);

  const sefiIris = sefiH6tuni * 0o62/0o100, l6daIris = l6daH6tuni * 0o74/0o100;
  const l6daIrisSost2 = l6daSost2 + l6daH6tuni * 0o6/0o100;
  p2t6zo.fillStyle = tu5ekanit2banusai;
  t2banuK6h6Fkabe(p2t6zo, sefiSost2, l6daIrisSost2, sefiIris * 0o11/0o10, l6daIris * 0o11/0o10);
  p2t6zo.fill();
  p2t6zo.fillStyle = weh2Ruva(maltik);
  t2banuK6h6Fkabe(p2t6zo, sefiSost2, l6daIrisSost2, sefiIris, l6daIris);
  p2t6zo.fill();
  p2t6zo.save();
  t2banuK6h6Fkabe(p2t6zo, sefiSost2, l6daIrisSost2, sefiIris, l6daIris);
  p2t6zo.clip();
  p2t6zo.fillStyle = weh2Ruva(teru);
  p2t6zo.fillRect(sefiSost2 - sefiIris, l6daIrisSost2 - l6daIris, sefiIris * 0o2, l6daIris * 0o2);
  p2t6zo.fillStyle = weh2Ruva(t2banuWeh2Sost2(teru, 0xe0d038));
  p2t6zo.fillRect(sefiSost2 - sefiIris, l6daIrisSost2 + l6daIris * 0o1/0o10, sefiIris * 0o2, l6daIris * 0o11/0o10);
  p2t6zo.fillStyle = weh2Ruva(0xe0d038);
  p2t6zo.fillRect(sefiSost2 - sefiIris, l6daIrisSost2 + l6daIris * 0o5/0o10, sefiIris * 0o2, l6daIris);
  p2t6zo.restore();

  p2t6zo.fillStyle = tu5ekanit2banusai;
  t2banuK6h6Fkabe(p2t6zo, sefiSost2, l6daIrisSost2, sefiIris * 0o45/0o100, l6daIris * 0o45/0o100, 0o5/0o4);
  p2t6zo.fill();
  p2t6zo.fillStyle = "#ffffff";
  p2t6zo.beginPath();
  p2t6zo.arc(sefiSost2 - sefiIris * 0o30/0o100, l6daIrisSost2 - l6daIris * 0o35/0o100, sefiIris * 0o24/0o100, 0o0, Math.PI * 0o2);
  p2t6zo.fill();
  p2t6zo.restore();

  p2t6zo.strokeStyle = tu5ekanit2banusai;
  p2t6zo.lineWidth = Math.max(0o1, p2t6zoSefi * 0o1/0o24);
  p2t6zo.lineJoin = "round";
  t2banuFkabeN2kK6h6(p2t6zo, p2t6zoSefi, sefiKof);
  p2t6zo.stroke();
  const cac2sex = new THREE.CanvasTexture(p2t6zoHakek);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  t2banuCac2sexStoko.set(ca3aq, cac2sex);
  return cac2sex;
}

const T2BANUPUKEKSTOKO = new Map<string, THREE.MeshStandardMaterial>();
export function t2banuPukek(pukekK6h6: number | T2banuWeh2Cax2lo,
  sefiK2fe = 0o0): THREE.MeshStandardMaterial {
  const weh2Cax2lo: T2banuWeh2Cax2lo = typeof pukekK6h6 === "number" ? (() => {
    const kol2nu = T2BANUWEH2CA1ARA.length;
    const bahaskek2 = ( ( Math.floor(pukekK6h6) % kol2nu ) + kol2nu ) % kol2nu;
    return T2BANUWEH2CA1ARA[bahaskek2];
  })() : pukekK6h6;
  const ca3aq = weh2Cax2lo.join("-") + ":" + sefiK2fe;
  let pukek = T2BANUPUKEKSTOKO.get(ca3aq);
  if ( !pukek ) {
    pukek = new THREE.MeshStandardMaterial({ map: t2banuCac2sex(weh2Cax2lo, sefiK2fe),
      roughness: 0o55/0o100 });
    T2BANUPUKEKSTOKO.set(ca3aq, pukek);
  }
  return pukek;
}
