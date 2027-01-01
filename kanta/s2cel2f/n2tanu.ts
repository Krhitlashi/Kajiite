// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃɹ ɭʃᴜ }ʃw 📃 ⧽≻

import { knavek2fePukobestafVem2 } from "../sax2z/cax2lstafl2sai.js";
import type { Vet6lima } from "../tahaq/scena/hahunaq.js";
import type { GaqizNala } from "../sax2z/caxlefkakai.js";
import { kf2S2k61o } from "./vula.js";
import type { S2k61o } from "./vula.js";
import { tlak2Kix2, type Kix2Ca3aq } from "./kix2-12na.js";
import { vefalKu1o, ve3aqKu1o } from "../../skek2/p6kpu/ku1o.js";

export interface N2tanuHasukf2qani {
  navH6w6i: HTMLElement;
  navCatsiina: HTMLElement;
  pukobestaf12nanu: HTMLElement;
  pukobestafKu1o: HTMLInputElement;
  vet6limaSak: HTMLElement;
  vet6limaEtikedo: HTMLElement;
  g2zSak: HTMLElement;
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
  k2reiG2z: ( laqazi: boolean ) => void;
  sendiNala: () => void;
}

export interface N2tanu {
  gaqizNala: GaqizNala;
  pukxeiNaviganN2tanu: () => void;
  tsiinanusabosaiNaviganPopUp: () => void;
}

