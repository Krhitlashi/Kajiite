// ≺⧼ ſ͕ɭᴜ ſ̀ȷᴜȝ 👕 ⧽≻

import { HASOQTE, HATSAQHAXE, TSAQWEH2J, SOZAHUNAQJ, PAT6HUNAQJ,
  NASCETEUJOJ, NASCETEWEH2J,
  vefalSoqte, vefalSozaHunaq, vefalPat6Hunaq, vefalNasceteWeh2, vefalNasceteUjo,
  vefalTsaqHaxe, vefalTsaqWeh2 } from "../../skek2/hasoqte/hasoqte.js";
import type { Soqte, SoqteHunaq, TsaqHaxe } from "../../skek2/hasoqte/hasoqte.js";
import { T2BANUWEH2J, T2BANUSEFIJ, vefalT2banuWeh2, vefalT2banuSefi } from "../../skek2/pudal/hamaz/t2banu.js";
import { weh2Ruva } from "../../skek2/p6kpu/weh2ruva.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";
import { skakef } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2Ksakap2sa, ligiHavula, catsaraCax2l } from "./mak2zaf.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";
import { kf2TahalaqazCa1ara, k2reiTahalaqazSukf2qi } from "./tahalaqaz-ca1ara.js";
import type { TahalaqazKanta } from "./tahalaqaz-ca1ara.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import { kf2S2qenaKix2 } from "../../skek2/hasoqte/s2qena-kix2.js";
import type { S2qenaKix2 } from "../../skek2/hasoqte/s2qena-kix2.js";

export interface S2qenaHaba extends Omit<SoqteMasukf2q, "hatsaqK2fe" | "tsaqWeh2K2fe"> {
  soqte: Soqte;
  tsaqHaxe: TsaqHaxe;
  tsaqHaxeK2fe: number;
  harWeh2: number;
  harWeh2K2fe: number;
}

export interface SoqteHasukf2qani {

  s2qena?: S2qena;

  laqaziK61e?: ( vop2lna: string ) => void;
}

export interface SoqteHakama {
  vefal(): S2qenaHaba;
  vetem2i(): void;

  h6w6i(): void;

  h6w6iEnNala(): void;
  kobe(): void;
  tsekeH6w6ita(): boolean;
}

export interface SoqteMasukf2q {
  soqteK2fe: number;
  hatsaqK2fe: number;
  tsaqWeh2K2fe: number;
  sozaHunaqK2fe: number;
  nasceteWeh2K2fe: number;
  nasceteUjoK2fe: number;
  pat6HunaqK2fe: number;
  pat6Weh2K2fe: number;
  t2banuK2fe: number;
  t2banuSefiK2fe: number;
  sozaWeh2Kof?: [ number, number, number ];
  nasceteWeh2Kof?: [ number, number ];
  pat6Weh2Kof?: [ number, number ];
  harWeh2Kof?: number;
  t2banuWeh2Kof?: [ number, number ];
}
export const HASOQTESXCA3AQ = "aranis-hasoqte";

function k2feP2sa( k2feVop2: unknown, kol2nu: number ): number | null {
  if ( typeof k2feVop2 !== "number" || !Number.isInteger(k2feVop2) || k2feVop2 < 0o0 || k2feVop2 >= kol2nu ) return null;
  return k2feVop2;
}

function weh2KofP2sa( weh2Vop2: unknown ): number | null {
  if ( typeof weh2Vop2 !== "number" || !Number.isFinite(weh2Vop2) ) return null;
  const weh2 = Math.floor(weh2Vop2);
  if ( weh2 < 0o0 || weh2 > 0xffffff ) return null;
  return weh2;
}

function weh2KofCa1araP2sa( ca1araVop2: unknown, kol2nu: number ): number[] | null {
  if ( !Array.isArray(ca1araVop2) || ca1araVop2.length !== kol2nu ) return null;
  const ca1ara: number[] = [];
  for ( const weh2Vop2 of ca1araVop2 ) {
    const weh2 = weh2KofP2sa(weh2Vop2);
    if ( weh2 === null ) return null;
    ca1ara.push(weh2);
  }
  return ca1ara;
}

