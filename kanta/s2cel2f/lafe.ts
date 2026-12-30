// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃᴜ ſȷɔ 📃 ⧽≻

import { ligiHavula, kf2M7xſsara, kf2Pudalſsara, kf2Skek2ſsara, kf2PaqHaxeſsara } from "./mak2zaf.js";
import { laqaziHunaq, k2reiHunaqKix2Kom2ani } from "./hunaq.js";
import { kf2SoqteHakama } from "./qa3aq.js";
import { kf2S2k61o } from "./vula.js";
import { k2reiVacepu } from "./nesakf6ni.js";

const HAKF2CAX2L: Record<string, ( kfeni: HTMLElement ) => void> = {
  paq: kfeni => kf2PaqHaxeſsara(kfeni, laqaziHunaq),
  m7x: kfeni => kf2M7xſsara(kfeni, laqaziHunaq),
  pudal: kfeni => kf2Pudalſsara(kfeni, laqaziHunaq, tikPudalHate),
  skek2: kfeni => kf2Skek2ſsara(kfeni, laqaziHunaq),
};
const tlak2ita = new Set<string>();
let tikPudalHate: ( ( ksaka: string ) => boolean ) | undefined;
let cax2lSukf2qita = "paq";

function tlak2Cax2l( cax2l: string ): void {
  if ( !HAKF2CAX2L[cax2l] || tlak2ita.has(cax2l) ) return;
  tlak2ita.add(cax2l);
  HAKF2CAX2L[cax2l](document.getElementById(cax2l + "ſsara")!);
  k2reiVacepu();
}

function tlak2Vop2(): void {
  tlak2Cax2l(cax2lSukf2qita);
  k2reiHunaqKix2Kom2ani();
}

export function k2reiPudalHate( pudalHate: ( ksaka: string ) => boolean ): void {
  tikPudalHate = pudalHate;
  tlak2ita.delete("pudal");
}

export const vop2 = kf2S2k61o("vop2", tlak2Vop2);
ligiHavula(document.getElementById("vop2")!, "paq", ( cax2l ) => {
  cax2lSukf2qita = cax2l;
  tlak2Cax2l(cax2l);
});

export const soqte = kf2SoqteHakama();

// ⟪ ſ͔ɭᴜ ᶅſɔ 📃 ⟫

window.addEventListener("gaweVasaka", () => {
  tlak2ita.clear();
  if ( vop2.tsekeH6w6ita() ) tlak2Vop2();
});
