// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ɭʃꞇʞ 🎵 ⧽≻

import { HEKE1ELU, QUHE1ELU } from "../../../../kanta/k2fe/s2cax2l.js";
import type { BoleEg2b2, HateCal, SpuroDateno } from "./hahunaq.js";

export const HE = HEKE1ELU;
export const QE = QUHE1ELU;

export function caxomani( bpq: number ): number {
  return QE / bpq / 0o2;
}

// ⟪ ɭʃɜᴜ̩ ɭʃɜƽ 🥁 ⟫
export interface Tohtok {
  tif: number;
  hatohtok: number;
}

export function kf2Tohtok( bpq = 0o40, ppb = 0o14 ): Tohtok {
  return { tif: caxomani(bpq), hatohtok: ppb % 0o3 === 0o0 ? 0o3 : 0o2 };
}

function tboHatsal2<Cal extends BoleEg2b2 | HateCal>( hatsal2: Cal[] ): Cal[] {
  return hatsal2.map(cal => {
    const calTbo: Cal = { ...cal, t: cal.t * HE, d: cal.d * HE };
    if ( cal.dur !== undefined ) calTbo.dur = cal.dur * HE;
    return calTbo;
  });
}

export function tboSwikez( swikez: SpuroDateno ): SpuroDateno {
  return {
    ...swikez,
    events: tboHatsal2(swikez.events).map(cal => cal.gs === undefined ? cal : { ...cal, gs: cal.gs * HE }),
    dur: swikez.dur * HE,
    grupoj: swikez.grupoj?.map(hate => ({ ...hate, len: hate.len * HE, notes: tboHatsal2(hate.notes) })),
    secs: swikez.secs.map(qaroxema => ({ ...qaroxema, a: qaroxema.a * HE, b: qaroxema.b * HE })),
  };
}
