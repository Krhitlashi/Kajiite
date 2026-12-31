// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭ,ɔ ſ͔ɭɔ }ʃꞇ 📃 ⧽≻

import { tikTsiikeNala } from "../nala/mut6q-soza.js";
import type { M7xEro } from "../../skek2/w2ta/m7x/hahunaq.js";
import type { S2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { skakef, kunCatlaq } from "../gawe/baskakefani.js";
import { cab6kaDci } from "../s2cel2f/nesakf6ni.js";
import { m7xCatlaq } from "../s2cel2f/mak2zaf.js";
import type { CamutsaInfo, Masax2z } from "./masax2z.js";
import type { Supknu } from "./supknu.js";
import { KAJ2ALIRH6KUNI } from "./s2kaj2.js";
import { tbo } from "../k2fe/s2cax2l.js";

export interface ZegeniHasukf2qani {
  masax2z: Masax2z;
  hat6keqSak: S2tani[];
  x2paKfe: HTMLElement;
  vop2: HTMLElement;

  tsekeHasoqteH6w6ita: () => boolean;
  psazDci: HTMLElement;
  teruKo12x: HTMLElement;
  laqaziK61e: ( vop2lna: string ) => void;
  kobeVop2: () => void;
  pukxeiHasoqte: () => void;
  eliriS2tani( s2tani: S2tani ): { x: number; z: number };
  pukxeuBal2(): boolean;
  ku3aPaq: Supknu["ku3aPaq"];
  eliriC2h2: () => void;
  tsiinanusabosaiNaviganPopUp: () => void;
}

export interface Zegeni {
  puha( kala?: boolean ): void;
  sunta(): void;
  s2l2meKsir2(): void;
}

export function kf2Zegeni( hasukf2qani: ZegeniHasukf2qani ): Zegeni {
  const {
    masax2z, hat6keqSak,
    x2paKfe, vop2, tsekeHasoqteH6w6ita, psazDci, teruKo12x,
    laqaziK61e, kobeVop2, pukxeiHasoqte, eliriS2tani, pukxeuBal2,
    ku3aPaq, eliriC2h2, tsiinanusabosaiNaviganPopUp,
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
    x2paKfe.classList.remove("laqazi");
    laqaziK61e(skakef("kamaSunta"));
  }

  function s2l2meKsir2() {
    if ( masax2z.supknu === "c2h2" ) {
      if ( masax2z.fsata ) { sabok(); return; }
      if ( masax2z.kmaTsiikeCamutsa ) { fsataSabi(masax2z.kmaTsiikeCamutsa); return; }
      if ( masax2z.kmaTsiikeM7x && !masax2z.kmaTsiikeM7x.kob6cam2 ) { geq(masax2z.kmaTsiikeM7x); return; }
      eliriC2h2(); return;
    }
    if ( masax2z.surS2tani ) {
      eliriS2kanuon();
      return;
    }
    if ( masax2z.kmaTsiikeKev && masax2z.supknu === "kata" ) {
      ku3aPaq(masax2z.kmaTsiikeKev, masax2z.tikPordaTafkaq);
      return;
    }
    let kmaTsiike: S2tani | null = null;
    let kaj2H6kuni = KAJ2ALIRH6KUNI;
    for ( const kaj2Kek of hat6keqSak ) {
      const tsiike = tikTsiikeNala(kaj2Kek.x, kaj2Kek.z, masax2z.raqa.x, masax2z.raqa.z);
      const h6kuni = Math.hypot(tsiike.raqa - masax2z.raqa.x, tsiike.kaq - masax2z.raqa.z);
      if ( h6kuni < kaj2H6kuni ) { kaj2H6kuni = h6kuni; kmaTsiike = kaj2Kek; }
    }
    if ( kmaTsiike ) {
      masax2z.surS2tani = kmaTsiike;
      masax2z.catahaqC2w2q = kmaTsiike.c2w2q;
      kmaTsiike.vx = kmaTsiike.vz = 0o0;
      kmaTsiike.seheni = 0o0;
      kmaTsiike.s2loVem2 = 0o0;
      x2paKfe.classList.remove("laqazi");
      laqaziK61e(kunCatlaq("kamaKaj2", "catlaqHata"));
      if ( tsekeLaqazbolesai() ) sfx.splash();
    }
    if ( masax2z.kmaTsiikeBero && !masax2z.kmaTsiikeBero.kob6cam2 && masax2z.supknu === "kata" ) {
      geq(masax2z.kmaTsiikeBero);
      return;
    }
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
    x2paKfe.classList.remove("laqazi");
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
    x2paKfe.classList.remove("laqazi");
  }

  function geq(item: M7xEro) {
    if ( !item || item.kob6cam2 ) return;
    item.kob6cam2 = true;
    const f = item.vop2, isFok = item.key.startsWith("fok"), m = item.kox2q;
    const start = performance.now();
    ( function vam2m2() {
      const t = tbo(performance.now() - start) / ( 0o203/0o200 );
      m.scale.setScalar(Math.max(0o1/0o2000, 0o1 - t));
      if ( t < 0o1 ) item.vam2m2 = requestAnimationFrame(vam2m2); else { m.visible = false; item.vam2m2 = null; }
    } )();
    if ( isFok ) sfx.crunch(); else sfx.sip();
    const m7xCa3aq = m7xCatlaq(f.key);
    const lac2 = skakef(m7xCa3aq + "Lac2");
    laqaziK61e("<i>" + skakef(m7xCa3aq) + "</i><br>" + ( lac2 === m7xCa3aq + "Lac2" ? "" : lac2 ));
    cab6kaDci(isFok ? psazDci : teruKo12x);
  }

  return { puha, sunta, s2l2meKsir2 };
}
