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

const T2BANUTAFKAQ = 0o1/0o10;

export const TLAPIIWUPOSAIP2SOMANI = 0o24/0o1000;
export const TLAPIIWUPOSAIL6DA = 0o21/0o1000;
export const TLAPIIWUPOSAIFKABE = 0o6/0o1000;
export const TLAPIIWUPOSAISAK = 0o2/0o1000;
export const TLAPIIWUPOSAISEFINI = 0o6/0o1000;
export const TLAPIIWUPOSAIKOF = 0o2/0o1000;
export const TLAPIIWUPOSAICTA = 0o1/0o1000;
export const TU5EKANIT2BANUSAISEFINI = 0o3/0o1000;
export const TU5EKANIT2BANUSAIKOF = 0o2/0o1000;
export const TU5EKANIT2BANUSAICTA = 0o1/0o400;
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
  return Math.sin(( vepat6 + 0o1 ) * Math.PI / 0o2);
}
function t2banuFkabeN2kK6h6(p2t6zo: CanvasRenderingContext2D, p2t6zoSefi: number): void {
  const VEPAT6VEK2FE = 0o40;
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 <= VEPAT6VEK2FE; bahaskek2++ ) {
    const vepat6 = -0o1 + bahaskek2 / VEPAT6VEK2FE * 0o2;
    const sefi = ( 0o1/0o2 + vepat6 * 0o1/0o2 ) * p2t6zoSefi;
    const l6da = ( 0o1/0o2 - t2banu12tani(vepat6) ) * p2t6zoSefi;
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(sefi, l6da); else p2t6zo.lineTo(sefi, l6da);
  }
  for ( let bahaskek2 = VEPAT6VEK2FE; bahaskek2 >= 0o0; bahaskek2-- ) {
    const vepat6 = -0o1 + bahaskek2 / VEPAT6VEK2FE * 0o2;
    p2t6zo.lineTo(( 0o1/0o2 + vepat6 * 0o1/0o2 ) * p2t6zoSefi, ( 0o1/0o2 + t2banu12tani(vepat6) ) * p2t6zoSefi);
  }
  p2t6zo.closePath();
}

const T2BANUWEH2CA1ARA: [ number, number ][] = [
  [ 0x582888, 0x301850 ],
  [ 0x402810, 0x381848 ],
  [ 0x182848, 0x483818 ],
  [ 0x483818, 0x402810 ],
];
export const T2BANUSUKF2QO = [ 0o0, 0o0, 0o0, 0o1, 0o2, 0o3 ];

function t2banuB2tbehaga(p2t6zo: CanvasRenderingContext2D, sefiSost2: number, l6daSost2: number,
  sefiH6tuni: number, l6daH6tuni: number, tafkaq: number): void {
  const tafkaqN2kCa1ara: [ number, number ][] = [ [ 0o0, -l6daH6tuni ], [ sefiH6tuni, 0o0 ], [ 0o0, l6daH6tuni ], [ -sefiH6tuni, 0o0 ] ];
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 < 0o4; bahaskek2++ ) {
    const weh2Kozonu = tafkaqN2kCa1ara[bahaskek2], weh2Koto = tafkaqN2kCa1ara[( bahaskek2 + 0o1 ) % 0o4 ];
    const n2kP2sadi = tafkaqN2kCa1ara[( bahaskek2 + 0o2 ) % 0o4 ];
    const tafkaqKozonu = bahaskek2 % 0o2 === 0o0 ? tafkaq * 0o2 : tafkaq;
    const tafkaqKoto = bahaskek2 % 0o2 === 0o1 ? tafkaq * 0o2 : tafkaq;
    const n2kXaqadi: [ number, number ] = [ weh2Kozonu[0o0] + ( weh2Koto[0o0] - weh2Kozonu[0o0] ) * tafkaqKozonu,
      weh2Kozonu[0o1] + ( weh2Koto[0o1] - weh2Kozonu[0o1] ) * tafkaqKozonu ];
    const n2kKoto: [ number, number ] = [ weh2Koto[0o0] + ( n2kP2sadi[0o0] - weh2Koto[0o0] ) * tafkaqKoto,
      weh2Koto[0o1] + ( n2kP2sadi[0o1] - weh2Koto[0o1] ) * tafkaqKoto ];
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(sefiSost2 + n2kXaqadi[0o0], l6daSost2 + n2kXaqadi[0o1]);
    else p2t6zo.lineTo(sefiSost2 + n2kXaqadi[0o0], l6daSost2 + n2kXaqadi[0o1]);
    p2t6zo.quadraticCurveTo(sefiSost2 + weh2Koto[0o0], l6daSost2 + weh2Koto[0o1], sefiSost2 + n2kKoto[0o0], l6daSost2 + n2kKoto[0o1]);
  }
  p2t6zo.closePath();
}