export function vefalVetlaqitanHasoqte(): SoqteMasukf2q | null {
  try {
    const caqavop2 = localStorage.getItem(HASOQTESXCA3AQ);
    if ( caqavop2 === null ) return null;
    const caqavop2Kfe = JSON.parse(caqavop2) as Record<string, unknown>;
    const soqteK2fe = k2feP2sa(caqavop2Kfe.soqteK2fe, HASOQTE.length);
    const hatsaqK2fe = k2feP2sa(caqavop2Kfe.hatsaqK2fe, HATSAQHAXE.length);
    const tsaqWeh2K2fe = k2feP2sa(caqavop2Kfe.tsaqWeh2K2fe, TSAQWEH2J.length);
    if ( soqteK2fe === null || hatsaqK2fe === null || tsaqWeh2K2fe === null ) return null;
    const sukf2qani: SoqteMasukf2q = {
      soqteK2fe,
      hatsaqK2fe,
      tsaqWeh2K2fe,
      sozaHunaqK2fe: k2feP2sa(caqavop2Kfe.sozaHunaqK2fe, SOZAHUNAQJ.length) ?? 0o0,
      nasceteWeh2K2fe: k2feP2sa(caqavop2Kfe.nasceteWeh2K2fe, NASCETEWEH2J.length) ?? 0o0,
      nasceteUjoK2fe: k2feP2sa(caqavop2Kfe.nasceteUjoK2fe, NASCETEUJOJ.length) ?? 0o0,
      pat6HunaqK2fe: k2feP2sa(caqavop2Kfe.pat6HunaqK2fe, PAT6HUNAQJ.length) ?? 0o0,
      pat6Weh2K2fe: k2feP2sa(caqavop2Kfe.pat6Weh2K2fe, HASOQTE.length) ?? soqteK2fe,
      t2banuK2fe: k2feP2sa(caqavop2Kfe.t2banuK2fe, T2BANUWEH2J.length) ?? 0o0,
      t2banuSefiK2fe: k2feP2sa(caqavop2Kfe.t2banuSefiK2fe, T2BANUSEFIJ.length) ?? 0o0,
    };
    const sozaWeh2Kof = weh2KofCa1araP2sa(caqavop2Kfe.sozaWeh2Kof, 0o3);
    if ( sozaWeh2Kof ) sukf2qani.sozaWeh2Kof = [ sozaWeh2Kof[0o0], sozaWeh2Kof[0o1], sozaWeh2Kof[0o2] ];
    const nasceteWeh2Kof = weh2KofCa1araP2sa(caqavop2Kfe.nasceteWeh2Kof, 0o2);
    if ( nasceteWeh2Kof ) sukf2qani.nasceteWeh2Kof = [ nasceteWeh2Kof[0o0], nasceteWeh2Kof[0o1] ];
    const pat6Weh2Kof = weh2KofCa1araP2sa(caqavop2Kfe.pat6Weh2Kof, 0o2);
    if ( pat6Weh2Kof ) sukf2qani.pat6Weh2Kof = [ pat6Weh2Kof[0o0], pat6Weh2Kof[0o1] ];
    const harWeh2Kof = weh2KofP2sa(caqavop2Kfe.harWeh2Kof);
    if ( harWeh2Kof !== null ) sukf2qani.harWeh2Kof = harWeh2Kof;
    const t2banuWeh2Kof = weh2KofCa1araP2sa(caqavop2Kfe.t2banuWeh2Kof, 0o2);
    if ( t2banuWeh2Kof ) sukf2qani.t2banuWeh2Kof = [ t2banuWeh2Kof[0o0], t2banuWeh2Kof[0o1] ];
    return sukf2qani;
  } catch { return null; }
}

export function vetlaqiHasoqte( sukf2qani: SoqteMasukf2q ): void {
  try {
    localStorage.setItem(HASOQTESXCA3AQ, JSON.stringify(sukf2qani));
  } catch {  }
}

export function vefalHakekSoqte( sukf2qani: SoqteMasukf2q ): Soqte {
  const soza = vefalSoqte(sukf2qani.soqteK2fe);
  const nascete = vefalNasceteWeh2(sukf2qani.nasceteWeh2K2fe);
  const pat6 = vefalSoqte(sukf2qani.pat6Weh2K2fe);
  const sozaKof = sukf2qani.sozaWeh2Kof;
  const nasceteKof = sukf2qani.nasceteWeh2Kof;
  const pat6Kof = sukf2qani.pat6Weh2Kof;
  return {
    ksaka: soza.ksaka,
    soqteWeh2: sozaKof ? sozaKof[0o0] : soza.soqteWeh2,
    tokhaxesai: sozaKof ? sozaKof[0o1] : soza.tokhaxesai,
    c2h2: sozaKof ? sozaKof[0o2] : soza.c2h2,
    nascete: nasceteKof ? nasceteKof[0o0] : nascete.weh2Cax2lo[0o0],
    nasceteTokhax: nasceteKof ? nasceteKof[0o1] : nascete.weh2Cax2lo[0o1],
    pat6te: pat6Kof ? pat6Kof[0o0] : pat6.pat6te,
    pat6Tokhax: pat6Kof ? pat6Kof[0o1] : pat6.tokhaxesai,
    sozaHunaq: sukf2qani.sozaHunaqK2fe,
    pat6Hunaq: sukf2qani.pat6HunaqK2fe,
  };
}

interface SoqteKfe {
  kfe: HTMLElement;
  hacax2l: HTMLElement;
  soqteCatsara: HTMLElement;
  s2qenaCatsara: HTMLElement;
  tahalaqazCatsara: HTMLElement;
}

const Hacax2l: [ string, string ][] = [
  [ "hasoqte", "cax2lHasoqte" ], [ "s2qena", "cax2lS2qena" ], [ "tahalaqaz", "cax2lTahalaqaz" ],
];

const TAHALAQAZJ: TahalaqazKanta[] = [
  { ksaka: "tahalaqazTabe", hax2: "○" },
  { ksaka: "kamaKata", hax2: "⇢" },
  { ksaka: "kamaSahax", hax2: "⇶" },
  { ksaka: "kamaPuha", hax2: "↥" },
  { ksaka: "tahalaqazKula", hax2: "≈" },
  { ksaka: "tahalaqazKulaTabe", hax2: "∿" },
];

