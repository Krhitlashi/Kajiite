// ≺⧼ ſ͕ɭᴜ ſ̀ȷᴜȝ 👕 ⧽≻

import { HASOQTE, HATSAQHAXE, HATSAQWEH2, HASOZAHUNAQ, HAC2H2HUNAQ, HATAL2TEHUNAQ, HATAL2TEWEH2, HACEQWEH2, HAPAT6HUNAQ,
  HANASCETEHUNAQ, HANASCETEWEH2, SOZAH2, vefalTsaqHaxe } from "../../skek2/hasoqte/hasoqte.js";
import type { Soqte, SoqteHunaq, TsaqHaxe } from "../../skek2/hasoqte/hasoqte.js";
import { HABASAK, catsaraHaba, catsaraWeh2Kof, hasoqteP2sa, kofCa3aq, vefalHakekSoqte, vefalWeh2Oxemani } from "../../skek2/hasoqte/soqte-vop2.js";
import type { KofHunaq, SoqteMasukf2q } from "../../skek2/hasoqte/soqte-vop2.js";
import type { SoqteKix2Hunaq } from "../../skek2/hasoqte/soqte-kix2.js";
import { HAT2BANUWEH2, HAT2BANUSEFI } from "../../skek2/pudal/hamaz/t2banu.js";
import { HASOQHUNAQ, SOQHUNAQCA3AQ, SOQHUNAQKOTO, soqHunaqP2sa } from "../../skek2/pudal/hamaz/soqhunaq.js";
import { HATAHALAQAZ, TAHALAQAZHUNAQSAK, tahalaqazHunaqP2sa } from "../../skek2/pudal/hamaz/tahalaqaz-hunaq.js";
import { HATAMASOQTESAIHUNAQ } from "../../skek2/pudal/hamaz/has2cel2.js";
import { vefalHatsaqSak } from "../../skek2/pudal/hamaz/1aq.js";
import type { TsaqSak } from "../../skek2/pudal/hamaz/1aqsak.js";
import { HAM2FHAXE, HAM2FHUNAQ, M2FSAK, m2fP2sa } from "../../skek2/pudal/hamaz/m2f.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";
import { skakef } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2Ksakap2sa, kf2Ksakat2xa, kf2Vico } from "./mak2zaf.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";
import { kf2HunaqSak, kf2Vet6lima, kf2Weh2Kfe, kf2Weh2Vop2 } from "./hunaq-sak.js";
import { catsaraTsaqSakKek, kf2TsaqSakOxemani } from "./tsaqsak-oxemani.js";
import type { TsaqSakTlak2 } from "./tsaqsak-oxemani.js";
import { kf2TahalaqazHunaqOxemani } from "./tahalaqazhunaq-oxemani.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import { kf2S2qenaKix2 } from "../../skek2/hasoqte/s2qena-kix2.js";
import type { Kix2RaqaHunaq, S2qenaKix2 } from "../../skek2/hasoqte/s2qena-kix2.js";

export interface S2qenaHaba {
  soqte: Soqte;
  tsaqHaxe: TsaqHaxe;
  haba: Readonly<SoqteMasukf2q>;
}

export interface SoqteHasukf2qani {

  s2qena?: S2qena;

  laqaziK61e?: ( vop2lna: string ) => void;
}

export interface SoqteHakama {
  vefal(): S2qenaHaba;
  vetem2i(): void;

  h6w6i(): void;

  kobe(): void;
  tsekeH6w6ita(): boolean;
}

export const HASOQTESXCA3AQ = "aranis-hasoqte";

export function vefalVetlaqitanHasoqte(): SoqteMasukf2q | null {
  try {
    return hasoqteP2sa(JSON.parse(localStorage.getItem(HASOQTESXCA3AQ) ?? "null"));
  } catch { return null; }
}

export function vetlaqiHasoqte( haba: SoqteMasukf2q ): void {
  try {
    localStorage.setItem(HASOQTESXCA3AQ, JSON.stringify(haba));
  } catch {  }
}

// ⟪ ſ͕ɭᴜ ſ̀ȷᴜȝ ʌ ſɭэ ֭ſɭэ 📃 ⟫

type Cax2l = string;

interface Cax2lQaroxema {
  cax2l: Cax2l;
  ksaka: string;
  raqa: Kix2RaqaHunaq;
  tahalaqaz?: number;
}

const HAHAVULA: { ksaka: string; hacax2l: readonly Cax2lQaroxema[] }[] = [
  { ksaka: "cax2lHasoqte", hacax2l: [
    { cax2l: "wopo", ksaka: "cax2lWopo", raqa: "wopo" }, { cax2l: "soza", ksaka: "cax2lSoza", raqa: "soza" },
    { cax2l: "nascete", ksaka: "nasceteQaroxema", raqa: "nascete" }, { cax2l: "pat6", ksaka: "pat6Qaroxema", raqa: "pat6" },
  ] },
  { ksaka: "cax2lS2qena", hacax2l: [
    { cax2l: "soqHunaq", ksaka: "cax2lSoqHunaq", raqa: "soq" }, { cax2l: "tez", ksaka: "cax2lTez", raqa: "tez" },
    { cax2l: "t2banu", ksaka: "t2banuSefiQaroxema", raqa: "t2banu" }, { cax2l: "nazanu", ksaka: "soqHunaqNazanu", raqa: "nazanu" },
    { cax2l: "w6qa", ksaka: "soqHunaqW6qa", raqa: "w6qa" }, { cax2l: "lukfenu", ksaka: "soqHunaqLukfenu", raqa: "lukfenu" }, { cax2l: "m2f", ksaka: "cax2lM2f", raqa: "tez" }, { cax2l: "tsaq", ksaka: "tsaqQaroxema", raqa: "wopo" },
  ] },
  { ksaka: "cax2lTahalaqaz", hacax2l: HATAHALAQAZ.map(( { ksaka }, tahalaqaz ) => ( { cax2l: ksaka, ksaka, raqa: ksaka === "kamaVejaqo" ? "soq" : "tahalaqaz", tahalaqaz } )) },
];
const HACAX2L = HAHAVULA.flatMap(vulaKek => vulaKek.hacax2l);

