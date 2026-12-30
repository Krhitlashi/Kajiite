// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɹ ʃᴜ }ʃw 📃 ⧽≻

import * as THREE from "three";
import { hunanu, tsije, tsijeWeh2, weh2Ruva } from "../../p6kpu/haweh2.js";
import { k2fRaqaFkabe } from "./w6qa-cac2sex.js";

export const T2BANUSEFINI = 0o23/0o10;
export const T2BANUL6DA = 0o14/0o10;

export const T2BANUSEFIH6KUNI = 0o21/0o4;
export const T2BANUL6DAH6KUNI = -0o13/0o10;
export const T2BANUJUFUH6KUNI = 0o117/0o10;

export const TLAPIIWUPOSAIP2SOMANI = 0o5/0o2;
export const TLAPIIWUPOSAIL6DA = 0o21/0o10;
export const TLAPIIWUPOSAIFKABE = 0o3/0o4;
export const TLAPIIWUPOSAISAK = 0o1/0o4;
export const TLAPIIWUPOSAISEFINI = 0o6/0o1000;
export const TLAPIIWUPOSAITERU = -0o1/0o20;
export const TU5EKANIT2BANUSAISEFINI = 0o3/0o1000;
export const TU5EKANIT2BANUSAIKOF = 0o1/0o4;

export const W6QAP2SOMANI = 0o3;
export const W6QATAFKAQ = -0o35/0o4;
export const W6QASOST2 = -0o171/0o20;
export const W6QASEFINI = 0o4/0o1000;
export const W6QAKOZUNUL6DA = 0o0;

export const T2BANUKOF = 0o23/0o100;
export const T2BANUKE1E = 0o1/0o10;
export const T2BANUXAQADIPAL6 = 0o63/0o100;
export const TEZVEK2FE = 0o140;
// ⟨ ſȷᴜ ɭʃᴜ ʌ j͑ʃ'ɔ ŋᷠɹ 📃 ⟩
export const FATATU5EKA = 0o14/0o100;
export const FATASAHAK = 0o22/0o100;
export const FATAKOTO = 0o55/0o100;

// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ſןw ſɭᴜƴ 📃 ⟩
export function t2banuPukaz( sefi: number, tlakakP2sa: boolean ): number {
  const kab6 = ( 0o1 - sefi * sefi ) * 0o13/0o100, sefiSost2 = sefi + ( tlakakP2sa ? kab6 : -kab6 ), tsiitaniVem2 = ( sefi + 0o1 ) / ( 0o14/0o100 );
  const pukaz = Math.pow(Math.max(0o0, 0o1 - sefiSost2 * sefiSost2), tlakakP2sa ? 0o66/0o100 : 0o70/0o100);
  return pukaz * ( 0o1 - 0o44/0o100 * Math.exp(-tsiitaniVem2 * tsiitaniVem2) ) * ( tlakakP2sa ? 0o1 : T2BANUXAQADIPAL6 );
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ ʌ ſɟɔȝ 📃 ⟩
export interface T2banuSefi {
  ksaka: string;
  ka5ik: number | null;
}

export const HAT2BANUSEFI: T2banuSefi[] = [
  { ksaka: "t2banuSefiB2tbehagasai", ka5ik: null },
  { ksaka: "t2banuSefiK6h6", ka5ik: 0o27/0o100 },
];

export function vefalT2banuSefi( kek: number ): T2banuSefi {
  const kol2nu = HAT2BANUSEFI.length;
  return HAT2BANUSEFI[( ( kek % kol2nu ) + kol2nu ) % kol2nu] || HAT2BANUSEFI[0o0];
}

// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ſןw ſɭᴜƴ 📃 ⟩
function k2fT2banuSak( qa5esc2: CanvasRenderingContext2D, c2w2q: number, sefini: number, [ tlakak, xaqadi ]: readonly [ number, number ] ): void {
  const VEK2FE = 0o60;
  qa5esc2.beginPath();
  for ( let kek = 0o0; kek < VEK2FE * 0o2; kek++ ) {
    const tlakakP2sa = kek < VEK2FE, sefi = Math.cos(kek / VEK2FE * Math.PI);
    qa5esc2.lineTo(c2w2q * sefi * sefini, ( tlakakP2sa ? -tlakak : xaqadi ) * t2banuPukaz(sefi, tlakakP2sa));
  }
  qa5esc2.closePath();
}

type Qa5esc2N2k = readonly [ sefi: number, l6da: number ];

const T2BANUWEH2SAK: readonly Qa5esc2N2k[] = [ [ 0o0, 0o101/0o100 ], [ 0o10/0o100, 0o77/0o100 ], [ 0o26/0o100, 0o70/0o100 ], [ 0o43/0o100, 0o60/0o100 ], [ 0o57/0o100, 0o52/0o100 ], [ 0o71/0o100, 0o41/0o100 ], [ 0o77/0o100, 0o24/0o100 ], [ 0o101/0o100, 0o6/0o100 ], [ 0o77/0o100, -0o13/0o100 ], [ 0o74/0o100, -0o26/0o100 ], [ 0o66/0o100, -0o40/0o100 ], [ 0o54/0o100, -0o51/0o100 ], [ 0o36/0o100, -0o64/0o100 ], [ 0o20/0o100, -0o76/0o100 ], [ 0o7/0o100, -0o102/0o100 ], [ 0o0, -0o103/0o100 ] ];
const T2BANUWEH2SOST2N2K: readonly Qa5esc2N2k[] = [ [ 0o0, 0o70/0o100 ], [ 0o11/0o100, 0o65/0o100 ], [ 0o26/0o100, 0o54/0o100 ], [ 0o44/0o100, 0o44/0o100 ], [ 0o54/0o100, 0o34/0o100 ], [ 0o63/0o100, 0o20/0o100 ], [ 0o63/0o100, 0o2/0o100 ], [ 0o63/0o100, -0o14/0o100 ], [ 0o54/0o100, -0o25/0o100 ], [ 0o43/0o100, -0o40/0o100 ], [ 0o32/0o100, -0o52/0o100 ], [ 0o16/0o100, -0o63/0o100 ], [ 0o0, -0o70/0o100 ] ];
const T2BANUWEH2HUNANU: readonly Qa5esc2N2k[] = [ [ 0o0, 0o37/0o100 ], [ 0o3/0o100, 0o34/0o100 ], [ 0o7/0o100, 0o22/0o100 ], [ 0o11/0o100, 0o6/0o100 ], [ 0o11/0o100, -0o15/0o100 ], [ 0o7/0o100, -0o24/0o100 ], [ 0o3/0o100, -0o34/0o100 ], [ 0o0, -0o36/0o100 ] ];
const T2BANUWEH2TLAKAK: readonly ( readonly Qa5esc2N2k[] )[] = [
  [ [ 0o0, 0o63/0o100 ], [ 0o10/0o100, 0o57/0o100 ], [ 0o30/0o100, 0o44/0o100 ], [ 0o41/0o100, 0o35/0o100 ], [ 0o44/0o100, 0o26/0o100 ], [ 0o40/0o100, 0o20/0o100 ], [ 0o26/0o100, 0o15/0o100 ], [ 0o16/0o100, 0o14/0o100 ], [ 0o0, 0o17/0o100 ] ],
  [ [ 0o0, 0o56/0o100 ], [ 0o7/0o100, 0o54/0o100 ], [ 0o23/0o100, 0o42/0o100 ], [ 0o32/0o100, 0o35/0o100 ], [ 0o34/0o100, 0o30/0o100 ], [ 0o30/0o100, 0o24/0o100 ], [ 0o16/0o100, 0o23/0o100 ], [ 0o10/0o100, 0o25/0o100 ], [ 0o0, 0o33/0o100 ] ],
  [ [ 0o0, 0o52/0o100 ], [ 0o6/0o100, 0o51/0o100 ], [ 0o15/0o100, 0o44/0o100 ], [ 0o16/0o100, 0o37/0o100 ], [ 0o10/0o100, 0o33/0o100 ], [ 0o0, 0o36/0o100 ] ],
];
const T2BANUWEH2XAQADI: readonly ( readonly Qa5esc2N2k[] )[] = [
  [ [ 0o0, 0o1/0o100 ], [ 0o13/0o100, 0o1/0o100 ], [ 0o20/0o100, 0o4/0o100 ], [ 0o36/0o100, 0o4/0o100 ], [ 0o50/0o100, -0o1/0o100 ], [ 0o54/0o100, -0o11/0o100 ], [ 0o51/0o100, -0o23/0o100 ], [ 0o36/0o100, -0o35/0o100 ], [ 0o26/0o100, -0o47/0o100 ], [ 0o13/0o100, -0o57/0o100 ], [ 0o0, -0o63/0o100 ] ],
  [ [ 0o0, -0o20/0o100 ], [ 0o13/0o100, -0o11/0o100 ], [ 0o24/0o100, -0o5/0o100 ], [ 0o37/0o100, -0o7/0o100 ], [ 0o43/0o100, -0o16/0o100 ], [ 0o40/0o100, -0o26/0o100 ], [ 0o24/0o100, -0o41/0o100 ], [ 0o10/0o100, -0o52/0o100 ], [ 0o0, -0o55/0o100 ] ],
  [ [ 0o0, -0o34/0o100 ], [ 0o7/0o100, -0o25/0o100 ], [ 0o17/0o100, -0o22/0o100 ], [ 0o26/0o100, -0o24/0o100 ], [ 0o27/0o100, -0o32/0o100 ], [ 0o20/0o100, -0o40/0o100 ], [ 0o7/0o100, -0o47/0o100 ], [ 0o0, -0o51/0o100 ] ],
];

function k2fT2banuFkabe( qa5esc2: CanvasRenderingContext2D, [ sefiSost2, l6daSost2 ]: Qa5esc2N2k, sefini: number, l6da: number, kof: number, ke1e = 0o0 ): void {
  const VEK2FE = 0o100;
  qa5esc2.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 < VEK2FE; bahaskek2++ ) {
    const tafkaq = bahaskek2 / VEK2FE * Math.PI * 0o2, h0sef = Math.cos(tafkaq);
    qa5esc2.lineTo(sefiSost2 + sefini * h0sef, l6daSost2 + sefini * h0sef * Math.tan(ke1e) + l6da * Math.sign(Math.sin(tafkaq)) * Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(h0sef), kof)), 0o1 / kof));
  }
  qa5esc2.closePath();
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ 📃 ⟩
function k2fT2banuCibe( qa5esc2: CanvasRenderingContext2D, [ sefiSost2, l6daSost2 ]: Qa5esc2N2k, sefini: number, l6da: number, weh2: string ): void {
  qa5esc2.fillStyle = weh2;
  qa5esc2.beginPath();
  qa5esc2.roundRect(sefiSost2 - sefini, l6daSost2 - l6da, sefini * 0o2, l6da * 0o2, Math.min(sefini, l6da));
  qa5esc2.fill();
}

