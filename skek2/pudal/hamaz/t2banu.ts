// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɹ ʃᴜ }ʃw 📃 ⧽≻

import * as THREE from "three";
import { hunanu, tsije, weh2Ruva } from "../../p6kpu/haweh2.js";

export const T2BANUSEFINI = 0o11/0o4;
export const T2BANUL6DA = 0o3/0o2;

export const T2BANUSEFIH6TUNI = 0o11/0o2;
export const T2BANUL6DAH6TUNI = -0o13/0o10;
export const T2BANUJUFUH6TUNI = 0o117/0o10;

export const TLAPIIWUPOSAIP2SOMANI = 0o5/0o2;
export const TLAPIIWUPOSAIL6DA = 0o21/0o10;
export const TLAPIIWUPOSAIFKABE = 0o3/0o4;
export const TLAPIIWUPOSAISAK = 0o1/0o4;
export const TLAPIIWUPOSAISEFINI = 0o6/0o1000;
export const TLAPIIWUPOSAIKOF = 0o1/0o4;
export const TLAPIIWUPOSAICTA = -0o1/0o20;
export const TU5EKANIT2BANUSAISEFINI = 0o3/0o1000;
export const TU5EKANIT2BANUSAIKOF = 0o1/0o4;
export const TEZSAKVEK2FE = 0o14;

export const W6QAP2SOMANI = 0o13/0o4;
export const W6QATAFKAQ = -0o15/0o2;
export const W6QASOST2 = -0o35/0o4;
export const W6QASEFINI = 0o4/0o1000;
export const W6QAKOF = 0o1/0o4;
export const W6QACTA = 0o1/0o10;
export const W6QAVEPAT6 = 0o10;

export const T2BANUKOF = 0o1/0o2;
// ⟨ ſȷᴜ ɭʃᴜ ʌ j͑ʃ'ɔ ŋᷠɹ 📃 ⟩
export const FATATU5EKA = 0o14/0o100;
export const FATASAHAK = 0o22/0o100;
export const FATAKOTO = 0o55/0o100;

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

type P2t6zoN2k = readonly [ sefi: number, l6da: number ];

function k2fT2banuFkabe( p2t6zo: CanvasRenderingContext2D, [ sefiSost2, l6daSost2 ]: P2t6zoN2k, sefini: number, l6da: number, kof: number ): void {
  const VEK2FE = 0o100;
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 < VEK2FE; bahaskek2++ ) {
    const tafkaq = bahaskek2 / VEK2FE * Math.PI * 0o2, h0sef = Math.cos(tafkaq);
    p2t6zo.lineTo(sefiSost2 + sefini * h0sef, l6daSost2 + l6da * Math.sign(Math.sin(tafkaq)) * Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(h0sef), kof)), 0o1 / kof));
  }
  p2t6zo.closePath();
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ 📃 ⟩
function k2fT2banuPil( p2t6zo: CanvasRenderingContext2D, [ sefiSost2, l6daSost2 ]: P2t6zoN2k, sefini: number, l6da: number, weh2: string ): void {
  p2t6zo.fillStyle = weh2;
  p2t6zo.beginPath();
  p2t6zo.roundRect(sefiSost2 - sefini, l6daSost2 - l6da, sefini * 0o2, l6da * 0o2, Math.min(sefini, l6da));
  p2t6zo.fill();
}

export interface T2banuWeh2 {
  ksaka: string;
  weh2Cax2lo: [ number, number ];
}

export const T2BANUWEH2J: T2banuWeh2[] = [
  { ksaka: "t2banuWeh2Ciq1ine", weh2Cax2lo: [ 0x582888, 0xe0d038 ] },
  { ksaka: "t2banuWeh2Kohk6", weh2Cax2lo: [ 0x402810, 0xe0d038 ] },
  { ksaka: "t2banuWeh2C2s2k", weh2Cax2lo: [ 0x182848, 0xe0d038 ] },
  { ksaka: "t2banuWeh2T6kx2ce", weh2Cax2lo: [ 0x483818, 0xe0d038 ] },
];
const T2BANUWEH2CA1ARA: [ number, number ][] = T2BANUWEH2J.map( t2banu => t2banu.weh2Cax2lo );

export function vefalT2banuWeh2( idx: number ): T2banuWeh2 {
  const kol2nu = T2BANUWEH2J.length;
  return T2BANUWEH2J[( ( idx % kol2nu ) + kol2nu ) % kol2nu] || T2BANUWEH2J[0o0];
}

export const T2BANUSUKF2QO = [ 0o0, 0o0, 0o0, 0o1, 0o2, 0o3 ];

type T2banuWeh2Cax2lo = readonly [ number, number ];