// ⟨ j͑ʃɜȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
const HASOQHUNAQCAX2L: Record<Cax2l, string[]> = {
  soqHunaq: [ "soqHunaqSoq", "soqHunaqKnece", "soqHunaqNasce" ],
  tez: [ "soqHunaqWopo", "soqHunaqKp6p2", "soqHunaqTus" ],
  w6qa: [ "soqHunaqW6qa", "soqHunaqPata", "soqHunaqK6ta" ],
  t2banu: [ "soqHunaqT2banu" ],
  m2f: [ "soqHunaqTezSak" ],
  nazanu: [ "soqHunaqNazanu" ],
  lukfenu: [ "soqHunaqLukfenu" ],
};

interface SoqteKfe {
  kfe: HTMLElement;
  hahavula: HTMLElement;
  hahacax2l: HTMLElement[];
  hacatsara: Record<Cax2l, HTMLElement>;
  tsaqSakCatsara: HTMLElement;
  q2qHate: HTMLElement;
}

function kf2Cax2lHate(): HTMLElement {
  const hate = document.createElement("sabosuc2w2q");
  hate.className = "cakaxa";
  return hate;
}

function vepaqSoqteKfon(): SoqteKfe {
  const kfe = document.querySelector<HTMLElement>("#hasoqte [data-hasoqteHate]")!, hahavula = kf2Cax2lHate(), q2qHate = kf2Cax2lHate();
  const kf2Haxecsara = (): HTMLElement => {
    return document.createElement("ariiba");
  };
  const kf2Catsiina = ( hate: HTMLElement, ku3a: () => void ): HTMLButtonElement => {
    const catsiina = document.createElement("button");
    catsiina.type = "button";
    catsiina.addEventListener("click", ku3a);
    hate.appendChild(catsiina);
    return catsiina;
  };
  const hahacax2l = HAHAVULA.map(( { hacax2l } ) => {
    const cax2lHate = kf2Cax2lHate();
    let vulaCax2l = hacax2l[0o0].cax2l;
    kf2Catsiina(hahavula, () => sukf2qiCax2l(vulaCax2l));
    for ( const { cax2l } of hacax2l ) kf2Catsiina(cax2lHate, () => {
      vulaCax2l = cax2l;
      sukf2qiCax2l(cax2l);
    }).dataset.cax2l = cax2l;
    return cax2lHate;
  });
  const hacatsara = Object.fromEntries(HACAX2L.map(( { cax2l } ) => {
    const qaroxemaHate = document.createElement("maxema"), catsara = kf2Haxecsara();
    qaroxemaHate.dataset.qaroxema = cax2l;
    qaroxemaHate.appendChild(catsara);
    return [ cax2l, catsara ];
  }));
  kfe.append(hahavula, ...hahacax2l, ...Object.values(hacatsara).map(catsara => catsara.parentElement!), q2qHate);
  return { kfe, hahavula, hahacax2l, hacatsara, tsaqSakCatsara: kf2Haxecsara(), q2qHate };
}

// ⟨ ſ͕ɭᴜ ſ̀ȷᴜȝ ʌ j͑ʃw ſɭʞɹȝ 📃 ⟩
function k2reiCax2l( { hahavula, hahacax2l, hacatsara }: SoqteKfe ): void {
  HAHAVULA.forEach(( { hacax2l }, kek ) => {
    const vulaP2sa = hacax2l.some(( { cax2l } ) => cax2l === tikCax2l);
    hahavula.children[kek].setAttribute("aria-pressed", String(vulaP2sa));
    hahacax2l[kek].hidden = !vulaP2sa;
    hacax2l.forEach(( { cax2l }, cax2lKek ) => hahacax2l[kek].children[cax2lKek].setAttribute("aria-pressed", String(cax2l === tikCax2l)));
  });
  for ( const [ cax2l, catsara ] of Object.entries(hacatsara) ) catsara.parentElement!.hidden = cax2l !== tikCax2l;
}

function sukf2qiCax2l( cax2l: Cax2l ): void {
  tikCax2l = cax2l;
  kofThalaKobe();
  if ( kfeSoqte ) k2reiCax2l(kfeSoqte);
  k2reiTahalaqaz();
  k2reiRaqa();
  void vetem2iHasoqte();
}

