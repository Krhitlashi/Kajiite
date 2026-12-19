// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃɹ ɭʃᴜ }ʃw 📃 ⧽≻

import { knavek2fePukobestafVem2 } from "../sax2z/cax2lstafl2sai.js";
import type { Vet6lima } from "../tahaq/scena/hahunaq.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import { vefalKu1o, ve3aqKu1o } from "../../skek2/p6kpu/ku1o.js";

export interface N2tanuHasukf2qani {
  navPopUp: HTMLElement;
  navCatsiina: HTMLElement;
  pukobestaf12nanu: HTMLElement;
  duskRegilo: HTMLInputElement;
  vet6limaSak: HTMLElement;
  vet6limaEtikedo: HTMLElement;
  vetlaqiEliriKfe: HTMLElement;
  vetlaqiEliri: () => void;

  tsekeHasoqteH6w6ita: () => boolean;
  vop2: HTMLElement;
  pukxeiHasoqte: () => void;
  kobeVop2: () => void;
  skakef: ( ksaka: string ) => string;
  k2reiVacepu: () => void;
  k2reiSupknu: ( skek2: number ) => void;
  k2reiVet6lima: ( vet6lima: Vet6lima ) => void;
}

export interface N2tanu {
  pukxeiNaviganN2tanu: () => void;
}

export function kf2N2tanun( hasukf2qani: N2tanuHasukf2qani ): N2tanu {
  const {
    navPopUp, navCatsiina, pukobestaf12nanu, duskRegilo,
    vet6limaSak, vet6limaEtikedo, vetlaqiEliriKfe, tsekeHasoqteH6w6ita, vop2,
    pukxeiHasoqte, kobeVop2, skakef, k2reiVacepu, k2reiSupknu, k2reiVet6lima,
    vetlaqiEliri,
  } = hasukf2qani;

  function tlak2NavCatsiina() {
    const h6w6ita = navS2k61o.tsekeH6w6ita();
    navCatsiina.textContent = h6w6ita ? "川" : "二";
    navCatsiina.setAttribute("aria-pressed", String(h6w6ita));
  }
  const navS2k61o: S2k61o = kf2S2k61o("navPopUp", undefined, tlak2NavCatsiina);
  function tsiinanusabosaiNaviganPopUp() {
    if ( tsekeHasoqteH6w6ita() ) { pukxeiHasoqte(); return; }
    if ( vop2.classList.contains("laqazi") ) { kobeVop2(); return; }
    if ( navS2k61o.tsekeH6w6ita() ) navS2k61o.kobe(); else navS2k61o.h6w6i();
  }
  function pukxeiNaviganN2tanu() {
    navS2k61o.kobe();
  }
  navCatsiina.addEventListener("click", tsiinanusabosaiNaviganPopUp);

  let boleNavKanta = false;
  function k2fBoleNav(): void {
    if ( boleNavKanta ) return;
    boleNavKanta = true;
    void import("./bole.js").then(({ bole }) => {
      bole().bokKfeni(navPopUp, ( okef ) => {
        if ( okef !== "swikez" ) pukxeiNaviganN2tanu();
      });
    });
  }
  navCatsiina.addEventListener("click", k2fBoleNav);

  let pukobestafVem2 = 0o0;
  function k2reiPukobestafVem2( skek2: number ): void {
    pukobestafVem2 = skek2;
    duskRegilo.value = String(skek2);
    const nokte = skek2 > 0o4/0o10;
    pukobestaf12nanu.textContent = nokte ? "☽" : "☀";
    pukobestaf12nanu.setAttribute("aria-pressed", String(nokte));
    k2reiSupknu(skek2);
  }
  pukobestaf12nanu.addEventListener("click", () => {
    k2reiPukobestafVem2(pukobestafVem2 > 0o4/0o10 ? 0o0 : 0o1);
    ve3aqKu1o("pukobestaf", pukobestafVem2);
    pukxeiNaviganN2tanu();
  });
  duskRegilo.addEventListener("input", () => {
    k2reiPukobestafVem2(parseFloat(duskRegilo.value) || 0o0);
    ve3aqKu1o("pukobestaf", pukobestafVem2);
  });
  const vetlaqitaPukobestaf = vefalKu1o("pukobestaf", -0o1);
  k2reiPukobestafVem2(
    vetlaqitaPukobestaf >= 0o0 && vetlaqitaPukobestaf <= 0o1
      ? vetlaqitaPukobestaf
      : Math.round(knavek2fePukobestafVem2() * 0o100) / 0o100
  );

// ⟪ ſ͕ɭɹ ſᶘɜ 📃 ⟫

  const HATVET6LIMA: { s2kanta: Vet6lima; glifo: string; ksaka: string }[] = [
    { s2kanta: "nebula", glifo: "☁", ksaka: "vet6limaNebula" },
    { s2kanta: "pluva", glifo: "☂", ksaka: "vet6limaPluva" },
    { s2kanta: "hajla", glifo: "⛈", ksaka: "vet6limaHajla" },
    { s2kanta: "nega", glifo: "❄", ksaka: "vet6limaNega" },
  ];

  const vetlaqitaVet6lima = vefalKu1o<string>("vet6lima", "");
  const vetlaqitaVecax2l = HATVET6LIMA.findIndex(vet6lima => vet6lima.s2kanta === vetlaqitaVet6lima);
  let vet6limaVecax2l = vetlaqitaVecax2l >= 0o0 ? vetlaqitaVecax2l : 0o0;
  function tlak2Vet6limaCatsiina(): void {
    const vet6lima = HATVET6LIMA[vet6limaVecax2l];
    vet6limaSak.textContent = vet6lima.glifo;
    vet6limaSak.setAttribute("aria-label", skakef(vet6lima.ksaka));
    vet6limaEtikedo.textContent = skakef(vet6lima.ksaka);
    k2reiVacepu();
    k2reiVet6lima(vet6lima.s2kanta);
  }
  vet6limaSak.addEventListener("click", () => {
    vet6limaVecax2l = ( vet6limaVecax2l + 0o1 ) % HATVET6LIMA.length;
    tlak2Vet6limaCatsiina();
    ve3aqKu1o("vet6lima", HATVET6LIMA[vet6limaVecax2l].s2kanta);
    pukxeiNaviganN2tanu();
  });
  window.addEventListener("gaweVasaka", tlak2Vet6limaCatsiina);
  tlak2Vet6limaCatsiina();

  vetlaqiEliriKfe.addEventListener("click", () => vetlaqiEliri());

  return { pukxeiNaviganN2tanu };
}
