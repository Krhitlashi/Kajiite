// ≺⧼ ſɭw ſ̀ȷᴜ 📃 ⧽≻

import * as THREE from "three";
import { bohoAltecxo, type C2h2Kanta } from "../../skek2/hapaq/hac2h2/hahunaq.js";
import type { M7xEro } from "../../skek2/w2ta/m7x/hahunaq.js";
import { m7xCatlaq } from "../s2cel2f/mak2zaf.js";
import { skakef } from "../gawe/baskakefani.js";
import { tlak2Hakobe } from "../../skek2/hapaq/hac2h2/kobe.js";
import { k2fC2w2q, k2fPiedaVaxafa, vaxafaKatamaCatahaq, kf2Vaxafa } from "./kata.js";
import type { PiedaNala, PiedaS2k61o } from "./kata.js";
import type { CamutsaInfo, Masax2z } from "./masax2z.js";

export interface Ku3amaVop2k2we {
  masax2z: Masax2z;
  pieda: PiedaS2k61o;
  c2h2: C2h2Kanta;
  hapat6: PiedaNala;
  ca3aq: Record<string, boolean>;
  x2paKfe: HTMLElement;
  catsaraX2pa: ( acik2: string ) => void;
}

export interface Ku3ama {
  tona( vasakaTif: number, stih2: number ): void;
}

const CATAHAQN2K = new THREE.Vector3();