let kfeSoqte: SoqteKfe | null = null;
let s2qenaKix2: S2qenaKix2 | null = null;
let tikCax2l: Cax2l = "wopo";
let tikTahalaqaz = 0o0;
let tsaqSakKek = 0o0, tsaqSakPeqeKek = true;
let w6qaVesefiP2sa = false;
let vepaqVecax2l = false;
let vula: S2k61o | null = null;
let s2qena: S2qena | null = null;
let laqaziK61e: ( ( vop2lna: string ) => void ) | null = null;
let tikHaba: SoqteMasukf2q = { ...HABASAK };

function b6tem2Vetlaqitan(): void {
  tikHaba = vefalVetlaqitanHasoqte() ?? tikHaba;
}

function vetlaqiCu3un(): void {
  vetlaqiHasoqte(tikHaba);
}

let soqteN2k = 0o0;

function k2reiSoqte(): void {
  cancelAnimationFrame(soqteN2k);
  soqteN2k = 0o0;
  s2qenaKix2?.catsara(tikHaba);
  if ( s2qena ) catsaraHaba(s2qena, tikHaba);
}

function ganiSoqte(): void {
  soqteN2k ||= requestAnimationFrame(k2reiSoqte);
}

const vefalCax2lQaroxema = (): Cax2lQaroxema => HACAX2L.find(( { cax2l } ) => cax2l === tikCax2l)!;

// ⟨ ſɭꞇ ı],ɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
function k2reiRaqa(): void {
  k2reiW6qaVesefi(w6qaVesefiP2sa && tikCax2l === "w6qa");
  s2qenaKix2?.catsaraRaqa(vefalCax2lQaroxema().raqa);
  k2reiTsaqSakKanta();
}

// ⟪ ᶅſɔ ֭ſɭɹ 📃 ⟫

const KOFHPARTO: Record<KofHunaq, string[]> = {
  sozaWeh2: [ "weh2KofSoza", "weh2KofTox" ],
  c2h2Weh2: [ "c2h2Qaroxema", "weh2KofTox" ],
  nasceteWeh2: [ "weh2KofNascete", "weh2KofTox" ],
  pat6Weh2: [ "weh2KofPat6", "weh2KofTox" ],
  tal2teWeh2: [ "weh2KofTal2teSak", "weh2KofTal2teCiq" ],
  tsaqWeh2: [ "weh2KofTsaq" ],
  t2banuWeh2: [ "weh2KofTeru", "weh2KofPsaz" ],
  ceqWeh2: [ "weh2KofCeq" ],
  m2fWeh2: [ "weh2KofM2f" ],
  tezSakWeh2: [ "weh2KofTezSak" ],
};

let kofThala: { kfe: HTMLElement; hunaq: KofHunaq } | null = null;

function kofThalaKobe(): void {
  if ( !kofThala ) return;
  const thalaKof = kofThala;
  kofThala = null;
  thalaKof.kfe.remove();
}

function kofSukf2qiPart( hunaq: KofHunaq, partoK2fe: number, weh2: number ): void {
  const oxemani = vefalWeh2Oxemani(hunaq, tikHaba);
  oxemani[partoK2fe] = weh2;
  catsaraWeh2Kof(hunaq, tikHaba, oxemani);
  ganiSoqte();
}

function kofThalaH6w6i( hunaq: KofHunaq ): void {
  kofThalaKobe();
  const oxemani = vefalWeh2Oxemani(hunaq, tikHaba);
  const kfe = document.createElement("thala");
  kfe.className = "n2tase";
  kfe.setAttribute("popover", "auto");
  kfe.appendChild(kf2KsakaSak(skakef("weh2KofQaroxema")));
  KOFHPARTO[hunaq].forEach(( partoKsaka, partoK2fe ) => kfe.appendChild(kf2Weh2Vop2(partoKsaka, oxemani[partoK2fe],
    weh2 => kofSukf2qiPart(hunaq, partoK2fe, weh2), weh2 => {
      kofSukf2qiPart(hunaq, partoK2fe, weh2);
      vetlaqiCu3un();
      void vetem2iHasoqte();
    })));
  kfe.addEventListener("toggle", () => {
    if ( kfe.matches(":popover-open") ) return;
    if ( kofThala?.kfe === kfe ) kofThala = null;
    kfe.remove();
  });
  document.body.appendChild(kfe);
  kofThala = { kfe, hunaq };
  kfe.showPopover();
  k2reiVacepu();
}

function kofH6w6i( hunaq: KofHunaq ): void {
  if ( tikHaba[kofCa3aq(hunaq)] === undefined ) {
    catsaraWeh2Kof(hunaq, tikHaba, vefalWeh2Oxemani(hunaq, tikHaba));
    laqaziK61e?.(skakef("weh2Qaroxema"));
    vetlaqiCu3un();
    void vetem2iHasoqte();
  }
  kofThalaH6w6i(hunaq);
}

function kf2KofThala( hunaq: KofHunaq, kofP2sa = tikHaba[kofCa3aq(hunaq)] !== undefined ): HTMLElement {
  if ( !kofP2sa ) return kf2Thala(kf2KsakaSak(skakef("weh2Kof")), [], () => kofH6w6i(hunaq), false);
  const oxemani = vefalWeh2Oxemani(hunaq, tikHaba);
  return kf2Thala(kf2KsakaSak(""), [ kf2Weh2Kfe(oxemani[0o0], oxemani[0o1]) ], () => kofH6w6i(hunaq), true);
}

