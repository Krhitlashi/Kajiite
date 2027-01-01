// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɟᴜ ſ͕ɭɹȝ ɭʃɔ 🎒 ⧽≻

import type { MangxajxVop2 } from "../../skek2/w2ta/m7x/vop2.js";
import { skakef } from "../gawe/baskakefani.js";
import { CAQ2QTEHAMA, CAQ2QTETAMA, CAQ2QTEVEM2, type Caq2q } from "../sax2z/caq2q.js";
import { kf2N2tanuTs2na } from "./12na.js";
import { k2reiSkek2Kix2, m7xCatlaq, vefalHunaqCaq2q } from "./hunaq.js";
import { k2reiVacepu, knakVem2 } from "./nesakf6ni.js";
import { kf2Skek2Sak, type Skek2SakVop2 } from "./skek2-sak.js";
import { kf2KsakaSak, kf2Thala } from "./thala.js";
import { kf2S2k61o, type S2k61o } from "./vula.js";

const KSAKATIF = 0o3;
const C2QL6DA = "( orientation: portrait ) and ( width <= 640px )";
const VULAL6DA = "( width <= 640px ) or ( height <= 512px )";
const SAKL6DA = 0o70;
const C2QSAKL6DA = 0o50;
const VULASAKL6DA = 0o60;
const NINISAKL6DA = 0o30;
const SAKQAQUN2 = 0o10;
const HATAMASOST2 = 0o54;

export interface Caq2qteHasukf2qani {
  caq2q: Caq2q;
  laqaziCaq2qte: ( k2fe: number ) => void;
  laqaziK61e: ( k61eCa3aq: string, tif?: number ) => void;
}

export interface Caq2qteKanta {
  tlak2Kobe( kobe: boolean ): void;
  caq2qVula: S2k61o;
}

const kix2Bal2 = new Map<string, HTMLCanvasElement>(), kix2Cavop2Bal2 = new Map<string, string>();
function vefalKix2( vop2: MangxajxVop2 ): HTMLCanvasElement {
  let kix2 = kix2Bal2.get(vop2.key);
  if ( !kix2 ) {
    kix2 = document.createElement("canvas");
    k2reiSkek2Kix2(vefalHunaqCaq2q().find(hunaq => hunaq.key === m7xCatlaq(vop2.key))!, kix2);
    kix2Bal2.set(vop2.key, kix2);
    kix2Cavop2Bal2.set(vop2.key, kix2.toDataURL());
  }
  return kix2;
}

function k2reiKix2( kafas: HTMLCanvasElement, vop2: MangxajxVop2 ): void {
  const kix2 = vefalKix2(vop2);
  kafas.width = kix2.width;
  kafas.height = kix2.height;
  kafas.getContext("2d")!.drawImage(kix2, 0o0, 0o0);
}

