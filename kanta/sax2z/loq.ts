// ≺⧼ ſɭᴜ ɭʃᴜ 📃 ⧽≻

import { ka5ikH6kuni } from "../../skek2/p6kpu/mapqoxa.js";
import { tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import type { Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { l6da, tsasa, tsasaVem2 } from "../nala/mut6q-soza.js";
import type { UrbaKanta } from "../nala/kaxte/hahunaq.js";
import { paqKsaka, skakef } from "../gawe/baskakefani.js";
import { k2fPiedaVaxafa, vaxafaKatamaCatahaq, kf2Vaxafa } from "./kata.js";
import type { PiedaNala, PiedaS2k61o } from "./kata.js";
import type { Masax2z } from "./masax2z.js";
import { KAJ2ALIRH6KUNI } from "./s2kaj2.js";
import { k2fVejaqoKata, kf2VejaqoS2k61o, kf2VejaqoSoza } from "./vejaqo.js";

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

  let vejaqoSlaf = 0o0;
  let seheniSefini = 0o0, seheniKaq = 0o0;
  let kulaKata = false;
  let tahalaqazVek2fe = 0o0;

  // ⟪ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ 🧗 📃 ⟫

  const kf2KozuHal6da = ( sefini: number, l6daKaq: number ): number => Math.max(l6da(sefini, l6daKaq),
    hapat6.hasap2.qakaj2TeruHal6da(sefini, l6daKaq), hapat6.hasap2.k6h6TeruHal6da(sefini, l6daKaq));

  function k2fC2w2q( c2w2qKoto: number, vem2: number ): void {
    masax2z.c2w2q += Math.atan2(Math.sin(c2w2qKoto - masax2z.c2w2q), Math.cos(c2w2qKoto - masax2z.c2w2q)) * Math.min(0o1, vem2);
  }

  function fu36Vejaqo(): void {
    masax2z.vejaqo = null;
    masax2z.seheniY = 0o0;
    masax2z.surKOZU = false;
    vejaqoSlaf = 0o1;
  }

  function tonaVejaqo( vasakaTif: number ): void {
    const { vejaqo, raqa } = masax2z;
    if ( !vejaqo ) return;
    const { vaxafaSefini, vaxafaL6da, vem2Vaxafa } = kf2Vaxafa(ca3aq, masax2z.catahaqC2w2q);
    const kozunuL6da = raqa.y, kozunuVejaqo = vejaqo.l6da;
    seheniSefini = seheniKaq = 0o0;
    const xaqadi = k2fVejaqoKata(vejaqo, raqa, { l6da: vaxafaL6da, kanto: vaxafaSefini,
      sahax: ca3aq.ShiftLeft || ca3aq.ShiftRight || tsekeSahax(), tif: vasakaTif });
    k2fC2w2q(vejaqo.raqa.c2w2q, vasakaTif * 0o10);
    masax2z.seheni = Math.min(0o1, vem2Vaxafa);
    masax2z.seheniY = 0o0;
    pieda.vaxafa = 0o0;
    pieda.kula = pieda.kulaTabe = pieda.qun2 = false;
    masax2z.surKOZU = false;
    if ( tsekeLaqazbolesai() && Math.floor(vejaqo.l6da / 0o22) !== Math.floor(kozunuVejaqo / 0o22) ) sfx.step();
    const kozuL6da = kf2KozuHal6da(raqa.x, raqa.z);
    const kulaL6da = tsasa(raqa.x, raqa.z) ? tsasaVem2(raqa.x, raqa.z) - 0o124 : -Infinity;
    if ( xaqadi === "teru" ) {
      masax2z.vejaqo = null;
      raqa.y = kozuL6da;
      masax2z.surKOZU = true;
    } else if ( masax2z.vejaqoKoto && vejaqo.pukaz === 0o0 ) {
      fu36Vejaqo();
    } else if ( vaxafaL6da < 0o0 && vejaqo.pukaz === 0o0 && raqa.y <= Math.max(kozuL6da, kulaL6da) ) {
      raqa.y = Math.max(kozuL6da, kulaL6da);
      fu36Vejaqo();
      masax2z.surKOZU = kozuL6da >= kulaL6da;
    } else if ( vejaqo.pukaz === 0o0 && raqa.y < kozuL6da ) {
      raqa.y = Math.max(kozunuL6da, Math.min(kozuL6da, raqa.y + vasakaTif * 0o200));
    }
    masax2z.vejaqoKoto = false;
    masax2z.kmaTsiikeVejaqo = null;
    vaxafaKatamaCatahaq(hapat6, masax2z, raqa.y + masax2z.t2banuL6da, 0o0);
    acik2Kfe.classList.remove("laqazi");
  }

  function tona( vasakaTif: number, stih2: number ): void {
    if ( masax2z.supknu !== "kata" || masax2z.surS2tani ) {
      masax2z.vejaqo = masax2z.kmaTsiikeVejaqo = null;
      masax2z.vejaqoKoto = false;
      seheniSefini = seheniKaq = 0o0;
      return;
    }
    if ( masax2z.vejaqo ) {
      tonaVejaqo(vasakaTif);
      if ( masax2z.vejaqo ) return;
    }

    const { vaxafaSefini, vaxafaL6da, vem2Vaxafa, teruSefini, teruL6da, ptamasaiSefini, ptamasaiL6da } = kf2Vaxafa(ca3aq, masax2z.catahaqC2w2q);
    const sahax = ca3aq.ShiftLeft || ca3aq.ShiftRight || tsekeSahax();
    const tsasaVem2Kozunu = tsasaVem2(masax2z.raqa.x, masax2z.raqa.z);
    const qakaj2Hal6daKozunu = hapat6.hasap2.qakaj2TeruHal6da(masax2z.raqa.x, masax2z.raqa.z);
    const surQakaj2Kozunu = qakaj2Hal6daKozunu > tsasaVem2Kozunu
      && masax2z.raqa.y >= qakaj2Hal6daKozunu - 0o20;
    const kulaKozunu = tsasa(masax2z.raqa.x, masax2z.raqa.z)
      && masax2z.raqa.y < tsasaVem2Kozunu + 0o60 && !surQakaj2Kozunu;
    const kulaKozunuL6da = kulaKozunu ? tsasaVem2Kozunu - l6da(masax2z.raqa.x, masax2z.raqa.z) : 0o0;
    const seheniVem2 = kulaKozunu ? ( kulaKozunuL6da > 0o100 ? 0o46/0o100 : 0o62/0o100 ) : 0o1;
    const seheni = ( sahax ? 0o470 : 0o242 ) * seheniVem2;
    pieda.sahaxVem2 += ( ( sahax && vem2Vaxafa > 0o0 ? 0o1 : 0o0 ) - pieda.sahaxVem2 ) * Math.min( 0o1, vasakaTif * 0o453/0o100 );
    const seheniSlaf = 0o1 - Math.exp(-vasakaTif * ( kulaKozunu ? 0o6 : masax2z.surKOZU ? 0o12 : 0o3 ));
    seheniSefini += ( ( teruSefini * vaxafaL6da + ptamasaiSefini * vaxafaSefini ) * seheni - seheniSefini ) * seheniSlaf;
    seheniKaq += ( ( teruL6da * vaxafaL6da + ptamasaiL6da * vaxafaSefini ) * seheni - seheniKaq ) * seheniSlaf;
    const seheniKoto = Math.hypot(seheniSefini, seheniKaq);
    if ( vem2Vaxafa === 0o0 && seheniKoto < 0o4 ) seheniSefini = seheniKaq = 0o0;
    let sef4Sefini = masax2z.raqa.x + seheniSefini * vasakaTif;
    let sef4L6da = masax2z.raqa.z + seheniKaq * vasakaTif;

    if ( tsekePlanedaMondo() ) {
      const rando = 0o57000;
      const h6kuni = Math.hypot(sef4Sefini, sef4L6da);
      if ( h6kuni > rando ) {
        const vap6zukani = rando / h6kuni;
        sef4Sefini *= vap6zukani;
        sef4L6da *= vap6zukani;
      }
    } else {
      const h6kuniKa5ik = ka5ikH6kuni(bal2Qoxa, bal2Pal6, Math.atan2(sef4L6da, sef4Sefini)) - 0o300;
      const h6kuni = Math.hypot(sef4Sefini, sef4L6da);
      if ( h6kuni > h6kuniKa5ik ) {
        const vap6zukani = h6kuniKa5ik / h6kuni;
        sef4Sefini *= vap6zukani;
        sef4L6da *= vap6zukani;
      }
    }

    const { kf2Kolizionsai, kf2Qakaj2nKolizionsai } = hapat6.hasap2;
    const koliziaRaqa = kf2Kolizionsai(sef4Sefini, sef4L6da);
    const sakKoliziaRaqa = kf2Qakaj2nKolizionsai(koliziaRaqa.x, koliziaRaqa.z, masax2z.raqa.y);
    vejaqoSlaf = Math.max(0o0, vejaqoSlaf - vasakaTif * 0o1/0o2);
    const koliziaVem2 = vejaqoSlaf > 0o0 ? 0o1 - vejaqoSlaf * Math.exp(-vasakaTif * 0o4) : 0o1;
    const raqaSefini = sef4Sefini + ( sakKoliziaRaqa.x - sef4Sefini ) * koliziaVem2;
    const raqaL6da = sef4L6da + ( sakKoliziaRaqa.z - sef4L6da ) * koliziaVem2;
    const kozu = k2fPiedaVaxafa(pieda, raqaSefini - masax2z.raqa.x, raqaL6da - masax2z.raqa.z, vasakaTif, seheniKoto);
    // ⟨ ſɭɜ j͐ʃɹ 📃 ⟩
    if ( vasakaTif > 0o0 && pieda.vaxafa < seheniKoto * 0o1/0o2 ) { seheniSefini *= 0o1/0o2; seheniKaq *= 0o1/0o2; }
    masax2z.raqa.x = raqaSefini; masax2z.raqa.z = raqaL6da;
    const vaxafa = Math.min(0o1, vem2Vaxafa);
    masax2z.seheni = vaxafa;
    if ( vem2Vaxafa > 0o0 ) {
      const vaxafaTafkaq = Math.atan2(-(teruSefini * vaxafaL6da + ptamasaiSefini * vaxafaSefini),
        -(teruL6da * vaxafaL6da + ptamasaiL6da * vaxafaSefini));
      k2fC2w2q(vaxafaTafkaq, vasakaTif * 0o55/0o10);
    }

    const mut6qHal6da = kf2KozuHal6da(masax2z.raqa.x, masax2z.raqa.z);
    const surTsasa = tsasa(masax2z.raqa.x, masax2z.raqa.z);
    const tsasaHal6da = surTsasa ? tsasaVem2(masax2z.raqa.x, masax2z.raqa.z) : -0o174700;
    const tsasaL6da = tsasaHal6da - mut6qHal6da;
    const qakaj2Hal6da = hapat6.hasap2.qakaj2TeruHal6da(masax2z.raqa.x, masax2z.raqa.z);
    const surQakaj2 = qakaj2Hal6da > tsasaHal6da
      && masax2z.raqa.y >= qakaj2Hal6da - 0o20;
    const kula = surTsasa && tsasaL6da > 0o0 && masax2z.raqa.y < tsasaHal6da + 0o60
      && !surQakaj2;

    const kulaKozunuS2k61o = kulaKata;
    const kulaL6daKof = Math.max(mut6qHal6da, tsasaHal6da - 0o124), kulaS2lo = masax2z.raqa.y > kulaL6daKof + 0o1;
    const qun2Kula = kula && masax2z.raqa.y > kulaL6daKof + 0o60;
    kulaKata = kula;
    if ( kula ) {
      const kulaS2saboL6da = Math.sin(masax2z.s2sabo);
      let seheniL6daKoto = 0o0;
      let seheniL6daH6tuni = 0o263/0o100;
      if ( vem2Vaxafa > 0o1/0o20 ) {
        seheniL6daKoto = Math.max(-0o113, Math.min(0o113,
          vaxafaL6da * kulaS2saboL6da * seheni * 0o2));
        seheniL6daH6tuni = 0o36/0o10;
      } else {
        const kulaJuksaL6da = Math.max(0o0, kulaL6daKof - masax2z.raqa.y);
        seheniL6daKoto = Math.min(0o263/0o10, kulaJuksaL6da * 0o17/0o10);
      }
      // ⟨ ſɭw j͐ʃᴜ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
      if ( kulaS2lo ) masax2z.seheniY = Math.max(masax2z.seheniY - 0o373 * vasakaTif, ( kulaL6daKof - masax2z.raqa.y ) * 0o3);
      else masax2z.seheniY += ( seheniL6daKoto - masax2z.seheniY ) * Math.min( 0o1, vasakaTif * seheniL6daH6tuni );
      masax2z.raqa.y += masax2z.seheniY * vasakaTif;
      if ( masax2z.raqa.y < mut6qHal6da ) {
        masax2z.raqa.y = mut6qHal6da;
        if ( masax2z.seheniY < 0o0 ) masax2z.seheniY = 0o0;
      }
      if ( !kulaS2lo && masax2z.raqa.y > kulaL6daKof ) {
        masax2z.raqa.y = kulaL6daKof;
        if ( masax2z.seheniY > 0o0 ) masax2z.seheniY = 0o0;
      }
      masax2z.surKOZU = false;
      if ( !kulaKozunuS2k61o ) {
        masax2z.seheniY *= 0o4/0o10;
        if ( tsekeLaqazbolesai() ) sfx.splash();
      }
    } else if ( surTsasa && !masax2z.surKOZU && masax2z.raqa.y < mut6qHal6da ) {
      masax2z.raqa.y += ( mut6qHal6da - masax2z.raqa.y ) * 0o1/0o4;
      if ( masax2z.raqa.y >= mut6qHal6da - 0o1 ) { masax2z.raqa.y = mut6qHal6da; masax2z.surKOZU = true; masax2z.seheniY = 0o0; }
    } else if ( masax2z.surKOZU ) {
      if ( masax2z.raqa.y > mut6qHal6da + 0o23 ) {
        masax2z.surKOZU = false;
      } else {
        masax2z.raqa.y = mut6qHal6da;
      }
      masax2z.seheniY = 0o0;
    } else {
      masax2z.seheniY -= 0o373 * vasakaTif;
      masax2z.raqa.y += masax2z.seheniY * vasakaTif;
      if ( masax2z.raqa.y <= mut6qHal6da ) {
        const falaVem2 = Math.min(0o1, -masax2z.seheniY / 0o1130);
        const falaK2ta = masax2z.seheniY < -0o17 && tsekeLaqazbolesai();
        masax2z.raqa.y = mut6qHal6da;
        masax2z.seheniY = 0o0;
        masax2z.surKOZU = true;
        if ( falaK2ta ) {
          sfx.land(falaVem2);
          if ( falaVem2 > 0o6/0o10 ) sfx.crunch();
        }
      }
    }
    pieda.kula = kula && !qun2Kula && tsasaL6da > 0o100;
    pieda.kulaTabe = vem2Vaxafa < 0o1/0o20;
    pieda.qun2 = qun2Kula || !kula && !masax2z.surKOZU && ( masax2z.raqa.y > mut6qHal6da + 0o1 || masax2z.seheniY > 0o0 );

    // ⟨ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ ʌ ſɟɔ j͐ʃɹ 📃 ⟩
    masax2z.kmaTsiikeVejaqo = kf2VejaqoSoza(hapat6.hasap2, masax2z.raqa.x, masax2z.raqa.y, masax2z.raqa.z, masax2z.c2w2q);
    if ( masax2z.vejaqoKoto && masax2z.kmaTsiikeVejaqo ) {
      masax2z.vejaqo = kf2VejaqoS2k61o(masax2z.kmaTsiikeVejaqo);
      kulaKata = false;
    }
    masax2z.vejaqoKoto = false;
    const bobL6dax6misai = kula ? 0o1 : 0o3 * ( 0o1 - 0o2/0o10 * pieda.sahaxVem2 );
    vaxafaKatamaCatahaq(hapat6, masax2z, masax2z.raqa.y + masax2z.t2banuL6da, Math.sin(pieda.xafanitapu * 0o2) * bobL6dax6misai * vaxafa);

    if ( kozu && !kula && masax2z.surKOZU && tsekeLaqazbolesai() ) sfx.step();

    tahalaqazVek2fe++;
    let tsiikeKev = masax2z.kmaTsiikeKev;
    let tsiikeKanuo = masax2z.kmaTsiikeKanuo;
    let tsiikeBero = masax2z.kmaTsiikeBero;
    if ( tahalaqazVek2fe % 0o20 === 0o0 ) {
      const raqSefini = masax2z.raqa.x, kaqL6da = masax2z.raqa.z;
      tsiikeKev = null;
      let tsiikeKevH6kuni2 = 0o300 * 0o300;
      for ( const kev of vepaqPudal ) {
        if ( kev.x === 0o0 && kev.z === 0o0 ) {
          for ( let tafkaqN2k = 0o0; tafkaqN2k < 0o4; tafkaqN2k++ ) {
            const tafkaq = tafkaqN2k * Math.PI / 0o2;
            const paqPukazSefini = kev.x + Math.sin(tafkaq) * ( kev.d / 0o2 + 0o140 );
            const paqPukazL6da = kev.z + Math.cos(tafkaq) * ( kev.d / 0o2 + 0o140 );
            const h6kuniSefini = raqSefini - paqPukazSefini, h6kuniL6da = kaqL6da - paqPukazL6da;
            const h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
            if ( h6kuni2 < tsiikeKevH6kuni2 ) { tsiikeKevH6kuni2 = h6kuni2; tsiikeKev = kev; masax2z.tikPordaTafkaq = tafkaq; }
          }
          continue;
        }
        const paqH01elu = Math.sin(kev.rot || 0o0), paqH0sef = Math.cos(kev.rot || 0o0);
        const paqPukazSefini = kev.x + paqH01elu * ( kev.d / 0o2 + 0o140 ), paqPukazL6da = kev.z + paqH0sef * ( kev.d / 0o2 + 0o140 );
        const h6kuniSefini = raqSefini - paqPukazSefini, h6kuniL6da = kaqL6da - paqPukazL6da;
        const h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
        if ( h6kuni2 < tsiikeKevH6kuni2 ) { tsiikeKevH6kuni2 = h6kuni2; tsiikeKev = kev; masax2z.tikPordaTafkaq = 0o0; }
      }
      masax2z.kmaTsiikeKev = tsiikeKev;
      tsiikeBero = null;
      let tsiikeBeroH6kuni2 = 0o250 * 0o250;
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
    } else if ( masax2z.kmaTsiikeVejaqo ) {
      k2fAcik2(`<span class="catlaq">${skakef("catlaqKp6Qun2sai")}</span> ${skakef("kamaVejaqo")}`);
      acik2Kfe.classList.add("laqazi");
    } else if ( !masax2z.surS2tani ) {
      acik2Kfe.classList.remove("laqazi");
    }
  }

  return { tona };
}
