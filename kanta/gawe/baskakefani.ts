// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ʃᴜ j͑ʃƽᴜ ſɭɔ ſȷᴜ }ʃꞇ 📃 ⧽≻

import { gkAlIpa, ipaAlGawe } from "./bole-s2kanta.js";
import { kf2S2k61o } from "../s2cel2f/vula.js";
import type { S2k61o } from "../s2cel2f/vula.js";
import { TIPARO } from "../../skek2/hapaq/satalaj/hahunaq.js";
import { AIH } from "./baskakefani/aih.js";

const skakefani: Record<string, Record<string, string>> = {
  aih: AIH,
};

const GAWEP2SA: Record<string, () => Promise<Record<string, string>>> = {
  eo: () => import("./baskakefani/eo.js").then(gaweKek => gaweKek.EO),
  en: () => import("./baskakefani/en.js").then(gaweKek => gaweKek.EN),
  ja: () => import("./baskakefani/ja.js").then(gaweKek => gaweKek.JA),
  km: () => import("./baskakefani/km.js").then(gaweKek => gaweKek.KM),
};
const sukf2qiS2kanta: Record<string, Promise<void>> = {};

function vefalGaweK2fe( gawe: string ): Promise<void> {
  if ( skakefani[gawe] ) return Promise.resolve();
  const k2fe = GAWEP2SA[gawe];
  if ( !k2fe ) return Promise.resolve();
  if ( !sukf2qiS2kanta[gawe] ) {
    sukf2qiS2kanta[gawe] = k2fe()
      .then(cax2l => { skakefani[gawe] = cax2l; })
      .catch(() => { delete sukf2qiS2kanta[gawe]; });
  }
  return sukf2qiS2kanta[gawe];
}

const Hagawe = [ "aih", "eo", "en", "ja", "km", ];
const GAWEKSAKA: Record<string, string> = { aih: "ꞁȷ̀ɹ ſɭˬɔ", eo: "Esperanto", en: "English", ja: "日本語", km: "ភាសាខ្មែរ" };
let tikGawe = "aih";

export function ksakaAih(ca3aq: string, hunaq = ca3aq): string {
  const xaqadiS2bana = skakefani.aih[ca3aq];
  if ( xaqadiS2bana ) return xaqadiS2bana;
  return skakefani.aih[TIPARO[hunaq]?.labelKey ?? ""] ?? ca3aq;
}

const pudalKsakaCsara = new Set([
  "pudalBetulo", "pudalLariko", "pudalTlexlefhxakai", "pudalTlexlefp2sai", "pudalXabe",
  "pudalF2ma", "pudalF2mafe1afai", "pudalF2manl'asai", "pudalF2mac6xai", "pudalP61uf2masai",
  "pudalFe1af", "pudalC6x", "pudalCetkuo", "pudalCakeo",
]);
const vepaqHunaqKsakaCsara = new Set([
  "vepaqHunaqKap2", "vepaqHunaqGeqqa", "vepaqHunaqKasafeo", "vepaqHunaqStacioxipo", "vepaqHunaqTuro", "vepaqHunaqSanktejo",
]);

const tahalaqazKsakaCsara = new Set([ "tahalaqazSozu5i3axe" ]);

// ⟨ ſɭɔ˞ᴜ ſɭᴜ ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
export function ksan2KaxteKsaka( ksaka: string ): string {
  if ( tikGawe === "aih" || !ksaka.includes("ʌ") ) return ksaka;
  return ksaka.split("ʌ").map(ksakaKek => ipaAlGawe(gkAlIpa(ksakaKek.trim()), tikGawe))
    .map(ksakaKek => ksakaKek.charAt(0o0).toUpperCase() + ksakaKek.slice(0o1)).join(" ");
}

