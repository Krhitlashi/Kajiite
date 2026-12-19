// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠᴜ ſɭɹ ſɭ,ᴜʞ 📃 ⧽≻

import { TIPARO, VepaqSpec, VepaqHunaq } from "../../skek2/hapaq/satalaj/hahunaq.js";
import { FOKS, TLAS } from "../../skek2/w2ta/m7x/vop2.js";
import { skakef, paqKsaka } from "../gawe/baskakefani.js";
import { k2reiVacepu } from "./nesakf6ni.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";

export function kf2Ksakap2sa( ksaka: string ): HTMLParagraphElement {
  const hate2 = document.createElement("p");
  hate2.className = "ksakap2sa";
  hate2.textContent = skakef(ksaka);
  return hate2;
}

export function kf2PanelThala(enhavo: HTMLElement[], klako?: () => void, sukf2qita?: boolean): HTMLElement {
  const card = document.createElement("ciihii");
  card.className = "vestaKardo";
  card.append(...enhavo);
  if ( sukf2qita !== undefined ) {
    card.classList.toggle("sukf2qita", sukf2qita);
    card.setAttribute("aria-pressed", String(sukf2qita));
  }
  if ( klako ) card.addEventListener("click", klako);
  else card.classList.add("neAktiva");
  return card;
}

export function kf2KsakaSak(ksakaNom: string): HTMLParagraphElement {
  const ksakaSak = document.createElement("p");
  ksakaSak.className = "vn";
  ksakaSak.textContent = ksakaNom;
  return ksakaSak;
}

function kf2S2tas(weh2: string, ksaka: string): HTMLSpanElement {
  const kek = document.createElement("span");
  kek.className = "kek";
  kek.style.background = weh2;
  kek.textContent = ksaka;
  return kek;
}