// ⟪ j͑ʃw ſɭʞɹȝ 📃 ⟫

type HunaqK2fe = "sozaHunaqK2fe" | "c2h2HunaqK2fe" | "nasceteHunaqK2fe" | "pat6HunaqK2fe" | "tal2teHunaqK2fe" | "t2banuSefiK2fe" | "hatsaqK2fe";
type M2fKofHunaq = "m2fWeh2" | "tezSakWeh2";
const KOFHK2FE = {
  sozaWeh2: "soqteK2fe", c2h2Weh2: "c2h2Weh2K2fe", nasceteWeh2: "nasceteWeh2K2fe", pat6Weh2: "pat6Weh2K2fe",
  tal2teWeh2: "tal2teWeh2K2fe", tsaqWeh2: "tsaqWeh2K2fe", t2banuWeh2: "t2banuK2fe", ceqWeh2: "ceqWeh2K2fe",
} as const satisfies Record<Exclude<KofHunaq, M2fKofHunaq>, keyof SoqteMasukf2q>;

function sukf2qi( ksaka: string, k2fHaba: () => void ): void {
  kofThalaKobe();
  k2fHaba();
  k2reiSoqte();
  laqaziK61e?.(skakef(ksaka));
  vetlaqiCu3un();
  void vetem2iHasoqte();
}

function kf2HunaqVico( ksaka: string, hunaqOxemani: readonly SoqteHunaq[], hunaqK2fe: HunaqK2fe, kf2Kix2: ( haba: SoqteMasukf2q, k2fe: number ) => HTMLCanvasElement ): HTMLElement[] {
  const vico = kf2Vico();
  hunaqOxemani.forEach(( haxe, k2fe ) => vico.appendChild(kf2Thala(kf2KsakaSak(skakef(haxe.ksaka)),
    [ kf2Kix2({ ...tikHaba, [hunaqK2fe]: k2fe }, k2fe) ], () => sukf2qi(haxe.ksaka, () => { tikHaba[hunaqK2fe] = k2fe; }), k2fe === tikHaba[hunaqK2fe])));
  return [ kf2Ksakap2sa(ksaka), vico ];
}

function kf2Weh2Vico< Weh2Vop2 extends SoqteHunaq >( hunaq: Exclude<KofHunaq, M2fKofHunaq>, weh2J: readonly Weh2Vop2[], weh2Oxemani: ( vop2: Weh2Vop2 ) => readonly number[], ksaka?: string ): HTMLElement[] {
  const vico = kf2Vico(), k2feCa3aq = KOFHK2FE[hunaq], ca3aq = kofCa3aq(hunaq);
  weh2J.forEach(( weh2Vop2, k2fe ) => {
    const oxemani = weh2Oxemani(weh2Vop2);
    vico.appendChild(kf2Thala(kf2KsakaSak(""), [ kf2Weh2Kfe(oxemani[0o0], oxemani[0o1]) ], () => sukf2qi(weh2Vop2.ksaka, () => {
      tikHaba[k2feCa3aq] = k2fe;
      delete tikHaba[ca3aq];
    }), k2fe === tikHaba[k2feCa3aq] && tikHaba[ca3aq] === undefined));
  });
  vico.appendChild(kf2KofThala(hunaq));
  return [ ksaka ? kf2Ksakap2sa(ksaka) : kf2Ksakat2xa("weh2Qaroxema"), vico ];
}

// ⟪ j͑ʃɜȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟫

function kf2TosaxVet6lima( ksaka: string, tosax: () => void ): HTMLElement {
  return kf2Vet6lima(ksaka, () => {
    tosax();
    k2reiSoqte();
    vetlaqiCu3un();
    void vetem2iHasoqte();
  });
}

function kf2VopHunaqSak( ca3aq: "soqHunaq" | "tamasoqtesaiHunaq" | "m2fHunaq", ksaka: string, kek: number, sak: readonly number[], kozunu: number, koto: number, k2rei = (): void => {} ): HTMLElement {
  return kf2HunaqSak(ksaka, kozunu, koto, tikHaba[ca3aq]?.[kek] ?? sak[kek], vem2 => {
    const hunaq = [ ...( tikHaba[ca3aq] ?? sak ) ];
    hunaq[kek] = vem2;
    tikHaba[ca3aq] = hunaq;
    k2rei();
    ganiSoqte();
  }, vetlaqiCu3un);
}

function kf2SoqHunaqOxemani( cax2l: Cax2l ): HTMLElement[] {
  const sak = SOQHUNAQCA3AQ.map(() => 0o0), hasoqHunaq = HASOQHUNAQ.filter(( { ksaka } ) => HASOQHUNAQCAX2L[cax2l].includes(ksaka));
  return [ ...hasoqHunaq.flatMap(( { ksaka, hunaqOxemani } ) => [ kf2Ksakap2sa(ksaka),
    ...hunaqOxemani.map(hunaq => kf2VopHunaqSak("soqHunaq", hunaq, SOQHUNAQCA3AQ.indexOf(hunaq), sak, -SOQHUNAQKOTO, SOQHUNAQKOTO, ksaka === "soqHunaqK6ta" ? () => k2reiW6qaVesefi(true) : undefined)) ]), kf2TosaxVet6lima("soqHunaqTosax", () => {
      const hunaq = soqHunaqP2sa(tikHaba.soqHunaq?.map(( vem2, kek ) => hasoqHunaq.some(( { hunaqOxemani } ) => hunaqOxemani.includes(SOQHUNAQCA3AQ[kek])) ? 0o0 : vem2));
      if ( hunaq ) tikHaba.soqHunaq = hunaq;
      else delete tikHaba.soqHunaq;
    }) ];
}

