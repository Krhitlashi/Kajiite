// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ꞁȷ̀ɜ ſɟᴜ ɽ͑ʃ'ꞇ }ʃᴜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { g2satanek, kf2Ca3aq, vesax2zBole } from "./kf2-bole.js";
import { kf2G2b2bole } from "./kf2-g2b2.js";

const J6FINI = 0o17/0o100;

export function ocarina(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1) {
  const tif = Math.max(0o1/0o10, sahakani);
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("ocarina", tif, j2wani, tanek),
    hunaqvek2fe: 0o4,
    g2sa,
    kf2Vop2: () => kf2G2b2bole(tif, j2wani, tanek, {
      j6fini: J6FINI,
      hax6mi: [
        [ 0o1, 0o1, 0o1/0o70 ],
        [ 0o2, 0o1/0o30 * vap6zukani(0o1/0o4), 0o1/0o54 ],
        [ 0o3, 0o1/0o100 * vap6zukani(0o1/0o4), 0o1/0o40 ],
        [ 0o4, 0o1/0o1000, 0o1/0o40 ],
      ],
      hah6k6: [ [ 0o1, 0o1/0o10 ], [ 0o534/0o100, 0o1/0o100 ] ],
      sefiniraqa: 0o11,
      sap2g2sa: 0o3/0o4,
      g2b2g2sa: 0o1/0o3,
      s2m2g2sa: 0o1/0o200,
      saxej2wa: 0o1/0o23,
      x6mij2wa: 0o1/0o200,
      x6mig2sa: 0o1/0o14,
      tlakakani: 0o1/0o14,
    }),
  });
}
