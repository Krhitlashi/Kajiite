// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠᴜ ſɭɹ ſɭ,ᴜʞ 📃 ⧽≻

import { TIPARO, VepaqSpec, VepaqHunaq } from "../../skek2/hapaq/satalaj/hahunaq.js";
import { FOKS, TLAS } from "../../skek2/w2ta/m7x/vop2.js";
import { skakef, paqKsaka } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";

export function kf2Ksakap2sa( ksaka: string ): HTMLParagraphElement {
  const ksakap2sa = document.createElement("p");
  ksakap2sa.className = "ksakap2sa";
  ksakap2sa.textContent = skakef(ksaka);
  return ksakap2sa;
}

export function kf2PanelThala(ksaka: HTMLElement, hatC2h2: HTMLElement[], catsiinaKu3a?: () => void, sukf2qita?: boolean, weh2?: string): HTMLElement {
  const thala = document.createElement("thala");
  thala.className = "vestaThala";
  if ( weh2 ) thala.style.background = weh2;
  const soq = document.createElement("ciihii");
  soq.append(...hatC2h2);
  thala.append(ksaka, soq);
  if ( sukf2qita !== undefined ) {
    thala.classList.toggle("sukf2qita", sukf2qita);
    thala.setAttribute("aria-pressed", String(sukf2qita));
  }
  if ( catsiinaKu3a ) thala.addEventListener("click", catsiinaKu3a);
  else thala.classList.add("nece3e");
  return thala;
}

export function kf2KsakaSak(ksakaNom: string): HTMLParagraphElement {
  const ksakaSak = document.createElement("p");
  ksakaSak.className = "vn";
  ksakaSak.textContent = ksakaNom;
  return ksakaSak;
}

function kf2Lac2Sak(lac2Catlaq: string): HTMLParagraphElement {
  const lac2 = document.createElement("p");
  lac2.className = "lac2";
  const lac2Vem2 = skakef(lac2Catlaq);
  lac2.textContent = lac2Vem2 === lac2Catlaq ? "" : lac2Vem2;
  return lac2;
}