function vepaqSoqteKfon(): SoqteKfe {
  const kfe = document.createElement("div");
  kfe.className = "vestaraSoq";

  const hacax2l = document.createElement("sabosuc2w2q");
  hacax2l.className = "cakaxa vestaraHacax2l";
  for ( const [ cax2l ] of Hacax2l ) {
    const catsiina = document.createElement("button");
    catsiina.type = "button";
    catsiina.dataset.cax2l = cax2l;
    hacax2l.appendChild(catsiina);
  }

  const soqteQaroxema = document.createElement("div");
  soqteQaroxema.dataset.qaroxema = "hasoqte";
  const soqteCatsara = document.createElement("div");
  soqteCatsara.className = "haxeCatsara";
  soqteQaroxema.appendChild(soqteCatsara);

  const s2qenaQaroxema = document.createElement("div");
  s2qenaQaroxema.dataset.qaroxema = "s2qena";
  const s2qenaCatsara = document.createElement("div");
  s2qenaCatsara.className = "haxeCatsara";
  s2qenaQaroxema.appendChild(s2qenaCatsara);

  const tahalaqazQaroxema = document.createElement("div");
  tahalaqazQaroxema.dataset.qaroxema = "tahalaqaz";
  const tahalaqazCatsara = document.createElement("div");
  tahalaqazCatsara.className = "haxeCatsara";
  tahalaqazQaroxema.appendChild(tahalaqazCatsara);

  kfe.append(hacax2l, soqteQaroxema, s2qenaQaroxema, tahalaqazQaroxema);
  ligiHavula(kfe, Hacax2l[0o0][0o0]);
  return { kfe, hacax2l, soqteCatsara, s2qenaCatsara, tahalaqazCatsara };
}

type Kixilo = ( soqte: Soqte, hunaq?: "soza" | "nascete" | "pat6" ) => HTMLCanvasElement;
type TsaqKixilo = ( haxe: TsaqHaxe, weh2?: number ) => HTMLCanvasElement;
type T2banuKixilo = ( soqte: Soqte, weh2: number | readonly [ number, number ], sefiK2fe: number ) => HTMLCanvasElement;

type KofHunaq = "sozaWeh2" | "nasceteWeh2" | "pat6Weh2" | "harWeh2" | "t2banuWeh2";

const KOFHCA3AQ: Record<KofHunaq, keyof SoqteMasukf2q> = {
  sozaWeh2: "sozaWeh2Kof",
  nasceteWeh2: "nasceteWeh2Kof",
  pat6Weh2: "pat6Weh2Kof",
  harWeh2: "harWeh2Kof",
  t2banuWeh2: "t2banuWeh2Kof",
};

const KOFHSAKA: Record<KofHunaq, string> = {
  sozaWeh2: "sozaWeh2Qaroxema",
  nasceteWeh2: "nasceteWeh2Qaroxema",
  pat6Weh2: "pat6Weh2Qaroxema",
  harWeh2: "harWeh2Qaroxema",
  t2banuWeh2: "t2banuWeh2Qaroxema",
};

const KOFHPARTO: Record<KofHunaq, string[]> = {
  sozaWeh2: [ "weh2KofSoza", "weh2KofTox", "weh2KofC2h2" ],
  nasceteWeh2: [ "weh2KofNascete", "weh2KofTox" ],
  pat6Weh2: [ "weh2KofPat6", "weh2KofTox" ],
  harWeh2: [ "weh2KofHar" ],
  t2banuWeh2: [ "weh2KofTeru", "weh2KofMaltik" ],
};

function kf2Weh2Kfe( teru: number, maltik?: number ): HTMLCanvasElement {
  const weh2Kfe = document.createElement("canvas");
  weh2Kfe.className = "harWeh2Kfe";
  weh2Kfe.width = 0o30; weh2Kfe.height = 0o30;
  const kuns2bana = weh2Kfe.getContext("2d")!;
  kuns2bana.fillStyle = weh2Ruva(teru);
  kuns2bana.fillRect(0o0, 0o0, weh2Kfe.width, weh2Kfe.height);
  if ( maltik !== undefined ) {
    kuns2bana.fillStyle = weh2Ruva(maltik);
    kuns2bana.beginPath();
    kuns2bana.moveTo(weh2Kfe.width, 0o0);
    kuns2bana.lineTo(weh2Kfe.width, weh2Kfe.height);
    kuns2bana.lineTo(0o0, weh2Kfe.height);
    kuns2bana.closePath();
    kuns2bana.fill();
  }
  return weh2Kfe;
}

function kofVem2Ca1ara( hunaq: KofHunaq, sukf2qani: SoqteMasukf2q ): number[] {
  if ( hunaq === "sozaWeh2" ) {
    if ( sukf2qani.sozaWeh2Kof ) return [ ...sukf2qani.sozaWeh2Kof ];
    const soza = vefalSoqte(sukf2qani.soqteK2fe);
    return [ soza.soqteWeh2, soza.tokhaxesai, soza.c2h2 ];
  }
  if ( hunaq === "nasceteWeh2" ) {
    if ( sukf2qani.nasceteWeh2Kof ) return [ ...sukf2qani.nasceteWeh2Kof ];
    const nascete = vefalNasceteWeh2(sukf2qani.nasceteWeh2K2fe);
    return [ nascete.weh2Cax2lo[0o0], nascete.weh2Cax2lo[0o1] ];
  }
  if ( hunaq === "pat6Weh2" ) {
    if ( sukf2qani.pat6Weh2Kof ) return [ ...sukf2qani.pat6Weh2Kof ];
    const pat6 = vefalSoqte(sukf2qani.pat6Weh2K2fe);
    return [ pat6.pat6te, pat6.tokhaxesai ];
  }
  if ( hunaq === "harWeh2" ) {
    return [ sukf2qani.harWeh2Kof ?? vefalTsaqWeh2(sukf2qani.tsaqWeh2K2fe).weh2 ];
  }
  if ( sukf2qani.t2banuWeh2Kof ) return [ ...sukf2qani.t2banuWeh2Kof ];
  const t2banu = vefalT2banuWeh2(sukf2qani.t2banuK2fe);
  return [ t2banu.weh2Cax2lo[0o0], t2banu.weh2Cax2lo[0o1] ];
}