function ksan2Ksaka(ca3aq: string): string | null {
  if ( tikGawe === "aih" ) return null;
  if ( !/^(vepaqKsaka|swikez|m7xFok|m7xTla|m7xPik)\d+$/.test(ca3aq) && !pudalKsakaCsara.has(ca3aq) && !vepaqHunaqKsakaCsara.has(ca3aq) && !tahalaqazKsakaCsara.has(ca3aq) ) return null;
  const aihQoxa = skakefani.aih[ca3aq];
  if ( !aihQoxa ) return null;
  const ksaka = aihQoxa
    .split("•")
    .map(ksakaKek => ipaAlGawe(gkAlIpa(ksakaKek.trim()), tikGawe))
    .join(" • ");
  if ( !ksaka ) return null;
  const wopoKsaka = ksaka.charAt(0o0).toUpperCase() + ksaka.slice(0o1);
  return wopoKsaka;
}

export function skakef(ca3aq: string): string {
  const falkefai = skakefani[tikGawe] || skakefani.aih;
  const xaqadiS2bana = falkefai[ca3aq];
  if ( xaqadiS2bana !== undefined && xaqadiS2bana !== "" ) return xaqadiS2bana;
  const tboKsaka = ksan2Ksaka(ca3aq);
  if ( tboKsaka ) return tboKsaka;
  return xaqadiS2bana || ca3aq;
}

export function kunCatlaq( s2banani: string, ca3aq: string, jufu = false ): string {
  const qaksaka = skakef(ca3aq);
  return skakef(s2banani) + " • " + ( jufu ? `<b>${qaksaka}</b>` : qaksaka );
}

// ⟨ ſɭɹ }ʃɹ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⟩
export function kunOxemani( zeKsaka: string, oxemani: string ): string {
  const s2bana = skakef(zeKsaka + "Qoxa");
  const falkefai = tikGawe === "aih" && /^[^ʌ]*(ꞁȷ̀ᴜꞇ|j͑ʃᴜꞇ) ʌ /.test(oxemani)
    ? s2bana.replace(/(.) ʌ \{\}/u, ( kek, koto ) => koto + ( /[ꞇɹɔᴜwɜэⅎ]/.test(koto) ? " j͐ʃ" : " ꞁȷ̀ᴜͷ̗" ) + " ʌ {}") : s2bana;
  return falkefai.replace("{}", () => oxemani);
}

export function paqKsaka(ca3aq: string, hunaq = ca3aq): string {
  if ( skakefani[tikGawe]?.[ca3aq] || ( tikGawe !== "aih" && ksan2Ksaka(ca3aq) ) ) return skakef(ca3aq);
  return skakef(TIPARO[hunaq]?.labelKey ?? ca3aq);
}

export function tsekeAih(): boolean {
  return tikGawe === "aih";
}

function k2reiGaweSe(gawe: string): void {
  tikGawe = gawe;
  document.documentElement.lang = gawe;

  document.body.classList.toggle("cepufal", gawe === "aih");
  document.body.classList.toggle("tapufal", gawe !== "aih");
  document.querySelectorAll("[data-oskakefani]").forEach(kek => {
    const ca3aq = kek.getAttribute("data-oskakefani");
    if ( ca3aq ) {
      const tboS2bana = skakef(ca3aq);
      if ( tboS2bana !== ca3aq ) kek.textContent = tboS2bana;
    }
  });
  document.querySelectorAll("[data-oskakefani-aria]").forEach(kek => {
    const ca3aq = kek.getAttribute("data-oskakefani-aria");
    if ( ca3aq ) {
      const tboS2bana = skakef(ca3aq);
      if ( tboS2bana !== ca3aq ) kek.setAttribute("aria-label", tboS2bana);
    }
  });

  document.querySelectorAll("[data-oskakefani-aria=\"ariaGaweCatsiina\"]").forEach(kek => {
    kek.textContent = kek.id === "butKu1oGawe"
      ? skakef("ariaGaweCatsiina") + " • " + ( GAWEKSAKA[gawe] ?? gawe.toUpperCase() ) : gawe.toUpperCase();
  });
  try { localStorage.setItem("aranis-gawe", gawe); } catch {  }

  try {
    const ruva = new URL(window.location.href);
    if ( gawe === "aih" ) ruva.searchParams.delete("lang");
    else ruva.searchParams.set("lang", gawe);
    window.history.replaceState(null, "", ruva.toString());
  } catch {  }
  if ( gawe !== "aih" ) {
    document.querySelectorAll("a").forEach(k6h6 => {
      const href = ( k6h6 as HTMLAnchorElement ).href;
      if ( !href || href.startsWith("#") ) return;
      try {
        const k6h6Ruva = new URL(decodeURIComponent(href), window.location.href);
        k6h6Ruva.searchParams.set("lang", gawe);
        ( k6h6 as HTMLAnchorElement ).href = k6h6Ruva.toString();
      } catch {  }
    });
  }
  k2reiVacepu();
  window.dispatchEvent(new CustomEvent("gaweVasaka"));
}

