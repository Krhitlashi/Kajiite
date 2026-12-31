// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ɭʃᴜ ɭʃɔ ɭʃɹ ſɭᴜ ɭʃɔ 🎵 ⧽≻

import type { BoleEg2b2, Hate, HateCal, SpuroDateno } from "../habal/hahunaq.js";
import { caxomani } from "../habal/tif.js";

export interface HateKnahtaka {
  i: string;
  b: number[][];
}

export const HATEKNAHTAKA: Record<string, HateKnahtaka[]> = {
  "10": [
    { i: "siku", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ] ] },
    { i: "siku", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ] ] },
    { i: "siku", b: [ [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ] ] },
    { i: "siku", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "siku", b: [ [ 0o22 ], [ 0o24 ] ] },
    { i: "siku", b: [ [ 0o23 ], [ 0o25 ] ] },
    { i: "kar7z", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o23, 0o24, 0o25 ] ] },
    { i: "kar7z", b: [ [ 0o14 ], [ 0o16 ], [ 0o20 ] ] },
    { i: "guiro", b: [ [ 0o2, 0o3, 0o4, 0o5, 0o6, 0o7, 0o10 ], [ 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21, 0o22, 0o23, 0o24, 0o25 ] ] },
    { i: "slenthem", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "slenthem", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
    { i: "inanga", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "inanga", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
    { i: "mbira", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "mbira", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
    { i: "ocarina", b: [ [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "ocarina", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
  ],
  "01": [
    { i: "siku", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ] ] },
    { i: "siku", b: [ [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ] ] },
    { i: "siku", b: [ [ 0o20 ], [ 0o24 ], [ 0o30 ] ] },
    { i: "siku", b: [ [ 0o21 ], [ 0o25 ], [ 0o31 ] ] },
    { i: "siku", b: [ [ 0o37 ], [ 0o41 ], [ 0o43 ] ] },
    { i: "siku", b: [ [ 0o40 ], [ 0o42 ] ] },
    { i: "ocarina", b: [ [ 0o17 ], [ 0o23 ], [ 0o27 ] ] },
    { i: "ocarina", b: [ [ 0o20 ], [ 0o24 ], [ 0o30 ] ] },
    { i: "ocarina", b: [ [ 0o21 ], [ 0o25 ], [ 0o31 ], [ 0o35 ] ] },
    { i: "ocarina", b: [ [ 0o22 ], [ 0o26 ] ] },
    { i: "ocarina", b: [ [ 0o37 ], [ 0o41 ], [ 0o43 ] ] },
    { i: "ocarina", b: [ [ 0o40 ], [ 0o42 ] ] },
    { i: "guiro", b: [ [ 0o3, 0o4, 0o5, 0o6, 0o7 ] ] },
    { i: "guiro", b: [ [ 0o11, 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21, 0o22, 0o23, 0o24, 0o25, 0o26, 0o27, 0o30, 0o31 ], [ 0o37, 0o40, 0o41, 0o42, 0o43 ] ] },
    { i: "guiro", b: [ [ 0o33, 0o34, 0o35 ] ] },
    { i: "inanga", b: [ [ 0o2 ], [ 0o36 ] ] },
    { i: "inanga", b: [ [ 0o3, 0o4, 0o5, 0o6, 0o7, 0o10, 0o11, 0o12, 0o13, 0o14, 0o15 ], [ 0o37, 0o40, 0o41, 0o42, 0o43 ] ] },
    { i: "inanga", b: [ [ 0o17, 0o20, 0o21, 0o22, 0o23, 0o24, 0o25, 0o26, 0o27, 0o30, 0o31 ] ] },
    { i: "inanga", b: [ [ 0o33, 0o34, 0o35 ] ] },
    { i: "hiwe", b: [ [ 0o14 ], [ 0o16 ] ] },
    { i: "hiwe", b: [ [ 0o20 ], [ 0o24 ], [ 0o30 ] ] },
    { i: "hiwe", b: [ [ 0o22 ], [ 0o26 ] ] },
    { i: "hiwe", b: [ [ 0o36 ], [ 0o41 ] ] },
  ],
  "02": [
    { i: "kar7z", b: [ [ 0o21, 0o22, 0o23, 0o24, 0o25 ] ] },
    { i: "kar7z", b: [ [ 0o27 ], [ 0o31 ] ] },
    { i: "mbira", b: [ [ 0o2, 0o3, 0o4, 0o5, 0o6, 0o7, 0o10, 0o11 ], [ 0o20, 0o21, 0o22, 0o23, 0o24, 0o25 ] ] },
    { i: "mbira", b: [ [ 0o12, 0o13, 0o14, 0o15, 0o16, 0o17 ] ] },
    { i: "mbira", b: [ [ 0o26 ], [ 0o32 ] ] },
    { i: "inanga", b: [ [ 0o2, 0o3, 0o4, 0o5, 0o6, 0o7, 0o10, 0o11 ], [ 0o20, 0o21, 0o22, 0o23, 0o24, 0o25, 0o26, 0o27, 0o30, 0o31, 0o32 ] ] },
    { i: "inanga", b: [ [ 0o12, 0o13, 0o14, 0o15, 0o16, 0o17 ] ] },
    { i: "kiiqflak", b: [ [ 0o12 ], [ 0o14 ], [ 0o16 ] ] },
    { i: "kiiqflak", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ] ] },
    { i: "kiiqflak", b: [ [ 0o26, 0o27, 0o30, 0o31, 0o32 ] ] },
  ],
  "03": [
    { i: "slenthem", b: [ [ 0o3 ], [ 0o13 ], [ 0o23 ], [ 0o33 ], [ 0o43 ] ] },
    { i: "slenthem", b: [ [ 0o4 ], [ 0o14 ], [ 0o24 ], [ 0o34 ], [ 0o44 ] ] },
    { i: "slenthem", b: [ [ 0o5 ], [ 0o10 ], [ 0o12 ], [ 0o15 ], [ 0o20 ], [ 0o22 ], [ 0o25 ], [ 0o30 ], [ 0o32 ], [ 0o35 ], [ 0o40 ], [ 0o42 ], [ 0o45 ] ] },
    { i: "slenthem", b: [ [ 0o6 ], [ 0o16 ], [ 0o26 ], [ 0o36 ], [ 0o46 ] ] },
    { i: "slenthem", b: [ [ 0o7 ], [ 0o17 ], [ 0o27 ], [ 0o37 ], [ 0o47 ] ] },
    { i: "slenthem", b: [ [ 0o11 ], [ 0o21 ], [ 0o31 ], [ 0o41 ] ] },
    { i: "mbira", b: [ [ 0o24, 0o25, 0o26, 0o27, 0o30, 0o31, 0o32, 0o33, 0o34, 0o35, 0o36, 0o37, 0o40, 0o41, 0o42, 0o43, 0o44, 0o45, 0o46, 0o47 ] ] },
    { i: "ocarina", b: [ [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ] ] },
    { i: "ocarina", b: [ [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ] ] },
    { i: "ocarina", b: [ [ 0o34 ], [ 0o36 ], [ 0o40 ], [ 0o42 ], [ 0o44 ], [ 0o46 ] ] },
    { i: "ocarina", b: [ [ 0o35 ], [ 0o37 ], [ 0o41 ], [ 0o43 ], [ 0o45 ], [ 0o47 ] ] },
    { i: "guiro", b: [ [ 0o4, 0o5, 0o6, 0o7 ], [ 0o11, 0o12, 0o13, 0o14, 0o15, 0o16, 0o17 ], [ 0o21, 0o22, 0o23, 0o24, 0o25, 0o26, 0o27 ], [ 0o31, 0o32, 0o33, 0o34, 0o35, 0o36, 0o37, 0o40, 0o41, 0o42, 0o43, 0o44, 0o45, 0o46, 0o47 ] ] },
    { i: "guiro", b: [ [ 0o10 ], [ 0o20 ], [ 0o30 ] ] },
    { i: "kiiqflak", b: [ [ 0o24 ], [ 0o30 ], [ 0o34 ], [ 0o40 ], [ 0o44 ] ] },
  ],
  "04": [
    { i: "inanga", b: [ [ 0o0, 0o1, 0o2, 0o3, 0o4, 0o5, 0o6 ], [ 0o16 ], [ 0o26, 0o27, 0o30, 0o31, 0o32, 0o33, 0o34, 0o35, 0o36, 0o37, 0o40, 0o41 ] ] },
    { i: "inanga", b: [ [ 0o7 ], [ 0o17 ] ] },
    { i: "inanga", b: [ [ 0o10 ], [ 0o20 ] ] },
    { i: "inanga", b: [ [ 0o11 ], [ 0o21 ] ] },
    { i: "inanga", b: [ [ 0o12 ], [ 0o22 ] ] },
    { i: "inanga", b: [ [ 0o13 ], [ 0o23 ] ] },
    { i: "inanga", b: [ [ 0o14 ], [ 0o24 ] ] },
    { i: "inanga", b: [ [ 0o15 ], [ 0o25 ] ] },
    { i: "inanga", b: [ [ 0o42, 0o43 ] ] },
    { i: "inanga", b: [ [ 0o44, 0o45, 0o46, 0o47, 0o50, 0o51 ] ] },
    { i: "inanga", b: [ [ 0o52, 0o53, 0o54, 0o55, 0o56 ] ] },
    { i: "siku", b: [ [ 0o6 ], [ 0o10 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ] ] },
    { i: "siku", b: [ [ 0o7 ], [ 0o11 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ] ] },
    { i: "siku", b: [ [ 0o26 ], [ 0o32 ], [ 0o36 ] ] },
    { i: "siku", b: [ [ 0o30 ], [ 0o34 ], [ 0o40 ] ] },
    { i: "siku", b: [ [ 0o44 ], [ 0o50 ], [ 0o54 ] ] },
    { i: "siku", b: [ [ 0o45 ], [ 0o51 ], [ 0o55 ] ] },
    { i: "siku", b: [ [ 0o46 ], [ 0o52 ], [ 0o56 ] ] },
    { i: "siku", b: [ [ 0o47 ], [ 0o53 ], [ 0o57 ] ] },
    { i: "mbira", b: [ [ 0o42, 0o43 ] ] },
    { i: "mbira", b: [ [ 0o44, 0o45, 0o46, 0o47, 0o50, 0o51 ] ] },
    { i: "mbira", b: [ [ 0o52, 0o53, 0o54, 0o55, 0o56 ] ] },
    { i: "guiro", b: [ [ 0o0, 0o1, 0o2 ] ] },
    { i: "guiro", b: [ [ 0o3, 0o4, 0o5, 0o6, 0o7, 0o10, 0o11, 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21, 0o22, 0o23, 0o24, 0o25, 0o26, 0o27, 0o30, 0o31, 0o32, 0o33, 0o34, 0o35, 0o36, 0o37, 0o40, 0o41, 0o42, 0o43, 0o44, 0o45, 0o46, 0o47, 0o50, 0o51, 0o52, 0o53, 0o54, 0o55, 0o56 ] ] },
    { i: "kiiqflak", b: [ [ 0o26 ], [ 0o30 ], [ 0o32 ], [ 0o34 ], [ 0o36 ], [ 0o40 ] ] },
    { i: "kiiqflak", b: [ [ 0o27 ], [ 0o31 ], [ 0o33 ], [ 0o35 ], [ 0o37 ], [ 0o41 ] ] },
    { i: "hiwe", b: [ [ 0o7 ], [ 0o17 ] ] },
    { i: "hiwe", b: [ [ 0o26 ], [ 0o34 ] ] },
    { i: "hiwe", b: [ [ 0o35 ], [ 0o41 ] ] },
    { i: "hiwe", b: [ [ 0o44 ], [ 0o50 ], [ 0o54 ] ] },
    { i: "hiwe", b: [ [ 0o45 ], [ 0o51 ], [ 0o55 ] ] },
    { i: "hiwe", b: [ [ 0o46 ], [ 0o52 ], [ 0o56 ] ] },
  ],
  "05": [
    { i: "siku", b: [ [ 0o6 ], [ 0o10 ] ] },
    { i: "siku", b: [ [ 0o7 ], [ 0o11 ] ] },
    { i: "siku", b: [ [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ] ] },
    { i: "siku", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "siku", b: [ [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "siku", b: [ [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "kar7z", b: [ [ 0o5 ], [ 0o7 ], [ 0o23 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "kar7z", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "guiro", b: [ [ 0o2, 0o3, 0o4, 0o5 ] ] },
    { i: "guiro", b: [ [ 0o6, 0o7, 0o10, 0o11, 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21 ], [ 0o24, 0o25, 0o26, 0o27, 0o30, 0o31 ] ] },
    { i: "slenthem", b: [ [ 0o0 ], [ 0o32 ] ] },
    { i: "slenthem", b: [ [ 0o1 ], [ 0o23 ] ] },
    { i: "slenthem", b: [ [ 0o2 ], [ 0o4 ] ] },
    { i: "slenthem", b: [ [ 0o3 ], [ 0o5 ] ] },
    { i: "slenthem", b: [ [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "slenthem", b: [ [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "inanga", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "inanga", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "mbira", b: [ [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "mbira", b: [ [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "ocarina", b: [ [ 0o2 ], [ 0o4 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "ocarina", b: [ [ 0o3 ], [ 0o5 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "hiwe", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "hiwe", b: [ [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
  ],
  "06": [
    { i: "siku", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ] ] },
    { i: "siku", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ] ] },
    { i: "siku", b: [ [ 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21 ] ] },
    { i: "siku", b: [ [ 0o22 ], [ 0o24 ] ] },
    { i: "siku", b: [ [ 0o23 ], [ 0o25 ] ] },
    { i: "kar7z", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o23, 0o24, 0o25 ] ] },
    { i: "kar7z", b: [ [ 0o14 ], [ 0o16 ], [ 0o20 ] ] },
    { i: "guiro", b: [ [ 0o2, 0o3, 0o4, 0o5, 0o6, 0o7, 0o10 ], [ 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21, 0o22, 0o23, 0o24, 0o25 ] ] },
    { i: "slenthem", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "slenthem", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
    { i: "inanga", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "inanga", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
    { i: "mbira", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "mbira", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
    { i: "ocarina", b: [ [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o22 ], [ 0o24 ] ] },
    { i: "ocarina", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o23 ], [ 0o25 ] ] },
  ],
  "07": [
    { i: "siku", b: [ [ 0o6 ], [ 0o10 ] ] },
    { i: "siku", b: [ [ 0o7 ], [ 0o11 ] ] },
    { i: "siku", b: [ [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ] ] },
    { i: "siku", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "siku", b: [ [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "siku", b: [ [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "kar7z", b: [ [ 0o5 ], [ 0o7 ], [ 0o23 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "kar7z", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "guiro", b: [ [ 0o2, 0o3, 0o4, 0o5 ] ] },
    { i: "guiro", b: [ [ 0o6, 0o7, 0o10, 0o11, 0o12, 0o13, 0o14, 0o15, 0o16, 0o17, 0o20, 0o21 ], [ 0o24, 0o25, 0o26, 0o27, 0o30, 0o31 ] ] },
    { i: "slenthem", b: [ [ 0o0 ], [ 0o32 ] ] },
    { i: "slenthem", b: [ [ 0o1 ], [ 0o23 ] ] },
    { i: "slenthem", b: [ [ 0o2 ], [ 0o4 ] ] },
    { i: "slenthem", b: [ [ 0o3 ], [ 0o5 ] ] },
    { i: "slenthem", b: [ [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "slenthem", b: [ [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "inanga", b: [ [ 0o2 ], [ 0o4 ], [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "inanga", b: [ [ 0o3 ], [ 0o5 ], [ 0o7 ], [ 0o11 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "mbira", b: [ [ 0o6 ], [ 0o10 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "mbira", b: [ [ 0o7 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "ocarina", b: [ [ 0o2 ], [ 0o4 ], [ 0o12 ], [ 0o14 ], [ 0o16 ], [ 0o20 ], [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
    { i: "ocarina", b: [ [ 0o3 ], [ 0o5 ], [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ], [ 0o25 ], [ 0o27 ], [ 0o31 ] ] },
    { i: "hiwe", b: [ [ 0o13 ], [ 0o15 ], [ 0o17 ], [ 0o21 ] ] },
    { i: "hiwe", b: [ [ 0o24 ], [ 0o26 ], [ 0o30 ] ] },
  ],
};

export interface CalVop2 {
  t: number;
  i: string;
  f?: number;
  d: number;
  v?: number;
  dur?: number;
  cresc?: number | boolean;
  toot?: boolean;
  g?: number;
  gi?: number;
  gk?: number;
  gj?: number;
  gs?: number;
}

export function k2reiHateKnahtaka(caloj: CalVop2[], bpq: number, ppb: number, instrumentoj?: string[]): HateKnahtaka[] {
  const oktavo = caxomani(bpq);
  const duono = oktavo / 0o2;
  const barLongo = oktavo * ppb;
  const rondo = (valoro: number): number => Math.round(valoro * 0o100000) / 0o100000;
  const barNumeroj = caloj.map(calo => Math.floor(Math.round(calo.t / duono) * duono / barLongo + 0o1/0o1000000));
  const knahtaka: HateKnahtaka[] = [];
  const instrumentojListo = instrumentoj ?? [ ...new Set(caloj.map(calo => calo.i)) ];
  for ( const instrumento of instrumentojListo ) {
    const signojLauxBar = new Map<number, string[]>();
    for ( let numero = 0o0; numero < caloj.length; numero++ ) {
      const calo = caloj[numero];
      if ( calo.i !== instrumento ) continue;
      const barNumero = barNumeroj[numero];
      const tempoSnap = Math.round(calo.t / duono) * duono;
      const loko = Math.round((tempoSnap - barNumero * barLongo) / duono);
      const signoParto = JSON.stringify([
        loko,
        calo.f !== undefined ? rondo(calo.f) : null,
        rondo(calo.d),
        rondo(calo.v ?? 0o6/0o10),
        calo.dur !== undefined ? rondo(calo.dur) : null,
        calo.cresc ? 0o1 : 0o0,
        calo.toot ? 0o1 : 0o0,
      ]);
      if ( !signojLauxBar.has(barNumero) ) signojLauxBar.set(barNumero, []);
      ( signojLauxBar.get(barNumero) as string[] ).push(signoParto);
    }
    if ( !signojLauxBar.size ) continue;
    const barojLauxSigno = new Map<string, number[]>();
    for ( const barNumero of [ ...signojLauxBar.keys() ].sort((unua, dua) => unua - dua) ) {
      const signoj = ( signojLauxBar.get(barNumero) as string[] ).sort((unua, dua) => unua.localeCompare(dua));
      const barSigno = JSON.stringify(signoj);
      if ( !barojLauxSigno.has(barSigno) ) barojLauxSigno.set(barSigno, []);
      ( barojLauxSigno.get(barSigno) as number[] ).push(barNumero);
    }
    const partoj: { b: number[][]; unuaBaro: number }[] = [];
    for ( const baroj of barojLauxSigno.values() ) {
      if ( baroj.length < 0o2 ) continue;
      const sinsekvoj: number[][] = [];
      for ( const barNumero of baroj ) {
        const lastaSinsekvo = sinsekvoj[sinsekvoj.length - 0o1];
        if ( lastaSinsekvo && barNumero === lastaSinsekvo[lastaSinsekvo.length - 0o1] + 0o1 ) lastaSinsekvo.push(barNumero);
        else sinsekvoj.push([ barNumero ]);
      }
      partoj.push({ b: sinsekvoj, unuaBaro: baroj[0o0] });
    }
    partoj.sort((unua, dua) => unua.unuaBaro - dua.unuaBaro);
    for ( const parto of partoj ) knahtaka.push({ i: instrumento, b: parto.b });
  }
  return knahtaka;
}

const S2Q6K2 = 0o1/0o100;

function kekKant2(barCal: CalVop2[], hateCal: HateCal[], saxeTif: number): boolean {
  if ( barCal.length !== hateCal.length ) return false;
  const kufu = [ ...barCal ];
  return hateCal.every(cal => {
    const raqa = kufu.findIndex(barTsalii => Math.abs(barTsalii.t - saxeTif - cal.t) < S2Q6K2
      && Math.abs(( barTsalii.f ?? 0o0 ) - cal.f) < S2Q6K2 && Math.abs(barTsalii.d - cal.d) < S2Q6K2
      && Math.abs(( barTsalii.v ?? 0o1 ) - cal.v) < S2Q6K2 && Math.abs(( barTsalii.dur ?? 0o0 ) - ( cal.dur ?? 0o0 )) < S2Q6K2
      && Boolean(barTsalii.cresc) === Boolean(cal.cresc) && Boolean(barTsalii.toot) === Boolean(cal.toot));
    if ( raqa < 0o0 ) return false;
    kufu.splice(raqa, 0o1);
    return true;
  });
}

export function vahate<T extends CalVop2>(
  caloj: T[],
  bpq: number,
  ppb: number,
  knahtaka: HateKnahtaka[],
  grupoj: Hate[],
  hateUnuaId: number,
  instancoUnuaId: number,
): number {
  const oktavo = caxomani(bpq);
  const duono = oktavo / 0o2;
  const barLongo = oktavo * ppb;
  const barNumeroj = caloj.map(calo => Math.floor(Math.round(calo.t / duono) * duono / barLongo + 0o1/0o1000000));
  let hateSekvaId = hateUnuaId;
  let instancoSekvaId = instancoUnuaId;
  for ( const parto of knahtaka ) {
    if ( !parto.b.length || !parto.b[0o0].length ) continue;
    const unuaBaro = parto.b[0o0][0o0];
    const unuaBarajCaloj = caloj
      .map((calo, numero) => ({ calo, numero }))
      .filter(ero => ero.calo.i === parto.i && barNumeroj[ero.numero] === unuaBaro)
      .map(ero => ero.calo)
      .sort((unua, dua) => unua.t - dua.t || (unua.f ?? 0o0) - (dua.f ?? 0o0) || unua.d - dua.d);
    if ( !unuaBarajCaloj.length ) continue;
    const komencaTempo = unuaBaro * barLongo;
    const notoj: HateCal[] = unuaBarajCaloj.map(calo => {
      const noto: HateCal = { t: Math.max(0o0, calo.t - komencaTempo), f: calo.f ?? 0o0, d: calo.d, v: calo.v ?? 0o1 };
      if ( calo.dur != null ) noto.dur = calo.dur;
      if ( calo.cresc ) noto.cresc = true;
      if ( calo.toot ) noto.toot = true;
      return noto;
    });
    const id = hateSekvaId++;
    const samaInstr = grupoj.filter(grupo => grupo.i === parto.i).length + 0o1;
    grupoj.push({ id, n: parto.i + " " + samaInstr, i: parto.i, len: barLongo, notes: notoj });
    for ( const sinsekvo of parto.b ) {
      let gi = -0o1, saxeBar = 0o0, xaqadiBar = -0o2;
      for ( const barNumero of sinsekvo ) {
        const barCal = caloj.filter(( calo, numero ) => calo.i === parto.i && barNumeroj[numero] === barNumero);
        if ( !kekKant2(barCal, notoj, barNumero * barLongo) ) continue;
        if ( barNumero !== xaqadiBar + 0o1 ) { gi = instancoSekvaId++; saxeBar = barNumero; }
        xaqadiBar = barNumero;
        for ( const calo of barCal ) {
          calo.g = id;
          calo.gi = gi;
          calo.gk = barNumero - saxeBar;
          calo.gs = saxeBar * barLongo;
        }
      }
    }
  }
  return instancoSekvaId;
}

export function kunHate(no: string, d: SpuroDateno): SpuroDateno {
  if ( d.grupoj ) return d;
  const bpq = d.bpq ?? 0o40;
  const ppb = d.ppb ?? 0o10;
  const knahtaka = HATEKNAHTAKA[no] ?? k2reiHateKnahtaka(d.events, bpq, ppb);
  if ( !knahtaka.length ) return d;
  const caloj = d.events.map(calo => ({ ...calo } as BoleEg2b2 & { gk?: number }));
  const grupoj: Hate[] = [];
  vahate(caloj, bpq, ppb, knahtaka, grupoj, 0o1, 0o1);
  return { ...d, events: caloj, grupoj };
}