// ⟨ ᶅſɔ ֭ſɭɹ ʌ j͑ʃ'ɔ ŋᷠɹ 📃 ⟩
function t2banuWeh2Sost2( teru: number, maltik: number, vem2: number ): number {
  return [ 0o20, 0o10, 0o0 ].reduce(( weh2, kek ) => {
    const teruKek = teru >> kek & 0o377, maltikKek = maltik >> kek & 0o377;
    return weh2 | Math.min(0o370, Math.round(( teruKek + ( maltikKek - teruKek ) * vem2 / 0o10 ) / 0o10) * 0o10) << kek;
  }, 0o0);
}

const t2banuCac2sexStoko = new Map<string, THREE.CanvasTexture>();

// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ſɭꞇ ı],ɹ 📃 ⟩
function t2banuCac2sex( weh2Cax2lo: T2banuWeh2Cax2lo, sefiK2fe = 0o0 ): THREE.CanvasTexture {
  const ca3aq = weh2Cax2lo.join("-") + ":" + sefiK2fe;
  const cac2sexStoko = t2banuCac2sexStoko.get(ca3aq);
  if ( cac2sexStoko ) return cac2sexStoko;
  const sefiKof = vefalT2banuSefi(sefiK2fe).kof, [ teru, maltik ] = weh2Cax2lo;
  const p2t6zoHakek = document.createElement("canvas");
  p2t6zoHakek.width = 0o600; p2t6zoHakek.height = 0o400;
  const p2t6zo = p2t6zoHakek.getContext("2d")!;
  p2t6zo.fillStyle = weh2Ruva(0x100808);
  p2t6zo.fillRect(0o0, 0o0, p2t6zoHakek.width, p2t6zoHakek.height);
  p2t6zo.translate(p2t6zoHakek.width / 0o2, p2t6zoHakek.height / 0o2);
  p2t6zo.scale(p2t6zoHakek.width / ( 0o2 * T2BANUSEFINI ), p2t6zoHakek.height / ( 0o2 * T2BANUL6DA ));
  const SAK = 0o7/0o100, SOST2: P2t6zoN2k = [ 0o0, 0o0 ];
  [ 0xb8b0c8, 0xd8d8e8, 0xf8f8f8 ].forEach(( weh2, kek ) => {
    p2t6zo.fillStyle = weh2Ruva(weh2);
    k2fT2banuFkabe(p2t6zo, SOST2, T2BANUSEFINI - SAK * ( 0o1 + kek * 0o2 ), T2BANUL6DA - SAK * ( 0o1 + kek ), sefiKof);
    p2t6zo.fill();
  });
  // ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
  const IRISSEFINI = 0o152/0o100, IRISL6DA = 0o124/0o100;
  const HAIRIS: [ weh2: string, sefini: number, l6da: number, sost2: number ][] = [
    [ hunanu(teru, 0o5), 0o1, 0o1, 0o0 ], [ weh2Ruva(teru), 0o67/0o100, 0o67/0o100, 0o0 ],
    [ tsije(teru, 0o1), 0o52/0o100, 0o44/0o100, -0o30/0o100 ], [ tsije(teru, 0o3), 0o34/0o100, 0o22/0o100, -0o36/0o100 ],
    ...[ 0o1, 0o2, 0o3, 0o4, 0o5, 0o6, 0o7 ].map(( vem2 ): [ string, number, number, number ] =>
      [ weh2Ruva(t2banuWeh2Sost2(teru, maltik, vem2)), ( 0o120 - vem2 * 0o4 ) / 0o100, ( 0o132 - vem2 * 0o7 ) / 0o100, 0o110/0o100 ]),
  ];
  p2t6zo.save();
  HAIRIS.forEach(( [ weh2, sefini, l6da, sost2 ], kek ) => {
    p2t6zo.fillStyle = weh2;
    k2fT2banuFkabe(p2t6zo, [ 0o0, sost2 * IRISL6DA ], IRISSEFINI * sefini, IRISL6DA * l6da, 0o16/0o10);
    p2t6zo.fill();
    if ( kek === 0o1 ) p2t6zo.clip();
  });
  p2t6zo.restore();
  k2fT2banuPil(p2t6zo, [ 0o0, -0o6/0o100 ], 0o13/0o100, 0o36/0o100, hunanu(teru, 0o5));
  k2fT2banuPil(p2t6zo, [ -0o54/0o100, -0o26/0o100 ], 0o16/0o100, 0o11/0o100, tsije(teru, 0o12));
  const cac2sex = new THREE.CanvasTexture(p2t6zoHakek);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.anisotropy = 0o10;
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