function k2reiGawe(gawe: string): Promise<void> {
  if ( skakefani[gawe] ) {
    k2reiGaweSe(gawe);
    return Promise.resolve();
  }
  return vefalGaweK2fe(gawe).then(() => { k2reiGaweSe(gawe); });
}

export function k2reiVacepu(): void {
  if ( tikGawe !== "aih" || typeof vacepu !== "function" ) return;
  try { vacepu("cepufal"); } catch {  }
}

export function cutluGawe(): string {
  return tikGawe;
}

export async function catsaraGawe( gawe: string ): Promise<void> {
  if ( !Hagawe.includes(gawe) ) return;
  await k2reiGawe(gawe);
}

let gaweVula: S2k61o | null = null;

function s2tasCe3eGawe(): void {
  document.querySelectorAll("[data-gawe]").forEach(kek => {
    const gawe = ( kek as HTMLElement ).dataset.gawe || "";
    kek.setAttribute("aria-pressed", String(gawe === tikGawe));
  });
}

function k2reiGaweCatsara( kuba: HTMLElement ): void {
  kuba.querySelectorAll("button[data-gawe]").forEach(kek => kek.remove());
  for ( const gawe of Hagawe ) {
    const catsiina = document.createElement("button");
    catsiina.dataset.gawe = gawe;
    catsiina.textContent = GAWEKSAKA[gawe] ?? gawe.toUpperCase();
    kuba.appendChild(catsiina);
  }
  k2reiVacepu();
}

async function sukf2qiGawe( gawe: string, cal: () => void ): Promise<void> {
  const kant2 = gawe === tikGawe;
  await catsaraGawe(gawe);
  s2tasCe3eGawe();
  k2reiVacepu();
  if ( !kant2 ) cal();
}

function sax0baGaweN2tanuon(): void {
  const vulaKuba = document.getElementById("gaweVula");
  const oxemaniKuba = document.getElementById("gaweOxemani");
  if ( oxemaniKuba ) k2reiGaweCatsara(oxemaniKuba);
  gaweVula = vulaKuba ? kf2S2k61o("gaweVula", s2tasCe3eGawe) : null;
  vulaKuba?.addEventListener("click", ( cal ) => {
    const catsiina = ( cal.target as HTMLElement ).closest("button[data-gawe]") as HTMLElement | null;
    if ( !catsiina ) return;
    const gawe = catsiina.dataset.gawe || "";
    void sukf2qiGawe(gawe, () => gaweVula?.kobe());
  });
}

function b6keweGawe(): string {
  try {
    const s2karanu = new URLSearchParams(window.location.search).get("lang");
    if ( s2karanu && Hagawe.includes(s2karanu) ) return s2karanu;
  } catch {  }
  try {
    const vetlaqita = localStorage.getItem("aranis-gawe");
    if ( vetlaqita && Hagawe.includes(vetlaqita) ) return vetlaqita;
  } catch {  }
  return "aih";
}

async function saxeGawe(): Promise<void> {
  await k2reiGawe(b6keweGawe());
  sax0baGaweN2tanuon();
  document.getElementById("butGawe")?.addEventListener("click", () => gaweVula?.h6w6i());
  document.getElementById("butKu1oGawe")?.addEventListener("click", () => gaweVula?.h6w6i());
  s2tasCe3eGawe();
  window.addEventListener("popstate", () => { void k2reiGawe(b6keweGawe()); });
  window.addEventListener("gaweVasaka", s2tasCe3eGawe);
}

if ( typeof document !== "undefined" ) {
  if ( document.readyState === "loading" ) {
    document.addEventListener("DOMContentLoaded", () => { void saxeGawe(); });
  } else {
    void saxeGawe();
  }
}