export interface T2banuWeh2 {
  ksaka: string;
  weh2Csara: [ number, number ];
}

export const HAT2BANUWEH2: T2banuWeh2[] = [
  { ksaka: "t2banuWeh2Ciq1ine", weh2Csara: [ 0x582888, 0xe0d038 ] },
  { ksaka: "t2banuWeh2Kohk6", weh2Csara: [ 0x402810, 0xe0d038 ] },
  { ksaka: "t2banuWeh2C2s2k", weh2Csara: [ 0x182848, 0xe0d038 ] },
  { ksaka: "t2banuWeh2T6kx2ce", weh2Csara: [ 0x483818, 0xe0d038 ] },
];
const T2BANUWEH2OXEMANI: [ number, number ][] = HAT2BANUWEH2.map( t2banu => t2banu.weh2Csara );

export function vefalT2banuWeh2( kek: number ): T2banuWeh2 {
  const kol2nu = HAT2BANUWEH2.length;
  return HAT2BANUWEH2[( ( kek % kol2nu ) + kol2nu ) % kol2nu] || HAT2BANUWEH2[0o0];
}

export const T2BANUSUKF2QO = [ 0o0, 0o0, 0o0, 0o1, 0o2, 0o3 ];

type T2banuWeh2Csara = readonly [ number, number ];

