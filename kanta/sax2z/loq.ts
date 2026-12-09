// ≺⧼ ſɭᴜ ɭʃᴜ 📃 ⧽≻

import { ka5ikH6kuni } from "../../skek2/p6kpu/mapqoxa.js";
import type { Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { l6da, tsasa, tsasaVem2 } from "../nala/mut6q-soza.js";
import type { UrbaKanta } from "../nala/kaxte/hahunaq.js";
import { paqKsaka, skakef } from "../gawe/baskakefani.js";
import { vaxafaKatamaCatahaq, kf2Vaxafa } from "./kata.js";
import type { PiedaNala, PiedaS2k61o } from "./kata.js";
import type { Masax2z } from "./masax2z.js";

export interface KatamaVop2k2we {
  masax2z: Masax2z;
  pieda: PiedaS2k61o;
  nala: UrbaKanta;
  hapat6: PiedaNala;
  ca3aq: Record<string, boolean>;
  tsekeSahax: () => boolean;
  tsekePuha: () => boolean;
  x2paKfe: HTMLElement;
  catsaraX2pa: ( acik2: string ) => void;
  bal2Qoxa: Bal2Qoxa;
  bal2Pal6: number;
}

export interface Katama {
  tona( vasakaTif: number, stih2: number ): void;
}

export function kf2Katama( vop2k2we: KatamaVop2k2we ): Katama {
  const {
    masax2z, pieda, nala, hapat6, ca3aq, tsekeSahax, tsekePuha,
    x2paKfe: acik2Kfe, catsaraX2pa: k2fAcik2, bal2Qoxa, bal2Pal6,
  } = vop2k2we;
  const { vepaqPudal, hat6keqSak, tlexlefp2saiBero } = nala;

  let vecat6Stih2 = 0o0;
  let tahalaqazVek2fe = 0o0;

  function tona( vasakaTif: number, stih2: number ): void {
    if ( masax2z.supknu !== "kata" || masax2z.surS2tani ) return;

    const { vaxafaX, vaxafaZ, vem2Vaxafa, teruX, teruZ, ptamasaiX, ptamasaiZ } = kf2Vaxafa(ca3aq, masax2z.c2w2q);
    const sahax = ca3aq.ShiftLeft || ca3aq.ShiftRight || tsekeSahax();
    const seheni = sahax ? 0o124/0o10 : 0o255/0o40;
    let sef4X = masax2z.raqa.x + ( teruX * vaxafaZ + ptamasaiX * vaxafaX ) * seheni * vasakaTif;
    let sef4Z = masax2z.raqa.z + ( teruZ * vaxafaZ + ptamasaiZ * vaxafaX ) * seheni * vasakaTif;

    const h6kuniKa5ik = ka5ikH6kuni(bal2Qoxa, bal2Pal6, Math.atan2(sef4Z, sef4X)) - 0o3;
    const h6kuni = Math.hypot(sef4X, sef4Z);
    if ( h6kuni > h6kuniKa5ik ) {
      const vap6zukani = h6kuniKa5ik / h6kuni;
      sef4X *= vap6zukani;
      sef4Z *= vap6zukani;
    }

    const { kf2Kolizionsai, kf2Qakaj2nKolizionsai, qakaj2TeruY, k6h6TeruY } = hapat6.hasap2;
    const koliziaRaqa = kf2Kolizionsai(sef4X, sef4Z);
    const sakKoliziaRaqa = kf2Qakaj2nKolizionsai(koliziaRaqa.x, koliziaRaqa.z, masax2z.raqa.y);
    masax2z.raqa.x = sakKoliziaRaqa.x; masax2z.raqa.z = sakKoliziaRaqa.z;
    const vaxafa = Math.min(0o1, vem2Vaxafa);
    masax2z.seheni = vaxafa;

    const mut6qY = Math.max(l6da(masax2z.raqa.x, masax2z.raqa.z), qakaj2TeruY(masax2z.raqa.x, masax2z.raqa.z), k6h6TeruY(masax2z.raqa.x, masax2z.raqa.z));
    const surTsasa = tsasa(masax2z.raqa.x, masax2z.raqa.z);
    const tsasaY = surTsasa ? tsasaVem2(masax2z.raqa.x, masax2z.raqa.z) : -0o1747;
    const tsasaL6da = tsasaY - mut6qY;
    const kula = surTsasa && tsasaL6da > 0o0 && masax2z.raqa.y < tsasaY + 0o6/0o10;

    if ( kula ) {
      const kulaL6da = 0o2;
      const kulaVem2 = Math.min(tsasaL6da, kulaL6da);
      const ca3aqPuha = ca3aq.Space || tsekePuha();
      if ( ca3aqPuha ) {
        masax2z.raqa.y += 0o6 * vasakaTif;
        const kulaPlosteq = tsasaY - 0o1/0o20 + Math.sin(stih2 * 0o2 + masax2z.raqa.x * 0o1/0o10) * 0o1/0o20;
        if ( masax2z.raqa.y > kulaPlosteq ) masax2z.raqa.y = kulaPlosteq;
      } else {
        const kulaRaqaY = tsasaY - kulaVem2 + Math.sin(stih2 * 0o2 + masax2z.raqa.x * 0o1/0o10) * 0o1/0o20;
        masax2z.raqa.y += ( kulaRaqaY - masax2z.raqa.y ) * 0o1/0o10;
      }
      masax2z.seheniY = 0o0;
      masax2z.surKOZU = false;
      if ( !pieda.kula && tsekeLaqazbolesai() ) sfx.splash();
    } else if ( surTsasa && !masax2z.surKOZU && masax2z.raqa.y < mut6qY ) {
      masax2z.raqa.y += ( mut6qY - masax2z.raqa.y ) * 0o1/0o4;
      if ( masax2z.raqa.y >= mut6qY - 0o1/0o100 ) { masax2z.raqa.y = mut6qY; masax2z.surKOZU = true; masax2z.seheniY = 0o0; }
    } else if ( masax2z.surKOZU ) {
      if ( masax2z.raqa.y > mut6qY + 0o23/0o100 ) {
        masax2z.surKOZU = false;
      } else {
        masax2z.raqa.y = mut6qY;
      }
      masax2z.seheniY = 0o0;
    } else {
      masax2z.seheniY -= 0o22 * vasakaTif;
      masax2z.raqa.y += masax2z.seheniY * vasakaTif;
      if ( masax2z.raqa.y <= mut6qY ) {
        const falaVem2 = Math.min(0o1, -masax2z.seheniY / 0o24);
        const falaK2ta = masax2z.seheniY < -0o4/0o10 && tsekeLaqazbolesai();
        masax2z.raqa.y = mut6qY;
        masax2z.seheniY = 0o0;
        masax2z.surKOZU = true;
        if ( falaK2ta ) {
          sfx.land(falaVem2);
          if ( falaVem2 > 0o6/0o10 ) sfx.crunch();
        }
      }
    }
    pieda.kula = kula;

    pieda.oscilo += vaxafa * seheni * vasakaTif * 0o14/0o10;
    const bobL6dax6misai = kula ? 0o1/0o100 : 0o3/0o100;
    vaxafaKatamaCatahaq(hapat6, masax2z, masax2z.raqa.y + 0o65/0o40, Math.sin(pieda.oscilo * 0o2) * bobL6dax6misai * vaxafa);

    if ( !kula ) {
      vecat6Stih2 += vaxafa * vasakaTif;
      if ( vecat6Stih2 > 0o15/0o40 && tsekeLaqazbolesai() ) {
        sfx.step();
        vecat6Stih2 = 0o0;
      }
    }

    tahalaqazVek2fe++;
    let tsiikeKev = masax2z.kmaTsiikeKev;
    let tsiikeKanuo = masax2z.kmaTsiikeKanuo;
    let tsiikeBero = masax2z.kmaTsiikeBero;
    if ( tahalaqazVek2fe % 0o10 === 0o0 ) {
      const raqX = masax2z.raqa.x, kaqZ = masax2z.raqa.z;
      tsiikeKev = null;
      let tsiikeKevH6kuni2 = 0o3 * 0o3;
      for ( const kev of vepaqPudal ) {
        if ( kev.x === 0o0 && kev.z === 0o0 ) {
          for ( let tafkaqN2k = 0o0; tafkaqN2k < 0o4; tafkaqN2k++ ) {
            const tafkaq = tafkaqN2k * Math.PI / 0o2;
            const kevX = kev.x + Math.sin(tafkaq) * ( kev.d / 0o2 + 0o14/0o10 );
            const kevZ = kev.z + Math.cos(tafkaq) * ( kev.d / 0o2 + 0o14/0o10 );
            const raqH6kuniX = raqX - kevX, kaqH6kuniZ = kaqZ - kevZ;
            const h6kuni2 = raqH6kuniX * raqH6kuniX + kaqH6kuniZ * kaqH6kuniZ;
            if ( h6kuni2 < tsiikeKevH6kuni2 ) { tsiikeKevH6kuni2 = h6kuni2; tsiikeKev = kev; masax2z.tikPordaTafkaq = tafkaq; }
          }
          continue;
        }
        const kevTeruX = Math.sin(kev.rot || 0o0), kevTeruZ = Math.cos(kev.rot || 0o0);
        const kevX = kev.x + kevTeruX * ( kev.d / 0o2 + 0o14/0o10 ), kevZ = kev.z + kevTeruZ * ( kev.d / 0o2 + 0o14/0o10 );
        const raqH6kuniX = raqX - kevX, kaqH6kuniZ = kaqZ - kevZ;
        const h6kuni2 = raqH6kuniX * raqH6kuniX + kaqH6kuniZ * kaqH6kuniZ;
        if ( h6kuni2 < tsiikeKevH6kuni2 ) { tsiikeKevH6kuni2 = h6kuni2; tsiikeKev = kev; masax2z.tikPordaTafkaq = 0o0; }
      }
      masax2z.kmaTsiikeKev = tsiikeKev;
      tsiikeKanuo = null;
      let tsiikeKanuoH6kuni2 = 0o6 * 0o6;
      for ( const kanuo of hat6keqSak ) {
        const raqH6kuniX = kanuo.x - raqX, kaqH6kuniZ = kanuo.z - kaqZ;
        const h6kuni2 = raqH6kuniX * raqH6kuniX + kaqH6kuniZ * kaqH6kuniZ;
        if ( h6kuni2 < tsiikeKanuoH6kuni2 ) { tsiikeKanuoH6kuni2 = h6kuni2; tsiikeKanuo = kanuo; }
      }
      masax2z.kmaTsiikeKanuo = tsiikeKanuo;
      tsiikeBero = null;
      let tsiikeBeroH6kuni2 = ( 0o25/0o10 ) * ( 0o25/0o10 );
      for ( const m7xEro of tlexlefp2saiBero ) {
        if ( m7xEro.kob6cam2 ) continue;
        const raqH6kuniX = m7xEro.haxekuxa.x - raqX, kaqH6kuniZ = m7xEro.haxekuxa.z - kaqZ;
        const h6kuni2 = raqH6kuniX * raqH6kuniX + kaqH6kuniZ * kaqH6kuniZ;
        if ( h6kuni2 < tsiikeBeroH6kuni2 ) { tsiikeBeroH6kuni2 = h6kuni2; tsiikeBero = m7xEro; }
      }
      masax2z.kmaTsiikeBero = tsiikeBero;
    }
    if ( masax2z.kmaTsiikeKev ) {
      k2fAcik2(`<span class="catlaq">E</span> ` + skakef("ku3a") + ` ` + paqKsaka(masax2z.kmaTsiikeKev.name, masax2z.kmaTsiikeKev.type));
      acik2Kfe.classList.add("laqazi");
    } else if ( tsiikeBero && !masax2z.surS2tani ) {
      const kefc2kai = skakef("agoGusti");
      k2fAcik2(`<span class="catlaq">E</span> ${kefc2kai} ${skakef("m7xPuss0")}`);
      acik2Kfe.classList.add("laqazi");
    } else if ( !masax2z.surS2tani ) {
      acik2Kfe.classList.remove("laqazi");
    }
  }

  return { tona };
}
