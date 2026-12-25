// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠᴜ ſɭɹ ſɭ,ᴜʞ 📃 ⧽≻

import { VepaqSpec, VepaqHunaq } from "../../skek2/hapaq/satalaj/hahunaq.js";
import { skakef, paqKsaka } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import {
  HAPUDAL, m7xCatlaq, kf2HunaqKix2, k2reiHunaqKix2Kom2ani,
  vefalHunaqPaq, vefalHunaqM7x, vefalHunaqPudal, vefalHunaqSkek2,
} from "./hunaq.js";
import type { G6zVop2, Hunaq, HunaqHat, PudalMut6q } from "./hunaq.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";
import { tsekePudal } from "./pudal.js";
import { vefalAktivanId } from "./nala.js";

export { HAPAQHAXE, HAPUDAL, m7xCatlaq } from "./hunaq.js";
export type { G6zVop2, Hunaq } from "./hunaq.js";

function kf2Sak( cax2l: string, ksaka: string ): HTMLParagraphElement {
  const sak = document.createElement("p");
  sak.className = cax2l;
  sak.textContent = skakef(ksaka);
  return sak;
}

export function kf2Ksakap2sa( ksaka: string ): HTMLParagraphElement {
  return kf2Sak("ksakap2sa", ksaka);
}

export function kf2Ksakat2xa( ksaka: string ): HTMLParagraphElement {
  return kf2Sak("ksakat2xa", ksaka);
}

export function kf2Vico(): HTMLElement {
  const vico = document.createElement("maxema");
  vico.className = "sukf2qhate";
  return vico;
}

export function kf2Lac2Sak(lac2Catlaq: string): HTMLParagraphElement {
  const lac2 = document.createElement("p");
  lac2.className = "lac2";
  const lac2Vem2 = skakef(lac2Catlaq);
  lac2.textContent = lac2Vem2 === lac2Catlaq ? "" : lac2Vem2;
  return lac2;
}

export function catsaraCax2l( kfeni: HTMLElement, cax2l: string ): void {
  kfeni.querySelectorAll("button[data-cax2l]").forEach(vet6lima => {
    vet6lima.setAttribute("aria-pressed", String(( vet6lima as HTMLElement ).dataset.cax2l === cax2l));
  });
  kfeni.querySelectorAll("[data-qaroxema]").forEach(qaroxemaSak => {
    const qaroxema = qaroxemaSak as HTMLElement;
    qaroxema.style.display = qaroxema.dataset.qaroxema === cax2l ? "" : "none";
  });
  k2reiHunaqKix2Kom2ani();
}

export function ligiHavula( kfeni: HTMLElement, saxeaCax2l: string, tlak2Cax2l?: ( cax2l: string ) => void ): void {
  kfeni.querySelectorAll("button[data-cax2l]").forEach(vet6lima => {
    const cax2l = ( vet6lima as HTMLElement ).dataset.cax2l || saxeaCax2l;
    vet6lima.addEventListener("click", () => {
      catsaraCax2l(kfeni, cax2l);
      tlak2Cax2l?.(cax2l);
    });
  });
  catsaraCax2l(kfeni, saxeaCax2l);
}

export function kf2M7xſsara(
  m7xſsara: HTMLElement, laqaziThala?: ( ksakaCatlaq: string ) => void,
  ku3aThala?: ( hunaq: Hunaq ) => void,
): void {
  m7xſsara.innerHTML = "";
  for ( const hunaq of vefalHunaqM7x() ) {
    const thala = kf2Thala(kf2KsakaSak(skakef(hunaq.key)), [
      kf2HunaqKix2(hunaq),
      kf2Lac2Sak(hunaq.lac2Key),
    ], () => {
      laqaziThala?.(hunaq.key);
      ku3aThala?.(hunaq);
    });
    m7xſsara.appendChild(thala);
  }
}

export const PUDALHAT2OJ: [ HunaqHat, string ][] = [
  [ "paga", "hatePaga" ],
  [ "xa3e", "hateXa3e" ],
];

const PUDALMUT6QOJ: [ PudalMut6q, string ][] = [
  [ "t6lima", "hateT6lima" ],
  [ "iikzehziisla", "hateIikzehziisla" ],
];

