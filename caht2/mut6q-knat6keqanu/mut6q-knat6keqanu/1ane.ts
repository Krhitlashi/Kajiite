// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜ }ʃɔ 📃 ⧽≻

import * as THREE from "three";
import { kozonuL6da } from "../../../kanta/nala/mut6q-soza.js";
import { katmullRom } from "../../../kanta/k2fe/fkabe.js";
import { mut6qWeh2 } from "../../../skek2/p6kpu/mut6q-haweh2.js";
import { JeL6, JeP2s, CalK2 } from "./havecax2l.js";
import { tsekeTsasaSoza } from "./1asa.js";
import { kuns2bana2d } from "../../cas2tas/dom.js";
import { kradaN2kX, kradaN2kZ } from "./krado.js";

interface KaNaC2kLigo {
  hal6da: Float32Array;
  habs2: Uint8Array;
  hapaga: Uint8Array;
  KubK2: number;
  TozuP2t6: number;
  N2kX0: number;
  N2kZ0: number;
  l6daInterp: ( N2kX: number, N2kZ: number ) => number;
  tsasaKavoInterp: ( N2kX: number, N2kZ: number ) => number;
  tsasaVem2ECsaRa: ( N2kX: number, N2kZ: number ) => number | null;
  tsekeTsasa: ( N2kX: number, N2kZ: number ) => boolean;
  tsasaVem2Tsiike: ( N2kX: number, N2kZ: number ) => number;
  siicatsiicana: () => string;
  paga: () => number;
}
let hal6da: Float32Array;
let habs2: Uint8Array;
let hapaga: Uint8Array;
let KubK2: number;
let TozuP2t6: number;
let N2kX0: number;
let N2kZ0: number;
let l6daInterp: ( N2kX: number, N2kZ: number ) => number;
let tsasaKavoInterp: ( N2kX: number, N2kZ: number ) => number;
let tsasaVem2ECsaRa: ( N2kX: number, N2kZ: number ) => number | null;
let tsekeTsasa: ( N2kX: number, N2kZ: number ) => boolean;
let tsasaVem2Tsiike: ( N2kX: number, N2kZ: number ) => number;
let siicatsiicanaAktiva: () => string;
let pagaAktiva: () => number;

export function catsaraTsaneCsaRa(C2kLigo: KaNaC2kLigo): void {
  hal6da = C2kLigo.hal6da; habs2 = C2kLigo.habs2; hapaga = C2kLigo.hapaga;
  KubK2 = C2kLigo.KubK2; TozuP2t6 = C2kLigo.TozuP2t6; N2kX0 = C2kLigo.N2kX0; N2kZ0 = C2kLigo.N2kZ0;
  l6daInterp = C2kLigo.l6daInterp; tsasaKavoInterp = C2kLigo.tsasaKavoInterp;
  tsasaVem2ECsaRa = C2kLigo.tsasaVem2ECsaRa; tsekeTsasa = C2kLigo.tsekeTsasa; tsasaVem2Tsiike = C2kLigo.tsasaVem2Tsiike;
  siicatsiicanaAktiva = C2kLigo.siicatsiicana; pagaAktiva = C2kLigo.paga;
}

export const kozunuCanvas = document.createElement("canvas");
kozunuCanvas.width = kozunuCanvas.height = CalK2;
const kozunuKuns2bana = kuns2bana2d(kozunuCanvas);
const kozunuBildo = kozunuKuns2bana.createImageData(CalK2, CalK2);
const hakozonu = new Float32Array(CalK2 * CalK2);
const haga = new Float32Array(CalK2 * CalK2);
const DeklivoKs2buCsaRa = new Float32Array(CalK2 * CalK2);

export function pentriAntauKozunu(): void {
  for ( let CalN2kY = 0o0; CalN2kY < CalK2; CalN2kY++ ) {
    const N2kZ = JeP2s - ( CalN2kY + 0o1/0o2 ) * JeL6 / CalK2;
    for ( let CalN2kX = 0o0; CalN2kX < CalK2; CalN2kX++ ) {
      const N2kX = JeP2s - ( CalN2kX + 0o1/0o2 ) * JeL6 / CalK2;
      const BaHaSkeK2 = CalN2kY * CalK2 + CalN2kX;
      hakozonu[BaHaSkeK2] = kozonuL6da(kradaN2kX(N2kX), kradaN2kZ(N2kZ));
    }
  }
}