export function kf2Ku3ama( vop2k2we: Ku3amaVop2k2we ): Ku3ama {
  const { masax2z, pieda, c2h2: c2h2Kanta, hapat6, ca3aq, x2paKfe: acik2Kfe, catsaraX2pa: k2fAcik2 } = vop2k2we;

  let bohoKanaqanidomaVasaka = 0o0;

  function tona( vasakaTif: number, stih2: number ): void {
    if ( masax2z.supknu !== "c2h2" ) return;
    // ⟪ ſɟᴜ ɭʃᴜ ֭ſɭᴜȝ 📃 ⟫
    if ( masax2z.fsata ) {
      masax2z.celH6kuni = 0o0;
      masax2z.kameraH6kuni = 0o0;
      hapat6.catahaq.position.set(masax2z.raqa.x, masax2z.raqa.y + 0o10, masax2z.raqa.z);
      hapat6.catahaq.rotation.set(masax2z.s2sabo, masax2z.catahaqC2w2q, 0o0);
      tlak2Hakobe(c2h2Kanta.currentGroup, c2h2Kanta.hakozu, 0o0, null);
      k2fAcik2(`<span class="catlaq">E</span> ` + skakef("zeSabok"));
      acik2Kfe.classList.add("laqazi");
      return;
    }

    // ⟪ ſɭɜ ſɭ,w 📃 ⟫
    const sukf2qitaSpec = masax2z.sukf2qitaSpec;
    if ( !sukf2qitaSpec ) return;
    const { vaxafaSefini, vaxafaL6da, vem2Vaxafa, teruSefini, teruL6da, ptamasaiSefini, ptamasaiL6da } = kf2Vaxafa(ca3aq, masax2z.catahaqC2w2q);
    const seheni = 0o204;
    let sef4X = masax2z.raqa.x + ( teruSefini * vaxafaL6da + ptamasaiSefini * vaxafaSefini ) * seheni * vasakaTif;
    let sef4Z = masax2z.raqa.z + ( teruL6da * vaxafaL6da + ptamasaiL6da * vaxafaSefini ) * seheni * vasakaTif;

    const sukf2qitaX = sukf2qitaSpec.x, sukf2qitaZ = sukf2qitaSpec.z, sukf2qitaY = sukf2qitaSpec.flugoY ?? ( sukf2qitaSpec.h0 || 0o0 );
    const tafkaq = sukf2qitaSpec.rot || 0o0;
    const kosTafkaq = Math.cos(tafkaq), sinTafkaq = -Math.sin(tafkaq);
    const hakozu = c2h2Kanta.hakozu;
    const boho = c2h2Kanta.boho;
    const kozuVasakaL6da = masax2z.raqa.y - sukf2qitaY;
    let kozuSak = hakozu[0o0];
    let raqaL6da = sukf2qitaY;
    for ( const kozu of hakozu ) {
      if ( kozuVasakaL6da >= kozu.y - 0o40 && kozuVasakaL6da < kozu.y + kozu.l6da ) { kozuSak = kozu; break; }
    }
    const pukazBendo = 0o30;
    let lokaX = ( sef4X - sukf2qitaX ) * kosTafkaq + ( sef4Z - sukf2qitaZ ) * sinTafkaq;
    let lokaZ = -( sef4X - sukf2qitaX ) * sinTafkaq + ( sef4Z - sukf2qitaZ ) * kosTafkaq;

    let surBoho = false;
    if ( boho && kozuVasakaL6da >= bohoAltecxo(boho, -boho.hab6nSube) - 0o10 && kozuVasakaL6da <= bohoAltecxo(boho, boho.hab6n) + 0o10 ) {
      let subaKozuL6da = -Infinity;
      for ( const kozu of hakozu ) if ( kozu.y <= kozuVasakaL6da ) subaKozuL6da = Math.max(subaKozuL6da, kozu.y);
      const surKozu = kozuVasakaL6da - subaKozuL6da <= 0o40;
      let h6kuni = Math.hypot(lokaX, lokaZ);
      if ( h6kuni < boho.rKol + 0o4 ) {
        const bohoKa5ikH6kuni = boho.rKol + 0o4;
        if ( h6kuni > 0o1/0o200 ) {
          lokaX = ( lokaX / h6kuni ) * bohoKa5ikH6kuni;
          lokaZ = ( lokaZ / h6kuni ) * bohoKa5ikH6kuni;
        } else {
          lokaX = bohoKa5ikH6kuni;
          lokaZ = 0o0;
        }
        h6kuni = bohoKa5ikH6kuni;
      }
      if ( h6kuni > boho.rEkster && !surKozu ) {
        const bohoKa5ikH6kuni = boho.rEkster - 0o2;
        lokaX = ( lokaX / h6kuni ) * bohoKa5ikH6kuni;
        lokaZ = ( lokaZ / h6kuni ) * bohoKa5ikH6kuni;
        h6kuni = bohoKa5ikH6kuni;
      }
      if ( h6kuni >= boho.rKol - 0o10 && h6kuni <= boho.rEkster ) {
        surBoho = true;
        const bohoTafkaq = Math.atan2(lokaX, lokaZ);
        const bohoKanaqanidoma = ( ( bohoTafkaq % ( Math.PI * 0o2 ) ) + Math.PI * 0o2 ) % ( Math.PI * 0o2 ) / ( Math.PI * 0o2 );
        if ( masax2z.sxtupaTurno === null ) {
          const sxtupaVek2fe = kozuVasakaL6da >= 0o0 ? kozuVasakaL6da / boho.turnoL6da : kozuVasakaL6da / boho.turnoL6daSub;
          const sxtupaPlosteq = -boho.hab6nSube;
          masax2z.sxtupaTurno = Math.max(sxtupaPlosteq, Math.min(boho.hab6n, Math.round(sxtupaVek2fe - bohoKanaqanidoma) + bohoKanaqanidoma));
          bohoKanaqanidomaVasaka = bohoKanaqanidoma;
        } else {
          let sxtupaVasaka = bohoKanaqanidoma - bohoKanaqanidomaVasaka;
          if ( sxtupaVasaka > 0o4/0o10 ) sxtupaVasaka -= 0o1;
          else if ( sxtupaVasaka < -0o4/0o10 ) sxtupaVasaka += 0o1;
          bohoKanaqanidomaVasaka = bohoKanaqanidoma;
          masax2z.sxtupaTurno = Math.max(-boho.hab6nSube, Math.min(boho.hab6n, masax2z.sxtupaTurno + sxtupaVasaka));
        }
        raqaL6da = sukf2qitaY + bohoAltecxo(boho, masax2z.sxtupaTurno);
        sef4X = sukf2qitaX + kosTafkaq * lokaX - sinTafkaq * lokaZ;
        sef4Z = sukf2qitaZ + sinTafkaq * lokaX + kosTafkaq * lokaZ;
      }
    }
    if ( !surBoho ) {
      masax2z.sxtupaTurno = null;
      if ( kozuSak ) {
        lokaX = Math.max(-kozuSak.hw + pukazBendo, Math.min(kozuSak.hw - pukazBendo, lokaX));
        lokaZ = Math.max(-kozuSak.hd + pukazBendo, Math.min(kozuSak.hd - pukazBendo, lokaZ));
        sef4X = sukf2qitaX + kosTafkaq * lokaX - sinTafkaq * lokaZ;
        sef4Z = sukf2qitaZ + sinTafkaq * lokaX + kosTafkaq * lokaZ;
        raqaL6da = sukf2qitaY + kozuSak.y;
      } else {
        raqaL6da = sukf2qitaY;
      }
    }

    k2fPiedaVaxafa(pieda, sef4X - masax2z.raqa.x, sef4Z - masax2z.raqa.z, vasakaTif, seheni);
    pieda.sahaxVem2 = 0o0;
    masax2z.raqa.x = sef4X;
    masax2z.raqa.z = sef4Z;
    const vaxafa = Math.min(0o1, vem2Vaxafa);
    masax2z.seheni = vaxafa;
    if ( vem2Vaxafa > 0o0 ) {
      k2fC2w2q(masax2z, Math.atan2(-( teruSefini * vaxafaL6da + ptamasaiSefini * vaxafaSefini ),
        -( teruL6da * vaxafaL6da + ptamasaiL6da * vaxafaSefini )), vasakaTif * 0o55/0o10);
    }

    if ( masax2z.surKOZU ) {
      masax2z.raqa.y += ( raqaL6da - masax2z.raqa.y ) * 0o3/0o20;
      masax2z.seheniY = 0o0;
      if ( Math.abs(masax2z.raqa.y - raqaL6da) < 0o1/0o2 ) masax2z.raqa.y = raqaL6da;
    } else {
      masax2z.seheniY -= 0o373 * vasakaTif;
      masax2z.raqa.y += masax2z.seheniY * vasakaTif;
      if ( masax2z.raqa.y <= raqaL6da ) {
        masax2z.raqa.y = raqaL6da;
        masax2z.seheniY = 0o0;
        masax2z.surKOZU = true;
      }
    }

    pieda.kula = pieda.kulaTabe = false;
    pieda.qun2 = !masax2z.surKOZU;
    vaxafaKatamaCatahaq(hapat6, masax2z, masax2z.raqa.y + masax2z.t2banuL6da, Math.sin(pieda.xafanitapu * 0o2) * 0o3 * vaxafa, false, raqaL6da + 0o40);
    const catahaqSefini = hapat6.catahaq.position.x - sukf2qitaX, catahaqKaq = hapat6.catahaq.position.z - sukf2qitaZ;
    CATAHAQN2K.set(catahaqSefini * kosTafkaq + catahaqKaq * sinTafkaq, hapat6.catahaq.position.y - sukf2qitaY,
      -catahaqSefini * sinTafkaq + catahaqKaq * kosTafkaq);
    tlak2Hakobe(c2h2Kanta.currentGroup, hakozu, hakozu.indexOf(kozuSak), CATAHAQN2K);

    let tsiikeCamutsa: CamutsaInfo | null = null;
    let tsiikeCamutsaH6kuni = 0o160;
    for ( const camutsa of c2h2Kanta.hacamu1a ) {
      const camutsaX = sukf2qitaX + kosTafkaq * camutsa.x - sinTafkaq * camutsa.z;
      const camutsaZ = sukf2qitaZ + sinTafkaq * camutsa.x + kosTafkaq * camutsa.z;
      const h6kuni = Math.hypot(masax2z.raqa.x - camutsaX, masax2z.raqa.z - camutsaZ);
      if ( h6kuni < tsiikeCamutsaH6kuni && Math.abs(kozuVasakaL6da - camutsa.y) < 0o120 ) {
        tsiikeCamutsaH6kuni = h6kuni;
        tsiikeCamutsa = { specX: sukf2qitaX, specZ: sukf2qitaZ, cosR: kosTafkaq, sinR: sinTafkaq, lokaX: camutsa.x, lokaZ: camutsa.z, y: camutsa.y, sefini: camutsa.sefini };
      }
    }
    masax2z.kmaTsiikeCamutsa = tsiikeCamutsa;
    let tsiikeM7x: M7xEro | null = null;
    let tsiikeM7xH6kuni = 0o200;
    for ( const m7xEro of c2h2Kanta.m7x ) {
      if ( m7xEro.kob6cam2 ) continue;
      const m7xX = sukf2qitaX + kosTafkaq * m7xEro.haxekuxa.x - sinTafkaq * m7xEro.haxekuxa.z;
      const m7xZ = sukf2qitaZ + sinTafkaq * m7xEro.haxekuxa.x + kosTafkaq * m7xEro.haxekuxa.z;
      const h6kuni = Math.hypot(masax2z.raqa.x - m7xX, masax2z.raqa.z - m7xZ);
      if ( h6kuni < tsiikeM7xH6kuni ) { tsiikeM7xH6kuni = h6kuni; tsiikeM7x = m7xEro; }
    }
    masax2z.kmaTsiikeM7x = tsiikeM7x;
    if ( tsiikeCamutsa ) {
      k2fAcik2(`<span class="catlaq">E</span> ` + skakef("zeFsata"));
      acik2Kfe.classList.add("laqazi");
    } else if ( tsiikeM7x ) {
      const kefc2kai = skakef("zeGeq");
      k2fAcik2(`<span class="catlaq">E</span> ${kefc2kai} ${skakef(m7xCatlaq(tsiikeM7x.vop2.key))}`);
      acik2Kfe.classList.add("laqazi");
    } else {
      k2fAcik2(`<span class="catlaq">E</span> ` + skakef("kamaSunta"));
      acik2Kfe.classList.add("laqazi");
    }
  }

  return { tona };
}