function weh2Ksaka( weh2: number ): string {
  return "#" + ( weh2 & 0xffffff ).toString(0o20).padStart(0o6, "0");
}

function weh2P2sa( ca3aq: string ): number | null {
  const s2banani = ca3aq.trim();
  const kpapa = /^#?([0-9a-f]{6})$/i.exec(s2banani);
  if ( kpapa ) return parseInt(kpapa[0o1], 0o20);
  const kpapa3 = /^#?([0-9a-f]{3})$/i.exec(s2banani);
  if ( kpapa3 ) {
    const kofCa3aq = kpapa3[0o1];
    return parseInt(kofCa3aq[0o0] + kofCa3aq[0o0] + kofCa3aq[0o1] + kofCa3aq[0o1]
      + kofCa3aq[0o2] + kofCa3aq[0o2], 0o20);
  }
  return null;
}

let kofThala: { kfe: HTMLElement; hunaq: KofHunaq } | null = null;

function kofThalaKobe(): void {
  if ( !kofThala ) return;
  const thalaKof = kofThala;
  kofThala = null;
  thalaKof.kfe.remove();
}

function kofSukf2qiPart( hunaq: KofHunaq, partoK2fe: number, weh2: number ): void {
  if ( hunaq === "harWeh2" ) tikHaba.harWeh2Kof = weh2;
  else if ( hunaq === "sozaWeh2" && tikHaba.sozaWeh2Kof ) tikHaba.sozaWeh2Kof[partoK2fe] = weh2;
  else if ( hunaq === "nasceteWeh2" && tikHaba.nasceteWeh2Kof ) tikHaba.nasceteWeh2Kof[partoK2fe] = weh2;
  else if ( hunaq === "pat6Weh2" && tikHaba.pat6Weh2Kof ) tikHaba.pat6Weh2Kof[partoK2fe] = weh2;
  else if ( hunaq === "t2banuWeh2" && tikHaba.t2banuWeh2Kof ) tikHaba.t2banuWeh2Kof[partoK2fe] = weh2;
  tikSoqte = vefalHakekSoqte(tikHaba);
  k2reiSoqte();
  vetlaqiCu3un();
}

function kofThalaH6w6i( hunaq: KofHunaq ): void {
  kofThalaKobe();
  const ca1ara = kofVem2Ca1ara(hunaq, tikHaba);
  const kfe = document.createElement("thala");
  kfe.className = "vestaThala nece3e n2tase laqazi";
  kfe.setAttribute("popover", "auto");
  kfe.appendChild(kf2KsakaSak(skakef("weh2KofQaroxema")));
  KOFHPARTO[hunaq].forEach(( partoKsaka, partoK2fe ) => {
    const vesefestaf = document.createElement("ciihii");
    const ksakaHate = document.createElement("label");
    ksakaHate.textContent = skakef(partoKsaka);
    const vop2Hate = document.createElement("input");
    vop2Hate.type = "text";
    vop2Hate.autocomplete = "off";
    vop2Hate.spellcheck = false;
    vop2Hate.maxLength = 0o10;
    vop2Hate.size = 0o10;
    vop2Hate.value = weh2Ksaka(ca1ara[partoK2fe]);
    vop2Hate.addEventListener("input", () => {
      const weh2 = weh2P2sa(vop2Hate.value);
      if ( weh2 === null ) return;
      kofSukf2qiPart(hunaq, partoK2fe, weh2);
    });
    vop2Hate.addEventListener("change", () => {
      const weh2 = weh2P2sa(vop2Hate.value);
      const ca1araVem2 = kofVem2Ca1ara(hunaq, tikHaba);
      if ( weh2 === null ) {
        vop2Hate.value = weh2Ksaka(ca1araVem2[partoK2fe]);
        return;
      }
      kofSukf2qiPart(hunaq, partoK2fe, weh2);
      void vetem2iHasoqte();
    });
    vesefestaf.append(ksakaHate, vop2Hate);
    kfe.appendChild(vesefestaf);
  });
  kfe.addEventListener("toggle", () => {
    if ( kfe.matches(":popover-open") ) return;
    if ( kofThala?.kfe === kfe ) kofThala = null;
    kfe.remove();
  });
  document.body.appendChild(kfe);
  kofThala = { kfe, hunaq };
  kfe.showPopover();
}