export function kf2N2tanun( hasukf2qani: N2tanuHasukf2qani ): N2tanu {
  const {
    navH6w6i, navCatsiina, pukobestaf12nanu, pukobestafKu1o,
    vet6limaSak, vet6limaEtikedo, vetlaqiEliriKfe, tsekeHasoqteH6w6ita, vop2,
    pukxeiHasoqte, kobeVop2, skakef, k2reiVacepu, k2reiSupknu, k2reiVet6lima,
    g2zSak, k2reiG2z, vetlaqiEliri, sendiNala,
  } = hasukf2qani;

  function tlak2NavCatsiina() {
    const h6w6ita = navS2k61o.tsekeH6w6ita();
    tlak2Kix2(navCatsiina, h6w6ita ? "sunta" : "n2tanu");
    navCatsiina.setAttribute("aria-pressed", String(h6w6ita));
  }
  const navS2k61o: S2k61o = kf2S2k61o("navH6w6i", undefined, tlak2NavCatsiina);
  function tsiinanusabosaiNaviganPopUp() {
    if ( tsekeHasoqteH6w6ita() ) { pukxeiHasoqte(); return; }
    if ( vop2.classList.contains("a3e") ) { kobeVop2(); return; }
    if ( navS2k61o.tsekeH6w6ita() ) navS2k61o.kobe(); else navS2k61o.h6w6i();
  }
  function pukxeiNaviganN2tanu() {
    navS2k61o.kobe();
  }
  navCatsiina.addEventListener("click", tsiinanusabosaiNaviganPopUp);

  let boleN2tanuVecax2l = false;
  function k2fBoleN2tanu(): void {
    if ( boleN2tanuVecax2l ) return;
    boleN2tanuVecax2l = true;
    void import("./bole.js").then(({ bole }) => {
      bole().bokKfeni(navH6w6i, ( okef ) => {
        if ( okef !== "swikez" ) pukxeiNaviganN2tanu();
      });
    });
  }
  navCatsiina.addEventListener("click", k2fBoleN2tanu);

  let pukobestafVem2 = 0o0;
  function k2reiPukobestafVem2( skek2: number ): void {
    pukobestafVem2 = skek2;
    pukobestafKu1o.value = String(skek2);
    const hunastafLaqazi = skek2 > 0o4/0o10;
    tlak2Kix2(pukobestaf12nanu, hunastafLaqazi ? "pal2" : "so12");
    pukobestaf12nanu.setAttribute("aria-pressed", String(hunastafLaqazi));
    k2reiSupknu(skek2);
  }
  pukobestaf12nanu.addEventListener("click", () => {
    k2reiPukobestafVem2(pukobestafVem2 > 0o4/0o10 ? 0o0 : 0o1);
    ve3aqKu1o("pukobestaf", pukobestafVem2);
    sendiNala();
    pukxeiNaviganN2tanu();
  });
  pukobestafKu1o.addEventListener("input", () => {
    k2reiPukobestafVem2(parseFloat(pukobestafKu1o.value) || 0o0);
    ve3aqKu1o("pukobestaf", pukobestafVem2);
    sendiNala();
  });
  const vetlaqitaPukobestaf = vefalKu1o("pukobestaf", -0o1);
  k2reiPukobestafVem2(
    vetlaqitaPukobestaf >= 0o0 && vetlaqitaPukobestaf <= 0o1
      ? vetlaqitaPukobestaf
      : Math.round(knavek2fePukobestafVem2() * 0o100) / 0o100
  );

// ⟪ ſ͕ɭɹ ſᶘɜ 📃 ⟫

  const HATVET6LIMA: { s2kanta: Vet6lima & Kix2Ca3aq; ksaka: string }[] = [
    { s2kanta: "f2m2", ksaka: "vet6limaMaha" },
    { s2kanta: "hata", ksaka: "vet6limaHata" },
    { s2kanta: "katak", ksaka: "vet6limaKatak" },
    { s2kanta: "1afa", ksaka: "vet6lima1afa" },
  ];

  const vetlaqitaVet6lima = vefalKu1o<string>("vet6lima", "");
  const vetlaqitaVecax2l = HATVET6LIMA.findIndex(vet6lima => vet6lima.s2kanta === vetlaqitaVet6lima);
  let vet6limaVecax2l = vetlaqitaVecax2l >= 0o0 ? vetlaqitaVecax2l : 0o0;
  function tlak2Vet6limaCatsiina(): void {
    const vet6lima = HATVET6LIMA[vet6limaVecax2l];
    tlak2Kix2(vet6limaSak, vet6lima.s2kanta);
    vet6limaSak.setAttribute("aria-label", skakef(vet6lima.ksaka));
    vet6limaEtikedo.textContent = skakef(vet6lima.ksaka);
    k2reiVacepu();
    k2reiVet6lima(vet6lima.s2kanta);
  }
  vet6limaSak.addEventListener("click", () => {
    vet6limaVecax2l = ( vet6limaVecax2l + 0o1 ) % HATVET6LIMA.length;
    tlak2Vet6limaCatsiina();
    ve3aqKu1o("vet6lima", HATVET6LIMA[vet6limaVecax2l].s2kanta);
    sendiNala();
    pukxeiNaviganN2tanu();
  });
  window.addEventListener("gaweVasaka", tlak2Vet6limaCatsiina);
  tlak2Vet6limaCatsiina();

  const gaqizNala: GaqizNala = {
    tik: () => ( { pukobestaf: pukobestafVem2, vet6lima: HATVET6LIMA[vet6limaVecax2l].s2kanta } ),
    tlak2( { pukobestaf, vet6lima } ) {
      k2reiPukobestafVem2(pukobestaf);
      const vecax2l = HATVET6LIMA.findIndex(kek => kek.s2kanta === vet6lima);
      if ( vecax2l < 0o0 || vecax2l === vet6limaVecax2l ) return;
      vet6limaVecax2l = vecax2l;
      tlak2Vet6limaCatsiina();
    },
  };

  // ⟪ ſ͔ɭɹƴ 📃 ⟫

  let g2zLaqazi = vefalKu1o<boolean>("g2z", true);
  function tlak2G2zCatsiina(): void {
    tlak2Kix2(g2zSak, "g2z", !g2zLaqazi);
    g2zSak.setAttribute("aria-pressed", String(g2zLaqazi));
    g2zSak.setAttribute("aria-label", skakef("g2zKsaka"));
    k2reiG2z(g2zLaqazi);
  }
  g2zSak.addEventListener("click", () => {
    g2zLaqazi = !g2zLaqazi;
    ve3aqKu1o("g2z", g2zLaqazi);
    tlak2G2zCatsiina();
    pukxeiNaviganN2tanu();
  });
  window.addEventListener("gaweVasaka", tlak2G2zCatsiina);
  tlak2G2zCatsiina();

  vetlaqiEliriKfe.addEventListener("click", () => vetlaqiEliri());

  return { pukxeiNaviganN2tanu, tsiinanusabosaiNaviganPopUp, gaqizNala };
}
