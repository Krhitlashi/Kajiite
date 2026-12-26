// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜ }ʃɔ 📃 ⧽≻

import * as THREE from "three";
import { kozonuL6da } from "../../../kanta/nala/mut6q-soza.js";
import { katmullRom } from "../../../kanta/k2fe/fkabe.js";
import { T6LIMAHAWEH2, mut6qQoxaWeh2, mut6qWeh2 } from "../../../skek2/p6kpu/mut6q-haweh2.js";
import { JeL6, JeP2s, CalK2, tsekeSexiQoxa } from "./havecax2l.js";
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
const DeklivoX = new Float32Array(CalK2 * CalK2);
const DeklivoZ = new Float32Array(CalK2 * CalK2);

export function pentriAntauKozunu(): void {
  for ( let CalN2kY = 0o0; CalN2kY < CalK2; CalN2kY++ ) {
    const N2kZ = JeP2s - ( CalN2kY + 0o1/0o2 ) * JeL6 / CalK2;
    for ( let CalN2kX = 0o0; CalN2kX < CalK2; CalN2kX++ ) {
      const N2kX = JeP2s - ( CalN2kX + 0o1/0o2 ) * JeL6 / CalK2;
      if ( !tsekeSexiQoxa(N2kX, N2kZ) ) continue;
      const BaHaSkeK2 = CalN2kY * CalK2 + CalN2kX;
      hakozonu[BaHaSkeK2] = kozonuL6da(kradaN2kX(N2kX), kradaN2kZ(N2kZ));
    }
  }
}

const bakaweWeh2 = new THREE.Color();
export function kozuaWeh2(L6DaH: number, N2kX: number, N2kZ: number, haga: number, vop2?: number[]): number[] {

  mut6qWeh2(bakaweWeh2, L6DaH, N2kX, N2kZ, haga, tsasaVem2Tsiike);
  bakaweWeh2.convertLinearToSRGB();
  const vop2Kek = vop2 ?? [ 0o0, 0o0, 0o0 ];
  vop2Kek[0o0] = Math.max(0o0, Math.min(0o377, bakaweWeh2.r * 0o377));
  vop2Kek[0o1] = Math.max(0o0, Math.min(0o377, bakaweWeh2.g * 0o377));
  vop2Kek[0o2] = Math.max(0o0, Math.min(0o377, bakaweWeh2.b * 0o377));
  return vop2Kek;
}

// ⟨ ꞙɭц ᶅſɔ ɭʃɜ ʌ ſɟᴜ ſᶘᴜ ʌ ſɟᴜ ſןᴜ ｡ 〕 ⟅ 📃 ⟩
function weh2Rgb(weh2: THREE.Color): number[] {
  const kek = new THREE.Color().copy(weh2).convertLinearToSRGB();
  return [ Math.round(kek.r * 0o377), Math.round(kek.g * 0o377), Math.round(kek.b * 0o377) ];
}
const JAQONUANCO = weh2Rgb(T6LIMAHAWEH2.fe1afTlakak);
const VALANUANCO = weh2Rgb(T6LIMAHAWEH2.qacacu);
const EBENAJANUANCO = weh2Rgb(T6LIMAHAWEH2.fas);
const AKVAJPLANTCsaRaNUANCO = weh2Rgb(T6LIMAHAWEH2.tlutsubaz2);
const EKVIZETONUANCO = weh2Rgb(T6LIMAHAWEH2.kzi3a);
const BIOMANUANCO: Record<string, [ number[], number ]> = {
  jaqo: [ JAQONUANCO, 0o23/0o100 ],
  lota: [ VALANUANCO, 0o23/0o100 ],
  qun2nu: [ EBENAJANUANCO, 0o23/0o100 ],
  "tsasa-haxa3e": [ AKVAJPLANTCsaRaNUANCO, 0o35/0o100 ],
  tsake: [ EKVIZETONUANCO, 0o35/0o100 ],
};