export function m7xCatlaq(ksaka: string): string {
  return "m7x" + ksaka.charAt(0o0).toUpperCase() + ksaka.slice(0o1);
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

export interface G6zVop2 {
  key: string;
  lac2Key: string;
  hatHunaq: "paga" | "xa3e";
  weh2: string;
}
const HAPUDAL: G6zVop2[] = [
  { key: "pudalLiixkupukai", lac2Key: "pudalS2kantaLiixkupukai", hatHunaq: "paga", weh2: "#e8d8e080" },
  { key: "pudalLiixcaxlefai", lac2Key: "pudalS2kantaLiixcaxlefai", hatHunaq: "paga", weh2: "#d8e8f080" },
  { key: "pudalPleŭrobrakia", lac2Key: "pudalS2kantaPleŭrobrakia", hatHunaq: "paga", weh2: "#d8f0e880" },
  { key: "pudalTq2wa", lac2Key: "pudalS2kantaTq2wa", hatHunaq: "paga", weh2: "#d0e8e880" },
  { key: "pudalTolxu", lac2Key: "pudalS2kantaTolxu", hatHunaq: "paga", weh2: "#c8b09080" },
  { key: "pudalNeĝotemek", lac2Key: "pudalS2kantaNeĝotemek", hatHunaq: "paga", weh2: "#f0f4f680" },
  { key: "pudalBetulo", lac2Key: "pudalS2kantaBetulo", hatHunaq: "xa3e", weh2: "#a0b88880" },
  { key: "pudalLariko", lac2Key: "pudalS2kantaLariko", hatHunaq: "xa3e", weh2: "#c8b85880" },
  { key: "pudalTlexlefhxakai", lac2Key: "pudalS2kantaTlexlefhxakai", hatHunaq: "xa3e", weh2: "#a868c880" },
  { key: "pudalTlexlefp2sai", lac2Key: "pudalS2kantaTlexlefp2sai", hatHunaq: "xa3e", weh2: "#c8b8e880" },
  { key: "pudalXabe", lac2Key: "pudalS2kantaXabe", hatHunaq: "xa3e", weh2: "#78a86880" },
  { key: "pudalAsfaXabe", lac2Key: "pudalS2kantaAsfaXabe", hatHunaq: "xa3e", weh2: "#9858b880" },
  { key: "pudalF2ma", lac2Key: "pudalS2kantaF2ma", hatHunaq: "xa3e", weh2: "#b8b08880" },
  { key: "pudalFe1af", lac2Key: "pudalS2kantaFe1af", hatHunaq: "xa3e", weh2: "#88a85880" },
  { key: "pudalC6x", lac2Key: "pudalS2kantaC6x", hatHunaq: "xa3e", weh2: "#68884880" },
  { key: "pudalCetkuo", lac2Key: "pudalS2kantaCetkuo", hatHunaq: "xa3e", weh2: "#78986880" },
  { key: "pudalCakeo", lac2Key: "pudalS2kantaCakeo", hatHunaq: "xa3e", weh2: "#68885880" },
];

export function kf2Paqſsara(
  paqſsara: HTMLElement, vepaqPudal: VepaqSpec[],
  ku3aCatahaq: ( hunaq: VepaqSpec, tiparo: VepaqHunaq ) => void,
): void {
  paqſsara.innerHTML = "";
  for ( const hunaq of vepaqPudal ) {
    const tiparo = TIPARO[hunaq.type] || TIPARO.kap2;
    const thala = kf2PanelThala(kf2KsakaSak(skakef(tiparo.labelKey)), [
      kf2KsakaSak(paqKsaka(hunaq.name, hunaq.type)),
    ], () => ku3aCatahaq(hunaq, tiparo), undefined, tiparo.chip);
    paqſsara.appendChild(thala);
  }
}

export function kf2M7xſsara(
  m7xſsara: HTMLElement, laqaziThala?: ( ksakaCatlaq: string ) => void,
): void {
  m7xſsara.innerHTML = "";
  for ( const hunaq of [ ...FOKS, ...TLAS ] ) {
    const ksakaCatlaq = m7xCatlaq(hunaq.key);
    const thala = kf2PanelThala(kf2KsakaSak(skakef(ksakaCatlaq)), [
      kf2Lac2Sak(ksakaCatlaq + "Lac2"),
    ], laqaziThala ? () => laqaziThala(ksakaCatlaq) : undefined);
    m7xſsara.appendChild(thala);
  }
}

export function kf2Pudalſsara(
  pudalſsara: HTMLElement, laqaziThala?: ( hunaq: G6zVop2 ) => void,
): void {
  pudalſsara.innerHTML = "";
  for ( const hunaq of HAPUDAL ) {
    const thala = kf2PanelThala(kf2KsakaSak(skakef(hunaq.hatHunaq === "paga" ? "hatePaga" : "hateXa3e")), [
      kf2KsakaSak(skakef(hunaq.key)),
      kf2Lac2Sak(hunaq.lac2Key),
    ], laqaziThala ? () => laqaziThala(hunaq) : undefined, undefined, hunaq.weh2);
    pudalſsara.appendChild(thala);
  }
}

export const HAPAQHAXE = [ "kap2", "geqqa", "kasafeo", "ka5asexazxipo", "kawuk2", "qaman2", ];

export function kf2PaqHaxeſsara( ca1ara: HTMLElement ): void {
  ca1ara.innerHTML = "";
  for ( const hunaq of HAPAQHAXE ) {
    const tiparo = TIPARO[hunaq];
    if ( !tiparo ) continue;
    ca1ara.appendChild(kf2PanelThala(kf2KsakaSak(skakef(tiparo.labelKey)), [
      kf2Lac2Sak(tiparo.lac2Key),
    ], undefined, undefined, tiparo.chip));
  }
}

export interface VulaZegeniHasukf2qani {
  vop212nanu: HTMLElement;
  vop2: HTMLElement;
  paqſsara: HTMLElement;
  m7xſsara: HTMLElement;
  pudalſsara: HTMLElement;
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
    vop212nanu, vop2, paqſsara, m7xſsara, pudalſsara,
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

  function tlak2Vop2() {
    tlak2Paqſsara();
    tlak2M7xſsara();
    tlak2Pudalſsara();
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
  function laqaziSpecianThala(hunaq: G6zVop2) {
    laqaziNeEnireblanThala(
      skakef(hunaq.key),
      skakef(hunaq.hatHunaq === "paga" ? "hatePaga" : "hateXa3e"),
      hunaq.weh2,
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
