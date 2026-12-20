// ≺⧼ ſ͕ɭᴜ ſ̀ȷᴜȝ 👕 ⧽≻

import { HASOQTE, HATSAQHAXE, TSAQWEH2J,
  vefalSoqte, vefalTsaqHaxe, vefalTsaqWeh2 } from "../../skek2/hasoqte/hasoqte.js";
import type { Soqte, TsaqHaxe } from "../../skek2/hasoqte/hasoqte.js";
import { weh2Ruva } from "../../skek2/p6kpu/weh2ruva.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";
import { skakef } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2PanelThala, kf2KsakaSak, kf2Ksakap2sa, ligiHavula, catsaraCax2l } from "./mak2zaf.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";

export interface S2qenaHaba {
  soqte: Soqte;
  soqteK2fe: number;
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

export interface SoqteMasukf2q { soqteK2fe: number; hatsaqK2fe: number; tsaqWeh2K2fe: number; }
export const HASOQTESXCA3AQ = "aranis-hasoqte";

export function vefalVetlaqitanHasoqte(): SoqteMasukf2q | null {
  try {
    const caqavop2 = localStorage.getItem(HASOQTESXCA3AQ);
    if ( caqavop2 === null ) return null;
    const { soqteK2fe, hatsaqK2fe, tsaqWeh2K2fe } = JSON.parse(caqavop2) as { soqteK2fe?: unknown; hatsaqK2fe?: unknown; tsaqWeh2K2fe?: unknown };
    if ( typeof soqteK2fe !== "number" || typeof hatsaqK2fe !== "number" || typeof tsaqWeh2K2fe !== "number" ) return null;
    if ( soqteK2fe < 0o0 || hatsaqK2fe < 0o0 || tsaqWeh2K2fe < 0o0 || soqteK2fe >= HASOQTE.length || hatsaqK2fe >= HATSAQHAXE.length || tsaqWeh2K2fe >= TSAQWEH2J.length ) return null;
    return { soqteK2fe: Math.floor(soqteK2fe), hatsaqK2fe: Math.floor(hatsaqK2fe), tsaqWeh2K2fe: Math.floor(tsaqWeh2K2fe) };
  } catch { return null; }
}

export function vetlaqiHasoqte( sukf2qani: SoqteMasukf2q ): void {
  try {
    localStorage.setItem(HASOQTESXCA3AQ, JSON.stringify(sukf2qani));
  } catch {  }
}

interface SoqteKfe {
  kfe: HTMLElement;
  hacax2l: HTMLElement;
  soqteCatsara: HTMLElement;
  haxeCatsara: HTMLElement;
}

const Hacax2l: [ string, string ][] = [ [ "hasoqte", "cax2lHasoqte" ], [ "hararo", "cax2lHararo" ] ];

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
  const soqteCatsara = document.createElement("maxema");
  soqteCatsara.className = "vestaVico";
  soqteQaroxema.appendChild(soqteCatsara);

  const haxeQaroxema = document.createElement("div");
  haxeQaroxema.dataset.qaroxema = "hararo";
  const haxeCatsara = document.createElement("div");
  haxeCatsara.className = "haxeCatsara";
  haxeQaroxema.appendChild(haxeCatsara);

  kfe.append(hacax2l, soqteQaroxema, haxeQaroxema);
  ligiHavula(kfe, Hacax2l[0o0][0o0]);
  return { kfe, hacax2l, soqteCatsara, haxeCatsara };
}

type Kixilo = ( soqte: Soqte ) => HTMLCanvasElement;
type TsaqKixilo = ( haxe: TsaqHaxe, weh2?: number ) => HTMLCanvasElement;

function vetem2iSoqteCa1arojn( kfeSoqte: SoqteKfe, sukf2qani: SoqteMasukf2q, kf2SoqteKix2: Kixilo, kf2TsaqKix2: TsaqKixilo ): void {
  kfeSoqte.soqteCatsara.innerHTML = "";
  HASOQTE.forEach(( soqte, soqteK2fe ) => {
    kfeSoqte.soqteCatsara.appendChild(kf2PanelThala(kf2KsakaSak(skakef(soqte.ksaka)), [
      kf2SoqteKix2(soqte),
    ], () => sukf2qi("soqte", soqteK2fe), soqteK2fe === sukf2qani.soqteK2fe));
  });

  kfeSoqte.haxeCatsara.innerHTML = "";
  kfeSoqte.haxeCatsara.appendChild(kf2Ksakap2sa("tsaqQaroxema"));
  const haxeVestaVico = document.createElement("maxema");
  haxeVestaVico.className = "vestaVico";
  HATSAQHAXE.forEach(( haxe, harK2fe ) => {
    haxeVestaVico.appendChild(kf2PanelThala(kf2KsakaSak(skakef(haxe.ksaka)), [
      kf2TsaqKix2(haxe, vefalTsaqWeh2(sukf2qani.tsaqWeh2K2fe).weh2),
    ], () => sukf2qi("tsaq", harK2fe), harK2fe === sukf2qani.hatsaqK2fe));
  });
  kfeSoqte.haxeCatsara.appendChild(haxeVestaVico);

  kfeSoqte.haxeCatsara.appendChild(kf2Ksakap2sa("harWeh2Qaroxema"));
  const weh2VestaVico = document.createElement("maxema");
  weh2VestaVico.className = "vestaVico";
  TSAQWEH2J.forEach(( harWeh2, weh2K2fe ) => {
    const weh2Kfe = document.createElement("span");
    weh2Kfe.className = "harWeh2Kfe";
    weh2Kfe.style.background = weh2Ruva(harWeh2.weh2);
    weh2VestaVico.appendChild(kf2PanelThala(kf2KsakaSak(skakef(harWeh2.ksaka)), [
      weh2Kfe,
    ], () => sukf2qi("weh2", weh2K2fe), weh2K2fe === sukf2qani.tsaqWeh2K2fe));
  });
  kfeSoqte.haxeCatsara.appendChild(weh2VestaVico);
}