const AKVAJBESTCsaRaNUANCO = weh2Rgb(T6LIMAHAWEH2.c23u);
const PETRELANUANCO = weh2Rgb(T6LIMAHAWEH2.xana);
const NPCANUANCO = weh2Rgb(T6LIMAHAWEH2.k6h6T6keq);
const BESTONUANCO: Record<number, [ number[], number ]> = {
  0o1: [ AKVAJBESTCsaRaNUANCO, 0o13/0o40 ],
  0o2: [ PETRELANUANCO, 0o13/0o40 ],
  0o4: [ NPCANUANCO, 0o13/0o40 ],
};
const TSASAHAXEH2 = weh2Rgb(T6LIMAHAWEH2.tlutsubaz2);
const TSASAJUFUH2 = weh2Rgb(T6LIMAHAWEH2.jufu);
const TSASAFASH2 = weh2Rgb(T6LIMAHAWEH2.fas);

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
  let SkeK2R = TSASAHAXEH2[0o0] + ( TSASAJUFUH2[0o0] - TSASAHAXEH2[0o0] ) * KsoT;
  let SkeK2G = TSASAHAXEH2[0o1] + ( TSASAJUFUH2[0o1] - TSASAHAXEH2[0o1] ) * KsoT;
  let SkeK2B = TSASAHAXEH2[0o2] + ( TSASAJUFUH2[0o2] - TSASAHAXEH2[0o2] ) * KsoT;
  if ( delta !== 0o0 ) {
    const KuMuS2k61o = ( 0o5/0o40 + Math.min(0o1/0o2, Math.abs(delta) / 0o4) ) * 0o35/0o100;
    SkeK2R += ( TSASAFASH2[0o0] - SkeK2R ) * KuMuS2k61o;
    SkeK2G += ( TSASAFASH2[0o1] - SkeK2G ) * KuMuS2k61o;
    SkeK2B += ( TSASAFASH2[0o2] - SkeK2B ) * KuMuS2k61o;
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

const bakaweHaga: [ number, number, number ] = [ 0o0, 0o0, 0o0 ];
export function l6daKunKx2CsaRa(N2kX: number, N2kZ: number, vop2?: [ number, number, number ]): [ number, number, number ] {
  const N2kXF = ( N2kX - N2kX0 ) / TozuP2t6, N2kZF = ( N2kZ - N2kZ0 ) / TozuP2t6;
  const BaHaSkeK20 = Math.floor(N2kXF), BaHaSkeK2Du = Math.floor(N2kZF);
  const Ca1ara = N2kXF - BaHaSkeK20, SkeK2V = N2kZF - BaHaSkeK2Du;
  const KubK2S2k61o = KubK2 - 0o1;
  const N2kXm1 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK20 - 0o1));
  const N2kXKek0 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK20));
  const N2kXp1 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK20 + 0o1));
  const N2kXp2 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK20 + 0o2));
  const N2kZm1 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK2Du - 0o1)) * KubK2;
  const N2kZKek0 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK2Du)) * KubK2;
  const N2kZp1 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK2Du + 0o1)) * KubK2;
  const N2kZp2 = Math.max(0o0, Math.min(KubK2S2k61o, BaHaSkeK2Du + 0o2)) * KubK2;
  const hal6daZm1Xm1 = hal6da[N2kZm1 + N2kXm1], hal6daZm1X0 = hal6da[N2kZm1 + N2kXKek0], hal6daZm1Xp1 = hal6da[N2kZm1 + N2kXp1], hal6daZm1Xp2 = hal6da[N2kZm1 + N2kXp2];
  const hal6daZ0Xm1 = hal6da[N2kZKek0 + N2kXm1], hal6daZ0X0 = hal6da[N2kZKek0 + N2kXKek0], hal6daZ0Xp1 = hal6da[N2kZKek0 + N2kXp1], hal6daZ0Xp2 = hal6da[N2kZKek0 + N2kXp2];
  const hal6daZp1Xm1 = hal6da[N2kZp1 + N2kXm1], hal6daZp1X0 = hal6da[N2kZp1 + N2kXKek0], hal6daZp1Xp1 = hal6da[N2kZp1 + N2kXp1], hal6daZp1Xp2 = hal6da[N2kZp1 + N2kXp2];
  const hal6daZp2Xm1 = hal6da[N2kZp2 + N2kXm1], hal6daZp2X0 = hal6da[N2kZp2 + N2kXKek0], hal6daZp2Xp1 = hal6da[N2kZp2 + N2kXp1], hal6daZp2Xp2 = hal6da[N2kZp2 + N2kXp2];
  const katmullRomZm1 = katmullRom(hal6daZm1Xm1, hal6daZm1X0, hal6daZm1Xp1, hal6daZm1Xp2, Ca1ara), katmullRomZ0 = katmullRom(hal6daZ0Xm1, hal6daZ0X0, hal6daZ0Xp1, hal6daZ0Xp2, Ca1ara);
  const katmullRomZp1 = katmullRom(hal6daZp1Xm1, hal6daZp1X0, hal6daZp1Xp1, hal6daZp1Xp2, Ca1ara), katmullRomZp2 = katmullRom(hal6daZp2Xm1, hal6daZp2X0, hal6daZp2Xp1, hal6daZp2Xp2, Ca1ara);
  const vasakaZm1 = bicubaDerivata(hal6daZm1Xm1, hal6daZm1X0, hal6daZm1Xp1, hal6daZm1Xp2, Ca1ara), vasakaZ0 = bicubaDerivata(hal6daZ0Xm1, hal6daZ0X0, hal6daZ0Xp1, hal6daZ0Xp2, Ca1ara);
  const vasakaZp1 = bicubaDerivata(hal6daZp1Xm1, hal6daZp1X0, hal6daZp1Xp1, hal6daZp1Xp2, Ca1ara), vasakaZp2 = bicubaDerivata(hal6daZp2Xm1, hal6daZp2X0, hal6daZp2Xp1, hal6daZp2Xp2, Ca1ara);
  const L6DaH = katmullRom(katmullRomZm1, katmullRomZ0, katmullRomZp1, katmullRomZp2, SkeK2V);
  const Kx2N2kX = katmullRom(vasakaZm1, vasakaZ0, vasakaZp1, vasakaZp2, SkeK2V);
  const Kx2N2kZ = bicubaDerivata(katmullRomZm1, katmullRomZ0, katmullRomZp1, katmullRomZp2, SkeK2V);
  const vop2Kek = vop2 ?? [ 0o0, 0o0, 0o0 ];
  vop2Kek[0o0] = L6DaH; vop2Kek[0o1] = Kx2N2kX / TozuP2t6; vop2Kek[0o2] = Kx2N2kZ / TozuP2t6;
  return vop2Kek;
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
      const N2kX = JeP2s - ( CalN2kX + 0o1/0o2 ) * JeL6 / CalK2;
      if ( !tsekeSexiQoxa(N2kX, N2kZ) ) continue;
      const kx = kradaN2kX(N2kX);
      const BaHaSkeK2 = CalN2kY * CalK2 + CalN2kX;
      const hagaVop2 = l6daKunKx2CsaRa(kx, kz, bakaweHaga);
      const DeklN2kX = hagaVop2[0o1], DeklN2kZ = hagaVop2[0o2];
      DeklivoKs2buCsaRa[BaHaSkeK2] = Math.hypot(DeklN2kX, DeklN2kZ);
      DeklivoX[BaHaSkeK2] = DeklN2kX;
      DeklivoZ[BaHaSkeK2] = DeklN2kZ;
      const N2kXNorma = -DeklN2kX * 0o215/0o100, N2kZNorma = -DeklN2kZ * 0o215/0o100, N2kYNorma = 0o1;
      const L6Da = Math.hypot(N2kXNorma, N2kYNorma, N2kZNorma);
      const VasataKso = ( N2kXNorma * lumoX + N2kYNorma * lumoY + N2kZNorma * lumoZ ) / L6Da / lumoLeCsaRa;
      haga[BaHaSkeK2] = 0o55/0o100 + 0o1/0o2 * Math.max(0o0, VasataKso);
    }
  }
}