// ⟨ ɭʃᴜ ŋᷠᴜ j͑ʃɜȝ ɭʃɔ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2TamasoqtesaiOxemani(): HTMLElement[] {
  if ( tikHaba.sozaHunaqK2fe === SOZAH2 ) return [];
  const sak = HATAMASOQTESAIHUNAQ.map(hunaq => hunaq.sak);
  return [ kf2Ksakat2xa("tamasoqtesaiQaroxema"), ...HATAMASOQTESAIHUNAQ.map(( { ca3aq, kozunu, koto }, kek ) => kf2VopHunaqSak("tamasoqtesaiHunaq", ca3aq, kek, sak, kozunu, koto)),
    kf2TosaxVet6lima("tamasoqtesaiTosax", () => { delete tikHaba.tamasoqtesaiHunaq; }) ];
}

// ⟪ ŋᷠɹʞ 📃 ⟫

const HAM2FQAROXEMA: { ksaka: string; hunaqOxemani: string[] }[] = [
  { ksaka: "m2fw6qusaiQaroxema", hunaqOxemani: [ "m2fw6qusaiSahakani", "m2fw6qusaiSefini", "m2fw6qusaiKof", "m2fw6qusaiFkabe" ] },
  { ksaka: "m2fQaroxema", hunaqOxemani: [ "m2fSahakani", "m2fSefini", "m2fKof", "m2fTaf", "m2fGih2", "m2fF2f" ] },
  { ksaka: "soqHunaqKp6p2", hunaqOxemani: [ "m2fKp6p2Sahakani", "m2fKp6p2L6da", "m2fLukfenuSahakani" ] },
];

// ⟨ ŋᷠɹʞ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
function kf2M2fWeh2Vico( hunaq: M2fKofHunaq ): HTMLElement[] {
  const vico = kf2Vico(), ca3aq = kofCa3aq(hunaq), kof = tikHaba[ca3aq], [ tsaqWeh2 ] = vefalWeh2Oxemani("tsaqWeh2", tikHaba);
  vico.append(kf2Thala(kf2KsakaSak(skakef("weh2KofTsaq")), [ kf2Weh2Kfe(tsaqWeh2) ], () => sukf2qi("tsaqWeh2Tosax", () => { delete tikHaba[ca3aq]; }), kof === undefined),
    ...HATSAQWEH2.map(( { ksaka, weh2 } ) => kf2Thala(kf2KsakaSak(""), [ kf2Weh2Kfe(weh2) ], () => sukf2qi(ksaka, () => { tikHaba[ca3aq] = weh2; }), kof === weh2)),
    kf2KofThala(hunaq, kof !== undefined && !HATSAQWEH2.some(( { weh2 } ) => weh2 === kof)));
  return [ kf2Ksakat2xa(hunaq), vico ];
}

async function kf2M2fOxemani(): Promise<HTMLElement[]> {
  const { kf2M2fKix2 } = await ( tsaqKix2P2sa ??= import("../../skek2/hasoqte/tsaq-kix2.js") ), vico = kf2Vico();
  const vefalHaba = ( oxemani: readonly number[] ): SoqteMasukf2q => {
    const haba = { ...tikHaba }, hunaq = m2fP2sa(oxemani);
    delete haba.m2fHunaq;
    return hunaq ? { ...haba, m2fHunaq: hunaq } : haba;
  };
  const tikHunaqP2sa = ( oxemani: readonly number[] ): boolean => ( tikHaba.m2fHunaq ?? M2FSAK ).join() === oxemani.join(), hakix = kf2M2fKix2(HAM2FHAXE.map(( { oxemani } ) => vefalHaba(oxemani)));
  const hathala = HAM2FHAXE.map(( { ksaka, oxemani }, kek ) => kf2Thala(kf2KsakaSak(skakef(ksaka)), [ hakix[kek] ], () => sukf2qi(ksaka, () => { tikHaba = vefalHaba(oxemani); }), tikHunaqP2sa(oxemani)));
  vico.append(...hathala);
  const k2reiHathala = (): void => hathala.forEach(( thala, kek ) => {
    const sukf2qita = tikHunaqP2sa(HAM2FHAXE[kek].oxemani);
    thala.classList.toggle("sukf2qu_thala", sukf2qita);
    thala.setAttribute("aria-pressed", String(sukf2qita));
  });
  return [ kf2Ksakap2sa("m2fHaxeQaroxema"), vico, ...HAM2FQAROXEMA.flatMap(( { ksaka, hunaqOxemani } ) => [ kf2Ksakat2xa(ksaka), ...hunaqOxemani.map(ca3aq => {
    const kek = HAM2FHUNAQ.findIndex(hunaq => hunaq.ca3aq === ca3aq), { kozunu, koto } = HAM2FHUNAQ[kek];
    return kf2VopHunaqSak("m2fHunaq", ca3aq, kek, M2FSAK, kozunu, koto, k2reiHathala);
  }) ]), ...kf2M2fWeh2Vico("m2fWeh2"), ...kf2SoqHunaqOxemani("m2f"), ...kf2M2fWeh2Vico("tezSakWeh2") ];
}

