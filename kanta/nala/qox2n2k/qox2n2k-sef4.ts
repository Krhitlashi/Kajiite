// ≺⧼ ʃᴜ j͐ʃɹ ʌ ſ͕ɭɜ ı],ɹ }ʃɹƽ ʌ j͑ʃɔ ſȷэⅎ 🗺️ ⧽≻

import type { Qox2n2kPtalu } from "./hahunaq.js";
import { SEXILAQN2K, SEXITONA } from "./sexi-qox2n2k.js";
export function qox2n2kSef4(ptalu: Qox2n2kPtalu): {
  TONA: number; laqN2k: number; t2q2X: number; t2q2Kaq: number;
  kaqK6h6: number; ka5asexazZ: number; kukc2qLaq: number; K6LIQ: number;
} {
  const TONA = ptalu.k6liqPal6 === "sexi" ? SEXITONA : ptalu.k6liqPal6 === "kvar" ? 0o4000 : 0o3000;
  const laqN2k = ptalu.k6liqPal6 === "sexi" ? SEXILAQN2K : ptalu.ptaluPal6 * TONA;
  const t2q2X = TONA / 0o2;
  const t2q2Kaq = ( ptalu.ptaluPal6 - 0o1/0o2 ) * TONA;
  const kaqK6h6 = -t2q2Kaq;
  const ka5asexazZ = laqN2k + 0o3000;
  const kukc2qLaq = laqN2k + 0o1400;
  const K6LIQ = 0o1000;
  return { TONA, laqN2k, t2q2X, t2q2Kaq, kaqK6h6, ka5asexazZ, kukc2qLaq, K6LIQ };
}