function kf2Lac2Sak(flavorCatlaq: string): HTMLParagraphElement {
  const gusto = document.createElement("p");
  gusto.className = "gusto";
  const flavor = skakef(flavorCatlaq);
  gusto.textContent = flavor === flavorCatlaq ? "" : flavor;
  return gusto;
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

export interface SpeciaVop2 {
  key: string;
  flavorKey: string;
  hate2: "paga" | "xa3e";
  weh2: string;
}
const HAPUDAL: SpeciaVop2[] = [
  { key: "pudalLiixkupukai", flavorKey: "pudalPriskriboLiixkupukai", hate2: "paga", weh2: "#e8d8e080" },
  { key: "pudalLiixcaxlefai", flavorKey: "pudalPriskriboLiixcaxlefai", hate2: "paga", weh2: "#d8e8f080" },
  { key: "pudalPleŭrobrakia", flavorKey: "pudalPriskriboPleŭrobrakia", hate2: "paga", weh2: "#d8f0e880" },
  { key: "pudalTq2wa", flavorKey: "pudalPriskriboTq2wa", hate2: "paga", weh2: "#d0e8e880" },
  { key: "pudalTolxu", flavorKey: "pudalPriskriboTolxu", hate2: "paga", weh2: "#c8b09080" },
  { key: "pudalNeĝotemek", flavorKey: "pudalPriskriboNeĝotemek", hate2: "paga", weh2: "#f0f4f680" },
  { key: "pudalBetulo", flavorKey: "pudalPriskriboBetulo", hate2: "xa3e", weh2: "#a0b88880" },
  { key: "pudalLariko", flavorKey: "pudalPriskriboLariko", hate2: "xa3e", weh2: "#c8b85880" },
  { key: "pudalTlexlefhxakai", flavorKey: "pudalPriskriboTlexlefhxakai", hate2: "xa3e", weh2: "#a868c880" },
  { key: "pudalTlexlefp2sai", flavorKey: "pudalPriskriboTlexlefp2sai", hate2: "xa3e", weh2: "#c8b8e880" },
  { key: "pudalXabe", flavorKey: "pudalPriskriboXabe", hate2: "xa3e", weh2: "#78a86880" },
  { key: "pudalAsfaXabe", flavorKey: "pudalPriskriboAsfaXabe", hate2: "xa3e", weh2: "#9858b880" },
  { key: "pudalF2ma", flavorKey: "pudalPriskriboF2ma", hate2: "xa3e", weh2: "#b8b08880" },
  { key: "pudalFe1af", flavorKey: "pudalPriskriboFe1af", hate2: "xa3e", weh2: "#88a85880" },
  { key: "pudalC6x", flavorKey: "pudalPriskriboC6x", hate2: "xa3e", weh2: "#68884880" },
  { key: "pudalCetkuo", flavorKey: "pudalPriskriboCetkuo", hate2: "xa3e", weh2: "#78986880" },
  { key: "pudalCakeo", flavorKey: "pudalPriskriboCakeo", hate2: "xa3e", weh2: "#68885880" },
];

export function kf2Paqſsara(
  paqſsara: HTMLElement, vepaqPudal: VepaqSpec[],
  enfokusigi: ( spec: VepaqSpec, bt: VepaqHunaq ) => void,
): void {
  paqſsara.innerHTML = "";
  for ( const spec of vepaqPudal ) {
    const bt = TIPARO[spec.type] || TIPARO.kap2;
    const card = kf2PanelThala([
      kf2S2tas(bt.chip, skakef(bt.labelKey)),
      kf2KsakaSak(paqKsaka(spec.name, spec.type)),
    ], () => enfokusigi(spec, bt));
    paqſsara.appendChild(card);
  }
}

export function kf2M7xſsara(
  m7xſsara: HTMLElement, laqaziThala?: ( nomCatlaq: string ) => void,
): void {
  m7xſsara.innerHTML = "";
  for ( const spec of [ ...FOKS, ...TLAS ] ) {
    const nomCatlaq = m7xCatlaq(spec.key);
    const card = kf2PanelThala([
      kf2KsakaSak(skakef(nomCatlaq)),
      kf2Lac2Sak(nomCatlaq + "Gusto"),
    ], laqaziThala ? () => laqaziThala(nomCatlaq) : undefined);
    m7xſsara.appendChild(card);
  }
}

export function kf2Pudalſsara(
  pudalſsara: HTMLElement, laqaziThala?: ( spec: SpeciaVop2 ) => void,
): void {
  pudalſsara.innerHTML = "";
  for ( const spec of HAPUDAL ) {
    const card = kf2PanelThala([
      kf2S2tas(spec.weh2, skakef(spec.hate2 === "paga" ? "hatePaga" : "hatePlanto")),
      kf2KsakaSak(skakef(spec.key)),
      kf2Lac2Sak(spec.flavorKey),
    ], laqaziThala ? () => laqaziThala(spec) : undefined);
    pudalſsara.appendChild(card);
  }
}

export const HAPAQHAXE = [ "kap2", "geqqa", "kasafeo", "ka5asexazxipo", "kawuk2", "qaman2", ];

export function kf2PaqHaxeſsara( ca1ara: HTMLElement ): void {
  ca1ara.innerHTML = "";
  for ( const hunaq of HAPAQHAXE ) {
    const bt = TIPARO[hunaq];
    if ( !bt ) continue;
    ca1ara.appendChild(kf2PanelThala([
      kf2S2tas(bt.chip, skakef(bt.labelKey)),
      kf2Lac2Sak(bt.flavorKey),
    ]));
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
  thalaChip: HTMLElement;
  thalaHavop2kekai: HTMLElement;
  thalaFlavor: HTMLElement;
  thalaEniri: HTMLElement;
  vepaqPudal: VepaqSpec[];
  vefalSupknu: () => "h2se" | "kata" | "c2h2";
  tlak2Supknu: () => void;
  hakama: { enabled: boolean; target: { set( pukazSefini: number, pukazHal6da: number, pukazL6da: number ): void }; update(): void };
  catahaq: { position: { set( pukazSefini: number, pukazHal6da: number, pukazL6da: number ): void } };
  tlak2Qox2n2k: () => void;
  ve3aqFal1iq: ( spec: VepaqSpec | null ) => void;
  ku3aPaq: ( spec: VepaqSpec ) => void;
}

export interface VulaZegeni {
  kobeVop2(): void;
  laqaziThala( spec: VepaqSpec, bt: VepaqHunaq ): void;
  kobesaiThala(): void;
}

export function kf2VulaZegeni( hasukf2qani: VulaZegeniHasukf2qani ): VulaZegeni {
  const {
    vop212nanu, vop2, paqſsara, m7xſsara, pudalſsara,
    thalaKfe, thalaKsaka, thalaChip, thalaHavop2kekai, thalaFlavor, thalaEniri,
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
    kf2Paqſsara(paqſsara, vepaqPudal, enfokusigiPaqn);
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
    thalaChip.textContent = chipo;
    thalaChip.style.background = weh2;
    thalaHavop2kekai.innerHTML = "";
    const flavor = skakef(flavorCatlaq);
    thalaFlavor.textContent = flavor === flavorCatlaq ? "" : flavor;
    thalaEniri.style.display = "none";
    thalaKfe.classList.add("laqazi");
    k2reiVacepu();
  }
  function laqaziM7xThala(nomCatlaq: string) {
    laqaziNeEnireblanThala(skakef(nomCatlaq), skakef("m7x"), "#78c8a880", nomCatlaq + "Gusto");
  }
  function laqaziSpecianThala(spec: SpeciaVop2) {
    laqaziNeEnireblanThala(
      skakef(spec.key),
      skakef(spec.hate2 === "paga" ? "hatePaga" : "hatePlanto"),
      spec.weh2,
      spec.flavorKey
  );
  }

  function enfokusigiPaqn(spec: VepaqSpec, bt: VepaqHunaq) {
    vop2S2k61o.kobe();
    const supknu = vefalSupknu();
    if ( supknu === "c2h2" ) return;
    if ( supknu === "kata" ) tlak2Supknu();
    hakama.enabled = true;
    const specHal6da = spec.h0 || 0o0;
    hakama.target.set(spec.x, specHal6da + 0o14, spec.z);
    catahaq.position.set(spec.x, specHal6da + 0o20, spec.z + 0o14);
    hakama.update();
    laqaziThala(spec, bt);
    tlak2Qox2n2k();
  }

  function laqaziThala(spec: VepaqSpec, bt: VepaqHunaq) {
    ve3aqFal1iq(spec);
    thalaEniri.style.display = "";
    thalaKsaka.textContent = paqKsaka(spec.name, spec.type);
    const btLabelo = skakef(bt.labelKey);
    thalaChip.textContent = btLabelo;
    thalaChip.style.background = bt.chip;
    thalaHavop2kekai.innerHTML = `<b>${skakef("thalaHavem2")}</b> ${spec.havem2} · <b>${skakef("thalaDiamanto")}</b> ${spec.psaz ? skakef("thalaJes") + " (" + spec.psaz + ")" : skakef("thalaNe")}<br><b>${skakef("thalaVepaqHunaq")}</b> ${btLabelo} · <b>${skakef("thalaXekuxa")}</b> X${Math.round(spec.x)} Z${Math.round(spec.z)}`;
    thalaFlavor.textContent = skakef(bt.flavorKey);
    thalaKfe.classList.add("laqazi");
    thalaEniri.onclick = () => ku3aPaq(spec);
    k2reiVacepu();
  }
  function kobesaiThala() {
    ve3aqFal1iq(null);
    thalaKfe.classList.remove("laqazi");
  }

  return { kobeVop2, laqaziThala, kobesaiThala };
}