const t2banuCac2sexStoko = new Map<string, THREE.CanvasTexture>();
function t2banuCac2sex(weh2Cax2lo: [ number, number ]): THREE.CanvasTexture {
  const ca3aq = weh2Cax2lo.join("-");
  const cac2sexStoko = t2banuCac2sexStoko.get(ca3aq);
  if ( cac2sexStoko ) return cac2sexStoko;
  const p2t6zoSefi = 0o200;
  const p2t6zoHakek = document.createElement("canvas");
  p2t6zoHakek.width = p2t6zoSefi; p2t6zoHakek.height = p2t6zoSefi;
  const p2t6zo = p2t6zoHakek.getContext("2d")!;
  const tu5ekanit2banusai = weh2Ruva(0x100808);

  p2t6zo.fillStyle = tu5ekanit2banusai;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);
  const [ teru, maltik ] = weh2Cax2lo;

  const sefiSost2 = p2t6zoSefi * 0o1/0o2, l6daSost2 = p2t6zoSefi * 0o1/0o2;
  const sefiH6tuni = p2t6zoSefi * 0o30/0o100, l6daH6tuni = p2t6zoSefi * 0o34/0o100;
  const sakL6da = l6daH6tuni * 0o2/0o3;

  p2t6zo.save();
  t2banuFkabeN2kK6h6(p2t6zo, p2t6zoSefi);
  p2t6zo.clip();
  p2t6zo.fillStyle = "#ffffff";
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);
  p2t6zo.fillStyle = weh2Ruva(0xd0d0d0);
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi * 0o26/0o100);
  p2t6zo.fillStyle = weh2Ruva(0xe0e0e0);
  p2t6zo.fillRect(0o0, p2t6zoSefi * 0o26/0o100, p2t6zoSefi, p2t6zoSefi * 0o11/0o100);
  p2t6zo.save();
  t2banuB2tbehaga(p2t6zo, sefiSost2, l6daSost2, sefiH6tuni, l6daH6tuni, T2BANUTAFKAQ);
  p2t6zo.clip();
  p2t6zo.fillStyle = weh2Ruva(teru);
  p2t6zo.fillRect(0o0, l6daSost2 - l6daH6tuni, p2t6zoSefi, sakL6da + 0o1);
  p2t6zo.fillStyle = weh2Ruva(t2banuWeh2Sost2(teru, maltik));
  p2t6zo.fillRect(0o0, l6daSost2 - l6daH6tuni + sakL6da, p2t6zoSefi, sakL6da + 0o1);
  p2t6zo.fillStyle = weh2Ruva(maltik);
  p2t6zo.fillRect(0o0, l6daSost2 - l6daH6tuni + sakL6da * 0o2, p2t6zoSefi, sakL6da + 0o1);

  p2t6zo.fillStyle = tu5ekanit2banusai;
  t2banuB2tbehaga(p2t6zo, sefiSost2, l6daSost2, sefiH6tuni * 0o10/0o100,
    l6daH6tuni * 0o30/0o100, T2BANUTAFKAQ);
  p2t6zo.fill();
  p2t6zo.fillStyle = weh2Ruva(0xe0d038);
  p2t6zo.beginPath();
  p2t6zo.ellipse(sefiSost2, l6daSost2 + l6daH6tuni * 0o24/0o100,
    sefiH6tuni * 0o30/0o100, l6daH6tuni * 0o10/0o100, 0o0, 0o0, Math.PI * 0o2);
  p2t6zo.fill();

  p2t6zo.fillStyle = "#ffffff";
  p2t6zo.beginPath();
  p2t6zo.arc(sefiSost2 - sefiH6tuni * 0o34/0o100, l6daSost2 - l6daH6tuni * 0o44/0o100, sefiH6tuni * 0o26/0o100, 0o0, Math.PI * 0o2);
  p2t6zo.fill();
  p2t6zo.restore();
  p2t6zo.strokeStyle = tu5ekanit2banusai;
  p2t6zo.lineWidth = Math.max(0o1, p2t6zoSefi * 0o1/0o50);
  t2banuB2tbehaga(p2t6zo, sefiSost2, l6daSost2, sefiH6tuni, l6daH6tuni, T2BANUTAFKAQ);
  p2t6zo.stroke();
  p2t6zo.restore();

  p2t6zo.strokeStyle = tu5ekanit2banusai;
  p2t6zo.lineWidth = p2t6zoSefi * 0o1/0o16;
  p2t6zo.lineJoin = "round";
  t2banuFkabeN2kK6h6(p2t6zo, p2t6zoSefi);
  p2t6zo.stroke();
  const cac2sex = new THREE.CanvasTexture(p2t6zoHakek);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  t2banuCac2sexStoko.set(ca3aq, cac2sex);
  return cac2sex;
}

const T2BANUPUKEKSTOKO = new Map<number, THREE.MeshStandardMaterial>();
export function t2banuPukek(pukekK6h6: number): THREE.MeshStandardMaterial {
  const bahaskek2 = pukekK6h6 % T2BANUWEH2CA1ARA.length;
  let pukek = T2BANUPUKEKSTOKO.get(bahaskek2);
  if ( !pukek ) {
    pukek = new THREE.MeshStandardMaterial({ map: t2banuCac2sex(T2BANUWEH2CA1ARA[bahaskek2]),
      roughness: 0o55/0o100 });
    T2BANUPUKEKSTOKO.set(bahaskek2, pukek);
  }
  return pukek;
}