function kofH6w6i( hunaq: KofHunaq ): void {
  if ( tikHaba[KOFHCA3AQ[hunaq]] === undefined ) {
    const ca1ara = kofVem2Ca1ara(hunaq, tikHaba);
    if ( hunaq === "sozaWeh2" ) tikHaba.sozaWeh2Kof = [ ca1ara[0o0], ca1ara[0o1], ca1ara[0o2] ];
    else if ( hunaq === "nasceteWeh2" ) tikHaba.nasceteWeh2Kof = [ ca1ara[0o0], ca1ara[0o1] ];
    else if ( hunaq === "pat6Weh2" ) tikHaba.pat6Weh2Kof = [ ca1ara[0o0], ca1ara[0o1] ];
    else if ( hunaq === "harWeh2" ) tikHaba.harWeh2Kof = ca1ara[0o0];
    else tikHaba.t2banuWeh2Kof = [ ca1ara[0o0], ca1ara[0o1] ];
    tikSoqte = vefalHakekSoqte(tikHaba);
    k2reiSoqte();
    laqaziK61e?.(skakef(KOFHSAKA[hunaq]));
    vetlaqiCu3un();
    void vetem2iHasoqte();
  }
  kofThalaH6w6i(hunaq);
}

function kf2KofThala( hunaq: KofHunaq ): HTMLElement {
  const ca1ara = kofVem2Ca1ara(hunaq, tikHaba);
  const thala = kf2Thala(kf2KsakaSak(skakef("weh2Kof")), [
    kf2Weh2Kfe(ca1ara[0o0], ca1ara[0o1]),
  ], () => kofH6w6i(hunaq), tikHaba[KOFHCA3AQ[hunaq]] !== undefined);
  return thala;
}

function vetem2iSoqteCa1arojn( kfeSoqte: SoqteKfe, sukf2qani: SoqteMasukf2q, kf2SoqteKix2: Kixilo,
  kf2TsaqKix2: TsaqKixilo, kf2T2banuKix2: T2banuKixilo ): void {
  const kf2Vico = ( kfeni: HTMLElement, ksaka: string ): HTMLElement => {
    kfeni.appendChild(kf2Ksakap2sa(ksaka));
    const vico = document.createElement("maxema");
    vico.className = "vestaVico";
    kfeni.appendChild(vico);
    return vico;
  };
  const kf2KixSoqte = ( k2fe: Partial<SoqteMasukf2q> ): Soqte =>
    vefalHakekSoqte({ ...sukf2qani, ...k2fe });
  const kf2HunaqSoqteK2fe = ( hunaq: "sozaHunaq" | "pat6Hunaq" | "nasceteUjo", k2fe: number ): Partial<SoqteMasukf2q> =>
    hunaq === "sozaHunaq" ? { sozaHunaqK2fe: k2fe }
      : hunaq === "pat6Hunaq" ? { pat6HunaqK2fe: k2fe } : { nasceteUjoK2fe: k2fe };
  const kf2HunaqVico = ( kfeni: HTMLElement, ksaka: string, hunaqCa1ara: SoqteHunaq[],
    hunaq: "sozaHunaq" | "pat6Hunaq" | "nasceteUjo", hunaqK2fe: number, pudal: "soza" | "pat6" | "nascete" ): void => {
    const vico = kf2Vico(kfeni, ksaka);
    hunaqCa1ara.forEach(( haxe, k2fe ) => {
      vico.appendChild(kf2Thala(kf2KsakaSak(skakef(haxe.ksaka)), [
        kf2SoqteKix2(kf2KixSoqte(kf2HunaqSoqteK2fe(hunaq, k2fe)), pudal),
      ], () => sukf2qi(hunaq, k2fe), k2fe === hunaqK2fe));
    });
  };
  const kf2SoqteWeh2Vico = ( kfeni: HTMLElement, ksaka: string,
    hunaq: "sozaWeh2" | "pat6Weh2", hunaqK2fe: number,
    weh2Ca1ara: ( soqte: Soqte ) => [ number, number ] ): void => {
    const vico = kf2Vico(kfeni, ksaka);
    HASOQTE.forEach(( soqte, weh2K2fe ) => {
      const [ teru, maltik ] = weh2Ca1ara(soqte);
      vico.appendChild(kf2Thala(kf2KsakaSak(skakef(soqte.ksaka)), [
        kf2Weh2Kfe(teru, maltik),
      ], () => sukf2qi(hunaq, weh2K2fe), weh2K2fe === hunaqK2fe && sukf2qani[KOFHCA3AQ[hunaq]] === undefined));
    });
    vico.appendChild(kf2KofThala(hunaq));
  };

  kfeSoqte.soqteCatsara.innerHTML = "";
  kf2HunaqVico(kfeSoqte.soqteCatsara, "sozaQaroxema", SOZAHUNAQJ,
    "sozaHunaq", sukf2qani.sozaHunaqK2fe, "soza");
  kf2SoqteWeh2Vico(kfeSoqte.soqteCatsara, "sozaWeh2Qaroxema",
    "sozaWeh2", sukf2qani.soqteK2fe, soqte => [ soqte.soqteWeh2, soqte.tokhaxesai ]);
  kf2HunaqVico(kfeSoqte.soqteCatsara, "nasceteQaroxema", NASCETEUJOJ,
    "nasceteUjo", sukf2qani.nasceteUjoK2fe, "nascete");
  const nasceteWeh2Vico = kf2Vico(kfeSoqte.soqteCatsara, "nasceteWeh2Qaroxema");
  NASCETEWEH2J.forEach(( n, weh2K2fe ) => {
    nasceteWeh2Vico.appendChild(kf2Thala(kf2KsakaSak(skakef(n.ksaka)), [
      kf2Weh2Kfe(n.weh2Cax2lo[0o0], n.weh2Cax2lo[0o1]),
    ], () => sukf2qi("nasceteWeh2", weh2K2fe),
    weh2K2fe === sukf2qani.nasceteWeh2K2fe && sukf2qani.nasceteWeh2Kof === undefined));
  });
  nasceteWeh2Vico.appendChild(kf2KofThala("nasceteWeh2"));
  kf2HunaqVico(kfeSoqte.soqteCatsara, "pat6Qaroxema", PAT6HUNAQJ,
    "pat6Hunaq", sukf2qani.pat6HunaqK2fe, "pat6");
  kf2SoqteWeh2Vico(kfeSoqte.soqteCatsara, "pat6Weh2Qaroxema",
    "pat6Weh2", sukf2qani.pat6Weh2K2fe, soqte => [ soqte.pat6te, soqte.tokhaxesai ]);

  kfeSoqte.s2qenaCatsara.innerHTML = "";
  const haxeVico = kf2Vico(kfeSoqte.s2qenaCatsara, "tsaqQaroxema");
  HATSAQHAXE.forEach(( haxe, harK2fe ) => {
    haxeVico.appendChild(kf2Thala(kf2KsakaSak(skakef(haxe.ksaka)), [
      kf2TsaqKix2(haxe, vefalTsaqWeh2(sukf2qani.tsaqWeh2K2fe).weh2),
    ], () => sukf2qi("tsaq", harK2fe), harK2fe === sukf2qani.hatsaqK2fe));
  });
  const harWeh2Vico = kf2Vico(kfeSoqte.s2qenaCatsara, "harWeh2Qaroxema");
  TSAQWEH2J.forEach(( harWeh2, weh2K2fe ) => {
    harWeh2Vico.appendChild(kf2Thala(kf2KsakaSak(skakef(harWeh2.ksaka)), [
      kf2Weh2Kfe(harWeh2.weh2),
    ], () => sukf2qi("harWeh2", weh2K2fe),
    weh2K2fe === sukf2qani.tsaqWeh2K2fe && sukf2qani.harWeh2Kof === undefined));
  });
  harWeh2Vico.appendChild(kf2KofThala("harWeh2"));
  const t2banuWeh2Vem2 = kofVem2Ca1ara("t2banuWeh2", sukf2qani);
  const t2banuWeh2Vem2T2x = [ t2banuWeh2Vem2[0o0], t2banuWeh2Vem2[0o1] ] as [ number, number ];
  const t2banuSefiVico = kf2Vico(kfeSoqte.s2qenaCatsara, "t2banuSefiQaroxema");
  T2BANUSEFIJ.forEach(( sefi, sefiK2fe ) => {
    t2banuSefiVico.appendChild(kf2Thala(kf2KsakaSak(skakef(sefi.ksaka)), [
      kf2T2banuKix2(kf2KixSoqte({ t2banuSefiK2fe: sefiK2fe }), t2banuWeh2Vem2T2x, sefiK2fe),
    ], () => sukf2qi("t2banuSefi", sefiK2fe), sefiK2fe === sukf2qani.t2banuSefiK2fe));
  });
  const t2banuVico = kf2Vico(kfeSoqte.s2qenaCatsara, "t2banuWeh2Qaroxema");
  T2BANUWEH2J.forEach(( t2banu, weh2K2fe ) => {
    t2banuVico.appendChild(kf2Thala(kf2KsakaSak(skakef(t2banu.ksaka)), [
      kf2Weh2Kfe(t2banu.weh2Cax2lo[0o0], t2banu.weh2Cax2lo[0o1]),
    ], () => sukf2qi("t2banuWeh2", weh2K2fe),
    weh2K2fe === sukf2qani.t2banuK2fe && sukf2qani.t2banuWeh2Kof === undefined));
  });
  t2banuVico.appendChild(kf2KofThala("t2banuWeh2"));
}