// ⟨ ᶅſэ ſ͕ɭᴜ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ 📃 ⟩
let w6qaVet6lima: HTMLElement | null = null;

function k2reiW6qaVesefi( vesefiP2sa: boolean ): void {
  w6qaVesefiP2sa = vesefiP2sa;
  s2qenaKix2?.catsaraW6qa(vesefiP2sa ? 0o1 : 0o0);
  w6qaVet6lima?.setAttribute("aria-pressed", String(vesefiP2sa));
}

function kf2W6qaVesefi(): HTMLElement {
  w6qaVet6lima = kf2Vet6lima("w6qaVesefi", () => k2reiW6qaVesefi(!w6qaVesefiP2sa));
  w6qaVet6lima.setAttribute("aria-pressed", String(w6qaVesefiP2sa));
  return w6qaVet6lima;
}

// ⟪ ſᶘᴜȝ ʌ j͑ʃᴜƽ 📃 ⟫

const vefalHasak = (): readonly TsaqSak[] => tikHaba.tsaqSak ?? vefalHatsaqSak(vefalTsaqHaxe(tikHaba.hatsaqK2fe).ksaka);

function sukf2qiTsaqSak( kek: number ): void {
  catsaraTsaqSak(vefalHasak().map(sak => [ ...sak ]), kek, "vetem2i");
}

function catsaraTsaqSak( hasak: number[][], kek: number, tlak2: TsaqSakTlak2 ): void {
  const saxe = tikHaba.tsaqSak === undefined;
  tikHaba.tsaqSak = hasak;
  tsaqSakKek = kek;
  k2reiTsaqSakKanta();
  ganiSoqte();
  if ( tlak2 === "kata" ) return;
  vetlaqiCu3un();
  if ( saxe ) void vetem2iHasoqte();
  else if ( tlak2 === "vetem2i" ) void vetem2iTsaqSak();
}

function k2reiTsaqSakKanta(): void {
  const hasak = vefalHasak();
  s2qenaKix2?.catsaraTsaqSak(tikCax2l !== "tsaq" ? null : {
    hasak, kek: tikHaba.tsaqSak ? tsaqSakKek : -0o1, sukf2qi: sukf2qiTsaqSak,
    kata: ( sak, koto ) => catsaraTsaqSak(catsaraTsaqSakKek({ hasak, kek: tsaqSakKek, peqe: tsaqSakPeqeKek, tsaqWeh2: 0o0 }, sak), tsaqSakKek, koto ? "vetem2i" : "kata"),
  });
}

async function vetem2iTsaqSak(): Promise<void> {
  const kfe = kfeSoqte, { kf2TsaqSakKix2 } = await ( tsaqKix2P2sa ??= import("../../skek2/hasoqte/tsaq-kix2.js") );
  if ( !kfe || kfe !== kfeSoqte ) return;
  const hasak = vefalHasak();
  tsaqSakKek = Math.min(tsaqSakKek, hasak.length - 0o1);
  kfe.tsaqSakCatsara.replaceChildren(...kf2TsaqSakOxemani({ hasak, kek: tikHaba.tsaqSak ? tsaqSakKek : -0o1, peqe: tsaqSakPeqeKek, tsaqWeh2: vefalWeh2Oxemani("tsaqWeh2", tikHaba)[0o0] }, {
    sukf2qi: sukf2qiTsaqSak,
    catsara: catsaraTsaqSak,
    peqe: peqe => {
      tsaqSakPeqeKek = peqe;
      void vetem2iTsaqSak();
    },
    kix2: kf2TsaqSakKix2,
  }));
  k2reiVacepu();
}

// ⟪ ſɟᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃɔ ſ͕ɭɹȝ 📃 ⟫

const Q2QKOTO = 0o1000000;

function neq2qHasoqte(): void {
  const cavop2 = URL.createObjectURL(new Blob([ JSON.stringify(tikHaba, null, 0o2) ], { type: "application/json" }));
  const k6h6 = document.createElement("a");
  k6h6.href = cavop2;
  k6h6.download = HASOQTESXCA3AQ + ".json";
  k6h6.click();
  setTimeout(() => URL.revokeObjectURL(cavop2), 0o1000);
}

async function q2qHasoqte( cavop2: File, vet6lima: HTMLElement ): Promise<void> {
  let haba: SoqteMasukf2q | null = null;
  try {
    if ( cavop2.size <= Q2QKOTO ) haba = hasoqteP2sa(JSON.parse(await cavop2.text()));
  } catch { haba = null; }
  if ( !haba ) {
    vet6lima.textContent = skakef("hasoqteQ2qH2");
    return;
  }
  const q2qHaba = haba;
  sukf2qi("hasoqteQ2q", () => { tikHaba = q2qHaba; });
}

function kf2Q2qOxemani(): HTMLElement[] {
  const q2qVet6lima = kf2Vet6lima("hasoqteQ2q", () => {
    const cavop2Vop2 = document.createElement("input");
    cavop2Vop2.type = "file";
    cavop2Vop2.accept = ".json,application/json";
    cavop2Vop2.addEventListener("change", () => {
      const cavop2 = cavop2Vop2.files?.[0o0];
      if ( cavop2 ) void q2qHasoqte(cavop2, q2qVet6lima);
    });
    cavop2Vop2.click();
  });
  return [ kf2Vet6lima("hasoqteNeq2q", neq2qHasoqte), q2qVet6lima ];
}