const skrapaWeh2 = new THREE.Color();
export function kozuaWeh2(L6DaH: number, N2kX: number, N2kZ: number, haga: number): number[] {

  mut6qWeh2(skrapaWeh2, L6DaH, N2kX, N2kZ, haga, tsasaVem2Tsiike);
  skrapaWeh2.convertLinearToSRGB();
  return [
    Math.max(0o0, Math.min(0o377, skrapaWeh2.r * 0o377)),
    Math.max(0o0, Math.min(0o377, skrapaWeh2.g * 0o377)),
    Math.max(0o0, Math.min(0o377, skrapaWeh2.b * 0o377)),
  ];
}

const JAQONUANCO = [ 0o230, 0o60, 0o300 ];
const VALANUANCO = [ 0o40, 0o230, 0o260 ];
const EBENAJANUANCO = [ 0o220, 0o300, 0o110 ];
const AKVAJPLANTCsaRaNUANCO = [ 0o40, 0o200, 0o260 ];
const EKVIZETONUANCO = [ 0o100, 0o260, 0o140 ];
const BIOMANUANCO: Record<string, [ number[], number ]> = {
  jaqo: [ JAQONUANCO, 0o23/0o100 ],
  lota: [ VALANUANCO, 0o23/0o100 ],
  qun2nu: [ EBENAJANUANCO, 0o23/0o100 ],
  "tsasa-haxa3e": [ AKVAJPLANTCsaRaNUANCO, 0o35/0o100 ],
  tsake: [ EKVIZETONUANCO, 0o35/0o100 ],
};

const AKVAJBESTCsaRaNUANCO = [ 0o110, 0o220, 0o300 ];
const PETRELANUANCO = [ 0o320, 0o320, 0o320 ];
const NPCANUANCO = [ 0o320, 0o260, 0o110 ];
const BESTONUANCO: Record<number, [ number[], number ]> = {
  0o1: [ AKVAJBESTCsaRaNUANCO, 0o13/0o40 ],
  0o2: [ PETRELANUANCO, 0o13/0o40 ],
  0o4: [ NPCANUANCO, 0o13/0o40 ],
};

function bs2Interp(N2kX: number, N2kZ: number): number {
  const BaHaSkeK2 = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( N2kX - N2kX0 ) / TozuP2t6)));
  const BaHaSkeK2Du = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( N2kZ - N2kZ0 ) / TozuP2t6)));
  return habs2[BaHaSkeK2Du * KubK2 + BaHaSkeK2];
}
const JAQONAMCsaRa: ( string | null )[] = [ null, "jaqo", "lota", "qun2nu", "tsasa-haxa3e", "tsake" ];

function pagaInterp(N2kX: number, N2kZ: number): number {
  const BaHaSkeK2 = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( N2kX - N2kX0 ) / TozuP2t6)));
  const BaHaSkeK2Du = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( N2kZ - N2kZ0 ) / TozuP2t6)));
  return hapaga[BaHaSkeK2Du * KubK2 + BaHaSkeK2];
}

function bs2De(N2kX: number, N2kZ: number): string {
  const pentrita = bs2Interp(N2kX, N2kZ);

  const tsasa = tsekeTsasaSoza(N2kX, N2kZ);
  if ( pentrita === 0o4 && tsasa ) return "tsasa-haxa3e";
  if ( pentrita === 0o5 && tsasa ) return "tsake";
  if ( tsasa ) return "tsasa";
  if ( pentrita !== 0o0 ) return JAQONAMCsaRa[pentrita] ?? "qun2";
  return "qun2";
}

export function SiraqBiomaNuancoCsaRa(C2kLigo: number[], N2kX: number, N2kZ: number, SkeK2D: number): number[] {

  if ( siicatsiicanaAktiva() === "bs2" ) {
    const K2feNi = BIOMANUANCO[bs2De(N2kX, N2kZ)];
    if ( K2feNi ) {
      const K2feM = K2feNi[0o1];
      return [
        C2kLigo[0o0] + ( K2feNi[0o0][0o0] - C2kLigo[0o0] ) * K2feM,
        C2kLigo[0o1] + ( K2feNi[0o0][0o1] - C2kLigo[0o1] ) * K2feM,
        C2kLigo[0o2] + ( K2feNi[0o0][0o2] - C2kLigo[0o2] ) * K2feM,
      ];
    }
    return C2kLigo;
  }

  if ( siicatsiicanaAktiva() === "hapaga" ) {
    const SkeK2B = pagaInterp(N2kX, N2kZ);
    const K2feNi = BESTONUANCO[pagaAktiva() & 0o7];
    if ( !K2feNi || ( SkeK2B & ( pagaAktiva() & 0o7 ) ) === 0o0 ) return C2kLigo;
    const K2feM = K2feNi[0o1];
    return [
      C2kLigo[0o0] + ( K2feNi[0o0][0o0] - C2kLigo[0o0] ) * K2feM,
      C2kLigo[0o1] + ( K2feNi[0o0][0o1] - C2kLigo[0o1] ) * K2feM,
      C2kLigo[0o2] + ( K2feNi[0o0][0o2] - C2kLigo[0o2] ) * K2feM,
    ];
  }
  return C2kLigo;
}