let kfeSoqte: SoqteKfe | null = null;
let vulaKfe: HTMLElement | null = null;
let qaroxemaKfe: HTMLElement | null = null;
let vulaKix2Hate: HTMLElement | null = null;
let qaroxemaKix2Hate: HTMLElement | null = null;
let s2qenaKix2: S2qenaKix2 | null = null;
let tikTahalaqaz = 0o0;
let vepaqVecax2l = false;
let vula: S2k61o | null = null;
let qaroxema: S2k61o | null = null;
let s2qena: S2qena | null = null;
let laqaziK61e: ( ( vop2lna: string ) => void ) | null = null;

const HABASAK: SoqteMasukf2q = {
  soqteK2fe: 0o0, hatsaqK2fe: 0o0, tsaqWeh2K2fe: 0o0,
  sozaHunaqK2fe: 0o0, nasceteWeh2K2fe: 0o0, nasceteUjoK2fe: 0o0,
  pat6HunaqK2fe: 0o0, pat6Weh2K2fe: 0o0, t2banuK2fe: 0o0,
  t2banuSefiK2fe: 0o0,
};
let tikHaba: SoqteMasukf2q = { ...HABASAK };
let tikSoqte = HASOQTE[0o0], tikHarHaxe = HATSAQHAXE[0o0], tikHarWeh2 = TSAQWEH2J[0o0].weh2;

function b6tem2Vetlaqitan(): void {
  const vetlaqita = vefalVetlaqitanHasoqte();
  if ( vetlaqita !== null ) tikHaba = vetlaqita;
  tikSoqte = vefalHakekSoqte(tikHaba);
  tikHarHaxe = vefalTsaqHaxe(tikHaba.hatsaqK2fe);
  tikHarWeh2 = vefalTsaqWeh2(tikHaba.tsaqWeh2K2fe).weh2;
}

