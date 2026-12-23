// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠᴜ ſɭɹ ſɭ,ᴜʞ 📃 ⧽≻

import { TIPARO, VepaqSpec, VepaqHunaq } from "../../skek2/hapaq/satalaj/hahunaq.js";
import { skakef, paqKsaka } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import {
  HAPAQHAXE, HAPUDAL, m7xCatlaq, kf2HunaqKix2,
  vefalHunaqPaq, vefalHunaqM7x, vefalHunaqPudal, vefalHunaqSkek2,
} from "./hunaq.js";
import type { G6zVop2, Hunaq } from "./hunaq.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";

export { HAPAQHAXE, HAPUDAL, m7xCatlaq } from "./hunaq.js";
export type { G6zVop2, Hunaq } from "./hunaq.js";

export function kf2Ksakap2sa( ksaka: string ): HTMLParagraphElement {
  const ksakap2sa = document.createElement("p");
  ksakap2sa.className = "ksakap2sa";
  ksakap2sa.textContent = skakef(ksaka);
  return ksakap2sa;
}

function kf2Lac2Sak(lac2Catlaq: string): HTMLParagraphElement {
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
}

export function ligiHavula( kfeni: HTMLElement, saxeaCax2l: string ): void {
  kfeni.querySelectorAll("button[data-cax2l]").forEach(vet6lima => {
    const cax2l = ( vet6lima as HTMLElement ).dataset.cax2l || saxeaCax2l;
    vet6lima.addEventListener("click", () => catsaraCax2l(kfeni, cax2l));
  });
  catsaraCax2l(kfeni, saxeaCax2l);
}

export function kf2Paqſsara(
  paqſsara: HTMLElement, vepaqPudal: VepaqSpec[],
  ku3aCatahaq: ( hunaq: VepaqSpec, tiparo: VepaqHunaq ) => void,
): void {
  paqſsara.innerHTML = "";
  for ( const hunaq of vepaqPudal ) {
    const tiparo = TIPARO[hunaq.type] || TIPARO.kap2;
    const thala = kf2Thala(kf2KsakaSak(skakef(tiparo.labelKey)), [
      kf2KsakaSak(paqKsaka(hunaq.name, hunaq.type)),
    ], () => ku3aCatahaq(hunaq, tiparo), undefined, tiparo.chip);
    paqſsara.appendChild(thala);
  }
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

export function kf2Pudalſsara(
  pudalſsara: HTMLElement, laqaziThala?: ( hunaq: G6zVop2 ) => void,
  ku3aThala?: ( hunaq: Hunaq ) => void,
): void {
  pudalſsara.innerHTML = "";
  for ( const hunaq of vefalHunaqPudal() ) {
    const thala = kf2Thala(kf2KsakaSak(skakef(hunaq.hatHunaq === "paga" ? "hatePaga" : "hateXa3e")), [
      kf2HunaqKix2(hunaq),
      kf2KsakaSak(skakef(hunaq.key)),
      kf2Lac2Sak(hunaq.lac2Key),
    ], () => {
      laqaziThala?.(hunaq);
      ku3aThala?.(hunaq);
    }, undefined, hunaq.weh2);
    pudalſsara.appendChild(thala);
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
  vepaqPudal: VepaqSpec[];
  vefalSupknu: () => "h2se" | "kata" | "c2h2";
  tlak2Supknu: () => void;
  hakama: { enabled: boolean; target: { set( pukazSefini: number, pukazHal6da: number, pukazL6da: number ): void }; update(): void };
  catahaq: { position: { set( pukazSefini: number, pukazHal6da: number, pukazL6da: number ): void } };
  tlak2Qox2n2k: () => void;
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
    vepaqPudal, vefalSupknu, tlak2Supknu, hakama, catahaq,
    tlak2Qox2n2k, ve3aqFal1iq, ku3aPaq,
  } = hasukf2qani;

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

  ligiHavula(vop2, "paq");
  window.addEventListener("gaweVasaka", () => {
    if ( vop2.classList.contains("laqazi") ) tlak2Vop2();
  });

  function tlak2Paqſsara() {
    kf2Paqſsara(paqſsara, vepaqPudal, ku3aCatahaqPaqn);
  }

  function tlak2M7xſsara() {
    kf2M7xſsara(m7xſsara, laqaziM7xThala);
  }

  function tlak2Pudalſsara() {
    kf2Pudalſsara(pudalſsara, laqaziSpecianThala);
  }

  function tlak2Skek2ſsara() {
    kf2Skek2ſsara(skek2ſsara, laqaziSkek2Thala);
  }

  function tlak2Vop2() {
    tlak2Paqſsara();
    tlak2M7xſsara();
    tlak2Pudalſsara();
    tlak2Skek2ſsara();
    k2reiVacepu();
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

  function ku3aCatahaqPaqn(hunaq: VepaqSpec, tiparo: VepaqHunaq) {
    vop2S2k61o.kobe();
    const supknu = vefalSupknu();
    if ( supknu === "c2h2" ) return;
    if ( supknu === "kata" ) tlak2Supknu();
    hakama.enabled = true;
    const hunaqHal6da = hunaq.h0 || 0o0;
    hakama.target.set(hunaq.x, hunaqHal6da + 0o14, hunaq.z);
    catahaq.position.set(hunaq.x, hunaqHal6da + 0o20, hunaq.z + 0o14);
    hakama.update();
    laqaziThala(hunaq, tiparo);
    tlak2Qox2n2k();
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
