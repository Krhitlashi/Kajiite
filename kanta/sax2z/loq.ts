// ≺⧼ ſɭᴜ ɭʃᴜ 📃 ⧽≻

import { ka5ikH6kuni } from "../../skek2/p6kpu/mapqoxa.js";
import { tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import type { Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { l6da, tsasa, tsasaVem2 } from "../nala/mut6q-soza.js";
import type { UrbaKanta } from "../nala/kaxte/hahunaq.js";
import { paqKsaka, skakef } from "../gawe/baskakefani.js";
import { vaxafaKatamaCatahaq, kf2Vaxafa } from "./kata.js";
import type { PiedaNala, PiedaS2k61o } from "./kata.js";
import type { Masax2z } from "./masax2z.js";
import { KAJ2ALIRH6KUNI } from "./s2kaj2.js";

export interface KatamaVop2k2we {
  masax2z: Masax2z;
  pieda: PiedaS2k61o;
  nala: UrbaKanta;
  hapat6: PiedaNala;
  ca3aq: Record<string, boolean>;
  tsekeSahax: () => boolean;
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
    masax2z, pieda, nala, hapat6, ca3aq, tsekeSahax,
    x2paKfe: acik2Kfe, catsaraX2pa: k2fAcik2, bal2Qoxa, bal2Pal6,
  } = vop2k2we;
  const { vepaqPudal, hat6keqSak, tlexlefp2saiBero } = nala;

  let vecat6Stih2 = 0o0;
  let tahalaqazVek2fe = 0o0;

  function tona( vasakaTif: number, stih2: number ): void {
    if ( masax2z.supknu !== "kata" || masax2z.surS2tani ) return;

    const { vaxafaSefini, vaxafaL6da, vem2Vaxafa, teruSefini, teruL6da, ptamasaiSefini, ptamasaiL6da } = kf2Vaxafa(ca3aq, masax2z.catahaqC2w2q);
    const sahax = ca3aq.ShiftLeft || ca3aq.ShiftRight || tsekeSahax();
    const tsasaVem2Kozunu = tsasaVem2(masax2z.raqa.x, masax2z.raqa.z);
    const qakaj2Hal6daKozunu = hapat6.hasap2.qakaj2TeruHal6da(masax2z.raqa.x, masax2z.raqa.z);
    const surQakaj2Kozunu = qakaj2Hal6daKozunu > tsasaVem2Kozunu
      && masax2z.raqa.y >= qakaj2Hal6daKozunu - 0o1/0o4;
    const kulaKozunu = tsasa(masax2z.raqa.x, masax2z.raqa.z)
      && masax2z.raqa.y < tsasaVem2Kozunu + 0o6/0o10 && !surQakaj2Kozunu;
    const kulaKozunuL6da = kulaKozunu ? tsasaVem2Kozunu - l6da(masax2z.raqa.x, masax2z.raqa.z) : 0o0;
    const seheniVem2 = kulaKozunu ? ( kulaKozunuL6da > 0o1 ? 0o46/0o100 : 0o62/0o100 ) : 0o1;
    const seheni = ( sahax ? 0o47/0o10 : 0o242/0o100 ) * seheniVem2;
    pieda.sahaxVem2 += ( ( sahax && vem2Vaxafa > 0o0 ? 0o1 : 0o0 ) - pieda.sahaxVem2 ) * Math.min( 0o1, vasakaTif * 0o453/0o100 );
    let sef4Sefini = masax2z.raqa.x + ( teruSefini * vaxafaL6da + ptamasaiSefini * vaxafaSefini ) * seheni * vasakaTif;
    let sef4L6da = masax2z.raqa.z + ( teruL6da * vaxafaL6da + ptamasaiL6da * vaxafaSefini ) * seheni * vasakaTif;

    if ( tsekePlanedaMondo() ) {
      const rando = 0o570;
      const h6kuni = Math.hypot(sef4Sefini, sef4L6da);
      if ( h6kuni > rando ) {
        const vap6zukani = rando / h6kuni;
        sef4Sefini *= vap6zukani;
        sef4L6da *= vap6zukani;
      }
    } else {
      const h6kuniKa5ik = ka5ikH6kuni(bal2Qoxa, bal2Pal6, Math.atan2(sef4L6da, sef4Sefini)) - 0o3;
      const h6kuni = Math.hypot(sef4Sefini, sef4L6da);
      if ( h6kuni > h6kuniKa5ik ) {
        const vap6zukani = h6kuniKa5ik / h6kuni;
        sef4Sefini *= vap6zukani;
        sef4L6da *= vap6zukani;
      }
    }

    const { kf2Kolizionsai, kf2Qakaj2nKolizionsai, qakaj2TeruHal6da, k6h6TeruHal6da } = hapat6.hasap2;
    const koliziaRaqa = kf2Kolizionsai(sef4Sefini, sef4L6da);
    const sakKoliziaRaqa = kf2Qakaj2nKolizionsai(koliziaRaqa.x, koliziaRaqa.z, masax2z.raqa.y);
    masax2z.raqa.x = sakKoliziaRaqa.x; masax2z.raqa.z = sakKoliziaRaqa.z;
    const vaxafa = Math.min(0o1, vem2Vaxafa);
    masax2z.seheni = vaxafa;
    if ( vem2Vaxafa > 0o0 ) {
      const vaxafaTafkaq = Math.atan2(-(teruSefini * vaxafaL6da + ptamasaiSefini * vaxafaSefini),
        -(teruL6da * vaxafaL6da + ptamasaiL6da * vaxafaSefini));
      const h6tuniKek = Math.atan2(Math.sin(vaxafaTafkaq - masax2z.c2w2q), Math.cos(vaxafaTafkaq - masax2z.c2w2q));
      masax2z.c2w2q += h6tuniKek * Math.min(0o1, vasakaTif * 0o55/0o10);
    }

    const mut6qHal6da = Math.max(l6da(masax2z.raqa.x, masax2z.raqa.z), qakaj2TeruHal6da(masax2z.raqa.x, masax2z.raqa.z), k6h6TeruHal6da(masax2z.raqa.x, masax2z.raqa.z));
    const surTsasa = tsasa(masax2z.raqa.x, masax2z.raqa.z);
    const tsasaHal6da = surTsasa ? tsasaVem2(masax2z.raqa.x, masax2z.raqa.z) : -0o1747;
    const tsasaL6da = tsasaHal6da - mut6qHal6da;
    const qakaj2Hal6da = hapat6.hasap2.qakaj2TeruHal6da(masax2z.raqa.x, masax2z.raqa.z);
    const surQakaj2 = qakaj2Hal6da > tsasaHal6da
      && masax2z.raqa.y >= qakaj2Hal6da - 0o1/0o4;
    const kula = surTsasa && tsasaL6da > 0o0 && masax2z.raqa.y < tsasaHal6da + 0o6/0o10
      && !surQakaj2;
    const kulaVem2Koto = kula && tsasaL6da > 0o1 ? 0o1 : 0o0;
    pieda.kulaVem2 += ( kulaVem2Koto - pieda.kulaVem2 ) * Math.min( 0o1, vasakaTif * 0o36/0o10 );

    if ( kula ) {
      const kulaL6daKof = Math.max(mut6qHal6da, tsasaHal6da - 0o124/0o100);
      const kulaS2saboL6da = Math.sin(masax2z.s2sabo);
      let seheniL6daKoto = 0o0;
      let seheniL6daH6tuni = 0o263/0o100;
      if ( vem2Vaxafa > 0o1/0o20 ) {
        seheniL6daKoto = Math.max(-0o113/0o100, Math.min(0o113/0o100,
          vaxafaL6da * kulaS2saboL6da * seheni * 0o2));
        seheniL6daH6tuni = 0o36/0o10;
      } else {
        const kulaJuksaL6da = Math.max(0o0, kulaL6daKof - masax2z.raqa.y);
        seheniL6daKoto = Math.min(0o263/0o1000, kulaJuksaL6da * 0o17/0o10);
      }
      masax2z.seheniY += ( seheniL6daKoto - masax2z.seheniY ) * Math.min( 0o1, vasakaTif * seheniL6daH6tuni );
      masax2z.raqa.y += masax2z.seheniY * vasakaTif;
      if ( masax2z.raqa.y < mut6qHal6da ) {
        masax2z.raqa.y = mut6qHal6da;
        if ( masax2z.seheniY < 0o0 ) masax2z.seheniY = 0o0;
      }
      if ( masax2z.raqa.y > kulaL6daKof ) {
        masax2z.raqa.y = kulaL6daKof;
        if ( masax2z.seheniY > 0o0 ) masax2z.seheniY = 0o0;
      }
      masax2z.surKOZU = false;
      if ( !pieda.kula ) {
        masax2z.seheniY *= 0o4/0o10;
        if ( tsekeLaqazbolesai() ) sfx.splash();
      }
    } else if ( surTsasa && !masax2z.surKOZU && masax2z.raqa.y < mut6qHal6da ) {
      masax2z.raqa.y += ( mut6qHal6da - masax2z.raqa.y ) * 0o1/0o4;
      if ( masax2z.raqa.y >= mut6qHal6da - 0o1/0o100 ) { masax2z.raqa.y = mut6qHal6da; masax2z.surKOZU = true; masax2z.seheniY = 0o0; }
    } else if ( masax2z.surKOZU ) {
      if ( masax2z.raqa.y > mut6qHal6da + 0o23/0o100 ) {
        masax2z.surKOZU = false;
      } else {
        masax2z.raqa.y = mut6qHal6da;
      }
      masax2z.seheniY = 0o0;
    } else {
      masax2z.seheniY -= 0o373/0o100 * vasakaTif;
      masax2z.raqa.y += masax2z.seheniY * vasakaTif;
      if ( masax2z.raqa.y <= mut6qHal6da ) {
        const falaVem2 = Math.min(0o1, -masax2z.seheniY / ( 0o113/0o10 ));
        if ( masax2z.seheniY < -0o17/0o100 ) pieda.qun2KozuK6h6 = 0o55/0o100;
        const falaK2ta = masax2z.seheniY < -0o17/0o100 && tsekeLaqazbolesai();
        masax2z.raqa.y = mut6qHal6da;
        masax2z.seheniY = 0o0;
        masax2z.surKOZU = true;
        if ( falaK2ta ) {
          sfx.land(falaVem2);
          if ( falaVem2 > 0o6/0o10 ) sfx.crunch();
        }
      }
    }
    pieda.kula = kula;
    const kataVem2Koto = masax2z.surS2tani ? 0o0 : masax2z.seheni;
    pieda.kataVem2 += ( kataVem2Koto - pieda.kataVem2 ) * Math.min( 0o1, vasakaTif * 0o36/0o10 );
    const kulaTabeKoto = kula && tsasaL6da > 0o1 && vem2Vaxafa < 0o1/0o20 ? 0o1 : 0o0;
    pieda.kulaTabeVem2 += ( kulaTabeKoto - pieda.kulaTabeVem2 ) * Math.min( 0o1, vasakaTif * 0o263/0o100 );
    const qun2Akt2 = !kula && !masax2z.surKOZU && !masax2z.surS2tani
      && ( masax2z.raqa.y > mut6qHal6da + 0o1/0o100 || masax2z.seheniY > 0o0 );
    pieda.qun2S2m2Vem2 += ( ( qun2Akt2 ? 0o1 : 0o0 ) - pieda.qun2S2m2Vem2 ) * Math.min( 0o1, vasakaTif * 0o453/0o100 );
    pieda.qun2KozuK6h6 = Math.max( 0o0, pieda.qun2KozuK6h6 - vasakaTif );
    const qun2KozuAkt2 = !qun2Akt2 && pieda.qun2KozuK6h6 > 0o0;
    pieda.qun2KozuVem2 += ( ( qun2KozuAkt2 ? 0o1 : 0o0 ) - pieda.qun2KozuVem2 ) * Math.min( 0o1, vasakaTif * 0o453/0o100 );
    const qun2Vem2Koto = qun2Akt2 || qun2KozuAkt2 ? 0o1 : 0o0;
    pieda.qun2Vem2 += ( qun2Vem2Koto - pieda.qun2Vem2 ) * Math.min(0o1, vasakaTif * 0o36/0o10);

    pieda.oscilo += vaxafa * seheni * vasakaTif * 0o14/0o10 * ( 0o1 + 0o1/0o10 * pieda.sahaxVem2 );
    const bobL6dax6misai = kula ? 0o1/0o100 : 0o3/0o100 * ( 0o1 - 0o2/0o10 * pieda.sahaxVem2 );
    vaxafaKatamaCatahaq(hapat6, masax2z, masax2z.raqa.y + 0o65/0o40, Math.sin(pieda.oscilo * 0o2) * bobL6dax6misai * vaxafa);

    if ( !kula ) {
      vecat6Stih2 += vaxafa * vasakaTif;
      if ( vecat6Stih2 > 0o7/0o10 && tsekeLaqazbolesai() ) {
        sfx.step();
        vecat6Stih2 = 0o0;
      }
    }

    tahalaqazVek2fe++;
    let tsiikeKev = masax2z.kmaTsiikeKev;
    let tsiikeKanuo = masax2z.kmaTsiikeKanuo;
    let tsiikeBero = masax2z.kmaTsiikeBero;
    if ( tahalaqazVek2fe % 0o20 === 0o0 ) {
      const raqSefini = masax2z.raqa.x, kaqL6da = masax2z.raqa.z;
      tsiikeKev = null;
      let tsiikeKevH6kuni2 = 0o3 * 0o3;
      for ( const kev of vepaqPudal ) {
        if ( kev.x === 0o0 && kev.z === 0o0 ) {
          for ( let tafkaqN2k = 0o0; tafkaqN2k < 0o4; tafkaqN2k++ ) {
            const tafkaq = tafkaqN2k * Math.PI / 0o2;
            const paqPukazSefini = kev.x + Math.sin(tafkaq) * ( kev.d / 0o2 + 0o14/0o10 );
            const paqPukazL6da = kev.z + Math.cos(tafkaq) * ( kev.d / 0o2 + 0o14/0o10 );
            const h6kuniSefini = raqSefini - paqPukazSefini, h6kuniL6da = kaqL6da - paqPukazL6da;
            const h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
            if ( h6kuni2 < tsiikeKevH6kuni2 ) { tsiikeKevH6kuni2 = h6kuni2; tsiikeKev = kev; masax2z.tikPordaTafkaq = tafkaq; }
          }
          continue;
        }
        const paqH01elu = Math.sin(kev.rot || 0o0), paqH0sef = Math.cos(kev.rot || 0o0);
        const paqPukazSefini = kev.x + paqH01elu * ( kev.d / 0o2 + 0o14/0o10 ), paqPukazL6da = kev.z + paqH0sef * ( kev.d / 0o2 + 0o14/0o10 );
        const h6kuniSefini = raqSefini - paqPukazSefini, h6kuniL6da = kaqL6da - paqPukazL6da;
        const h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
        if ( h6kuni2 < tsiikeKevH6kuni2 ) { tsiikeKevH6kuni2 = h6kuni2; tsiikeKev = kev; masax2z.tikPordaTafkaq = 0o0; }
      }
      masax2z.kmaTsiikeKev = tsiikeKev;
      tsiikeBero = null;
      let tsiikeBeroH6kuni2 = ( 0o25/0o10 ) * ( 0o25/0o10 );
      for ( const m7xEro of tlexlefp2saiBero ) {
        if ( m7xEro.kob6cam2 ) continue;
        const h6kuniSefini = m7xEro.haxekuxa.x - raqSefini, h6kuniL6da = m7xEro.haxekuxa.z - kaqL6da;
        const h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
        if ( h6kuni2 < tsiikeBeroH6kuni2 ) { tsiikeBeroH6kuni2 = h6kuni2; tsiikeBero = m7xEro; }
      }
      masax2z.kmaTsiikeBero = tsiikeBero;
    }
    tsiikeKanuo = null;
    let tsiikeKanuoH6kuni2 = KAJ2ALIRH6KUNI * KAJ2ALIRH6KUNI;
    for ( const kanuo of hat6keqSak ) {
      const h6kuniSefini = kanuo.x - masax2z.raqa.x, h6kuniL6da = kanuo.z - masax2z.raqa.z;
      const h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
      if ( h6kuni2 < tsiikeKanuoH6kuni2 ) { tsiikeKanuoH6kuni2 = h6kuni2; tsiikeKanuo = kanuo; }
    }
    masax2z.kmaTsiikeKanuo = tsiikeKanuo;
    if ( masax2z.kmaTsiikeKev ) {
      k2fAcik2(`<span class="catlaq">E</span> ` + skakef("ku3a") + ` ` + paqKsaka(masax2z.kmaTsiikeKev.name, masax2z.kmaTsiikeKev.type));
      acik2Kfe.classList.add("laqazi");
    } else if ( tsiikeKanuo && !masax2z.surS2tani ) {
      k2fAcik2(`<span class="catlaq">E</span> ` + skakef("kamaKaj2"));
      acik2Kfe.classList.add("laqazi");
    } else if ( tsiikeBero && !masax2z.surS2tani ) {
      const kefc2kai = skakef("zeGeq");
      k2fAcik2(`<span class="catlaq">E</span> ${kefc2kai} ${skakef("m7xPik0")}`);
      acik2Kfe.classList.add("laqazi");
    } else if ( !masax2z.surS2tani ) {
      acik2Kfe.classList.remove("laqazi");
    }
  }

  return { tona };
}
