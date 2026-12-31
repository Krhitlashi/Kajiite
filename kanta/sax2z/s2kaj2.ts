// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɭl̀ɹ 📃 ⧽≻

import { animaciiS2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import type { S2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { tsasa, tikCu3u } from "../nala/mut6q-soza.js";
import { tikKozuL6da, tikKozuTsasa } from "../nala/l6da-qoxa.js";
import { skakef } from "../gawe/baskakefani.js";
import type { PiedaNala } from "./kata.js";
import type { Masax2z } from "./masax2z.js";
import type { CsaraKsirani } from "./csara-ksirani.js";

export const KAJ2ALIRH6KUNI = 0o170;

const KAJ2ANT2ENMAKSO = 0o244;
const KAJ2MALANT2ENMAKSO = 0o103;
const KAJ2ANT2ENAK2ELO = 0o142;
const KAJ2MALAK2ELO = 0o55;
const KAJ2FLANKAH2LO = 0o216 / 0o100;
const KAJ2SENK2TAH2LO = 0o25 / 0o100;
const KAJ2K2TAH2LO = 0o64 / 0o1000;
const KAJ2KVADRATAH2LO = 0o3 / 0o10000;
const KAJ2TURNOK2TA = 0o415 / 0o1000;
const KAJ2TURNOS2LO = 0o64 / 0o100;
const KAJ2S2LOMAKSO = 0o22 / 0o100;
const KAJ2JUFU = 0o14;
const KAJ2PAL6 = 0o60;
const KAJ2CU3U = 0o40;
const KAJ2SOZASEHENI = 0o3;
const KAJ2K2TEH6KUNI = 0o4000;

export interface KanuajHasukf2qani {
  masax2z: Masax2z;
  hat6keqSak: S2tani[];
  hapat6: PiedaNala;
  ca3aq: Record<string, boolean>;
  csara: CsaraKsirani;
  eliriS2kanuon: () => void;
}

export interface Kanuanto {
  tona( deltaTif: number, t: number ): void;
  eliri( s2tani: S2tani ): { x: number; z: number };
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͑ʃɹ ſɭᴜ ɭl̀ɹ 📃 ⟩
function tikJufu( raqa: number, kaq: number ): number {
  return tikKozuTsasa(raqa, kaq) - tikKozuL6da(raqa, kaq);
}

function tikJufuC2w2q( raqa: number, kaq: number ): { sefini: number; kaq: number } {
  const sefini = tikJufu(raqa + KAJ2PAL6, kaq) - tikJufu(raqa - KAJ2PAL6, kaq);
  const kaqC2w2q = tikJufu(raqa, kaq + KAJ2PAL6) - tikJufu(raqa, kaq - KAJ2PAL6);
  const sahakani = Math.hypot(sefini, kaqC2w2q) || 0o1;
  return { sefini: sefini / sahakani, kaq: kaqC2w2q / sahakani };
}

function tik12keTsasa( raqa: number, kaq: number ): { x: number; z: number } | null {
  for ( let h6kuni = KAJ2PAL6; h6kuni <= KAJ2K2TEH6KUNI; h6kuni += KAJ2PAL6 ) {
    for ( let kek = 0o0; kek < 0o20; kek++ ) {
      const tafkaq = kek * Math.PI / 0o10;
      const tsasaRaqa = raqa + Math.cos(tafkaq) * h6kuni, tsasaKaq = kaq + Math.sin(tafkaq) * h6kuni;
      if ( tikJufu(tsasaRaqa, tsasaKaq) > KAJ2JUFU * 0o2 ) return { x: tsasaRaqa, z: tsasaKaq };
    }
  }
  return null;
}

export function kf2Kanuanton( hasukf2qani: KanuajHasukf2qani ): Kanuanto {
  const { masax2z, hat6keqSak, hapat6, ca3aq, csara, eliriS2kanuon } = hasukf2qani;
  let k2teKoto: { x: number; z: number } | null = null, k2teSef4 = false;
  let kanotS2saboVem2 = 0o0;

  function eliri( s2tani: S2tani ): { x: number; z: number } {
    const c2w2qSefini = -Math.sin(s2tani.c2w2q), c2w2qL6da = -Math.cos(s2tani.c2w2q);
    const flankaSefini = Math.cos(s2tani.c2w2q), flankaL6da = -Math.sin(s2tani.c2w2q);
    const xobe = ( pukazSefini: number, pukazL6da: number ) => !tsasa(pukazSefini, pukazL6da) && !hapat6.hasap2.enQakaj2(pukazSefini, pukazL6da, 0o30);
    let eliriSefini = NaN, eliriL6da = NaN;

    const flankajProvoj: [ number, number ][] = [
      [ 0o0, 0o170 ], [ 0o0, -0o170 ],
      [ 0o240, 0o0 ], [ -0o240, 0o0 ],
    ];
    for ( const [ ant2enKek, flankaKek ] of flankajProvoj ) {
      const ax = s2tani.x + c2w2qSefini * ant2enKek + flankaSefini * flankaKek;
      const az = s2tani.z + c2w2qL6da * ant2enKek + flankaL6da * flankaKek;
      if ( xobe(ax, az) ) { eliriSefini = ax; eliriL6da = az; break; }
    }
    if ( Number.isNaN(eliriSefini) ) {
      for ( const cabole of [ 0o340, 0o460, 0o600 ] ) {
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
      eliriSefini = s2tani.x + c2w2qSefini * 0o240;
      eliriL6da = s2tani.z + c2w2qL6da * 0o240;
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
      if ( Math.abs(kanotSefini) < 0o1 / 0o20 ) kanotSefini = 0o0;
      kanotFlanko *= Math.exp(-KAJ2FLANKAH2LO * deltaTif);

      const rapideco = Math.min(0o1, Math.abs(kanotSefini) / 0o132);
      const ant2enSigno = kanotSefini < -0o17 / 0o10 ? -0o1 : 0o1;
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

      const saxeX = s2tani.x, saxeZ = s2tani.z;
      if ( tikJufu(saxeX, saxeZ) > KAJ2JUFU * 0o3/0o4 ) {
        // ⟨ ſɟw ſ̀ȷw 📃 ⟩
        k2teSef4 = false;
        const cu3u = tikCu3u(saxeX, saxeZ);
        const vasakaSefini = s2tani.vx + cu3u.sefini * KAJ2CU3U, vasakaKaq = s2tani.vz + cu3u.kaq * KAJ2CU3U;
        const vasakaVem2 = Math.hypot(vasakaSefini, vasakaKaq) || 0o1;
        let volitaX = vasakaSefini * deltaTif, volitaZ = vasakaKaq * deltaTif;
        const pal6 = Math.min(KAJ2PAL6, vasakaVem2);
        if ( tikJufu(saxeX + volitaX + vasakaSefini / vasakaVem2 * pal6, saxeZ + volitaZ + vasakaKaq / vasakaVem2 * pal6) < KAJ2JUFU ) {
          // ⟨ ı],ᴜͷ̗ 📃 ⟩
          const c2w2q = tikJufuC2w2q(saxeX, saxeZ);
          const surok = Math.min(0o0, volitaX * c2w2q.sefini + volitaZ * c2w2q.kaq);
          volitaX -= c2w2q.sefini * surok; volitaZ -= c2w2q.kaq * surok;
          const vem2Surok = Math.min(0o0, s2tani.vx * c2w2q.sefini + s2tani.vz * c2w2q.kaq);
          s2tani.vx -= c2w2q.sefini * vem2Surok; s2tani.vz -= c2w2q.kaq * vem2Surok;
        }
        if ( tikJufu(saxeX + volitaX, saxeZ + volitaZ) < KAJ2JUFU * 0o3/0o4 ) {
          const c2w2q = tikJufuC2w2q(saxeX, saxeZ);
          volitaX = c2w2q.sefini * 0o20 * deltaTif; volitaZ = c2w2q.kaq * 0o20 * deltaTif;
        }
        s2tani.x += volitaX;
        s2tani.z += volitaZ;
      } else {
        // ⟨ ſɭɹ ɭʃɔ 📃 ⟩
        if ( !k2teSef4 ) { k2teKoto = tik12keTsasa(saxeX, saxeZ); k2teSef4 = true; }
        const koto = k2teKoto;
        const c2w2qX = koto ? koto.x - saxeX : ant2enSefini * kanotK2ta, c2w2qZ = koto ? koto.z - saxeZ : ant2enL6da * kanotK2ta;
        const h6kuni = Math.hypot(c2w2qX, c2w2qZ) || 0o1;
        const sahakani = Math.min(koto ? h6kuni : 0o1, 0o140 * deltaTif);
        s2tani.x += c2w2qX / h6kuni * sahakani;
        s2tani.z += c2w2qZ / h6kuni * sahakani;
        s2tani.vx *= Math.exp(-deltaTif); s2tani.vz *= Math.exp(-deltaTif);
      }
      const volitaX = s2tani.x - saxeX, volitaZ = s2tani.z - saxeZ;

      const kf2Qakaj2Raqa = kf2Qakaj2nKolizionsai(s2tani.x, s2tani.z, -0o174700, 0o120);
      s2tani.x = kf2Qakaj2Raqa.x; s2tani.z = kf2Qakaj2Raqa.z;
      const volitaH6kuni = Math.hypot(volitaX, volitaZ);
      const movitaH6kuni = Math.hypot(s2tani.x - saxeX, s2tani.z - saxeZ);
      if ( volitaH6kuni > 0o1 / 0o10 && movitaH6kuni < volitaH6kuni * 0o45 / 0o100 ) {
        s2tani.vx *= 0o3 / 0o10; s2tani.vz *= 0o3 / 0o10;
        s2tani.seheni *= 0o25 / 0o100;
      }

      const sozaKoto = Math.max(tikKozuTsasa(s2tani.x, s2tani.z), tikKozuL6da(s2tani.x, s2tani.z));
      s2tani.kozunuHal6da += ( sozaKoto - s2tani.kozunuHal6da ) * ( 0o1 - Math.exp(-KAJ2SOZASEHENI * deltaTif) );
      if ( Math.abs(sozaKoto - s2tani.kozunuHal6da) > 0o1000 ) s2tani.kozunuHal6da = sozaKoto;

      masax2z.c2w2q = s2tani.c2w2q;
      const kameraC2w2q = masax2z.catahaqC2w2q;
      if ( masax2z.kameraH6kuni > 0o4 ) {
        const kameraH6kuni = masax2z.kameraH6kuni;
        const h0sef = Math.cos(masax2z.s2sabo), h01elu = Math.sin(masax2z.s2sabo);
        catahaq.position.set(
          s2tani.x + Math.sin(kameraC2w2q) * kameraH6kuni * h0sef,
          s2tani.kozunuHal6da + 0o55 + kameraH6kuni * ( 0o35 / 0o100 - h01elu * 0o7 / 0o10 ),
          s2tani.z + Math.cos(kameraC2w2q) * kameraH6kuni * h0sef
        );
        const kameraL6da = tikKozuL6da(catahaq.position.x, catahaq.position.z) + 0o20;
        if ( catahaq.position.y < kameraL6da ) catahaq.position.y = kameraL6da;
        catahaq.lookAt(s2tani.x, s2tani.kozunuHal6da + 0o46, s2tani.z);
      } else {
        const kameraBobo = Math.sin(ce3e * 0o63 / 0o100);
        catahaq.position.set(s2tani.x, s2tani.kozunuHal6da + 0o30 + kameraBobo, s2tani.z);
        catahaq.rotation.set(masax2z.s2sabo, kameraC2w2q, -s2tani.s2loVem2 * 0o4 / 0o10);
      }
      csara.catsara([ { ca3aq: "sunta", ksaka: skakef("kamaSunta"), ca3aqKfe: skakef("catlaqSunta"), ksir2: eliriS2kanuon } ]);
      masax2z.raqa.set(s2tani.x, 0o155/0o100, s2tani.z);
    }

    for ( const hat6keqKek of hat6keqSak ) {
      if ( hat6keqKek !== s2tani && !hat6keqKek.group.visible ) continue;
      if ( hat6keqKek !== s2tani ) {
        if ( !( hat6keqKek.kozunuSefini === hat6keqKek.x && hat6keqKek.kozunuL6da === hat6keqKek.z ) ) {
          hat6keqKek.kozunuSefini = hat6keqKek.x; hat6keqKek.kozunuL6da = hat6keqKek.z;
          hat6keqKek.kozunuHal6da = Math.max(tikKozuTsasa(hat6keqKek.x, hat6keqKek.z), tikKozuL6da(hat6keqKek.x, hat6keqKek.z));
        }
        hat6keqKek.seheni = 0o0;
        hat6keqKek.s2loVem2 *= Math.max(0o0, 0o1 - 0o263 / 0o100 * deltaTif);
      }
      animaciiS2tani(hat6keqKek, ce3e, hat6keqKek === s2tani);
    }
  }

  return { tona, eliri };
}