// ⟪ ɭʃᴜ̩ᴜ j͐ʃȝᴜ 📃 ⟫

function k2reiTahalaqaz(): void {
  const { tahalaqaz = 0o0 } = vefalCax2lQaroxema();
  if ( tahalaqaz === tikTahalaqaz ) return;
  tikTahalaqaz = tahalaqaz;
  s2qenaKix2?.tahalaqaz(tikTahalaqaz);
}

async function kf2TahalaqazOxemani( k2fe: number ): Promise<HTMLElement[]> {
  const { kf2TahalaqazKix2 } = await ( tahalaqazKix2P2sa ??= import("../../skek2/hasoqte/tahalaqaz-kix2.js") );
  return kf2TahalaqazHunaqOxemani(k2fe, {
    vefal: () => ( tikHaba.tahalaqazHunaq ?? TAHALAQAZHUNAQSAK )[k2fe],
    kata: hunaq => {
      const hahunaq = tahalaqazHunaqP2sa(( tikHaba.tahalaqazHunaq ?? TAHALAQAZHUNAQSAK ).map(( hunaqKek, kek ) => kek === k2fe ? hunaq : hunaqKek));
      if ( hahunaq ) tikHaba.tahalaqazHunaq = hahunaq;
      else delete tikHaba.tahalaqazHunaq;
      ganiSoqte();
    },
    vetlaqi: ksaka => {
      vetlaqiCu3un();
      if ( ksaka === "" ) return;
      laqaziK61e?.(skakef(ksaka));
      void vetem2iHasoqte();
    },
    kix2: hahunaq => kf2TahalaqazKix2(tikHaba, k2fe, hahunaq),
  });
}

// ⟪ ſɭэ ֭ſɭэ ʌ ſɟɹ ֭ſɭɹ 📃 ⟫

let kix2P2sa: Promise<typeof import("../../skek2/hasoqte/soqte-kix2.js")> | null = null;
let tsaqKix2P2sa: Promise<typeof import("../../skek2/hasoqte/tsaq-kix2.js")> | null = null;
let tahalaqazKix2P2sa: Promise<typeof import("../../skek2/hasoqte/tahalaqaz-kix2.js")> | null = null;

async function kf2Cax2lOxemani( { tsaqSakCatsara }: SoqteKfe, cax2l: Cax2l ): Promise<HTMLElement[]> {
  const { tahalaqaz } = vefalCax2lQaroxema();
  if ( tahalaqaz !== undefined ) return kf2TahalaqazOxemani(tahalaqaz);
  if ( cax2l === "soqHunaq" ) return [ ...kf2Weh2Vico("ceqWeh2", HACEQWEH2, ceq => [ ceq.weh2 ], "ceqWeh2Qaroxema"), ...kf2SoqHunaqOxemani(cax2l) ];
  if ( cax2l === "m2f" ) return kf2M2fOxemani();
  if ( cax2l === "w6qa" ) return [ kf2W6qaVesefi(), ...kf2SoqHunaqOxemani(cax2l) ];
  if ( cax2l in HASOQHUNAQCAX2L && cax2l !== "t2banu" ) return kf2SoqHunaqOxemani(cax2l);
  const [ { kf2SoqteKix2, kf2T2banuKix2 }, { kf2TsaqKix2 } ] = await Promise.all([
    kix2P2sa ??= import("../../skek2/hasoqte/soqte-kix2.js"),
    tsaqKix2P2sa ??= import("../../skek2/hasoqte/tsaq-kix2.js"),
  ]);
  const kf2Kix2 = ( hunaq: SoqteKix2Hunaq ) => ( haba: SoqteMasukf2q ): HTMLCanvasElement => kf2SoqteKix2(vefalHakekSoqte(haba), hunaq);
  const tsaqWeh2 = vefalWeh2Oxemani("tsaqWeh2", tikHaba)[0o0];
  if ( cax2l === "wopo" ) return [ ...kf2HunaqVico("tal2teQaroxema", HATAL2TEHUNAQ, "tal2teHunaqK2fe", kf2Kix2("tal2te")),
    ...kf2Weh2Vico("tal2teWeh2", HATAL2TEWEH2, tal2te => tal2te.weh2Csara) ];
  if ( cax2l === "soza" ) return [ ...kf2HunaqVico("sozaQaroxema", HASOZAHUNAQ, "sozaHunaqK2fe", kf2Kix2("soza")),
    ...kf2Weh2Vico("sozaWeh2", HASOQTE, soqte => [ soqte.soqteWeh2, soqte.tokhaxesai ]), ...kf2TamasoqtesaiOxemani(),
    ...kf2HunaqVico("c2h2Qaroxema", HAC2H2HUNAQ, "c2h2HunaqK2fe", kf2Kix2("c2h2")),
    ...kf2Weh2Vico("c2h2Weh2", HASOQTE, soqte => [ soqte.c2h2, soqte.tokhaxesai ]) ];
  if ( cax2l === "nascete" ) return [ ...kf2HunaqVico("nasceteQaroxema", HANASCETEHUNAQ, "nasceteHunaqK2fe", kf2Kix2("nascete")),
    ...kf2Weh2Vico("nasceteWeh2", HANASCETEWEH2, nascete => nascete.weh2Csara) ];
  if ( cax2l === "pat6" ) return [ ...kf2HunaqVico("pat6Qaroxema", HAPAT6HUNAQ, "pat6HunaqK2fe", kf2Kix2("pat6")),
    ...kf2Weh2Vico("pat6Weh2", HASOQTE, soqte => [ soqte.pat6te, soqte.tokhaxesai ]) ];
  if ( cax2l === "t2banu" ) {
    const [ teru, psaz ] = vefalWeh2Oxemani("t2banuWeh2", tikHaba);
    return [ ...kf2HunaqVico("t2banuSefiQaroxema", HAT2BANUSEFI, "t2banuSefiK2fe", ( haba, k2fe ) => kf2T2banuKix2(vefalHakekSoqte(haba), [ teru, psaz ], k2fe)),
      ...kf2Weh2Vico("t2banuWeh2", HAT2BANUWEH2, t2banu => t2banu.weh2Csara), ...kf2SoqHunaqOxemani(cax2l) ];
  }
  // ⟨ ſᶘᴜȝ 📃 ⟩
  const vico = kf2Vico(), { tsaqSak } = tikHaba;
  HATSAQHAXE.forEach(( haxe, k2fe ) => vico.appendChild(kf2Thala(kf2KsakaSak(skakef(haxe.ksaka)), [ kf2TsaqKix2(haxe, tsaqWeh2) ], () => sukf2qi(haxe.ksaka, () => {
    tikHaba.hatsaqK2fe = k2fe;
    delete tikHaba.tsaqSak;
    k2reiTsaqSakKanta();
  }), k2fe === tikHaba.hatsaqK2fe && !tsaqSak)));
  vico.appendChild(kf2Thala(kf2KsakaSak(skakef("tsaqKof")), tsaqSak ? [ kf2TsaqKix2(HATSAQHAXE[0o0], tsaqWeh2, tsaqSak) ] : [], () => { if ( !tikHaba.tsaqSak ) sukf2qiTsaqSak(0o0); }, tsaqSak !== undefined));
  await vetem2iTsaqSak();
  return [ kf2Ksakap2sa("tsaqQaroxema"), vico, ...kf2Weh2Vico("tsaqWeh2", HATSAQWEH2, weh2 => [ weh2.weh2 ]), tsaqSakCatsara ];
}

