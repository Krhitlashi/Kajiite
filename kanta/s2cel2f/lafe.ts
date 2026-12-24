// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃᴜ ſȷɔ 📃 ⧽≻

import { ligiHavula } from "./mak2zaf.js";
import {
  kf2M7xſsara, kf2Pudalſsara, kf2Skek2ſsara, kf2PaqHaxeſsara,
} from "./mak2zaf.js";
import { laqaziHunaq, k2reiHunaqKix2Kom2ani } from "./hunaq.js";
import { kf2SoqteHakama } from "./qa3aq.js";
import { kf2S2k61o } from "./vula.js";
import { k2reiVacepu } from "./nesakf6ni.js";

const vop2vula12nanu = document.getElementById("vop2vula12nanu")!;
const ca12naSoqte = document.getElementById("butKu1oHasoqte")!;
const paqVula = document.getElementById("paqVula")!;
const m7xVula = document.getElementById("m7xVula")!;
const pudalVula = document.getElementById("pudalVula")!;
const skek2Vula = document.getElementById("skek2Vula")!;

let cax2lSukf2qita = "paq";
let paqTlak2ita = false;
let m7xTlak2ita = false;
let pudalTlak2ita = false;
let skek2Tlak2ita = false;

function tlak2Cax2l( cax2l: string ): void {
  if ( cax2l === "paq" ) {
    if ( paqTlak2ita ) return;
    paqTlak2ita = true;
    kf2PaqHaxeſsara(paqVula, laqaziHunaq);
  } else if ( cax2l === "m7x" ) {
    if ( m7xTlak2ita ) return;
    m7xTlak2ita = true;
    kf2M7xſsara(m7xVula, undefined, laqaziHunaq);
  } else if ( cax2l === "pudal" ) {
    if ( pudalTlak2ita ) return;
    pudalTlak2ita = true;
    kf2Pudalſsara(pudalVula, undefined, laqaziHunaq);
  } else if ( cax2l === "skek2" ) {
    if ( skek2Tlak2ita ) return;
    skek2Tlak2ita = true;
    kf2Skek2ſsara(skek2Vula, undefined, laqaziHunaq);
  } else {
    return;
  }
  k2reiVacepu();
}

function tlak2Vop2Vula(): void {
  tlak2Cax2l(cax2lSukf2qita);
  k2reiHunaqKix2Kom2ani();
}

const vop2Vula = kf2S2k61o("vop2Vula", tlak2Vop2Vula);
ligiHavula(document.getElementById("vop2Vula")!, "paq", ( cax2l ) => {
  cax2lSukf2qita = cax2l;
  tlak2Cax2l(cax2l);
});
vop2vula12nanu.addEventListener("click", () => vop2Vula.h6w6i());

const soqte = kf2SoqteHakama();
ca12naSoqte.addEventListener("click", () => soqte.h6w6i());

// ⟪ ſ͔ɭᴜ ᶅſɔ 📃 ⟫

window.addEventListener("gaweVasaka", () => {
  paqTlak2ita = false;
  m7xTlak2ita = false;
  pudalTlak2ita = false;
  skek2Tlak2ita = false;
  if ( vop2Vula.tsekeH6w6ita() ) tlak2Vop2Vula();
});
