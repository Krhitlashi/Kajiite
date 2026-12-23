// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃᴜ ſȷɔ 📃 ⧽≻

import { ligiHavula } from "./mak2zaf.js";
import {
  kf2Paqſsara, kf2M7xſsara, kf2Pudalſsara, kf2Skek2ſsara, kf2PaqHaxeſsara,
} from "./mak2zaf.js";
import { laqaziHunaq } from "./hunaq.js";
import { kf2SoqteHakama } from "./qa3aq.js";
import { kf2S2k61o } from "./vula.js";
import { k2reiVacepu } from "./nesakf6ni.js";

const vop2vula12nanu = document.getElementById("vop2vula12nanu")!;
const ca12naSoqte = document.getElementById("butKu1oHasoqte")!;
const paqVula = document.getElementById("paqVula")!;
const m7xVula = document.getElementById("m7xVula")!;
const pudalVula = document.getElementById("pudalVula")!;
const skek2Vula = document.getElementById("skek2Vula")!;

function tlak2Vop2Vula(): void {
  kf2PaqHaxeſsara(paqVula, laqaziHunaq);
  kf2M7xſsara(m7xVula, undefined, laqaziHunaq);
  kf2Pudalſsara(pudalVula, undefined, laqaziHunaq);
  kf2Skek2ſsara(skek2Vula, undefined, laqaziHunaq);
  k2reiVacepu();
}

const vop2Vula = kf2S2k61o("vop2Vula", tlak2Vop2Vula);
ligiHavula(document.getElementById("vop2Vula")!, "paq");
vop2vula12nanu.addEventListener("click", () => vop2Vula.h6w6i());

const soqte = kf2SoqteHakama();
ca12naSoqte.addEventListener("click", () => soqte.h6w6i());

// ⟪ ſ͔ɭᴜ ᶅſɔ 📃 ⟫

window.addEventListener("gaweVasaka", () => {
  if ( vop2Vula.tsekeH6w6ita() ) tlak2Vop2Vula();
});