export function kf2Caq2qteKanta( { caq2q, laqaziCaq2qte, laqaziK61e }: Caq2qteHasukf2qani ): Caq2qteKanta {
  const tikKfe = ( id: string ): HTMLElement => document.getElementById(id)!;
  const tikKsaka = ( k2fe: number ): string => {
    const kek = caq2q.tikCaq2qte(k2fe);
    return kek ? skakef(m7xCatlaq(kek.vop2.key)) + " • " + knakVem2(kek.vem2) : skakef("caq2qteQun2");
  };
  const tikSakVop2 = ( k2fe: number, sukf2qita: boolean ): Skek2SakVop2 => {
    const kek = caq2q.tikCaq2qte(k2fe);
    if ( kek ) vefalKix2(kek.vop2);
    return {
      ksaka: tikKsaka(k2fe), sukf2qita,
      kix2: kek ? kix2Cavop2Bal2.get(kek.vop2.key)! : "",
      vem2: kek && kek.vem2 > 0o1 ? knakVem2(kek.vem2) : "",
    };
  };

  // ⟪ ſɟᴜ ſ͕ɭɹȝ ɭʃɔ ʌ ɭʃᴜ ŋᷠᴜ 📃 ⟫

  const hatama = [ tikKfe("caq2qteCtama"), tikKfe("caq2qtePtama") ];
  const sozaKfe = tikKfe("caq2qteSoza");
  const hac2qKfe = [ tikKfe("caq2qteC2qCtama"), tikKfe("caq2qteC2qPtama") ];

  let kozunuVop2 = caq2q.tikCaq2qte(caq2q.tikSukf2qita())?.vop2;

  const hasak = Array.from({ length: CAQ2QTEHAMA }, ( okef, k2fe ) => {
    const sakKek = kf2Skek2Sak();
    kf2N2tanuTs2na(sakKek.sak, () => laqaziCaq2qte(k2fe));
    sakKek.sak.addEventListener("click", () => caq2q.sukf2q(k2fe));
    hatama[Math.floor(k2fe / CAQ2QTETAMA)].append(sakKek.sak);
    return sakKek;
  });

  function k2reiHasak(): void {
    const sukf2qita = caq2q.tikSukf2qita();
    hasak.forEach(( sakKek, k2fe ) => sakKek.k2rei(tikSakVop2(k2fe, k2fe === sukf2qita)));
    const sukf2qitaVop2 = caq2q.tikCaq2qte(sukf2qita)?.vop2;
    if ( sukf2qitaVop2 && sukf2qitaVop2 !== kozunuVop2 ) laqaziK61e(skakef(m7xCatlaq(sukf2qitaVop2.key)), KSAKATIF);
    kozunuVop2 = sukf2qitaVop2;
  }

  // ⟨ ſ͕ɭɜ ı],ᴜ ʌ ſɟᴜ ſ͕ɭɹȝ ɭʃɔ 📃 ⟩
  const c2qL6da = matchMedia(C2QL6DA), vulaL6da = matchMedia(VULAL6DA), b6teqZono = tikKfe("tsinaCaqaxemaZono");
  function tikSozaSakL6da(): number {
    const sefini = window.innerWidth - 0o2 * ( b6teqZono.getBoundingClientRect().right + SAKQAQUN2 );
    const l6da = Math.floor(( sefini - HATAMASOST2 - ( CAQ2QTEHAMA - 0o1 ) * SAKQAQUN2 ) / CAQ2QTEHAMA);
    return Math.max(NINISAKL6DA, Math.min(vulaL6da.matches ? VULASAKL6DA : SAKL6DA, l6da));
  }
  function k2reiRaqa(): void {
    hatama.forEach(( tama, k2fe ) => {
      const tamaKfe = c2qL6da.matches ? hac2qKfe[k2fe] : sozaKfe;
      if ( tama.parentElement !== tamaKfe ) tamaKfe.append(tama);
      tama.toggleAttribute("data-ca12na", !c2qL6da.matches);
    });
    const l6da = c2qL6da.matches ? C2QSAKL6DA : tikSozaSakL6da();
    for ( const sakKek of hasak ) sakKek.tlak2L6da(l6da);
  }
  window.addEventListener("resize", k2reiRaqa);
  new ResizeObserver(k2reiRaqa).observe(b6teqZono);
  k2reiRaqa();

  // ⟪ j͑ʃ'w j͐ʃᴜ ʌ ſɟᴜ ſ͕ɭɹȝ 📃 ⟫

  let kozunu = -0o1;

  function sukf2qiCaq2qte( k2fe: number ): void {
    const kozunuKek = kozunu;
    kozunu = kozunu < 0o0 && caq2q.tikCaq2qte(k2fe) ? k2fe : -0o1;
    if ( kozunuKek < 0o0 || kozunuKek === k2fe ) { k2reiVula(); return; }
    caq2q.vaxafa(kozunuKek, k2fe);
  }

  function kf2Caq2qteThala( k2fe: number ): HTMLElement {
    const kek = caq2q.tikCaq2qte(k2fe), hakek: HTMLElement[] = [];
    if ( kek ) {
      const kafas = document.createElement("canvas"), vem2Kfe = document.createElement("p");
      k2reiKix2(kafas, kek.vop2);
      vem2Kfe.textContent = knakVem2(kek.vem2);
      hakek.push(kafas, vem2Kfe);
    }
    const thala = kf2Thala(kf2KsakaSak(skakef(kek ? m7xCatlaq(kek.vop2.key) : "caq2qteQun2")), hakek, () => sukf2qiCaq2qte(k2fe), k2fe === kozunu);
    thala.setAttribute("role", "button");
    kf2N2tanuTs2na(thala, () => laqaziCaq2qte(k2fe));
    return thala;
  }

  function kf2NiniThala( hak2fe: number[] ): HTMLElement {
    const thala = document.createElement("thala");
    for ( let k2feKek = 0o0; k2feKek < hak2fe.length; k2feKek += CAQ2QTETAMA ) {
      const csara = document.createElement("div");
      csara.toggleAttribute("data-ca12na", true);
      csara.append(...hak2fe.slice(k2feKek, k2feKek + CAQ2QTETAMA).map(k2fe => {
        const sakKek = kf2Skek2Sak(VULASAKL6DA);
        sakKek.k2rei(tikSakVop2(k2fe, k2fe === kozunu));
        sakKek.sak.addEventListener("click", () => sukf2qiCaq2qte(k2fe));
        kf2N2tanuTs2na(sakKek.sak, () => laqaziCaq2qte(k2fe));
        return sakKek.sak;
      }));
      thala.append(csara);
    }
    return thala;
  }

  function kf2Qatahaq( hak2fe: number[] ): HTMLElement {
    const qatahaq = document.createElement("maxema");
    qatahaq.className = "kp6teQatahaq";
    qatahaq.append(...hak2fe.map(kf2Caq2qteThala));
    return qatahaq;
  }

  function k2reiVula(): void {
    if ( !caq2qVula.tsekeH6w6ita() ) return;
    const hak2fe = Array.from({ length: CAQ2QTEVEM2 }, ( okef, k2fe ) => k2fe);
    const kf2Hakek = vulaL6da.matches ? kf2NiniThala : kf2Qatahaq;
    tikKfe("caq2qVulaCtama").replaceChildren(kf2Hakek(hak2fe.slice(0o0, CAQ2QTETAMA)));
    tikKfe("caq2qVulaPtama").replaceChildren(kf2Hakek(hak2fe.slice(CAQ2QTETAMA, CAQ2QTEHAMA)));
    tikKfe("caq2qVulaCaq2q").replaceChildren(kf2Hakek(hak2fe.slice(CAQ2QTEHAMA)));
    tikKfe("caq2qVulaLac2").textContent = kozunu < 0o0 ? skakef("caq2qLac2") : tikKsaka(kozunu);
    k2reiVacepu();
  }
  vulaL6da.addEventListener("change", k2reiVula);

  const caq2q12nanu = tikKfe("caq2q12nanu");
  const caq2qVula = kf2S2k61o("caq2qVula", () => { kozunu = -0o1; k2reiVula(); },
    () => caq2q12nanu.setAttribute("aria-pressed", String(tikKfe("caq2qVula").classList.contains("a3e"))));
  caq2q12nanu.addEventListener("click", () => { if ( caq2qVula.tsekeH6w6ita() ) caq2qVula.pukxei(); else caq2qVula.h6w6i(); });

  const k2rei = (): void => { k2reiHasak(); k2reiVula(); k2reiVacepu(); };
  caq2q.registriVasaka(k2rei);
  window.addEventListener("gaweVasaka", k2rei);
  k2rei();

  return {
    caq2qVula,
    tlak2Kobe( kobe: boolean ): void {
      for ( const kfe of [ sozaKfe.parentElement!, ...hac2qKfe ] ) kfe.hidden = kobe;
    },
  };
}
