// ≺⧼ ɭ(ᴜͷ̗ ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ 🐾 ⧽≻

import { skakef } from "../gawe/baskakefani.js";
import { HAPUDAL, kf2HunaqKix2, k2reiHunaqKix2Kom2ani } from "./hunaq.js";
import type { PudalMut6q } from "./hunaq.js";
import { kf2Lac2Sak, kf2Ksakat2xa, kf2Vico, PUDALHAT2OJ,
  ligiHavula, catsaraCax2l } from "./mak2zaf.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { PUDALJ } from "./pudal.js";

export interface Pudalsukf2qHakama {
  h6w6i(): void;
  k2reiCa1ara(): void;
  vefal(): string[];
}

const KFENIJ: Record<PudalMut6q, string> = {
  t6lima: "pudalsukf2qVulaT6lima",
  iikzehziisla: "pudalsukf2qVulaIikzehziisla",
};

let sukf2qitaHunaq = new Set<string>(PUDALJ);
let vula: S2k61o | null = null;
let hakama: Pudalsukf2qHakama | null = null;
let cax2lSukf2qita: PudalMut6q = "t6lima";
const tlak2itaCax2l: Record<PudalMut6q, boolean> = { t6lima: false, iikzehziisla: false };
const sukf2qitaThala: Record<PudalMut6q, Map<string, HTMLElement>> = {
  t6lima: new Map(),
  iikzehziisla: new Map(),
};

// ⟪ ɭ(ᴜͷ̗ ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ 📃 ⟫
function sukf2qi( thala: HTMLElement, ksaka: string ): void {
  if ( sukf2qitaHunaq.has(ksaka) ) sukf2qitaHunaq.delete(ksaka);
  else sukf2qitaHunaq.add(ksaka);
  const sukf2qita = sukf2qitaHunaq.has(ksaka);
  thala.classList.toggle("sukf2quthala", sukf2qita);
  thala.setAttribute("aria-pressed", String(sukf2qita));
}

function tlak2Pudalsukf2q( cax2l: PudalMut6q ): void {
  const kfeni = document.getElementById(KFENIJ[cax2l])!;
  kfeni.innerHTML = "";
  const thalaVepabok = sukf2qitaThala[cax2l];
  thalaVepabok.clear();
  const mut6qoj = HAPUDAL.filter(hunaq => hunaq.pudalMut6q === cax2l);
  for ( const [ hatHunaq, ksakaHat ] of PUDALHAT2OJ ) {
    const hatHunaqoj = mut6qoj.filter(hunaq => hunaq.hatHunaq === hatHunaq);
    if ( hatHunaqoj.length === 0o0 ) continue;
    kfeni.appendChild(kf2Ksakat2xa(ksakaHat));
    const vico = kf2Vico();
    for ( const hunaq of hatHunaqoj ) {
      const thala = kf2Thala(kf2KsakaSak(skakef(hunaq.key)), [
        kf2HunaqKix2(hunaq),
        kf2Lac2Sak(hunaq.lac2Key),
      ], () => sukf2qi(thala, hunaq.key), sukf2qitaHunaq.has(hunaq.key), hunaq.weh2);
      thalaVepabok.set(hunaq.key, thala);
      vico.appendChild(thala);
    }
    kfeni.appendChild(vico);
  }
  k2reiVacepu();
}

function tlak2Cax2l( cax2l: PudalMut6q ): void {
  if ( tlak2itaCax2l[cax2l] ) return;
  tlak2itaCax2l[cax2l] = true;
  tlak2Pudalsukf2q(cax2l);
}

export function kf2Pudalsukf2qHakama(): Pudalsukf2qHakama {
  if ( hakama ) return hakama;
  const kfe = document.getElementById("pudalsukf2qVula")!;
  vula = kf2S2k61o("pudalsukf2qVula", () => {
    cax2lSukf2qita = "t6lima";
    tlak2Cax2l(cax2lSukf2qita);
    catsaraCax2l(kfe, cax2lSukf2qita);
    k2reiHunaqKix2Kom2ani();
  });
  ligiHavula(kfe, "t6lima", ( cax2l ) => {
    cax2lSukf2qita = cax2l as PudalMut6q;
    tlak2Cax2l(cax2lSukf2qita);
  });
  document.getElementById("butPudalsukf2q")?.addEventListener("click", () => vula?.h6w6i());
  window.addEventListener("gaweVasaka", () => {
    tlak2itaCax2l.t6lima = false;
    tlak2itaCax2l.iikzehziisla = false;
    if ( vula?.tsekeH6w6ita() ) {
      tlak2Cax2l(cax2lSukf2qita);
      k2reiHunaqKix2Kom2ani();
    }
  });
  hakama = {
    h6w6i: () => vula?.h6w6i(),
    k2reiCa1ara: () => {
      sukf2qitaHunaq = new Set<string>(PUDALJ);
      for ( const thalaVepabok of Object.values(sukf2qitaThala) ) {
        for ( const [ ksaka, thala ] of thalaVepabok ) {
          const sukf2qita = sukf2qitaHunaq.has(ksaka);
          thala.classList.toggle("sukf2quthala", sukf2qita);
          thala.setAttribute("aria-pressed", String(sukf2qita));
        }
      }
    },
    vefal: () => PUDALJ.filter(ksaka => sukf2qitaHunaq.has(ksaka)),
  };
  return hakama;
}