export function kf2Pudalſsara(
  pudalſsara: HTMLElement, laqaziThala?: ( hunaq: G6zVop2 ) => void,
  ku3aThala?: ( hunaq: Hunaq ) => void,
  pudalHate?: ( ksaka: string ) => boolean,
): void {
  pudalſsara.innerHTML = "";
  for ( const [ pudalMut6q, ksakaMut6q ] of PUDALMUT6QOJ ) {
    const mut6qoj = vefalHunaqPudal().filter(hunaq => hunaq.pudalMut6q === pudalMut6q
      && ( !pudalHate || pudalHate(hunaq.key) ));
    if ( mut6qoj.length === 0o0 ) continue;
    pudalſsara.appendChild(kf2Ksakap2sa(ksakaMut6q));
    for ( const [ hatHunaq, ksakaHat ] of PUDALHAT2OJ ) {
      const hatHunaqoj = mut6qoj.filter(hunaq => hunaq.hatHunaq === hatHunaq);
      if ( hatHunaqoj.length === 0o0 ) continue;
      pudalſsara.appendChild(kf2Ksakat2xa(ksakaHat));
      const vico = kf2Vico();
      for ( const hunaq of hatHunaqoj ) {
        const thala = kf2Thala(kf2KsakaSak(skakef(hunaq.key)), [
          kf2HunaqKix2(hunaq),
          kf2Lac2Sak(hunaq.lac2Key),
        ], () => {
          laqaziThala?.(hunaq);
          ku3aThala?.(hunaq);
        }, undefined, hunaq.weh2);
        vico.appendChild(thala);
      }
      pudalſsara.appendChild(vico);
    }
  }
}

export function kf2Skek2ſsara(
  skek2ſsara: HTMLElement, laqaziThala?: ( hunaq: Hunaq ) => void,
  ku3aThala?: ( hunaq: Hunaq ) => void,
): void {
  skek2ſsara.innerHTML = "";
  for ( const hunaq of vefalHunaqSkek2() ) {
    const thala = kf2Thala(kf2KsakaSak(skakef(hunaq.key)), [
      kf2HunaqKix2(hunaq),
      kf2Lac2Sak(hunaq.lac2Key),
    ], () => {
      laqaziThala?.(hunaq);
      ku3aThala?.(hunaq);
    }, undefined, hunaq.weh2);
    skek2ſsara.appendChild(thala);
  }
}

export function kf2PaqHaxeſsara(
  ca1ara: HTMLElement, ku3aThala?: ( hunaq: Hunaq ) => void,
): void {
  ca1ara.innerHTML = "";
  for ( const hunaq of vefalHunaqPaq() ) {
    const thala = kf2Thala(kf2KsakaSak(skakef(hunaq.key)), [
      kf2HunaqKix2(hunaq),
      kf2Lac2Sak(hunaq.lac2Key),
    ], ku3aThala ? () => ku3aThala(hunaq) : undefined, undefined, hunaq.weh2);
    ca1ara.appendChild(thala);
  }
}

export interface VulaZegeniHasukf2qani {
  vop212nanu: HTMLElement;
  vop2: HTMLElement;
  paqſsara: HTMLElement;
  m7xſsara: HTMLElement;
  pudalſsara: HTMLElement;
  skek2ſsara: HTMLElement;
  thalaKfe: HTMLElement;
  thalaKsaka: HTMLElement;
  thalaEtikedo: HTMLElement;
  thalaHavop2kekai: HTMLElement;
  thalaLac2: HTMLElement;
  thalaKu3a: HTMLElement;
  laqaziHunaq: ( hunaq: Hunaq ) => void;
  ve3aqFal1iq: ( hunaq: VepaqSpec | null ) => void;
  ku3aPaq: ( hunaq: VepaqSpec ) => void;
}

export interface VulaZegeni {
  kobeVop2(): void;
  laqaziThala( hunaq: VepaqSpec, tiparo: VepaqHunaq ): void;
  kobesaiThala(): void;
}