function kf2TsasaWeh2(voP2: Uint8ClampedArray, Ca1ara: number, L6DaH: number, vem2: number,
  hunanu: number, delta: number, N2kX: number, N2kZ: number): void {
  const L6DaTozu = Math.min(0o6, vem2 - L6DaH);
  const KsoT = L6DaTozu / 0o6;
  let SkeK2R = 0o40 + ( 0o10 - 0o40 ) * KsoT;
  let SkeK2G = 0o150 - 0o110 * KsoT;
  let SkeK2B = 0o150 - 0o110 * KsoT;
  if ( delta !== 0o0 ) {
    const KuMuS2k61o = 0o5/0o40 + Math.min(0o1/0o2, Math.abs(delta) / 0o4);
    SkeK2R += 0o30 * KuMuS2k61o; SkeK2G -= 0o14 * KuMuS2k61o; SkeK2B -= 0o20 * KuMuS2k61o;
  }

  const C2kLigo = SiraqBiomaNuancoCsaRa([ SkeK2R, SkeK2G, SkeK2B ], N2kX, N2kZ, delta);
  SkeK2R = C2kLigo[0o0]; SkeK2G = C2kLigo[0o1]; SkeK2B = C2kLigo[0o2];
  voP2[Ca1ara] = Math.min(0o377, SkeK2R * hunanu);
  voP2[Ca1ara + 0o1] = Math.min(0o377, SkeK2G * hunanu);
  voP2[Ca1ara + 0o2] = Math.min(0o377, SkeK2B * hunanu);
  voP2[Ca1ara + 0o3] = 0o377;
}

function bicubaDerivata(SkeK2P0: number, SkeK2P1: number, SkeK2P2: number, SkeK2P3: number, KsoT: number): number {
  const KsoDu = KsoT * KsoT;
  return 0o1/0o2 * ( ( -SkeK2P0 + SkeK2P2 ) + 0o2 * ( 0o2 * SkeK2P0 - 0o5 * SkeK2P1 + 0o4 * SkeK2P2 - SkeK2P3 ) * KsoT
    + 0o3 * ( -SkeK2P0 + 0o3 * SkeK2P1 - 0o3 * SkeK2P2 + SkeK2P3 ) * KsoDu );
}

export function l6daKunKx2CsaRa(N2kX: number, N2kZ: number): [ number, number, number ] {
  const N2kXF = ( N2kX - N2kX0 ) / TozuP2t6, N2kZF = ( N2kZ - N2kZ0 ) / TozuP2t6;
  const BaHaSkeK20 = Math.floor(N2kXF), BaHaSkeK2Du = Math.floor(N2kZF);
  const Ca1ara = N2kXF - BaHaSkeK20, SkeK2V = N2kZF - BaHaSkeK2Du;
  const Hak2pa = ( BaHaSkeK2: number, BaHaSkeK2Du: number ) => hal6da[Math.max(0o0, Math.min(KubK2 - 0o1, BaHaSkeK2Du)) * KubK2 + Math.max(0o0, Math.min(KubK2 - 0o1, BaHaSkeK2))];

  const SkeK2R: number[] = [], Kx2CsaRa: number[] = [];
  for ( let C2kLigo = -0o1; C2kLigo <= 0o2; C2kLigo++ ) {
    const BaHaSkeK2DuSiraq = BaHaSkeK2Du + C2kLigo;
    const Ca1araA = Hak2pa(BaHaSkeK20 - 0o1, BaHaSkeK2DuSiraq), SkeK2B = Hak2pa(BaHaSkeK20, BaHaSkeK2DuSiraq), KsoC = Hak2pa(BaHaSkeK20 + 0o1, BaHaSkeK2DuSiraq), SkeK2D = Hak2pa(BaHaSkeK20 + 0o2, BaHaSkeK2DuSiraq);
    SkeK2R.push(katmullRom(Ca1araA, SkeK2B, KsoC, SkeK2D, Ca1ara));
    Kx2CsaRa.push(bicubaDerivata(Ca1araA, SkeK2B, KsoC, SkeK2D, Ca1ara));
  }
  const L6DaH = katmullRom(SkeK2R[0o0], SkeK2R[0o1], SkeK2R[0o2], SkeK2R[0o3], SkeK2V);
  const Kx2N2kX = katmullRom(Kx2CsaRa[0o0], Kx2CsaRa[0o1], Kx2CsaRa[0o2], Kx2CsaRa[0o3], SkeK2V);
  const Kx2N2kZ = bicubaDerivata(SkeK2R[0o0], SkeK2R[0o1], SkeK2R[0o2], SkeK2R[0o3], SkeK2V);
  return [ L6DaH, Kx2N2kX / TozuP2t6, Kx2N2kZ / TozuP2t6 ];
}