function vetem2iTahalaqazCa1ara( kfeSoqte: SoqteKfe ): void {
  kfeSoqte.tahalaqazCatsara.innerHTML = "";
  kfeSoqte.tahalaqazCatsara.appendChild(kf2TahalaqazCa1ara(TAHALAQAZJ, tikTahalaqaz, laqaziTahalaqaz));
}

function vetem2iTahalaqazSukf2qi(): void {
  if ( !kfeSoqte ) return;
  k2reiTahalaqazSukf2qi(kfeSoqte.tahalaqazCatsara, tikTahalaqaz);
}

function laqaziTahalaqaz( k2fe: number ): void {
  if ( k2fe < 0o0 || k2fe >= TAHALAQAZJ.length ) return;
  tikTahalaqaz = k2fe;
  s2qenaKix2?.tahalaqaz(tikTahalaqaz);
  vetem2iTahalaqazSukf2qi();
}

function k2reiSoqte(): void {
  const harWeh2Vem2 = tikHaba.harWeh2Kof ?? tikHarWeh2;
  const t2banuVem2 = tikHaba.t2banuWeh2Kof ?? tikHaba.t2banuK2fe;
  s2qenaKix2?.catsara(tikSoqte, tikHarHaxe, harWeh2Vem2, t2banuVem2, tikHaba.t2banuSefiK2fe);
  if ( !s2qena ) return;
  s2qena.catsaraSoqte(tikSoqte);
  s2qena.catsaraTsaqHaxe(tikHarHaxe);
  s2qena.catsara1aqWeh2(harWeh2Vem2);
  s2qena.catsara2banu(t2banuVem2, tikHaba.t2banuSefiK2fe);
}

function vetlaqiCu3un(): void {
  vetlaqiHasoqte(tikHaba);
}

type Sukf2qaHunaq = "sozaHunaq" | "sozaWeh2" | "nasceteWeh2" | "nasceteUjo"
  | "pat6Hunaq" | "pat6Weh2" | "tsaq" | "harWeh2" | "t2banuSefi" | "t2banuWeh2";

function ksakaDe( hunaq: Sukf2qaHunaq, k2fe: number ): string {
  if ( hunaq === "sozaHunaq" ) return vefalSozaHunaq(k2fe).ksaka;
  if ( hunaq === "sozaWeh2" ) return vefalSoqte(k2fe).ksaka;
  if ( hunaq === "nasceteWeh2" ) return vefalNasceteWeh2(k2fe).ksaka;
  if ( hunaq === "nasceteUjo" ) return vefalNasceteUjo(k2fe).ksaka;
  if ( hunaq === "pat6Hunaq" ) return vefalPat6Hunaq(k2fe).ksaka;
  if ( hunaq === "pat6Weh2" ) return vefalSoqte(k2fe).ksaka;
  if ( hunaq === "tsaq" ) return vefalTsaqHaxe(k2fe).ksaka;
  if ( hunaq === "harWeh2" ) return vefalTsaqWeh2(k2fe).ksaka;
  if ( hunaq === "t2banuSefi" ) return vefalT2banuSefi(k2fe).ksaka;
  return vefalT2banuWeh2(k2fe).ksaka;
}

function sukf2qi( hunaq: Sukf2qaHunaq, k2fe: number ): void {
  kofThalaKobe();
  if ( hunaq === "sozaHunaq" ) tikHaba.sozaHunaqK2fe = k2fe;
  else if ( hunaq === "sozaWeh2" ) {
    tikHaba.soqteK2fe = k2fe;
    delete tikHaba.sozaWeh2Kof;
  } else if ( hunaq === "nasceteWeh2" ) {
    tikHaba.nasceteWeh2K2fe = k2fe;
    delete tikHaba.nasceteWeh2Kof;
  } else if ( hunaq === "nasceteUjo" ) tikHaba.nasceteUjoK2fe = k2fe;
  else if ( hunaq === "pat6Hunaq" ) tikHaba.pat6HunaqK2fe = k2fe;
  else if ( hunaq === "pat6Weh2" ) {
    tikHaba.pat6Weh2K2fe = k2fe;
    delete tikHaba.pat6Weh2Kof;
  } else if ( hunaq === "tsaq" ) tikHaba.hatsaqK2fe = k2fe;
  else if ( hunaq === "harWeh2" ) {
    tikHaba.tsaqWeh2K2fe = k2fe;
    delete tikHaba.harWeh2Kof;
  } else if ( hunaq === "t2banuSefi" ) tikHaba.t2banuSefiK2fe = k2fe;
  else {
    tikHaba.t2banuK2fe = k2fe;
    delete tikHaba.t2banuWeh2Kof;
  }
  tikSoqte = vefalHakekSoqte(tikHaba);
  tikHarHaxe = vefalTsaqHaxe(tikHaba.hatsaqK2fe);
  tikHarWeh2 = vefalTsaqWeh2(tikHaba.tsaqWeh2K2fe).weh2;
  k2reiSoqte();
  laqaziK61e?.(skakef(ksakaDe(hunaq, k2fe)));
  vetlaqiCu3un();
  vetem2iHasoqte();
}

