// ≺⧼ ɭʃᴜ̩ᴜ j͐ʃȝᴜ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 🏃 ⧽≻

import { s2karanuVem2 } from "./han2k.js";

// ⟪ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟫

export const HUNAQSACA = 0o0, HUNAQKNECEB6KA = 0o1, HUNAQKNECEJUFU = 0o2, HUNAQKNECESEFINI = 0o3, HUNAQTAFKNECEFLAK = 0o4, HUNAQKTOP2KE1E = 0o5,
  HUNAQKTOP2B6KA = 0o6, HUNAQKTOP2L6DA = 0o7, HUNAQNASCEL6DA = 0o10, HUNAQPAT6SEFINI = 0o11, HUNAQWOPOKE1E = 0o12;

export const TAHALAQAZHUNAQCA3AQ: readonly string[] = [ "tahalaqazSaca", "tahalaqazKneceB6ka", "tahalaqazKneceJufu", "tahalaqazKneceSefini", "tahalaqazTafkneceFlak",
  "tahalaqazKtop2Ke1e", "tahalaqazKtop2B6ka", "tahalaqazKtop2L6da", "tahalaqazNasceL6da", "tahalaqazPat6Sefini", "tahalaqazWopoKe1e" ];
export const TAHALAQAZHUNAQKOTO = 0o10;

export const vefalTahalaqazKozonu = ( kek: number ): number => kek === HUNAQSACA ? 0o0 : -TAHALAQAZHUNAQKOTO;

// ⟪ ɭʃᴜ̩ᴜ j͐ʃȝᴜ 📃 ⟫

export const TAHALAQAZTABE = 0o0, TAHALAQAZKATA = 0o1, TAHALAQAZSAHAX = 0o2, TAHALAQAZQUN2 = 0o3, TAHALAQAZVEJAQO = 0o4, TAHALAQAZKULA = 0o5, TAHALAQAZKULATABE = 0o6;

export interface TahalaqazSozu {
  ksaka: string;
  ca1ara: readonly number[];
}

export interface TahalaqazQaroxema {
  ksaka: string;
  hunaqCa1ara: readonly number[];
  hasozu: readonly TahalaqazSozu[];
}

const kf2Sozu = ( ksaka: string, hunaq: readonly ( readonly [ kek: number, vem2: number ] )[] = [] ): TahalaqazSozu => {
  const ca1ara = TAHALAQAZHUNAQCA3AQ.map(() => 0o0);
  for ( const [ kek, vem2 ] of hunaq ) ca1ara[kek] = vem2;
  return { ksaka, ca1ara };
};

const KNECEHUNAQ = [ HUNAQKNECEJUFU, HUNAQKNECESEFINI, HUNAQTAFKNECEFLAK ], KTOP2HUNAQ = [ HUNAQKTOP2KE1E, HUNAQKTOP2B6KA ];
const KATAHUNAQ = [ HUNAQKNECEB6KA, ...KNECEHUNAQ, ...KTOP2HUNAQ, HUNAQKTOP2L6DA, HUNAQNASCEL6DA, HUNAQPAT6SEFINI, HUNAQWOPOKE1E ];
const SOZUSAK = kf2Sozu("tahalaqazSozuSak");

