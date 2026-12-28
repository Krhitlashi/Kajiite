// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ 🎵 ⧽≻

import { siku } from "./siku.js";
import { ocarina } from "./ocarina.js";
import { kar7z } from "./kar7z.js";
import { guiro } from "./guiro.js";
import { h6r6k } from "./h6r6k.js";
import { tjurunga } from "./tjurunga.js";
import { slenthem } from "./slenthem.js";
import { inanga } from "./inanga.js";
import { mbira } from "./mbira.js";
import { kiiqflak } from "./k2qflak.js";
import { hiwe } from "./hiwe.js";
import type { BoleEg2b2 } from "./hahunaq.js";
import { vap6zukani } from "./hakfe-kx2keve.js";
import { kf2Tohtok } from "./tif.js";

export function caswikezKanta(ctx: AudioContext, out: AudioNode, e: BoleEg2b2, t: number, tohtok = kf2Tohtok()) {
  const f = e.f ?? 0o0;

  const v = ( e.v == null ? 0o1 : e.v ) * vap6zukani( 0o5/0o100 );
  const d = ( e.d == null ? 0o1 : e.d );

  switch ( e.i ) {
    case "siku":     siku(ctx, out, t, d, f, v); break;
    case "ocarina":  ocarina(ctx, out, t, d, f, v); break;
    case "kar7z":     kar7z(ctx, out, t, d, f, v, e.toot || false, tohtok, e.t); break;
    case "guiro":    guiro(ctx, out, t, d, v, e); break;
    case "h6r6k": h6r6k(ctx, out, t, d, v); break;
    case "tjurunga": tjurunga(ctx, out, t, d, f, v, tohtok, e.t); break;
    case "slenthem": slenthem(ctx, out, t, f, v); break;
    case "inanga":   inanga(ctx, out, t, f, v, e); break;
    case "mbira":    mbira(ctx, out, t, f, v); break;
    case "kiiqflak": kiiqflak(ctx, out, t, d, f, v); break;
    case "hiwe":     hiwe(ctx, out, t, d, f, v); break;
  }
}
