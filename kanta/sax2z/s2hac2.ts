// ≺⧼ ſɭɹ }ʃɹ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⧽≻

import * as THREE from "three";
import { kuqaHaxes2waz } from "../../skek2/p6kpu/kuqa-kozu.js";
import { tsekeKozuKsaka } from "../../skek2/w2ta/k2n2ni.js";
import type { M7xEro } from "../../skek2/w2ta/m7x/hahunaq.js";
import { CAQ2QOXEMANI, type MangxajxVop2 } from "../../skek2/w2ta/m7x/vop2.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { kunOxemani, skakef } from "../gawe/baskakefani.js";
import { tbo } from "../k2fe/s2cax2l.js";
import { tikHakozuVop2, tikKozuKsaka, tsafKozu, TSAFKA5IK, vefalKozu } from "../nala/1af-kozu.js";
import type { Fu36niVop2, H2lniVop2, K2n2niKanta, K2n2niKek, K2n2niKsir2 } from "../nala/k2n2ni.js";
import { tlak2VasakaCac2sex, type KozuVasakaVop2 } from "../nala/kozu-vasaka.js";
import { tikKozuL6da } from "../nala/l6da-qoxa.js";
import type { UrbaKanta } from "../nala/kaxte/hahunaq.js";
import { m7xCatlaq } from "../s2cel2f/hunaq.js";
import { CAQ2QTEVEM2, tikTanekKa5ik, type Caq2q } from "./caq2q.js";
import type { KsiraniKek } from "./csara-ksirani.js";
import { HAX2PAPLOSTEQ, kf2KozuHax2pa, kf2LaqaziKozu, S2HAC2H6KUNI, S2HAC2L6DA, TS2NAH6KUNI } from "./fu36-raqa.js";
import type { PiedaNala } from "./kata.js";
import type { Masax2z } from "./masax2z.js";

const S2HAC2TIF = 0o1;
const LAQAZITIF = 0o1/0o4;
const KSIR2TIF = 0o3/0o4;
const HAKSIRANITIF = 0o20;
const HACAX2LH6KUNI = 0o1400;
const S2HAC2SOZA = 0o4;
const CEL2KOZUNU = 0o20;
const CEL2KOTO = 0o70;
const PAQSUROK = 0o60;
const K6H6SUROK = 0o30;
const SUROKVEPAT6 = 0o20;
const FU36VEPAT6 = 0o30;

export interface K2n2niNalaVop2 {
  hakozu?: KozuVasakaVop2[];
  hah2lni?: H2lniVop2[];
  hak2n2ni?: Fu36niVop2[];
}

export interface S2hac2Hasukf2qani {
  qa5esc2: HTMLCanvasElement;
  catahaq: THREE.PerspectiveCamera;
  qena: THREE.Scene;
  masax2z: Masax2z;
  nala: UrbaKanta;
  hapat6: PiedaNala;
  k2n2niKanta: K2n2niKanta;
  caq2q: Caq2q;
  kozuQaqun2: boolean;
  kf2HaksiraniEro: ( haero: M7xEro[] ) => KsiraniKek[];
  laqaziK61e: ( k61eCa3aq: string ) => void;
}

export interface S2hac2 {
  tlak2(): void;
  tsekeS2hac2(): boolean;
  tsekeKozuni(): boolean;
  kf2Haksirani(): KsiraniKek[];
  fu36( ksaka: string, raqa: THREE.Vector3, vem2: number, sakxo?: number ): number;
  tikVop2(): K2n2niNalaVop2;
  vefalVop2( vop2: K2n2niNalaVop2 ): void;
}

interface Kozuni { raqa: THREE.Vector3; ero: M7xEro | null; kek: K2n2niKek | null; }
interface Ts2na { ca3aq: number; sefini: number; l6da: number; tif: number; ksir2ni: boolean; cakfani: boolean; kozu: boolean; }

