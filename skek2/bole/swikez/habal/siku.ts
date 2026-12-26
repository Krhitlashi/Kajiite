// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ j͑ʃꞇ ſɭw 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { g2satanek, kf2Ca3aq, vesax2zBole } from "./kf2-bole.js";
import { kf2G2b2bole } from "./kf2-g2b2.js";

const J6FINI = 0o17/0o100;

export function siku(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1) {
  const tif = Math.max(0o1/0o10, sahakani);
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("siku", tif, j2wani, tanek),
    hunaqvek2fe: 0o4,
    g2sa,
    kf2Vop2: () => kf2G2b2bole(tif, j2wani, tanek, {
      j6fini: J6FINI,
      hax6mi: [
        [ 0o1, 0o1, 0o7/0o1000 ],
        [ 0o2, 0o1/0o54, 0o1/0o100 ],
        [ 0o3, 0o1/0o10 * vap6zukani(0o1/0o4), 0o1/0o400 ],
        [ 0o4, 0o1/0o200, 0o1/0o100 ],
        [ 0o5, 0o1/0o30 * vap6zukani(0o1/0o4), 0o1/0o200 ],
        [ 0o7, 0o1/0o100, 0o1/0o200 ],
      ],
      hah6k6: [ [ 0o1, 0o1/0o10 ], [ 0o3, 0o1/0o7 ], [ 0o5, 0o1/0o14 ], [ 0o7, 0o1/0o20 ], [ 0o11, 0o1/0o40 ] ],
      sefiniraqa: 0o14,
      sap2g2sa: 0o7/0o4,
      g2b2g2sa: 0o3/0o4,
      s2m2g2sa: 0o1/0o54,
      saxej2wa: 0o1/0o54,
      x6mij2wa: 0o1/0o400,
      x6mig2sa: 0o1/0o20,
      tlakakani: 0o3/0o40,
    }),
  });
}
