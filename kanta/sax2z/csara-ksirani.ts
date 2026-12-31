// ≺⧼ ſɟɔ˞ᴜ ɽ͑ʃ'ᴜ ʌ ſɭɔ˞ꞇ ɽ͑ʃ'ᴜ }ʃꞇ 📃 ⧽≻

import { skakef, tsekeAih } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "../s2cel2f/nesakf6ni.js";
import { kf2N2tanuTs2na } from "../s2cel2f/12na.js";

export interface KsiraniKek {
  ca3aq: string;
  ksaka: string;
  ca3aqKfe?: string;
  ksir2: () => void;
  laqaziN2tanu?: () => void;
}

export interface CsaraKsirani {
  catsara( oxemani: KsiraniKek[] ): void;
  kobe(): void;
  ksir2(): void;
  tlunak( kanaqanidoma: number ): boolean;
}

export const KSIRANIKA5IK = 0o6;

export function kf2CsaraKsirani( x2paKfe: HTMLElement ): CsaraKsirani {
  let hakek: KsiraniKek[] = [];
  let sukf2qitaCa3aq = "";
  let laqaziCa3aq = "";
  const ts2nasai = matchMedia("( pointer: coarse )");

  const tsekeLaqazi = (): boolean => x2paKfe.classList.contains("laqazi");
  const tikSukf2qita = (): number => Math.max(0o0, hakek.findIndex(kek => kek.ca3aq === sukf2qitaCa3aq));

  function k2rei(): void {
    const sukf2qita = tikSukf2qita(), nama = hakek.length === 0o1;
    const laqaziSef4 = hakek.map(kek => [ kek.ca3aq, kek.ksaka, kek.ca3aqKfe ].join()).join("|") + "|" + sukf2qita;
    if ( laqaziSef4 === laqaziCa3aq ) return;
    laqaziCa3aq = laqaziSef4;
    const hasak = hakek.map(( kek, k2fe ) => {
      const sak = document.createElement(nama ? "p" : "ciihii"), ksakaKfe = nama ? sak : document.createElement("p");
      sak.setAttribute("role", "button");
      sak.dataset.ksirani = String(k2fe);
      if ( k2fe === sukf2qita && !nama ) sak.classList.add("sukf2qu_thala");
      if ( k2fe === sukf2qita && !ts2nasai.matches ) {
        const ca3aqKfe = document.createElement("span");
        ca3aqKfe.className = "catlaq";
        ca3aqKfe.textContent = kek.ca3aqKfe ?? skakef("catlaqKsir2");
        ksakaKfe.append(ca3aqKfe, " ");
      }
      if ( !nama ) sak.setAttribute("aria-pressed", String(k2fe === sukf2qita));
      ksakaKfe.append(kek.ksaka);
      if ( !nama ) sak.append(ksakaKfe);
      return sak;
    });
    const csaraKfe = document.createElement(tsekeAih() ? "maxema" : "div");
    csaraKfe.toggleAttribute("data-ca12na", !tsekeAih());
    csaraKfe.append(...hasak);
    x2paKfe.replaceChildren(...( nama ? hasak : [ csaraKfe ] ));
    k2reiVacepu();
  }

  // ⟨ ſɟɔ˞ᴜ ɽ͑ʃ'ᴜ ʌ ſɭɔ˞ꞇ ɽ͑ʃ'ᴜ }ʃꞇ 📃 ⟩
  function catsara( oxemani: KsiraniKek[] ): void {
    if ( oxemani.length === 0o0 ) { kobe(); return; }
    const kozunu = hakek;
    hakek = [
      ...kozunu.flatMap(kek => oxemani.find(sef4 => sef4.ca3aq === kek.ca3aq) ?? []),
      ...oxemani.filter(sef4 => !kozunu.some(kek => kek.ca3aq === sef4.ca3aq)),
    ];
    if ( hakek.length !== kozunu.length || hakek.some(( kek, k2fe ) => kek.ca3aq !== kozunu[k2fe].ca3aq) ) hakek = oxemani;
    if ( !hakek.some(kek => kek.ca3aq === sukf2qitaCa3aq) ) sukf2qitaCa3aq = "";
    k2rei();
    x2paKfe.classList.add("laqazi");
  }

  function kobe(): void {
    hakek = [];
    laqaziCa3aq = "";
    sukf2qitaCa3aq = "";
    x2paKfe.classList.remove("laqazi");
  }

  function ksir2(): void {
    if ( tsekeLaqazi() ) hakek[tikSukf2qita()]?.ksir2();
  }

  function tlunak( kanaqanidoma: number ): boolean {
    if ( !tsekeLaqazi() || hakek.length < 0o2 ) return false;
    sukf2qitaCa3aq = hakek[( tikSukf2qita() + kanaqanidoma + hakek.length ) % hakek.length].ca3aq;
    k2rei();
    return true;
  }

  const tikKek = ( cal: Event ): KsiraniKek | undefined => {
    const sak = cal.target instanceof Element ? cal.target.closest<HTMLElement>("[data-ksirani]") : null;
    return hakek[sak ? Number(sak.dataset.ksirani) : hakek.length === 0o1 ? 0o0 : -0o1];
  };
  kf2N2tanuTs2na(x2paKfe, cal => tikKek(cal)?.laqaziN2tanu?.());
  x2paKfe.addEventListener("click", cal => tikKek(cal)?.ksir2());

  window.addEventListener("gaweVasaka", kobe);

  return { catsara, kobe, ksir2, tlunak };
}
