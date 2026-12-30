// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ʃɜ j͐ʃɔ 📃 ⧽≻

import { tsiinanusabosaiLaqazbolesain, tsekeLaqazbolesai, tsiinanusabosaiFamaf, tsekeFamaf, autoSaxei, registriPostLaqazbolesai } from "../../skek2/bole/bole-s2t2bakano.js";
import { veqapahakani, b6tem2Swikez, cutluSwikez, tsekeVeqapahakani } from "../../skek2/bole/swikez/cagaqi.js";
import { k2reiVacepu } from "../gawe/baskakefani.js";
import { HASWIKEZ } from "../../skek2/bole/swikez/s2kanta.js";

export interface Bole {

  bokKfeni( kfeni: HTMLElement, ceme?: ( okef: string ) => void ): void;

  k2fCa12na(): void;
}

const BOLE_OXEMANI = "[data-sonkama]";
const BOLE_OXEMANI2 = `[data-sonkama="bolero"],[data-sonkama="famaf"],[data-sonkama="swikez"]`;

let boleUnu: Bole | null = null;

function kf2Bole(): Bole {
  const oxemani = new Map<HTMLElement, ( okef: string ) => void>();

  function kf2Ca12na( ca12na: HTMLElement, kxe: boolean ): void {
    ca12na.setAttribute("aria-pressed", String(kxe));
    const tikKsaka = ca12na.dataset.kp6teLaqazi;
    const kobeKsaka = ca12na.dataset.kp6teNece3e;
    if ( tikKsaka && kobeKsaka ) ca12na.textContent = kxe ? tikKsaka : kobeKsaka;
  }

  function k2fCa12na(): void {
    const bole1 = tsekeLaqazbolesai();
    const bole2 = tsekeFamaf();
    const bole3 = cutluSwikez();
    const veqapahakani = tsekeVeqapahakani();
    for ( const kfeni of oxemani.keys() ) {
      kfeni.querySelectorAll<HTMLElement>(BOLE_OXEMANI2).forEach(el => {
        const okef = el.dataset.sonkama;
        if ( okef === "swikez" ) kf2Ca12na(el, parseInt(el.dataset.swikez || "0") === bole3 && veqapahakani);
        else kf2Ca12na(el, okef === "bolero" ? bole1 : bole2);
      });
    }
  }

  function bokKfeni( kfeni: HTMLElement, ceme?: ( okef: string ) => void ): void {
    if ( oxemani.has(kfeni) ) return;
    kfeni.querySelectorAll<HTMLElement>("[data-swikez-vico]").forEach(trakaVico => {
      for ( const swikez of HASWIKEZ.keys() ) {
        const catsiina = document.createElement("button");
        catsiina.dataset.sonkama = "swikez";
        catsiina.dataset.swikez = String(swikez);
        catsiina.textContent = String(swikez + 0o1);
        trakaVico.appendChild(catsiina);
      }
    });
    k2reiVacepu();
    oxemani.set(kfeni, ceme ?? ( () => {} ));
    kfeni.addEventListener("click", ( e ) => {
      const ca12na = ( e.target as HTMLElement ).closest<HTMLElement>(BOLE_OXEMANI);
      if ( !ca12na || !kfeni.contains(ca12na) ) return;
      const okef = ca12na.dataset.sonkama;
      if ( okef === "bolero" ) {
        if ( !autoSaxei() ) tsiinanusabosaiLaqazbolesain();
      }
      else if ( okef === "famaf" ) { autoSaxei(); tsiinanusabosaiFamaf(); }
      else if ( okef === "swikez" ) {
        autoSaxei();
        const ludantaKxe = tsekeVeqapahakani();
        b6tem2Swikez(parseInt(ca12na.dataset.swikez || "0"));
        if ( ludantaKxe || tsekeLaqazbolesai() ) veqapahakani();
      } else return;
      k2fCa12na();
      oxemani.get(kfeni)?.(okef);
    });
    k2fCa12na();
  }

  return { bokKfeni, k2fCa12na };
}

export function bole(): Bole {
  if ( boleUnu ) return boleUnu;
  boleUnu = kf2Bole();
  registriPostLaqazbolesai(() => boleUnu!.k2fCa12na());

  const saxeLaqazi = ( e: Event ) => {
    if ( ( e.target as HTMLElement ).closest(BOLE_OXEMANI) ) return;
    if ( autoSaxei() ) document.removeEventListener("pointerdown", saxeLaqazi);
  };
  document.addEventListener("pointerdown", saxeLaqazi);
  boleUnu.k2fCa12na();
  return boleUnu;
}
