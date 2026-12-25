// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ j͑ʃɹ ſɭᴜ }ʃƨᴜ 🎵 ⧽≻

import type { SpuroDateno } from "./habal/hahunaq.js";
import { AIH } from "../../../kanta/gawe/baskakefani/aih.js";
import { kf2Swikez1 } from "./haswikez/swikez-01.js";
import { kf2Swikez2 } from "./haswikez/swikez-02.js";
import { kf2Swikez3 } from "./haswikez/swikez-03.js";
import { kf2Swikez4 } from "./haswikez/swikez-04.js";
import { kf2Swikez5 } from "./haswikez/swikez-05.js";
import { kf2Swikez6 } from "./haswikez/swikez-06.js";
import { kf2Swikez7 } from "./haswikez/swikez-07.js";
import { kf2Swikez10 } from "./haswikez/swikez-10.js";
import { kunHate } from "./haswikez/hagrupoj.js";

export interface Vek2fe {
  no: string;
  title: string;
  instrs: string[];
  data: SpuroDateno;
}

export const HASWIKEZ: Vek2fe[] = [
  { no: "01", title: AIH["muzikSwikez0"], instrs: [ "siku", "ocarina", "guiro", "inanga", "hiwe" ], data: kunHate("01", kf2Swikez1()) },
  { no: "02", title: AIH["muzikSwikez1"], instrs: [ "kar7z", "tjurunga", "mbira", "inanga", "kiiqflak" ], data: kunHate("02", kf2Swikez2()) },
  { no: "03", title: AIH["muzikSwikez2"], instrs: [ "slenthem", "mbira", "ocarina", "guiro", "kiiqflak" ], data: kunHate("03", kf2Swikez3()) },
  { no: "04", title: AIH["muzikSwikez3"], instrs: [ "inanga", "siku", "tjurunga", "mbira", "guiro", "kiiqflak", "hiwe" ], data: kunHate("04", kf2Swikez4()) },
  { no: "05", title: AIH["muzikSwikez4"], instrs: [ "siku", "kar7z", "guiro", "tjurunga", "slenthem", "inanga", "mbira", "ocarina", "hiwe" ], data: kunHate("05", kf2Swikez5()) },
  { no: "06", title: AIH["muzikSwikez5"], instrs: [ "siku", "kar7z", "guiro", "tjurunga", "slenthem", "inanga", "mbira", "ocarina" ], data: kunHate("06", kf2Swikez6()) },
  { no: "07", title: AIH["muzikSwikez6"], instrs: [ "siku", "kar7z", "guiro", "tjurunga", "slenthem", "inanga", "mbira", "ocarina", "hiwe" ], data: kunHate("07", kf2Swikez7()) },
  { no: "10", title: AIH["muzikSwikez7"], instrs: [ "siku", "kar7z", "guiro", "tjurunga", "slenthem", "inanga", "mbira", "ocarina" ], data: kunHate("10", kf2Swikez10()) },
];