let vetem2iN2k = 0o0;

async function vetem2iHasoqte(): Promise<void> {
  if ( !kfeSoqte ) return;
  const kfe = kfeSoqte, cax2l = tikCax2l, vetem2iKek = ++vetem2iN2k;
  HAHAVULA.forEach(( { ksaka, hacax2l }, kek ) => {
    kfe.hahavula.children[kek].textContent = skakef(ksaka);
    hacax2l.forEach(( cax2lKek, saxeni ) => { kfe.hahacax2l[kek].children[saxeni].textContent = skakef(cax2lKek.ksaka); });
  });
  kfe.q2qHate.replaceChildren(...kf2Q2qOxemani());
  const oxemani = await kf2Cax2lOxemani(kfe, cax2l);
  if ( kfe !== kfeSoqte || vetem2iKek !== vetem2iN2k ) return;
  kfe.hacatsara[cax2l].replaceChildren(...oxemani);
  k2reiVacepu();
}

export function kf2SoqteHakama( hasukf2qani: SoqteHasukf2qani = {} ): SoqteHakama {
  if ( hasukf2qani.s2qena ) {
    s2qena = hasukf2qani.s2qena;
    b6tem2Vetlaqitan();
    k2reiSoqte();
  }
  if ( hasukf2qani.laqaziK61e ) laqaziK61e = hasukf2qani.laqaziK61e;
  if ( !vepaqVecax2l ) {
    b6tem2Vetlaqitan();
    vepaqVecax2l = true;
    kfeSoqte = vepaqSoqteKfon();
    k2reiCax2l(kfeSoqte);
    s2qenaKix2 = kf2S2qenaKix2();
    s2qenaKix2.tahalaqaz(tikTahalaqaz);
    k2reiSoqte();
    k2reiRaqa();
    vula = kf2S2k61o("hasoqte", vetem2iHasoqte, () => {
      if ( !vula?.tsekeH6w6ita() ) s2qenaKix2?.kobe();
    });
    window.addEventListener("gaweVasaka", () => {
      if ( soqte.tsekeH6w6ita() ) vetem2iHasoqte();
    });
  }
  return soqte;
}

const soqte: SoqteHakama = {
    vefal: () => ( { soqte: vefalHakekSoqte(tikHaba), tsaqHaxe: vefalTsaqHaxe(tikHaba.hatsaqK2fe), haba: tikHaba } ),
    vetem2i: vetem2iHasoqte,
    h6w6i: () => {
      kofThalaKobe();
      vula?.h6w6i();
      s2qenaKix2?.h6w6i(document.querySelector<HTMLElement>("#hasoqte [data-hasoqteKix2]")!);
      k2reiVacepu();
    },
    kobe: () => {
      kofThalaKobe();
      vula?.kobe();
    },
    tsekeH6w6ita: () => Boolean(vula?.tsekeH6w6ita()),
};
