// ≺⧼ j͐ʃᴜ ſȷɔ ʌ j͑ʃɔ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 🌊 ⧽≻

import { bs2, l6da, tsasaVem2, tsekeEnS2xuru } from "../../kanta/nala/mut6q-soza.js";
import { tsekeGeneritaT6lima } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { b6t2baTselobeQaroxema } from "./keweani.js";

export type TsasaNala = "s2xuru" | "k6si" | "iikzehziisla";

export interface PagaLafe {
  hanala: readonly TsasaNala[];
  jufuKozui: number;
  vem2Pal6: number;
  pagVem2: readonly [ kozui: number, sozui: number ];
  pagKa5ik: number;
  masageq?: readonly string[];
  namaNala?: boolean;
}

export interface TsasaQaroxema { kanto: number; ksoko: number; nala: TsasaNala; jufu: number; }

// ⟨ j͐ʃᴜ ſȷɔ ʌ ɭʃᴜ ſȷƽᴜȝ 📃 ⟩
export const HALAFE: Readonly<Record<string, PagaLafe>> = {
  tbohu: { hanala: [ "s2xuru" ], jufuKozui: 0o130, vem2Pal6: 0o7, pagVem2: [ 0o2, 0o5 ], pagKa5ik: 0o200 },
  liixkozusai: { hanala: [ "s2xuru" ], jufuKozui: 0o60, vem2Pal6: 0o10, pagVem2: [ 0o3, 0o6 ], pagKa5ik: 0o200 },
  liixcaxlefai: { hanala: [ "s2xuru" ], jufuKozui: 0o60, vem2Pal6: 0o6, pagVem2: [ 0o1, 0o4 ], pagKa5ik: 0o300 },
  liixlpuhasai: { hanala: [ "s2xuru" ], jufuKozui: 0o60, vem2Pal6: 0o6, pagVem2: [ 0o1, 0o4 ], pagKa5ik: 0o300 },
  tq2wak6sisai: { hanala: [ "k6si" ], jufuKozui: 0o40, vem2Pal6: 0o24, pagVem2: [ 0o3, 0o7 ], pagKa5ik: 0o60, namaNala: true },
  liixkupukai: { hanala: [ "s2xuru" ], jufuKozui: 0o60, vem2Pal6: 0o4, pagVem2: [ 0o1, 0o2 ], pagKa5ik: 0o400, masageq: [ "liixcaxlefai", "liixlpuhasai" ] },
  tq2wa: { hanala: [ "s2xuru" ], jufuKozui: 0o60, vem2Pal6: 0o5, pagVem2: [ 0o1, 0o3 ], pagKa5ik: 0o200, masageq: [ "liixkozusai" ] },
  tolxu: { hanala: [ "s2xuru" ], jufuKozui: 0o60, vem2Pal6: 0o4, pagVem2: [ 0o1, 0o2 ], pagKa5ik: 0o300, masageq: [ "tbohu", "liixkozusai" ] },
  phane: { hanala: [ "iikzehziisla", "s2xuru" ], jufuKozui: 0o200, vem2Pal6: 0o4, pagVem2: [ 0o1, 0o4 ], pagKa5ik: 0o300 },
  pha3e: { hanala: [ "iikzehziisla", "s2xuru" ], jufuKozui: 0o200, vem2Pal6: 0o4, pagVem2: [ 0o1, 0o4 ], pagKa5ik: 0o300 },
};

const S2XURUJUFU = 0o200;

export function kf2TsasaNala( kanto: number, ksoko: number, jufu: number ): TsasaNala {
  if ( !tsekeGeneritaT6lima() ) return tsekeEnS2xuru(kanto, ksoko) ? "s2xuru" : "k6si";
  if ( bs2(kanto, ksoko) === "iikzehziisla" ) return "iikzehziisla";
  return jufu >= S2XURUJUFU ? "s2xuru" : "k6si";
}

export function kf2TsasaQaroxema(): TsasaQaroxema[] {
  return b6t2baTselobeQaroxema(0o1, true).map(( { kanto, ksoko } ) => {
    const jufu = Math.max(0o0, tsasaVem2(kanto, ksoko) - l6da(kanto, ksoko));
    return { kanto, ksoko, jufu, nala: kf2TsasaNala(kanto, ksoko, jufu) };
  });
}

export function kf2LafeQaroxema( tsasaQaroxema: readonly TsasaQaroxema[], lafe: PagaLafe ): TsasaQaroxema[] {
  const jufuQaroxema = tsasaQaroxema.filter(qaroxema => qaroxema.jufu >= lafe.jufuKozui * 0o5/0o10);
  for ( const nala of lafe.hanala ) {
    const nalaQaroxema = jufuQaroxema.filter(qaroxema => qaroxema.nala === nala);
    if ( nalaQaroxema.length > 0o0 ) return nalaQaroxema;
  }
  return lafe.namaNala ? [] : jufuQaroxema;
}