export function kf2S2hac2( hasukf2qani: S2hac2Hasukf2qani ): S2hac2 {
  const { qa5esc2, catahaq, qena, masax2z, nala, hapat6, k2n2niKanta, caq2q, kozuQaqun2, kf2HaksiraniEro, laqaziK61e } = hasukf2qani;
  const { hasap2, knasukf2qdalai, tlexlefp2saiBero: haero, paqTsiike, k6h6Tsiike } = nala;

  let ts2na: Ts2na | null = null, kozuni: Kozuni | null = null;
  let haksirani: KsiraniKek[] = [], haksiraniTif = 0o0;
  const haksiraniRaqa = new THREE.Vector3();
  const tikTif = (): number => tbo(performance.now());

  const tsekeKata = (): boolean => masax2z.supknu === "kata" && !masax2z.surS2tani && !masax2z.vejaqo && !masax2z.fsata;
  const tikOxemani = ( ksaka: string ): MangxajxVop2 => CAQ2QOXEMANI.find(vop2 => vop2.key === ksaka)!;

  function k2n2Caq2q( ksaka: string, ksir2: () => boolean ): boolean {
    const vop2 = tikOxemani(ksaka), ka5ik = tikTanekKa5ik(vop2);
    const tem2 = !Array.from({ length: CAQ2QTEVEM2 }, ( _, k2fe ) => caq2q.tikCaq2qte(k2fe)).some(kek => !kek || kek.vop2 === vop2 && kek.vem2 < ka5ik);
    if ( tem2 ) { laqaziK61e(skakef("caq2qTem2")); return false; }
    if ( !ksir2() ) return false;
    caq2q.k2n2(vop2, 0o1);
    if ( tsekeLaqazbolesai() ) sfx.step();
    return true;
  }

  // ⟪ ı],ᴜȝ ʌ ſ͕ɭᴜ ŋᷠɹ 📃 ⟫

  const hax2pa = new THREE.Raycaster(), ts2naN2k = new THREE.Vector2();
  const kozuHax2pa = kf2KozuHax2pa(masax2z, tikKozuL6da);

  const tsekeS2hac2H6kuni = ( n2k: THREE.Vector3 ): boolean => Math.hypot(n2k.x - masax2z.raqa.x, n2k.z - masax2z.raqa.z) < S2HAC2H6KUNI
    && Math.abs(n2k.y - masax2z.raqa.y) < S2HAC2L6DA;

  function tikKozuni( sefini: number, l6da: number ): Kozuni | null {
    const { left, top, width, height } = qa5esc2.getBoundingClientRect();
    hax2pa.setFromCamera(ts2naN2k.set(( sefini - left ) / width * 0o2 - 0o1, 0o1 - ( l6da - top ) / height * 0o2), catahaq);
    const hatsiikeEro = haero.filter(ero => !ero.kob6cam2 && tsekeS2hac2H6kuni(ero.haxekuxa));
    const hacax2l = k2n2niKanta.kf2Hacax2l(masax2z.raqa, HACAX2LH6KUNI, HAX2PAPLOSTEQ);
    const haxes2waz = kuqaHaxes2waz(hax2pa, [ ...hacax2l, ...hatsiikeEro.map(ero => ero.kox2q), ...knasukf2qdalai, kozuHax2pa ], catahaq.position)[0o0];
    if ( !haxes2waz || !tsekeS2hac2H6kuni(haxes2waz.point) ) return null;
    const { object: oxemani, point: raqa } = haxes2waz, kozu = oxemani === kozuHax2pa;
    const ero = hatsiikeEro.find(kek => {
      if ( kozu ) return kek.haxekuxa.distanceTo(raqa) < CEL2KOZUNU;
      for ( let hate: THREE.Object3D | null = oxemani; hate; hate = hate.parent ) if ( hate === kek.kox2q ) return true;
      return false;
    }) ?? null;
    const kek = ero ? null : kozu ? k2n2niKanta.tikTsiike(raqa) : k2n2niKanta.tikKek(oxemani);
    return ero || kek || kozu ? { raqa: raqa.clone(), ero, kek } : null;
  }

  // ⟪ ſɭɜ ſɭ,w ʌ ſᶘᴜʞ 📃 ⟫

  const tikSurokVem2 = ( tseke: ( surok: number ) => boolean, saxe: number ): number => {
    for ( let kek = 0o0; kek < 0o4; kek++ ) if ( tseke(saxe + kek * SUROKVEPAT6) ) return kek / 0o4;
    return 0o1;
  };

  // ⟨ ı],ᴜ ſ̀ȷɔ j͐ʃ ʌ ſןᴜȝ j͐ʃ ʌ }ʃɹƽ ʌ ſᶘɹ ſɭɔ 📃 ⟩
  function kf2TikKozuVem2( { x: raqa, z: kaq }: THREE.Vector3 ): ( raqa: number, kaq: number ) => number {
    const surok = TSAFKA5IK * 0o3, tikCa3aq = ( sefini: number, kaqKek: number ): string => Math.round(sefini) + "|" + Math.round(kaqKek);
    const hat6keq = new Set(k2n2niKanta.tikHaraqa(/^t6keq$/, raqa, kaq, surok).map(kek => tikCa3aq(...kek)));
    const hacel2 = [
      ...hasap2.filter(sap2 => sap2.r > 0o0 && Math.abs(sap2.x - raqa) < surok + sap2.r && Math.abs(sap2.z - kaq) < surok + sap2.r && !hat6keq.has(tikCa3aq(sap2.x, sap2.z))),
      ...k2n2niKanta.tikHaraqa(/^cel2(Asfa|Tlexlef)/, raqa, kaq, surok).map(( [ x, z ] ) => ( { x, z, r: 0o0 } )),
    ];
    return ( kekRaqa, kekKaq ) => {
      let vem2 = 0o1;
      for ( const { x, z, r } of hacel2 ) vem2 = Math.min(vem2, ( Math.hypot(kekRaqa - x, kekKaq - z) - r - CEL2KOZUNU ) / ( CEL2KOTO - CEL2KOZUNU ));
      if ( vem2 <= 0o0 || hapat6.hasap2.qakaj2TeruHal6da(kekRaqa, kekKaq) > tikKozuL6da(kekRaqa, kekKaq) - TSAFKA5IK ) return 0o0;
      vem2 = Math.min(vem2, tikSurokVem2(kek => paqTsiike(kekRaqa, kekKaq, kek), PAQSUROK));
      return vem2 <= 0o0 ? 0o0 : Math.min(vem2, tikSurokVem2(kek => k6h6Tsiike(kekRaqa, kekKaq, kek), K6H6SUROK));
    };
  }

  function tlak2Kozu( raqa: THREE.Vector3, ksaka: Parameters<typeof tsafKozu>[ 2 ] ): boolean {
    const haeroni = haero.filter(ero => ero.fu36sai && !ero.kob6cam2 && Math.hypot(ero.haxekuxa.x - raqa.x, ero.haxekuxa.z - raqa.z) < TSAFKA5IK * 0o2)
      .map(ero => ( { ero, psaz: ero.haxekuxa.y - tikKozuL6da(ero.haxekuxa.x, ero.haxekuxa.z) } )).filter(kek => Math.abs(kek.psaz) < S2HAC2SOZA);
    if ( !tsafKozu(raqa.x, raqa.z, ksaka, kf2TikKozuVem2(raqa)) ) return false;
    k2n2niKanta.tlak2L6da(raqa.x, raqa.z, TSAFKA5IK * 0o2);
    for ( const { ero, psaz } of haeroni ) {
      ero.haxekuxa.y = tikKozuL6da(ero.haxekuxa.x, ero.haxekuxa.z) + psaz;
      ero.kox2q.position.y = ero.haxekuxa.y;
    }
    return true;
  }

  function k2n2Kozu( raqa: THREE.Vector3 ): boolean {
    if ( kozuQaqun2 ) { laqaziK61e(skakef("kozuQaqun2")); return false; }
    return k2n2Caq2q(tikKozuKsaka(raqa.x, raqa.z), () => {
      if ( tlak2Kozu(raqa, null) ) return true;
      laqaziK61e(skakef("kozuBehel"));
      return false;
    });
  }

  // ⟪ ſɭɹ }ʃɹ 📃 ⟫

  const tikKsaka = ( ksir2: K2n2niKsir2 ): string => kunOxemani(ksir2.zeKsaka, skakef(m7xCatlaq(ksir2.ksaka)));
  const k2n2Kek = ( kek: K2n2niKek, ksir2: K2n2niKsir2 ): boolean => k2n2Caq2q(ksir2.ksaka, () => { k2n2niKanta.k2n2(kek, ksir2); return true; });

  function h2lHaksirani(): void {
    haksirani = [];
    if ( !ts2na ) k2reiLaqazi(null);
  }

  function k2reiHaksirani( oxemani: KsiraniKek[], raqa: THREE.Vector3 ): void {
    haksirani = oxemani.map(kek => ( { ...kek, ksir2: () => { kek.ksir2(); h2lHaksirani(); } } ));
    haksiraniTif = tikTif();
    haksiraniRaqa.copy(raqa);
  }

  function ksir2Kozuni( { raqa, ero, kek }: Kozuni ): boolean {
    if ( ero ) { k2reiHaksirani(kf2HaksiraniEro([ ero ]), raqa); return false; }
    if ( !kek ) return k2n2Kozu(raqa);
    const haksir2 = k2n2niKanta.tikKsir2(kek);
    if ( haksir2.length === 0o1 ) return k2n2Kek(kek, haksir2[0o0]) && haksir2[0o0].ca3aq === "kek";
    k2reiHaksirani(haksir2.map(ksir2 => ( { ca3aq: "qa12ke " + ksir2.ca3aq, ksaka: tikKsaka(ksir2), ksir2: () => { k2n2Kek(kek, ksir2); } } )), raqa);
    return false;
  }

  // ⟪ ɭ(ᴜ̭ꞇ 📃 ⟫

  const laqaziKozu = kf2LaqaziKozu(qena);
  function k2reiLaqazi( oxemani: Kozuni | null ): void {
    kozuni = oxemani;
    k2n2niKanta.laqazi(oxemani?.kek ?? null);
    laqaziKozu(oxemani && !oxemani.kek && !oxemani.ero && !kozuQaqun2 ? oxemani.raqa : null);
  }

  function h2lTs2na(): void {
    ts2na = null;
    if ( haksirani.length === 0o0 ) k2reiLaqazi(null);
  }

  // ⟪ ſᶘɹ }ʃᴜ j͐ʃ ʌ ı],ꞇ j͑ʃɹ ֭ſɭᴜ ſɟɹ 📃 ⟫

  const hats2nani = new Set<number>();
  qa5esc2.addEventListener("pointerdown", ( cal ) => {
    hats2nani.add(cal.pointerId);
    h2lHaksirani();
    h2lTs2na();
    if ( hats2nani.size > 0o1 || cal.button !== 0o0 || !tsekeKata() ) return;
    ts2na = { ca3aq: cal.pointerId, sefini: cal.clientX, l6da: cal.clientY, tif: tikTif(), ksir2ni: false, cakfani: false, kozu: false };
  });
  window.addEventListener("pointermove", ( cal ) => {
    if ( !ts2na || cal.pointerId !== ts2na.ca3aq ) return;
    if ( !ts2na.ksir2ni && Math.hypot(cal.clientX - ts2na.sefini, cal.clientY - ts2na.l6da) > TS2NAH6KUNI ) { h2lTs2na(); return; }
    if ( ts2na.ksir2ni ) { ts2na.sefini = cal.clientX; ts2na.l6da = cal.clientY; }
  });
  for ( const calKsaka of [ "pointerup", "pointercancel" ] as const ) window.addEventListener(calKsaka, ( cal ) => {
    hats2nani.delete(cal.pointerId);
    if ( ts2na?.ca3aq === cal.pointerId ) h2lTs2na();
  });
  window.addEventListener("blur", () => { hats2nani.clear(); h2lTs2na(); });
  qa5esc2.addEventListener("contextmenu", ( cal ) => { if ( tsekeKata() ) cal.preventDefault(); });

  function tlak2Ts2na(): void {
    if ( !ts2na ) return;
    if ( !tsekeKata() ) { h2lTs2na(); return; }
    if ( ts2na.cakfani ) return;
    const tif = tikTif() - ts2na.tif;
    if ( tif < LAQAZITIF ) return;
    if ( tif < ( ts2na.ksir2ni ? KSIR2TIF : S2HAC2TIF ) ) {
      if ( !kozuni || ts2na.ksir2ni ) k2reiLaqazi(tikKozuni(ts2na.sefini, ts2na.l6da));
      return;
    }
    const kozuniKek = tikKozuni(ts2na.sefini, ts2na.l6da);
    if ( !kozuniKek && !ts2na.ksir2ni ) { h2lTs2na(); return; }
    if ( !ts2na.ksir2ni ) ts2na.kozu = kozuniKek !== null && !kozuniKek.kek && !kozuniKek.ero;
    else if ( kozuniKek && ts2na.kozu ) kozuniKek.kek = kozuniKek.ero = null;
    else if ( kozuniKek && !kozuniKek.kek?.pudal.kek ) { ts2na.cakfani = true; k2reiLaqazi(null); return; }
    ts2na.ksir2ni = true;
    ts2na.tif = tikTif();
    if ( !kozuniKek ) return;
    k2reiLaqazi(kozuniKek);
    ts2na.cakfani = !ksir2Kozuni(kozuniKek);
    if ( ts2na.cakfani && haksirani.length === 0o0 ) k2reiLaqazi(null);
  }

  function tlak2(): void {
    tlak2Ts2na();
    if ( haksirani.length > 0o0 && ( tikTif() - haksiraniTif > HAKSIRANITIF || !tsekeKata() || !tsekeS2hac2H6kuni(haksiraniRaqa) ) ) h2lHaksirani();
    tlak2VasakaCac2sex(masax2z.raqa.x, masax2z.raqa.z);
  }

  // ⟪ ſȷw ſ̀ȷэ 📃 ⟫

  function fu36( ksaka: string, raqa: THREE.Vector3, vem2: number, sakxo?: number ): number {
    if ( !tsekeKozuKsaka(ksaka) ) return k2n2niKanta.fu36(ksaka, raqa, vem2, sakxo);
    if ( kozuQaqun2 ) { laqaziK61e(skakef("kozuQaqun2")); return 0o0; }
    let fu36Vem2 = 0o0;
    const n2k = new THREE.Vector3();
    while ( fu36Vem2 < vem2 ) {
      const tafkaq = fu36Vem2 * Math.PI * ( 0o3 - Math.sqrt(0o5) ), h6kuni = FU36VEPAT6 * Math.sqrt(fu36Vem2);
      if ( !tlak2Kozu(n2k.set(raqa.x + Math.cos(tafkaq) * h6kuni, raqa.y, raqa.z + Math.sin(tafkaq) * h6kuni), ksaka) ) break;
      fu36Vem2++;
    }
    if ( fu36Vem2 === 0o0 ) laqaziK61e(skakef("kozuBehel"));
    return fu36Vem2;
  }

  // ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ 📃 ⟫

  const tikVop2 = (): K2n2niNalaVop2 => ( { hakozu: tikHakozuVop2(), hah2lni: k2n2niKanta.tikHah2lni(), hak2n2ni: k2n2niKanta.tikHafu36() } );

  function vefalVop2( { hakozu, hah2lni, hak2n2ni }: K2n2niNalaVop2 ): void {
    if ( hakozu && !kozuQaqun2 ) vefalKozu(hakozu.filter(( [ ca3aq, vop2 ] ) => Number.isInteger(ca3aq) && typeof vop2 === "string"));
    k2n2niKanta.vefal(
      ( hah2lni ?? [] ).filter(( [ ca3aq, h2lniVem2 ] ) => typeof ca3aq === "string" && Number.isInteger(h2lniVem2) && h2lniVem2 > 0o0),
      ( hak2n2ni ?? [] ).filter(( [ ksaka, ...raqa ] ) => CAQ2QOXEMANI.some(vop2 => vop2.key === ksaka) && ( raqa.length === 0o3 || raqa.length === 0o4 ) && raqa.every(Number.isFinite)));
    if ( hakozu && hakozu.length > 0o0 && !kozuQaqun2 ) k2n2niKanta.tlak2L6da(0o0, 0o0, Infinity);
  }

  return { tlak2, tsekeS2hac2: () => ts2na?.ksir2ni === true, tsekeKozuni: () => kozuni !== null || haksirani.length > 0o0 || ts2na?.ksir2ni === true, kf2Haksirani: () => haksirani, fu36, tikVop2, vefalVop2 };
}