// ⟨ ᶅſɔ ֭ſɭɹ ʌ j͑ʃ'ɔ ŋᷠɹ 📃 ⟩
function t2banuWeh2Sost2( teru: number, psaz: number, vem2: number ): number {
  return [ 0o20, 0o10, 0o0 ].reduce(( weh2, kek ) => {
    const teruKek = teru >> kek & 0o377, psazKek = psaz >> kek & 0o377;
    return weh2 | Math.min(0o370, Math.round(( teruKek + ( psazKek - teruKek ) * vem2 / 0o10 ) / 0o10) * 0o10) << kek;
  }, 0o0);
}

const t2banuCac2sexTlaq = new Map<string, THREE.CanvasTexture>();

// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ſɭꞇ ı],ɹ 📃 ⟩
function t2banuCac2sex( weh2Csara: T2banuWeh2Csara, sefiK2fe = 0o0 ): THREE.CanvasTexture {
  const ca3aq = weh2Csara.join("-") + ":" + sefiK2fe;
  const cac2sexTlaq = t2banuCac2sexTlaq.get(ca3aq);
  if ( cac2sexTlaq ) return cac2sexTlaq;
  const tikSefi = vefalT2banuSefi(sefiK2fe), [ teru, psaz ] = weh2Csara;
  const qa5esc2Hakek = document.createElement("canvas");
  const VEK2FE = 0o1000, T2BANUWEH2SEFINI = tikSefi.ka5ik === null ? 0o112/0o100 : 0o120/0o100, T2BANUWEH2L6DA = 0o112/0o100, T2BANUWEH2SOST2 = -0o11/0o100, T2BANUWEH2SEFISOST2 = 0o24/0o100;
  qa5esc2Hakek.width = VEK2FE * 0o2; qa5esc2Hakek.height = VEK2FE * 0o5/0o10;
  const qa5esc2 = qa5esc2Hakek.getContext("2d")!;
  qa5esc2.fillStyle = weh2Ruva(0x100808);
  qa5esc2.fillRect(0o0, 0o0, qa5esc2Hakek.width, qa5esc2Hakek.height);
  const k6h6Ka5ik = ( ka5ik: number ): number | null => tikSefi.ka5ik === null ? null : ka5ik;
  const HAWEH2: [ weh2: string, han2k: readonly Qa5esc2N2k[] ][] = [
    ...T2BANUWEH2TLAKAK.map(( han2k, kek ): [ string, readonly Qa5esc2N2k[] ] => [ tsije(teru, 0o1 + kek), han2k ]),
    ...T2BANUWEH2XAQADI.map(( han2k, kek ): [ string, readonly Qa5esc2N2k[] ] => [ weh2Ruva(t2banuWeh2Sost2(teru, psaz, [ 0o4, 0o6, 0o10 ][kek])), han2k ]),
  ];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    qa5esc2.save();
    qa5esc2.beginPath();
    qa5esc2.rect(c2w2q < 0o0 ? 0o0 : VEK2FE, 0o0, VEK2FE, qa5esc2Hakek.height);
    qa5esc2.clip();
    qa5esc2.translate(VEK2FE * ( 0o1 + c2w2q / 0o2 ), qa5esc2Hakek.height / 0o2);
    qa5esc2.scale(VEK2FE / ( 0o2 * T2BANUSEFINI ), qa5esc2Hakek.height / ( 0o2 * T2BANUL6DA ));
    qa5esc2.fillStyle = weh2Ruva(0xd0d0d0);
    k2fT2banuSak(qa5esc2, c2w2q, T2BANUSEFINI - 0o6/0o100, [ T2BANUL6DA, T2BANUL6DA / T2BANUXAQADIPAL6 ]);
    qa5esc2.fill();
    qa5esc2.clip();
    for ( const [ weh2, ka5ik ] of [ [ 0xe0e0e0, 0o161/0o100 ], [ 0xf0f0f0, 0o141/0o100 ], [ 0xf8f8f8, 0o122/0o100 ] ] ) {
      qa5esc2.fillStyle = weh2Ruva(weh2);
      k2fT2banuFkabe(qa5esc2, [ -c2w2q * T2BANUWEH2SEFISOST2 / 0o4, T2BANUWEH2SOST2 ], ka5ik, ka5ik, 0o2);
      qa5esc2.fill();
    }
    // ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
    const weh2N2k = ( [ sefi, l6da ]: Qa5esc2N2k ): Qa5esc2N2k => [ -c2w2q * T2BANUWEH2SEFISOST2 + sefi * T2BANUWEH2SEFINI, T2BANUWEH2SOST2 - l6da * T2BANUWEH2L6DA + sefi * T2BANUWEH2SEFINI * Math.tan(c2w2q * T2BANUKE1E) ];
    const k2fT2banuWeh2 = ( weh2: string, han2k: readonly Qa5esc2N2k[], ka5ik: number | null = null ): void => {
      qa5esc2.fillStyle = weh2;
      if ( ka5ik !== null ) {
        k2fT2banuFkabe(qa5esc2, weh2N2k([ 0o0, 0o0 ]), T2BANUWEH2SEFINI * ka5ik, T2BANUWEH2L6DA * ka5ik, 0o2, c2w2q * T2BANUKE1E);
        qa5esc2.fill();
      } else k2fRaqaFkabe(qa5esc2, weh2, [ ...han2k, ...han2k.slice(0o1, -0o1).reverse().map(( [ sefi, l6da ] ): Qa5esc2N2k => [ -sefi, l6da ]) ].map(weh2N2k));
    };
    k2fT2banuWeh2(hunanu(teru, 0o1), T2BANUWEH2SAK, k6h6Ka5ik(0o1));
    k2fT2banuWeh2(weh2Ruva(teru), T2BANUWEH2SOST2N2K, k6h6Ka5ik(0o63/0o100));
    for ( const [ weh2, han2k ] of HAWEH2 ) k2fT2banuWeh2(weh2, han2k);
    k2fT2banuWeh2(hunanu(teru, 0o5), T2BANUWEH2HUNANU, tikSefi.ka5ik);
    k2fT2banuCibe(qa5esc2, weh2N2k([ -0o35/0o100, 0o22/0o100 ]), 0o14/0o100, 0o5/0o100, tsije(teru, 0o13));
    qa5esc2.restore();
  }
  const cac2sex = new THREE.CanvasTexture(qa5esc2Hakek);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.anisotropy = 0o10;
  t2banuCac2sexTlaq.set(ca3aq, cac2sex);
  return cac2sex;
}

const T2BANUPUKEKTLAQ = new Map<string, THREE.MeshStandardMaterial>();
export function t2banuPukek(pukekK6h6: number | T2banuWeh2Csara,
  sefiK2fe = 0o0): THREE.MeshStandardMaterial {
  const weh2Csara: T2banuWeh2Csara = typeof pukekK6h6 === "number" ? (() => {
    const kol2nu = T2BANUWEH2OXEMANI.length;
    const bahaskek2 = ( ( Math.floor(pukekK6h6) % kol2nu ) + kol2nu ) % kol2nu;
    return T2BANUWEH2OXEMANI[bahaskek2];
  })() : pukekK6h6;
  const ca3aq = weh2Csara.join("-") + ":" + sefiK2fe;
  let pukek = T2BANUPUKEKTLAQ.get(ca3aq);
  if ( !pukek ) {
    pukek = new THREE.MeshStandardMaterial({ map: t2banuCac2sex(weh2Csara, sefiK2fe),
      roughness: 0o55/0o100 });
    T2BANUPUKEKTLAQ.set(ca3aq, pukek);
  }
  return pukek;
}