export function kozuaWeh2Qoxa(L6DaH: number, N2kX: number, N2kZ: number, dx: number, dz: number, vop2?: number[]): number[] {
  mut6qQoxaWeh2(bakaweWeh2, L6DaH, N2kX, N2kZ, dx, dz, tsasaVem2Tsiike);
  bakaweWeh2.convertLinearToSRGB();
  const vop2Kek = vop2 ?? [ 0o0, 0o0, 0o0 ];
  vop2Kek[0o0] = Math.max(0o0, Math.min(0o377, bakaweWeh2.r * 0o377));
  vop2Kek[0o1] = Math.max(0o0, Math.min(0o377, bakaweWeh2.g * 0o377));
  vop2Kek[0o2] = Math.max(0o0, Math.min(0o377, bakaweWeh2.b * 0o377));
  return vop2Kek;
}

const bakaweVop2: number[] = [ 0o0, 0o0, 0o0 ];
export function kx2weh2(N2kX0: number, N2kY0: number, N2kX1: number, N2kY1: number): void {
  const voP2 = kozunuBildo.data;
  const CalN2kX0 = Math.max(0o0, Math.min(CalK2 - 0o1, N2kX0));
  const CalN2kY0 = Math.max(0o0, Math.min(CalK2 - 0o1, N2kY0));
  const CalN2kX1 = Math.max(0o0, Math.min(CalK2 - 0o1, N2kX1));
  const CalN2kY1 = Math.max(0o0, Math.min(CalK2 - 0o1, N2kY1));
  for ( let CalN2kY = CalN2kY0; CalN2kY <= CalN2kY1; CalN2kY++ ) {
    const N2kZ = JeP2s - ( CalN2kY + 0o1/0o2 ) * JeL6 / CalK2;
    for ( let CalN2kX = CalN2kX0; CalN2kX <= CalN2kX1; CalN2kX++ ) {
      const N2kX = JeP2s - ( CalN2kX + 0o1/0o2 ) * JeL6 / CalK2;
      if ( !tsekeSexiQoxa(N2kX, N2kZ) ) continue;
      const BaHaSkeK2 = CalN2kY * CalK2 + CalN2kX;
      const kx = kradaN2kX(N2kX), kz = kradaN2kZ(N2kZ);
      const kozui = hakozonu[BaHaSkeK2];
      const delta = l6daInterp(kx, kz);

      const L6DaH = kozui + delta - tsasaKavoInterp(kx, kz);
      const Ca1ara = BaHaSkeK2 * 0o4;
      const hunanu = haga[BaHaSkeK2] || 0o1;

      const vem2 = tsasaVem2ECsaRa(kx, kz);
      if ( vem2 !== null && tsekeTsasa(kx, kz) && L6DaH < vem2 - 0o1/0o100 ) {
        kf2TsasaWeh2(voP2, Ca1ara, L6DaH, vem2, hunanu, delta, kx, kz);
      } else {
        const C2kLigo = SiraqBiomaNuancoCsaRa(kozuaWeh2Qoxa(L6DaH, kx, kz,
          DeklivoX[BaHaSkeK2] || 0o0, DeklivoZ[BaHaSkeK2] || 0o0, bakaweVop2), kx, kz, delta);
        voP2[Ca1ara] = Math.min(0o377, C2kLigo[0o0] * hunanu);
        voP2[Ca1ara + 0o1] = Math.min(0o377, C2kLigo[0o1] * hunanu);
        voP2[Ca1ara + 0o2] = Math.min(0o377, C2kLigo[0o2] * hunanu);
        voP2[Ca1ara + 0o3] = 0o377;
      }
    }
  }
  kozunuKuns2bana.putImageData(kozunuBildo, 0o0, 0o0, CalN2kX0, CalN2kY0, CalN2kX1 - CalN2kX0 + 0o1, CalN2kY1 - CalN2kY0 + 0o1);
}