function tlak2Havula(): void {
  if ( !kfeSoqte ) return;
  for ( const [ cax2l, ca3aq ] of Hacax2l ) {
    const catsiina = kfeSoqte.hacax2l.querySelector<HTMLElement>(`button[data-cax2l="${cax2l}"]`);
    if ( catsiina ) catsiina.textContent = skakef(ca3aq);
  }
  const c2w2k = kfeSoqte.hacax2l.querySelector<HTMLElement>("button[data-cax2l][aria-pressed='true']");
  catsaraCax2l(kfeSoqte.kfe, c2w2k?.dataset.cax2l || Hacax2l[0o0][0o0]);
}

let kix2P2sa: Promise<typeof import("../../skek2/hasoqte/soqte-kix2.js")> | null = null;
let tsaqKix2P2sa: Promise<typeof import("../../skek2/hasoqte/tsaq-kix2.js")> | null = null;

async function vetem2iHasoqte(): Promise<void> {
  if ( !kfeSoqte ) return;
  tlak2Havula();
  const kfe = kfeSoqte;
  const [ soqteKix2, tsaqKix2 ] = await Promise.all([
    kix2P2sa ??= import("../../skek2/hasoqte/soqte-kix2.js"),
    tsaqKix2P2sa ??= import("../../skek2/hasoqte/tsaq-kix2.js"),
  ]);
  if ( kfe !== kfeSoqte ) return;
  vetem2iSoqteCa1arojn(kfe, { ...tikHaba }, soqteKix2.kf2SoqteKix2, tsaqKix2.kf2TsaqKix2,
    soqteKix2.kf2T2banuKix2);
  vetem2iTahalaqazCa1ara(kfe);
  k2reiVacepu();
}

function surneq2q( caxema: HTMLElement | null ): void {
  if ( !caxema || !kfeSoqte || kfeSoqte.kfe.parentElement === caxema ) return;
  caxema.appendChild(kfeSoqte.kfe);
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
    s2qenaKix2 = kf2S2qenaKix2();
    s2qenaKix2.tahalaqaz(tikTahalaqaz);
    k2reiSoqte();
    vulaKfe = document.getElementById("hasoqteVula")?.querySelector("[data-hasoqteUjo]") ?? null;
    qaroxemaKfe = document.getElementById("hasoqte")?.querySelector("[data-hasoqteUjo]") ?? null;
    vulaKix2Hate = document.getElementById("hasoqteVula")?.querySelector("[data-hasoqteKix2]") ?? null;
    qaroxemaKix2Hate = document.getElementById("hasoqte")?.querySelector("[data-hasoqteKix2]") ?? null;
    if ( document.getElementById("hasoqteVula") ) vula = kf2S2k61o("hasoqteVula", vetem2iHasoqte,
      () => s2qenaKix2?.kobe());
    if ( document.getElementById("hasoqte") ) qaroxema = kf2S2k61o("hasoqte", vetem2iHasoqte,
      () => s2qenaKix2?.kobe());
    window.addEventListener("gaweVasaka", () => {
      if ( soqte.tsekeH6w6ita() ) vetem2iHasoqte();
    });
  }
  return soqte;
}

const soqte: SoqteHakama = {
    vefal: () => ({
      soqte: tikSoqte, soqteK2fe: tikHaba.soqteK2fe,
      sozaHunaqK2fe: tikHaba.sozaHunaqK2fe,
      nasceteWeh2K2fe: tikHaba.nasceteWeh2K2fe,
      nasceteUjoK2fe: tikHaba.nasceteUjoK2fe,
      pat6HunaqK2fe: tikHaba.pat6HunaqK2fe,
      pat6Weh2K2fe: tikHaba.pat6Weh2K2fe,
      tsaqHaxe: tikHarHaxe, tsaqHaxeK2fe: tikHaba.hatsaqK2fe,
      harWeh2: tikHaba.harWeh2Kof ?? tikHarWeh2, harWeh2K2fe: tikHaba.tsaqWeh2K2fe,
      t2banuK2fe: tikHaba.t2banuK2fe,
      t2banuSefiK2fe: tikHaba.t2banuSefiK2fe,
      sozaWeh2Kof: tikHaba.sozaWeh2Kof,
      nasceteWeh2Kof: tikHaba.nasceteWeh2Kof,
      pat6Weh2Kof: tikHaba.pat6Weh2Kof,
      harWeh2Kof: tikHaba.harWeh2Kof,
      t2banuWeh2Kof: tikHaba.t2banuWeh2Kof,
    }),
    vetem2i: vetem2iHasoqte,
    h6w6i: () => {
      kofThalaKobe();
      surneq2q(vulaKfe);
      vula?.h6w6i();
      if ( vula?.tsekeH6w6ita() && vulaKix2Hate ) s2qenaKix2?.h6w6i(vulaKix2Hate);
      k2reiVacepu();
    },
    h6w6iEnNala: () => {
      kofThalaKobe();
      surneq2q(qaroxemaKfe);
      qaroxema?.h6w6i();
      if ( qaroxema?.tsekeH6w6ita() && qaroxemaKix2Hate ) s2qenaKix2?.h6w6i(qaroxemaKix2Hate);
      k2reiVacepu();
    },
    kobe: () => {
      kofThalaKobe();
      if ( qaroxema?.tsekeH6w6ita() ) qaroxema.kobe();
      else vula?.kobe();
    },
    tsekeH6w6ita: () => Boolean(vula?.tsekeH6w6ita() || qaroxema?.tsekeH6w6ita()),
};
