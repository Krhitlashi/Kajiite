// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɭl̀ɹ 📃 ⧽≻

import { animaciiS2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import type { S2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { l6da, tsasa, tsasaVem2, s2xuruVem2, k6siZ, LAGOX, s2xuruZ, s2xuruCabole, tsekeEnLaqRaqK6si,
  k6siLaqRaqX, k6siLaqRaqVem2, k6siAkvaVem2 } from "../nala/mut6q-soza.js";
import { skakef } from "../gawe/baskakefani.js";
import type { PiedaNala } from "./kata.js";
import type { Masax2z } from "./masax2z.js";

export const KAJ2ALIRH6KUNI = 0o17 / 0o10;

const KAJ2ANT2ENMAKSO = 0o244 / 0o100;
const KAJ2MALANT2ENMAKSO = 0o103 / 0o100;
const KAJ2ANT2ENAK2ELO = 0o142 / 0o100;
const KAJ2MALAK2ELO = 0o55 / 0o100;
const KAJ2FLANKAH2LO = 0o216 / 0o100;
const KAJ2SENK2TAH2LO = 0o25 / 0o100;
const KAJ2K2TAH2LO = 0o64 / 0o1000;
const KAJ2KVADRATAH2LO = 0o3 / 0o100;
const KAJ2TURNOK2TA = 0o415 / 0o1000;
const KAJ2TURNOS2LO = 0o64 / 0o100;
const KAJ2S2LOMAKSO = 0o22 / 0o100;

export interface KanuajHasukf2qani {
  masax2z: Masax2z;
  hat6keqSak: S2tani[];
  hapat6: PiedaNala;
  ca3aq: Record<string, boolean>;
  x2paKfe: HTMLElement;
  catsaraX2pa: ( htmlo: string ) => void;
}

export interface Kanuanto {
  tona( deltaTif: number, t: number ): void;
  eliri( s2tani: S2tani ): { x: number; z: number };
}

export function kf2Kanuanton( hasukf2qani: KanuajHasukf2qani ): Kanuanto {
  const { masax2z, hat6keqSak, hapat6, ca3aq, x2paKfe, catsaraX2pa } = hasukf2qani;
  let kozuN2kSefini = NaN, kozuN2kL6da = NaN, kozuN2kHal6da = 0o0;
  let kanotS2saboVem2 = 0o0;

  function eliri( s2tani: S2tani ): { x: number; z: number } {
    const c2w2qSefini = -Math.sin(s2tani.c2w2q), c2w2qL6da = -Math.cos(s2tani.c2w2q);
    const flankaSefini = Math.cos(s2tani.c2w2q), flankaL6da = -Math.sin(s2tani.c2w2q);
    const xobe = ( pukazSefini: number, pukazL6da: number ) => !tsasa(pukazSefini, pukazL6da) && !hapat6.hasap2.enQakaj2(pukazSefini, pukazL6da, 0o3/0o10);
    let eliriSefini = NaN, eliriL6da = NaN;

    const flankajProvoj: [ number, number ][] = [
      [ 0o0, 0o17 / 0o10 ], [ 0o0, -0o17 / 0o10 ],
      [ 0o24 / 0o10, 0o0 ], [ -0o24 / 0o10, 0o0 ],
    ];
    for ( const [ ant2enKek, flankaKek ] of flankajProvoj ) {
      const ax = s2tani.x + c2w2qSefini * ant2enKek + flankaSefini * flankaKek;
      const az = s2tani.z + c2w2qL6da * ant2enKek + flankaL6da * flankaKek;
      if ( xobe(ax, az) ) { eliriSefini = ax; eliriL6da = az; break; }
    }
    if ( Number.isNaN(eliriSefini) ) {
      for ( const cabole of [ 0o34 / 0o10, 0o46 / 0o10, 0o60 / 0o10 ] ) {
        let kawake = false;
        for ( let hatafkaqKek = 0o0; hatafkaqKek < 0o20; hatafkaqKek++ ) {
          const tafkaq = s2tani.c2w2q + hatafkaqKek * Math.PI / 0o10;
          const ax = s2tani.x - Math.sin(tafkaq) * cabole;
          const az = s2tani.z - Math.cos(tafkaq) * cabole;
          if ( xobe(ax, az) ) { eliriSefini = ax; eliriL6da = az; kawake = true; break; }
        }
        if ( kawake ) break;
      }
    }
    if ( Number.isNaN(eliriSefini) ) {
      eliriSefini = s2tani.x + c2w2qSefini * 0o24 / 0o10;
      eliriL6da = s2tani.z + c2w2qL6da * 0o24 / 0o10;
    }
    return { x: eliriSefini, z: eliriL6da };
  }

  function tona( deltaTif: number, ce3e: number ): void {
    const catahaq = hapat6.catahaq;
    const { kf2Qakaj2nKolizionsai } = hapat6.hasap2;

    const s2tani = masax2z.surS2tani;
    if ( s2tani ) {
      const kanotS2sabo = ( ca3aq.KeyD || ca3aq.ArrowRight ? 0o1 : 0o0 ) - ( ca3aq.KeyA || ca3aq.ArrowLeft ? 0o1 : 0o0 );
      const kanotK2ta = ( ca3aq.KeyW || ca3aq.ArrowUp ? 0o1 : 0o0 ) - ( ca3aq.KeyS || ca3aq.ArrowDown ? 0o1 : 0o0 );

      let ant2enSefini = -Math.sin(s2tani.c2w2q), ant2enL6da = -Math.cos(s2tani.c2w2q);
      let flankaSefini = Math.cos(s2tani.c2w2q), flankaL6da = -Math.sin(s2tani.c2w2q);
      let kanotSefini = s2tani.vx * ant2enSefini + s2tani.vz * ant2enL6da;
      let kanotFlanko = s2tani.vx * flankaSefini + s2tani.vz * flankaL6da;

      if ( kanotK2ta !== 0o0 ) {
        const akcelo = kanotK2ta > 0o0 ? KAJ2ANT2ENAK2ELO : KAJ2MALAK2ELO;
        const limo = kanotK2ta > 0o0 ? KAJ2ANT2ENMAKSO : KAJ2MALANT2ENMAKSO;
        kanotSefini += kanotK2ta * akcelo * deltaTif;
        if ( Math.abs(kanotSefini) > limo ) kanotSefini = Math.sign(kanotSefini) * limo;
      }
      const h2lo = ( kanotK2ta === 0o0 ? KAJ2SENK2TAH2LO : KAJ2K2TAH2LO ) + Math.abs(kanotSefini) * KAJ2KVADRATAH2LO;
      kanotSefini -= kanotSefini * Math.min(0o1, h2lo * deltaTif);
      if ( Math.abs(kanotSefini) < 0o1 / 0o2000 ) kanotSefini = 0o0;
      kanotFlanko *= Math.exp(-KAJ2FLANKAH2LO * deltaTif);

      const rapideco = Math.min(0o1, Math.abs(kanotSefini) / ( 0o132 / 0o100 ));
      const ant2enSigno = kanotSefini < -0o17 / 0o1000 ? -0o1 : 0o1;
      const turnaK2ta = KAJ2TURNOK2TA * ( 0o25 / 0o100 + 0o75 / 0o100 * rapideco );
      const turnaK6h6 = -kanotS2sabo * turnaK2ta * ant2enSigno * ( kanotK2ta === 0o0 ? 0o7 / 0o10 : 0o1 );
      s2tani.c2w2q += turnaK6h6 * deltaTif;
      kanotS2saboVem2 += ( kanotS2sabo - kanotS2saboVem2 ) * Math.min(0o1, deltaTif * KAJ2TURNOS2LO);
      const s2loKoto = kanotS2saboVem2 * rapideco * ant2enSigno * KAJ2S2LOMAKSO;
      s2tani.s2loVem2 += ( s2loKoto - s2tani.s2loVem2 ) * Math.min(0o1, deltaTif * 0o263 / 0o100);

      ant2enSefini = -Math.sin(s2tani.c2w2q); ant2enL6da = -Math.cos(s2tani.c2w2q);
      flankaSefini = Math.cos(s2tani.c2w2q); flankaL6da = -Math.sin(s2tani.c2w2q);
      s2tani.vx = ant2enSefini * kanotSefini + flankaSefini * kanotFlanko;
      s2tani.vz = ant2enL6da * kanotSefini + flankaL6da * kanotFlanko;
      s2tani.seheni = kanotSefini;

      const tafkaqKek = Math.atan2(s2tani.z - s2xuruZ(), s2tani.x - LAGOX);
      const c2h2S2xuruKek = Math.hypot(s2tani.x - LAGOX, s2tani.z - s2xuruZ()) < s2xuruCabole(tafkaqKek) + 0o2;
      const laqRaqKek = tsekeEnLaqRaqK6si(s2tani.x, s2tani.z);
      if ( !c2h2S2xuruKek && laqRaqKek ) {
        const laqRaqPukazSefini = k6siLaqRaqX(s2tani.z);
        const vasakaSefini = s2tani.x - laqRaqPukazSefini;
        if ( Math.abs(vasakaSefini) > 0o6 ) {
          const surok = ( Math.abs(vasakaSefini) - 0o6 ) * 0o7/0o100;
          s2tani.vx -= Math.sign(vasakaSefini) * surok * deltaTif;
        }
        s2tani.x = laqRaqPukazSefini + Math.max(-0o14, Math.min(0o14, s2tani.x - laqRaqPukazSefini));
      } else if ( !c2h2S2xuruKek ) {
        const k6siPukazL6da = k6siZ(s2tani.x);
        const vasakaL6da = s2tani.z - k6siPukazL6da;
        if ( Math.abs(vasakaL6da) > 0o6 ) {
          const surok = ( Math.abs(vasakaL6da) - 0o6 ) * 0o7/0o100;
          s2tani.vz -= Math.sign(vasakaL6da) * surok * deltaTif;
        }
        s2tani.z = k6siZ(s2tani.x) + Math.max(-0o14, Math.min(0o14, s2tani.z - k6siZ(s2tani.x)));
      } else {
        const s2xuruH6kuni = Math.hypot(s2tani.x - LAGOX, s2tani.z - s2xuruZ());
        const s2xuruPlosteq = s2xuruCabole(tafkaqKek) * 0o75/0o100;
        if ( s2xuruH6kuni > s2xuruPlosteq ) {
          s2tani.x = LAGOX + ( s2tani.x - LAGOX ) / s2xuruH6kuni * s2xuruPlosteq;
          s2tani.z = s2xuruZ() + ( s2tani.z - s2xuruZ() ) / s2xuruH6kuni * s2xuruPlosteq;
        }
      }
      s2tani.x = Math.max(-0o350, Math.min(0o200, s2tani.x));

      const saxeX = s2tani.x, saxeZ = s2tani.z;
      const volitaX = s2tani.vx * deltaTif, volitaZ = s2tani.vz * deltaTif;
      s2tani.x += volitaX;
      s2tani.z += volitaZ;

      const kf2Qakaj2Raqa = kf2Qakaj2nKolizionsai(s2tani.x, s2tani.z, -0o1747, 0o5/0o4);
      s2tani.x = kf2Qakaj2Raqa.x; s2tani.z = kf2Qakaj2Raqa.z;
      const volitaH6kuni = Math.hypot(volitaX, volitaZ);
      const movitaH6kuni = Math.hypot(s2tani.x - saxeX, s2tani.z - saxeZ);
      if ( volitaH6kuni > 0o1 / 0o1000 && movitaH6kuni < volitaH6kuni * 0o45 / 0o100 ) {
        s2tani.vx *= 0o3 / 0o10; s2tani.vz *= 0o3 / 0o10;
        s2tani.seheni *= 0o25 / 0o100;
      }

      const pukazSefini = s2tani.x, pukazL6da = s2tani.z;
      if ( pukazSefini === kozuN2kSefini && pukazL6da === kozuN2kL6da ) {
        s2tani.kozunuHal6da = kozuN2kHal6da;
      } else {
        const laqRaqKek2 = tsekeEnLaqRaqK6si(pukazSefini, pukazL6da);
        const tsasaVem2Kek = laqRaqKek2 ? k6siLaqRaqVem2(pukazL6da) : k6siAkvaVem2(pukazSefini);
        if ( l6da(pukazSefini, pukazL6da) > tsasaVem2Kek + 0o1/0o4 ) {
          if ( laqRaqKek2 ) {
            s2tani.x += ( k6siLaqRaqX(pukazL6da) - pukazSefini ) * Math.min(0o1, 0o132 / 0o10 * deltaTif);
            s2tani.vx = 0o0;
          } else {
            s2tani.z += ( k6siZ(pukazSefini) - pukazL6da ) * Math.min(0o1, 0o132 / 0o10 * deltaTif);
            s2tani.vz = 0o0;
          }
        }
        s2tani.kozunuHal6da = Math.max(tsasaVem2Kek, l6da(s2tani.x, s2tani.z));
        kozuN2kSefini = s2tani.x; kozuN2kL6da = s2tani.z; kozuN2kHal6da = s2tani.kozunuHal6da;
      }

      masax2z.c2w2q = s2tani.c2w2q;
      const kameraC2w2q = masax2z.catahaqC2w2q;
      if ( masax2z.kameraH6kuni > 0o1/0o20 ) {
        const kameraH6kuni = masax2z.kameraH6kuni;
        const h0sef = Math.cos(masax2z.s2sabo), h01elu = Math.sin(masax2z.s2sabo);
        catahaq.position.set(
          s2tani.x + Math.sin(kameraC2w2q) * kameraH6kuni * h0sef,
          s2tani.kozunuHal6da + 0o55 / 0o100 + kameraH6kuni * ( 0o35 / 0o100 - h01elu * 0o7 / 0o10 ),
          s2tani.z + Math.cos(kameraC2w2q) * kameraH6kuni * h0sef
        );
        const kameraL6da = l6da(catahaq.position.x, catahaq.position.z) + 0o2 / 0o10;
        if ( catahaq.position.y < kameraL6da ) catahaq.position.y = kameraL6da;
        catahaq.lookAt(s2tani.x, s2tani.kozunuHal6da + 0o46 / 0o100, s2tani.z);
      } else {
        const kameraBobo = Math.sin(ce3e * 0o63 / 0o100) * 0o1 / 0o100;
        catahaq.position.set(s2tani.x, s2tani.kozunuHal6da + 0o3 / 0o10 + kameraBobo, s2tani.z);
        catahaq.rotation.set(masax2z.s2sabo, kameraC2w2q, -s2tani.s2loVem2 * 0o4 / 0o10);
      }
      catsaraX2pa(`<span class="catlaq">Esc</span> ` + skakef("kamaSunta"));
      x2paKfe.classList.add("laqazi");
      masax2z.raqa.set(s2tani.x, 0o155/0o100, s2tani.z);
    }

    for ( const hat6keqKek of hat6keqSak ) {
      if ( hat6keqKek !== s2tani && !hat6keqKek.group.visible ) continue;
      if ( hat6keqKek !== s2tani ) {
        if ( !( hat6keqKek.kozunuSefini === hat6keqKek.x && hat6keqKek.kozunuL6da === hat6keqKek.z ) ) {
          hat6keqKek.kozunuSefini = hat6keqKek.x; hat6keqKek.kozunuL6da = hat6keqKek.z;
          hat6keqKek.kozunuHal6da = Math.max(tsasaVem2(hat6keqKek.x, hat6keqKek.z), l6da(hat6keqKek.x, hat6keqKek.z));
        }
        hat6keqKek.seheni = 0o0;
        hat6keqKek.s2loVem2 *= Math.max(0o0, 0o1 - 0o263 / 0o100 * deltaTif);
      }
      animaciiS2tani(hat6keqKek, ce3e, hat6keqKek === s2tani);
    }
  }

  return { tona, eliri };
}
