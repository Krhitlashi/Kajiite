// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜ j͑ʃᴜ ʌ ſןw ſɭᴜƴ 🌊 ⧽≻

import { SKULPTA, SKULPTAPASO, SKULPTAORIGINO, SKULPTAAKVANIVELO } from "../mut6q-havop2/kxe.js";
import { kxeBal2 } from "../mut6q-havop2/bal2-s2kanta.js";
import { ka5ikH6kuni } from "../../skek2/p6kpu/mapqoxa.js";
import { baz2Tona } from "../k2fe/fkabe.js";
import { vek2feTsasa, type LasKek2, type LasTsiq } from "./1asa-vek2fe.js";
import { C2QPAL6, C2QTSIQ, S2K6H6PAL6, kf2S2k6h6Vop2, tikS2k6h6Vecax2l } from "./s2k6h6.js";

const TAFKAQVEM2 = 0o20000;
const PUKAZSEFINI = 0o1400;

type TikL6da = ( raqa: number, kaq: number ) => number;

// ⟪ ʃᴜ j͐ʃɹ j͑ʃᴜꞇ ʌ ſןw ſɭᴜƴ 📃 ⟫
let pukazVop2: { haka5ik: Float32Array; m2m2: number } | null = null;

function kf2PukazVop2(): { haka5ik: Float32Array; m2m2: number } {
  if ( pukazVop2 ) return pukazVop2;
  const bal2 = kxeBal2();
  const haka5ik = Float32Array.from({ length: TAFKAQVEM2 + 0o1 }, ( _, kek ) =>
    ka5ikH6kuni(bal2.qoxa, bal2.pal6, ( kek / TAFKAQVEM2 * 0o2 - 0o1 ) * Math.PI));
  pukazVop2 = { haka5ik, m2m2: haka5ik.reduce(( saxe, k2fe ) => Math.min(saxe, k2fe)) };
  return pukazVop2;
}

export function tikPukazM2m2(): number {
  return kf2PukazVop2().m2m2;
}

export function tikPukazMut6q( raqa: number, kaq: number ): number {
  return Math.hypot(raqa, kaq) - kf2PukazVop2().haka5ik[Math.round(( Math.atan2(kaq, raqa) / Math.PI + 0o1 ) / 0o2 * TAFKAQVEM2)];
}

// ⟨ ſןw ſɭᴜƴ ꞁȷ̀ᴜꞇ ʌ ſɭɜ ſɭ,w 📃 ⟩
export function tikPukazL6da( raqa: number, kaq: number, l6da: number ): number {
  const plosteq = SKULPTAAKVANIVELO + 0o100;
  if ( l6da >= plosteq || Math.hypot(raqa, kaq) < tikPukazM2m2() - PUKAZSEFINI ) return l6da;
  return l6da + ( plosteq - l6da ) * baz2Tona(-PUKAZSEFINI, -0o200, tikPukazMut6q(raqa, kaq));
}

// ⟪ ſᶘᴜ j͑ʃᴜ 🌊 ⟫
export function kf2TsasaMut6q( l6da: TikL6da, hatsiq: LasTsiq[], hatk2ni: Uint8Array | null, s2k6h6: boolean, tsofLas: boolean ): LasKek2 {
  if ( !s2k6h6 ) return vek2feTsasa(SKULPTA, SKULPTAPASO, SKULPTAORIGINO as [ number, number ], l6da,
    ( raqa, kaq ) => tikPukazMut6q(raqa, kaq) <= 0o0, hatsiq, hatk2ni, { vem2: SKULPTAAKVANIVELO, tsofLas });
  const akva = vek2feTsasa(C2QPAL6, SKULPTAPASO, C2QTSIQ, l6da, raqa => raqa < C2QTSIQ[0o0] + S2K6H6PAL6, hatsiq, null,
    { vem2: SKULPTAAKVANIVELO, tsofLas: true, tikSiraq: tikS2k6h6Vecax2l });
  return { ...akva, k6liqani: kf2S2k6h6Vop2(akva.k6liqani), havem2: kf2S2k6h6Vop2(akva.havem2),
    hah6k6: kf2S2k6h6Vop2(akva.hah6k6), havesukani: kf2S2k6h6Vop2(akva.havesukani),
    hasefiniLas: kf2S2k6h6Vop2(akva.hasefiniLas), hakaqLas: kf2S2k6h6Vop2(akva.hakaqLas) };
}
