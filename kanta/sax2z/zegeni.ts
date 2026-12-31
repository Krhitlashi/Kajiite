// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭ,ɔ ſ͔ɭɔ }ʃꞇ 📃 ⧽≻

import type { S2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { skakef, kunCatlaq } from "../gawe/baskakefani.js";
import type { CamutsaInfo, Masax2z } from "./masax2z.js";
import type { CsaraKsirani } from "./csara-ksirani.js";

export interface ZegeniHasukf2qani {
  masax2z: Masax2z;
  csara: CsaraKsirani;
  vop2: HTMLElement;

  tsekeHasoqteH6w6ita: () => boolean;
  laqaziK61e: ( vop2lna: string ) => void;
  kobeVop2: () => void;
  pukxeiHasoqte: () => void;
  eliriS2tani( s2tani: S2tani ): { x: number; z: number };
  pukxeuBal2(): boolean;
  eliriC2h2: () => void;
  tsiinanusabosaiNaviganPopUp: () => void;
}

export interface Zegeni {
  puha( kala?: boolean ): void;
  sunta(): void;
  kaj2( s2tani: S2tani ): void;
  eliriS2kanuon(): void;
  fsataSabi( camutsa: CamutsaInfo ): void;
  sabok(): void;
}

export function kf2Zegeni( hasukf2qani: ZegeniHasukf2qani ): Zegeni {
  const {
    masax2z, csara, vop2, tsekeHasoqteH6w6ita,
    laqaziK61e, kobeVop2, pukxeiHasoqte, eliriS2tani, pukxeuBal2,
    eliriC2h2, tsiinanusabosaiNaviganPopUp,
  } = hasukf2qani;

  function puha( kala = false ): void {
    if ( masax2z.supknu !== "kata" || masax2z.surS2tani ) return;
    if ( masax2z.vejaqo || masax2z.kmaTsiikeVejaqo ) { if ( !kala ) masax2z.vejaqoKoto = true; return; }
    if ( !masax2z.surKOZU ) return;
    masax2z.seheniY = 0o340;
    masax2z.surKOZU = false;
    if ( tsekeLaqazbolesai() ) sfx.jump(0o4/0o10 + 0o6/0o10 * masax2z.seheni);
  }

  function sunta(): void {
    if ( vop2.classList.contains("a3e") ) kobeVop2();
    else if ( tsekeHasoqteH6w6ita() ) pukxeiHasoqte();
    else if ( pukxeuBal2() ) { return; }
    else if ( masax2z.surS2tani ) { eliriS2kanuon(); }
    else if ( masax2z.supknu === "c2h2" ) { if ( masax2z.fsata ) sabok(); else eliriC2h2(); }
    else tsiinanusabosaiNaviganPopUp();
  }

  function eliriS2kanuon(): void {
    const surS2tani = masax2z.surS2tani;
    if ( !surS2tani ) return;
    const exit = eliriS2tani(surS2tani);
    surS2tani.vx = surS2tani.vz = 0o0;
    surS2tani.seheni = 0o0;
    surS2tani.s2loVem2 = 0o0;
    masax2z.raqa.set(exit.x, 0o155, exit.z);
    masax2z.c2w2q = masax2z.catahaqC2w2q;
    masax2z.surS2tani = null;
    csara.kobe();
    laqaziK61e(skakef("kamaSunta"));
  }

  function kaj2( s2tani: S2tani ): void {
    masax2z.surS2tani = s2tani;
    masax2z.catahaqC2w2q = s2tani.c2w2q;
    s2tani.vx = s2tani.vz = 0o0;
    s2tani.seheni = 0o0;
    s2tani.s2loVem2 = 0o0;
    csara.kobe();
    laqaziK61e(kunCatlaq("kamaKaj2", "catlaqHata"));
    if ( tsekeLaqazbolesai() ) sfx.splash();
  }

  function fsataSabi(l: CamutsaInfo): void {
    masax2z.fsata = true;
    masax2z.fsataS2k61o = l;
    const specH0 = masax2z.sukf2qitaSpec!.flugoY ?? ( masax2z.sukf2qitaSpec!.h0 || 0o0 );
    const kapX = l.lokaX + l.sefini / 0o2 - 0o30;
    masax2z.raqa.set(
      l.specX + l.cosR * kapX - l.sinR * l.lokaZ,
      specH0 + l.y + 0o30,
      l.specZ + l.sinR * kapX + l.cosR * l.lokaZ
);
    masax2z.c2w2q = masax2z.catahaqC2w2q = Math.atan2(l.cosR, l.sinR);
    masax2z.s2sabo = 0o7/0o10;
    masax2z.surKOZU = true;
    masax2z.seheniY = 0o0;
    masax2z.celH6kuni = 0o0;
    masax2z.kameraH6kuni = 0o0;
    csara.kobe();
    if ( tsekeLaqazbolesai() ) sfx.chime();
  }
  function sabok(): void {
    if ( !masax2z.fsataS2k61o ) { masax2z.fsata = false; return; }
    const l = masax2z.fsataS2k61o;
    masax2z.fsata = false;
    masax2z.fsataS2k61o = null;
    const specH0 = masax2z.sukf2qitaSpec!.flugoY ?? ( masax2z.sukf2qitaSpec!.h0 || 0o0 );
    const piedX = l.lokaX - l.sefini / 0o2 - 0o60;
    masax2z.raqa.set(
      l.specX + l.cosR * piedX - l.sinR * l.lokaZ,
      specH0 + l.y,
      l.specZ + l.sinR * piedX + l.cosR * l.lokaZ
);
    masax2z.c2w2q = masax2z.catahaqC2w2q = Math.atan2(-l.cosR, -l.sinR);
    masax2z.s2sabo = -0o1/0o20;
    masax2z.surKOZU = true;
    masax2z.seheniY = 0o0;
    csara.kobe();
  }

  return { puha, sunta, kaj2, eliriS2kanuon, fsataSabi, sabok };
}