let kfeSoqte: SoqteKfe | null = null;
let vulaKfe: HTMLElement | null = null;
let qaroxemaKfe: HTMLElement | null = null;
let vepaqVecax2l = false;
let vula: S2k61o | null = null;
let qaroxema: S2k61o | null = null;
let s2qena: S2qena | null = null;
let laqaziK61e: ( ( vop2lna: string ) => void ) | null = null;

let tikSoqte = HASOQTE[0o0], tikHarHaxe = HATSAQHAXE[0o0], tikHarWeh2 = TSAQWEH2J[0o0].weh2;
let tikSoqteK2fe = 0o0, tikHarHaxeK2fe = 0o0, tikHarWeh2K2fe = 0o0;

function b6tem2Vetlaqitan(): void {
  const vetlaqita = vefalVetlaqitanHasoqte();
  if ( vetlaqita === null ) return;
  tikSoqteK2fe = vetlaqita.soqteK2fe;
  tikHarHaxeK2fe = vetlaqita.hatsaqK2fe;
  tikHarWeh2K2fe = vetlaqita.tsaqWeh2K2fe;
  tikSoqte = vefalSoqte(tikSoqteK2fe);
  tikHarHaxe = vefalTsaqHaxe(tikHarHaxeK2fe);
  tikHarWeh2 = vefalTsaqWeh2(tikHarWeh2K2fe).weh2;
}

function k2reiSoqte(): void {
  if ( !s2qena ) return;
  s2qena.catsaraSoqte(tikSoqte);
  s2qena.catsaraTsaqHaxe(tikHarHaxe);
  s2qena.catsara1aqWeh2(tikHarWeh2);
}

function vetlaqiCu3un(): void {
  vetlaqiHasoqte({ soqteK2fe: tikSoqteK2fe, hatsaqK2fe: tikHarHaxeK2fe, tsaqWeh2K2fe: tikHarWeh2K2fe });
}

type Sukf2qaHunaq = "soqte" | "tsaq" | "weh2";

function ksakaDe( hunaq: Sukf2qaHunaq, k2fe: number ): string {
  if ( hunaq === "soqte" ) return vefalSoqte(k2fe).ksaka;
  if ( hunaq === "tsaq" ) return vefalTsaqHaxe(k2fe).ksaka;
  return vefalTsaqWeh2(k2fe).ksaka;
}

function sukf2qi( hunaq: Sukf2qaHunaq, k2fe: number ): void {
  if ( hunaq === "soqte" ) {
    tikSoqte = vefalSoqte(k2fe);
    tikSoqteK2fe = k2fe;
  } else if ( hunaq === "tsaq" ) {
    tikHarHaxe = vefalTsaqHaxe(k2fe);
    tikHarHaxeK2fe = k2fe;
  } else {
    tikHarWeh2 = vefalTsaqWeh2(k2fe).weh2;
    tikHarWeh2K2fe = k2fe;
  }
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
  vetem2iSoqteCa1arojn(kfe, { soqteK2fe: tikSoqteK2fe, hatsaqK2fe: tikHarHaxeK2fe, tsaqWeh2K2fe: tikHarWeh2K2fe }, soqteKix2.kf2SoqteKix2, tsaqKix2.kf2TsaqKix2);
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
    vulaKfe = document.getElementById("hasoqteVula")?.querySelector("[data-hasoqteUjo]") ?? null;
    qaroxemaKfe = document.getElementById("hasoqte")?.querySelector("[data-hasoqteUjo]") ?? null;
    if ( document.getElementById("hasoqteVula") ) vula = kf2S2k61o("hasoqteVula", vetem2iHasoqte);
    if ( document.getElementById("hasoqte") ) qaroxema = kf2S2k61o("hasoqte", vetem2iHasoqte);
    window.addEventListener("gaweVasaka", () => {
      if ( soqte.tsekeH6w6ita() ) vetem2iHasoqte();
    });
  }
  return soqte;
}

const soqte: SoqteHakama = {
    vefal: () => ({
      soqte: tikSoqte, soqteK2fe: tikSoqteK2fe,
      tsaqHaxe: tikHarHaxe, tsaqHaxeK2fe: tikHarHaxeK2fe,
      harWeh2: tikHarWeh2, harWeh2K2fe: tikHarWeh2K2fe,
    }),
    vetem2i: vetem2iHasoqte,
    h6w6i: () => {
      surneq2q(vulaKfe);
      vula?.h6w6i();
      k2reiVacepu();
    },
    h6w6iEnNala: () => {
      surneq2q(qaroxemaKfe);
      qaroxema?.h6w6i();
      k2reiVacepu();
    },
    kobe: () => {
      if ( qaroxema?.tsekeH6w6ita() ) qaroxema.kobe();
      else vula?.kobe();
    },
    tsekeH6w6ita: () => Boolean(vula?.tsekeH6w6ita() || qaroxema?.tsekeH6w6ita()),
};