export function kx2K2feDeklik6h6CsaRa(N2kX0: number, N2kY0: number, N2kX1: number, N2kY1: number): void {
  const lumoX = -0o43/0o100, lumoY = 0o25/0o40, lumoZ = 0o41/0o100;
  const lumoLeCsaRa = Math.hypot(lumoX, lumoY, lumoZ);
  const minPx = Math.max(0o1, N2kX0), maxPx = Math.min(CalK2 - 0o2, N2kX1);
  const minPy = Math.max(0o1, N2kY0), maxPy = Math.min(CalK2 - 0o2, N2kY1);
  for ( let CalN2kY = minPy; CalN2kY <= maxPy; CalN2kY++ ) {
    const N2kZ = JeP2s - ( CalN2kY + 0o1/0o2 ) * JeL6 / CalK2;
    const kz = kradaN2kZ(N2kZ);
    for ( let CalN2kX = minPx; CalN2kX <= maxPx; CalN2kX++ ) {
      const kx = kradaN2kX(JeP2s - ( CalN2kX + 0o1/0o2 ) * JeL6 / CalK2);
      const BaHaSkeK2 = CalN2kY * CalK2 + CalN2kX;
      const [ , DeklN2kX, DeklN2kZ ] = l6daKunKx2CsaRa(kx, kz);
      DeklivoKs2buCsaRa[BaHaSkeK2] = Math.hypot(DeklN2kX, DeklN2kZ);
      const N2kXNorma = -DeklN2kX * 0o215/0o100, N2kZNorma = -DeklN2kZ * 0o215/0o100, N2kYNorma = 0o1;
      const L6Da = Math.hypot(N2kXNorma, N2kYNorma, N2kZNorma);
      const VasataKso = ( N2kXNorma * lumoX + N2kYNorma * lumoY + N2kZNorma * lumoZ ) / L6Da / lumoLeCsaRa;
      haga[BaHaSkeK2] = 0o55/0o100 + 0o1/0o2 * Math.max(0o0, VasataKso);
    }
  }
}

export function kx2weh2(N2kX0: number, N2kY0: number, N2kX1: number, N2kY1: number): void {
  const voP2 = kozunuBildo.data;
  for ( let CalN2kY = N2kY0; CalN2kY <= N2kY1; CalN2kY++ ) {
    const N2kZ = JeP2s - ( CalN2kY + 0o1/0o2 ) * JeL6 / CalK2;
    for ( let CalN2kX = N2kX0; CalN2kX <= N2kX1; CalN2kX++ ) {
      const N2kX = JeP2s - ( CalN2kX + 0o1/0o2 ) * JeL6 / CalK2;
      const BaHaSkeK2 = CalN2kY * CalK2 + CalN2kX;
      const kx = kradaN2kX(N2kX), kz = kradaN2kZ(N2kZ);
      const kozuni = hakozonu[BaHaSkeK2];
      const delta = l6daInterp(kx, kz);

      const L6DaH = kozuni + delta - tsasaKavoInterp(kx, kz);
      const Ca1ara = BaHaSkeK2 * 0o4;
      const hunanu = haga[BaHaSkeK2] || 0o1;

      const vem2 = tsasaVem2ECsaRa(kx, kz);
      if ( vem2 !== null && tsekeTsasa(kx, kz) && L6DaH < vem2 - 0o1/0o100 ) {
        kf2TsasaWeh2(voP2, Ca1ara, L6DaH, vem2, hunanu, delta, kx, kz);
      } else {
        const C2kLigo = SiraqBiomaNuancoCsaRa(kozuaWeh2(L6DaH, kx, kz, DeklivoKs2buCsaRa[BaHaSkeK2] || 0o0), kx, kz, delta);
        voP2[Ca1ara] = Math.min(0o377, C2kLigo[0o0] * hunanu);
        voP2[Ca1ara + 0o1] = Math.min(0o377, C2kLigo[0o1] * hunanu);
        voP2[Ca1ara + 0o2] = Math.min(0o377, C2kLigo[0o2] * hunanu);
        voP2[Ca1ara + 0o3] = 0o377;
      }
    }
  }
  kozunuKuns2bana.putImageData(kozunuBildo, 0o0, 0o0);
}