export const HATAHALAQAZ: readonly TahalaqazQaroxema[] = [
  { ksaka: "tahalaqazTabe", hunaqCa1ara: [ ...KNECEHUNAQ, ...KTOP2HUNAQ, HUNAQPAT6SEFINI, HUNAQWOPOKE1E ], hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozuSefi", [ [ HUNAQKNECESEFINI, 0o2 ], [ HUNAQKTOP2KE1E, -0o1 ], [ HUNAQPAT6SEFINI, 0o6 ] ]),
    kf2Sozu("tahalaqazSozuFlak", [ [ HUNAQKNECEJUFU, 0o2 ], [ HUNAQTAFKNECEFLAK, 0o3 ], [ HUNAQKTOP2KE1E, 0o4 ], [ HUNAQPAT6SEFINI, 0o3 ] ]) ] },
  { ksaka: "kamaKata", hunaqCa1ara: [ HUNAQSACA, ...KATAHUNAQ ], hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozuSaca", [ [ HUNAQSACA, TAHALAQAZHUNAQKOTO ] ]),
    kf2Sozu("tahalaqazSozuSefi", [ [ HUNAQSACA, 0o2 ], [ HUNAQKNECEB6KA, 0o3 ], [ HUNAQKNECESEFINI, 0o2 ], [ HUNAQKTOP2KE1E, -0o1 ], [ HUNAQKTOP2B6KA, 0o4 ], [ HUNAQPAT6SEFINI, 0o4 ] ]),
    kf2Sozu("tahalaqazSozuFlak", [ [ HUNAQKNECEB6KA, -0o4 ], [ HUNAQKNECEJUFU, 0o2 ], [ HUNAQTAFKNECEFLAK, 0o4 ], [ HUNAQKTOP2KE1E, 0o4 ], [ HUNAQKTOP2L6DA, -0o4 ], [ HUNAQNASCEL6DA, -0o2 ] ]) ] },
  { ksaka: "kamaSahax", hunaqCa1ara: KATAHUNAQ, hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozu5i3axe", [ [ HUNAQKNECEB6KA, -0o7 ], [ HUNAQKNECEJUFU, -0o4 ], [ HUNAQKNECESEFINI, 0o1 ], [ HUNAQTAFKNECEFLAK, -0o10 ], [ HUNAQKTOP2KE1E, 0o4 ], [ HUNAQKTOP2B6KA, -0o4 ], [ HUNAQKTOP2L6DA, -0o3 ] ]),
    kf2Sozu("tahalaqazSozuSefi", [ [ HUNAQKNECESEFINI, 0o3 ], [ HUNAQKTOP2KE1E, -0o2 ], [ HUNAQKTOP2B6KA, 0o3 ], [ HUNAQPAT6SEFINI, 0o4 ] ]) ] },
  { ksaka: "kamaPuha", hunaqCa1ara: [ ...KNECEHUNAQ, HUNAQKTOP2KE1E, HUNAQNASCEL6DA, HUNAQPAT6SEFINI, HUNAQWOPOKE1E ], hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozuSefi", [ [ HUNAQKNECESEFINI, 0o5 ], [ HUNAQTAFKNECEFLAK, -0o5 ], [ HUNAQPAT6SEFINI, 0o4 ] ]),
    kf2Sozu("tahalaqazSozuFlak", [ [ HUNAQKNECEJUFU, 0o2 ], [ HUNAQKTOP2KE1E, 0o3 ], [ HUNAQNASCEL6DA, 0o5 ] ]) ] },
  { ksaka: "kamaVejaqo", hunaqCa1ara: [ HUNAQKNECESEFINI, ...KTOP2HUNAQ, HUNAQPAT6SEFINI, HUNAQWOPOKE1E ], hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozuSaca", [ [ HUNAQKTOP2B6KA, 0o6 ] ]) ] },
  { ksaka: "tahalaqazKula", hunaqCa1ara: [ HUNAQKNECESEFINI, HUNAQTAFKNECEFLAK, HUNAQKTOP2B6KA, HUNAQKTOP2L6DA, HUNAQNASCEL6DA, HUNAQPAT6SEFINI, HUNAQWOPOKE1E ], hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozuSaca", [ [ HUNAQKTOP2B6KA, 0o4 ], [ HUNAQKTOP2L6DA, 0o4 ], [ HUNAQNASCEL6DA, 0o5 ] ]) ] },
  { ksaka: "tahalaqazKulaTabe", hunaqCa1ara: [ ...KNECEHUNAQ, ...KTOP2HUNAQ, HUNAQKTOP2L6DA, HUNAQNASCEL6DA, HUNAQPAT6SEFINI, HUNAQWOPOKE1E ], hasozu: [ SOZUSAK,
    kf2Sozu("tahalaqazSozuSefi", [ [ HUNAQKNECESEFINI, 0o4 ], [ HUNAQTAFKNECEFLAK, -0o4 ], [ HUNAQPAT6SEFINI, 0o3 ] ]) ] },
];

export type TahalaqazHunaq = readonly ( readonly number[] )[];
export const TAHALAQAZHUNAQSAK: TahalaqazHunaq = HATAHALAQAZ.map(() => SOZUSAK.ca1ara);

// ⟨ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw ʌ ɭʃɹ j͑ʃᴜ 📃 ⟩
export function tahalaqazHunaqP2sa( ca1ara: unknown ): number[][] | null {
  if ( !Array.isArray(ca1ara) ) return null;
  const hahunaq = HATAHALAQAZ.map(( { hunaqCa1ara }, tahalaqazK2fe ) => {
    const hafe: unknown = ca1ara[tahalaqazK2fe];
    return TAHALAQAZHUNAQCA3AQ.map(( s2tona, kek ) => {
      const vem2: unknown = Array.isArray(hafe) && hunaqCa1ara.includes(kek) ? hafe[kek] : 0o0;
      return typeof vem2 === "number" && Number.isFinite(vem2) ? Math.max(vefalTahalaqazKozonu(kek), Math.min(TAHALAQAZHUNAQKOTO, Math.round(vem2))) : 0o0;
    });
  });
  return hahunaq.some(hunaq => hunaq.some(vem2 => vem2 !== 0o0)) ? hahunaq : null;
}

// ⟨ ſɭᴜ ɭʃᴜ ʌ j͑ʃᴜ ֭ſɭᴜᶗ‹ 📃 ⟩
const KATASAHAXHUNAQ = TAHALAQAZHUNAQCA3AQ.map(() => 0o0);
export function vefalKataHunaq( hahunaq: TahalaqazHunaq, vaxafa: number ): readonly number[] {
  const kata = hahunaq[TAHALAQAZKATA], sahax = hahunaq[TAHALAQAZSAHAX], vem2 = s2karanuVem2(vaxafa, 0o250, 0o440);
  for ( let kek = 0o0; kek < KATASAHAXHUNAQ.length; kek++ ) KATASAHAXHUNAQ[kek] = kata[kek] + ( sahax[kek] - kata[kek] ) * vem2;
  KATASAHAXHUNAQ[HUNAQSACA] = Math.max(kata[HUNAQSACA] / TAHALAQAZHUNAQKOTO, vem2);
  return KATASAHAXHUNAQ;
}
