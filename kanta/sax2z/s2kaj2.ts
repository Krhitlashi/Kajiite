// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɭl̀ɹ 📃 ⧽≻

import { animaciiS2tani, tlak2KanotanFizikon } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import type { S2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { l6da, tsasa, tsasaVem2, s2xuruVem2, k6siZ, LAGOX, s2xuruZ, s2xuruCabole, tsekeEnLaqRaqK6si,
  k6siLaqRaqX, k6siLaqRaqVem2, k6siAkvaVem2 } from "../nala/mut6q-soza.js";
import { skakef } from "../gawe/baskakefani.js";
import type { PiedaNala } from "./kata.js";
import type { Masax2z } from "./masax2z.js";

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

  function eliri( s2tani: S2tani ): { x: number; z: number } {
    const c2w2qSefini = -Math.sin(s2tani.c2w2q), c2w2qL6da = -Math.cos(s2tani.c2w2q);
    const xobe = ( pukazSefini: number, pukazL6da: number ) => !tsasa(pukazSefini, pukazL6da) && !hapat6.hasap2.enQakaj2(pukazSefini, pukazL6da, 0o3/0o10);
    let eliriSefini = s2tani.x + c2w2qSefini * 0o6, eliriL6da = s2tani.z + c2w2qL6da * 0o6;
    if ( !xobe(eliriSefini, eliriL6da) ) {
      const hatafkaq = [ 0o0, Math.PI/0o4, -Math.PI/0o4, Math.PI/0o2, -Math.PI/0o2, Math.PI*0o3/0o4, -Math.PI*0o3/0o4, Math.PI ];
      for ( const cabole of [ 0o6, 0o13, 0o20 ] ) {
        let kawake = false;
        for ( const hatafkaqKek of hatafkaq ) {
          const ax = s2tani.x + Math.sin(s2tani.c2w2q + hatafkaqKek) * cabole;
          const az = s2tani.z + Math.cos(s2tani.c2w2q + hatafkaqKek) * cabole;
          if ( xobe(ax, az) ) { eliriSefini = ax; eliriL6da = az; kawake = true; break; }
        }
        if ( kawake ) break;
      }
    }
    return { x: eliriSefini, z: eliriL6da };
  }

  function tona( deltaTif: number, ce3e: number ): void {
    const catahaq = hapat6.catahaq;
    const { kf2Qakaj2nKolizionsai } = hapat6.hasap2;

    const s2tani = masax2z.surS2tani;
    if ( s2tani ) {
      const steer = ( ca3aq.KeyD || ca3aq.ArrowRight ? 0o1 : 0o0 ) - ( ca3aq.KeyA || ca3aq.ArrowLeft ? 0o1 : 0o0 );
      const kanotanL6da = ( ca3aq.KeyW || ca3aq.ArrowUp ? 0o1 : 0o0 ) - ( ca3aq.KeyS || ca3aq.ArrowDown ? 0o1 : 0o0 );
      if ( steer !== 0o0 ) s2tani.c2w2q -= steer * 0o2 * deltaTif;
      const c2w2qSefini = -Math.sin(s2tani.c2w2q), c2w2qL6da = -Math.cos(s2tani.c2w2q);
      const kanotanRadSefini = Math.cos(s2tani.c2w2q), kanotanRadL6da = -Math.sin(s2tani.c2w2q);
      tlak2KanotanFizikon(s2tani, deltaTif, c2w2qSefini, c2w2qL6da, kanotanRadSefini, kanotanRadL6da, 0o0, kanotanL6da);
      const tafkaqKek = Math.atan2(s2tani.z - s2xuruZ(), s2tani.x - LAGOX);
      const c2h2S2xuruKek = Math.hypot(s2tani.x - LAGOX, s2tani.z - s2xuruZ()) < s2xuruCabole(tafkaqKek) + 0o2;
      const laqRaqKek = tsekeEnLaqRaqK6si(s2tani.x, s2tani.z);
      if ( !c2h2S2xuruKek && laqRaqKek ) {
        const laqRaqPukazSefini = k6siLaqRaqX(s2tani.z);
        const vasakaSefini = s2tani.x - laqRaqPukazSefini;
        if ( Math.abs(vasakaSefini) > 0o6 ) {
          const surok = ( Math.abs(vasakaSefini) - 0o6 ) * 0o4/0o10;
          s2tani.vx -= Math.sign(vasakaSefini) * surok * deltaTif;
        }
        s2tani.x = laqRaqPukazSefini + Math.max(-0o14, Math.min(0o14, s2tani.x - laqRaqPukazSefini));
      } else if ( !c2h2S2xuruKek ) {
        const k6siPukazL6da = k6siZ(s2tani.x);
        const vasakaL6da = s2tani.z - k6siPukazL6da;
        if ( Math.abs(vasakaL6da) > 0o6 ) {
          const surok = ( Math.abs(vasakaL6da) - 0o6 ) * 0o4/0o10;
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
      s2tani.x += s2tani.vx * deltaTif;
      s2tani.z += s2tani.vz * deltaTif;

      const kf2Qakaj2Raqa = kf2Qakaj2nKolizionsai(s2tani.x, s2tani.z, -0o1747, 0o5/0o4);
      s2tani.x = kf2Qakaj2Raqa.x; s2tani.z = kf2Qakaj2Raqa.z;
      const pukazSefini = s2tani.x, pukazL6da = s2tani.z;
      if ( pukazSefini === kozuN2kSefini && pukazL6da === kozuN2kL6da ) {
        s2tani.kozunuHal6da = kozuN2kHal6da;
      } else {
        const tafkaqKek = Math.atan2(pukazL6da - s2xuruZ(), pukazSefini - LAGOX);
        const c2h2S2xuruKek = Math.hypot(pukazSefini - LAGOX, pukazL6da - s2xuruZ()) < s2xuruCabole(tafkaqKek) + 0o2;
        const laqRaqKek = tsekeEnLaqRaqK6si(pukazSefini, pukazL6da);
        const tsasaVem2Kek = c2h2S2xuruKek ? s2xuruVem2() : laqRaqKek ? k6siLaqRaqVem2(pukazL6da) : k6siAkvaVem2(pukazSefini);
        if ( l6da(pukazSefini, pukazL6da) > tsasaVem2Kek + 0o1/0o4 ) {
          if ( c2h2S2xuruKek ) {
            s2tani.x += ( LAGOX - pukazSefini ) * Math.min(0o1, 0o30 * deltaTif);
            s2tani.z += ( s2xuruZ() - pukazL6da ) * Math.min(0o1, 0o30 * deltaTif);
          } else if ( laqRaqKek ) {
            s2tani.x += ( k6siLaqRaqX(pukazL6da) - pukazSefini ) * Math.min(0o1, 0o30 * deltaTif);
            s2tani.vx = 0o0;
          } else {
            s2tani.z += ( k6siZ(pukazSefini) - pukazL6da ) * Math.min(0o1, 0o30 * deltaTif);
            s2tani.vz = 0o0;
          }
        }
        s2tani.kozunuHal6da = Math.max(tsasaVem2Kek, l6da(s2tani.x, s2tani.z));
        kozuN2kSefini = s2tani.x; kozuN2kL6da = s2tani.z; kozuN2kHal6da = s2tani.kozunuHal6da;
      }

      masax2z.c2w2q = s2tani.c2w2q;
      masax2z.catahaqC2w2q = s2tani.c2w2q;
      if ( masax2z.kameraH6kuni > 0o1/0o20 ) {
        const kameraH6kuni = masax2z.kameraH6kuni;
        const h0sef = Math.cos(masax2z.s2sabo), h01elu = Math.sin(masax2z.s2sabo);
        catahaq.position.set(
          s2tani.x + Math.sin(s2tani.c2w2q) * kameraH6kuni * h0sef,
          s2tani.kozunuHal6da + 0o6/0o10 + kameraH6kuni * 0o3/0o10 - kameraH6kuni * h01elu * 0o7/0o10,
          s2tani.z + Math.cos(s2tani.c2w2q) * kameraH6kuni * h0sef
);
        catahaq.lookAt(s2tani.x, s2tani.kozunuHal6da + 0o6/0o10, s2tani.z);
      } else {
        catahaq.position.set(s2tani.x, s2tani.kozunuHal6da + 0o3/0o40 + 0o21/0o40, s2tani.z);
        catahaq.rotation.set(masax2z.s2sabo, s2tani.c2w2q, 0o0);
      }
      x2paKfe.classList.remove("laqazi");
      masax2z.raqa.set(s2tani.x, 0o155/0o100, s2tani.z);
    }

    for ( const hat6keqKek of hat6keqSak ) {
      if ( hat6keqKek !== s2tani && !hat6keqKek.group.visible ) continue;
      if ( hat6keqKek !== s2tani && !( hat6keqKek.kozunuSefini === hat6keqKek.x && hat6keqKek.kozunuL6da === hat6keqKek.z ) ) {
        hat6keqKek.kozunuSefini = hat6keqKek.x; hat6keqKek.kozunuL6da = hat6keqKek.z;
        hat6keqKek.kozunuHal6da = Math.max(tsasaVem2(hat6keqKek.x, hat6keqKek.z), l6da(hat6keqKek.x, hat6keqKek.z));
      }
      animaciiS2tani(hat6keqKek, ce3e, hat6keqKek === s2tani);
    }
  }

  return { tona, eliri };
}