export function kf2VulaZegeni( hasukf2qani: VulaZegeniHasukf2qani ): VulaZegeni {
  const {
    vop212nanu, vop2, paqſsara, m7xſsara, pudalſsara, skek2ſsara,
    thalaKfe, thalaKsaka, thalaEtikedo, thalaHavop2kekai, thalaLac2, thalaKu3a,
    laqaziHunaq, ve3aqFal1iq, ku3aPaq,
  } = hasukf2qani;

  let cax2lSukf2qita = "paq";
  let paqTlak2ita = false;
  let m7xTlak2ita = false;
  let pudalTlak2ita = false;
  let skek2Tlak2ita = false;
  let pudalNalaCa3aq = "";

  const vop2S2k61o: S2k61o = kf2S2k61o("vop2", tlak2Vop2, tlak2Vop212nanu);

  function tlak2Vop212nanu() {
    vop212nanu.setAttribute("aria-pressed", String(vop2S2k61o.tsekeH6w6ita()));
  }
  function tsiinanusabosaiVop2() {
    if ( vop2S2k61o.tsekeH6w6ita() ) { vop2S2k61o.kobe(); return; }
    vop2S2k61o.h6w6i();
  }
  function kobeVop2() {
    vop2S2k61o.kobe();
  }
  vop212nanu.addEventListener("click", tsiinanusabosaiVop2);

  ligiHavula(vop2, "paq", ( cax2l ) => {
    cax2lSukf2qita = cax2l;
    tlak2Cax2l(cax2l);
  });
  window.addEventListener("gaweVasaka", () => {
    paqTlak2ita = false;
    m7xTlak2ita = false;
    pudalTlak2ita = false;
    skek2Tlak2ita = false;
    if ( vop2.classList.contains("laqazi") ) tlak2Vop2();
  });

  function tlak2Cax2l( cax2l: string ) {
    if ( cax2l === "paq" ) {
      if ( paqTlak2ita ) return;
      paqTlak2ita = true;
      kf2PaqHaxeſsara(paqſsara, laqaziHunaq);
    } else if ( cax2l === "m7x" ) {
      if ( m7xTlak2ita ) return;
      m7xTlak2ita = true;
      kf2M7xſsara(m7xſsara, laqaziM7xThala);
    } else if ( cax2l === "pudal" ) {
      const nalaCa3aq = vefalAktivanId();
      if ( pudalTlak2ita && nalaCa3aq === pudalNalaCa3aq ) return;
      pudalTlak2ita = true;
      pudalNalaCa3aq = nalaCa3aq;
      kf2Pudalſsara(pudalſsara, laqaziSpecianThala, undefined, tsekePudal);
    } else if ( cax2l === "skek2" ) {
      if ( skek2Tlak2ita ) return;
      skek2Tlak2ita = true;
      kf2Skek2ſsara(skek2ſsara, laqaziSkek2Thala);
    } else {
      return;
    }
    k2reiVacepu();
  }

  function tlak2Vop2() {
    tlak2Cax2l(cax2lSukf2qita);
    k2reiHunaqKix2Kom2ani();
  }

  function laqaziNeEnireblanThala(ksaka: string, chipo: string, weh2: string, flavorCatlaq: string) {
    ve3aqFal1iq(null);
    thalaKsaka.textContent = ksaka;
    thalaEtikedo.textContent = chipo;
    thalaEtikedo.style.background = "";
    thalaKsaka.style.background = weh2;
    thalaKfe.style.background = "";
    thalaHavop2kekai.innerHTML = "";
    const flavor = skakef(flavorCatlaq);
    thalaLac2.textContent = flavor === flavorCatlaq ? "" : flavor;
    thalaKu3a.style.display = "none";
    thalaKfe.classList.add("laqazi");
    k2reiVacepu();
  }
  function laqaziM7xThala(ksakaCatlaq: string) {
    laqaziNeEnireblanThala(skakef(ksakaCatlaq), skakef("m7x"), "#78c8a880", ksakaCatlaq + "Lac2");
  }
  function laqaziSkek2Thala(hunaq: Hunaq) {
    laqaziNeEnireblanThala(
      skakef(hunaq.key),
      skakef("hateSkek2"),
      hunaq.weh2 ?? "",
      hunaq.lac2Key
  );
  }

  function laqaziSpecianThala(hunaq: G6zVop2) {
    laqaziNeEnireblanThala(
      skakef(hunaq.key),
      skakef(hunaq.hatHunaq === "paga" ? "hatePaga" : "hateXa3e"),
      hunaq.weh2 ?? "",
      hunaq.lac2Key
  );
  }

  function laqaziThala(hunaq: VepaqSpec, tiparo: VepaqHunaq) {
    ve3aqFal1iq(hunaq);
    thalaKu3a.style.display = "";
    thalaKsaka.textContent = paqKsaka(hunaq.name, hunaq.type);
    const tiparoKsaka = skakef(tiparo.labelKey);
    thalaEtikedo.textContent = tiparoKsaka;
    thalaEtikedo.style.background = "";
    thalaKsaka.style.background = tiparo.chip;
    thalaKfe.style.background = "";
    thalaHavop2kekai.innerHTML = `<b>${skakef("thalaTanek")}</b> ${hunaq.havem2} · <b>${skakef("thalaT6hk2")}</b> ${hunaq.psaz ? skakef("thalaK2x2") + " (" + hunaq.psaz + ")" : skakef("thalaCeh2")}<br><b>${skakef("thalaVepaqHunaq")}</b> ${tiparoKsaka} · <b>${skakef("thalaRaqa")}</b> X${Math.round(hunaq.x)} Z${Math.round(hunaq.z)}`;
    thalaLac2.textContent = skakef(tiparo.lac2Key);
    thalaKfe.classList.add("laqazi");
    thalaKu3a.onclick = () => ku3aPaq(hunaq);
    k2reiVacepu();
  }
  function kobesaiThala() {
    ve3aqFal1iq(null);
    thalaKsaka.style.background = "";
    thalaKfe.classList.remove("laqazi");
  }

  return { kobeVop2, laqaziThala, kobesaiThala };
}
