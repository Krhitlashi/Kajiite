// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɜ ı],ᴜ ʌ ſɭɔ ſȷɜⅎᴎ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { kf2Pat6Hakek } from "./pat6-soqte.js";
import { kf2Laz, kf2SoqCeq } from "./soq.js";
import { SOQHUNAQSAK, kf2L6daZaz, kf2SoqHunaqCeq, kf2WopoHunaqCeq } from "./soqhunaq.js";
import type { SoqHunaq } from "./soqhunaq.js";
import { kf2HatamaCeq } from "./tama.js";
import { kf2C2h2Ceq, kf2H6w6MusoteCeq, kf2C2h2TamasoqtesaiCeq, kf2Nascete, kf2TamasoqtesaiCeq } from "./has2cel2.js";
import { kf2T2banu, kf2Tu5ekanit2banusai, kf2Tu5ekanit2banusaiSak, kf2Nazanu, kf2Wopo3ac2wuc2sai, kf2Lukfenu, kf2TezSakCa1ara, kf2W6qa, kf2Tal2te } from "./tez.js";

type WopoKefo = Record<"wopo" | "tez" | "t2banu" | "tezSakCa1ara" | "hatu5ekanit2banusai" | "tu5ekanit2banusaiSak" | "ctaTal2te" | "ptamaTal2te", THREE.BufferGeometry>;
type SoqKefo = Record<"laz" | "soq" | "c2h2" | "musote" | "nascete" | "pat6" | "tokhaxHakek" | "tamasoqtesai" | "c2h2Tamasoqtesai", THREE.BufferGeometry>;
export type S2qenaKefo = WopoKefo & SoqKefo & Record<"tama" | "unga", THREE.BufferGeometry>;

// ⟨ ᶅſɜ ſןɜ 📃 ⟩
function kf2WopoKefo( hunaq: SoqHunaq ): WopoKefo {
  const { tez } = hunaq, hat2banu = [ -0o1, 0o1 ].map(c2w2q => kf2T2banu(c2w2q, tez));
  const hakek: WopoKefo = {
    wopo: vakox2qKefoHakek([ kf2Wopo3ac2wuc2sai(), kf2Lukfenu(-0o1, tez), kf2Lukfenu(0o1, tez), kf2Nazanu(tez) ]),
    tez: vakox2qKefoHakek([ ...hat2banu, kf2W6qa(tez) ]),
    t2banu: vakox2qKefoHakek(hat2banu),
    tezSakCa1ara: kf2TezSakCa1ara(tez),
    hatu5ekanit2banusai: kf2Tu5ekanit2banusai(tez),
    tu5ekanit2banusaiSak: kf2Tu5ekanit2banusaiSak(tez),
    ctaTal2te: kf2Tal2te(0o1, tez),
    ptamaTal2te: kf2Tal2te(-0o1, tez),
  };
  for ( const ca3aq of Object.keys(hakek) as ( keyof WopoKefo )[] ) hakek[ca3aq] = kf2WopoHunaqCeq(hakek[ca3aq], hunaq);
  return hakek;
}

let soqKefo: SoqKefo | null = null;
const S2QENAKEFO = new Map<string, S2qenaKefo>();

// ⟨ j͑ʃɜȝ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟩
export function s2qenaKefoHakek( hunaq: SoqHunaq = SOQHUNAQSAK ): S2qenaKefo {
  const kefo = S2QENAKEFO.get(hunaq.ca3aq);
  if ( kefo ) return kefo;
  soqKefo ??= {
    laz: kf2Laz(),
    soq: kf2SoqCeq(),
    c2h2: kf2C2h2Ceq(),
    musote: kf2H6w6MusoteCeq(),
    nascete: kf2Nascete(),
    ...kf2Pat6Hakek(),
    tamasoqtesai: kf2TamasoqtesaiCeq(),
    c2h2Tamasoqtesai: kf2C2h2TamasoqtesaiCeq(),
  };
  const soq = { ...soqKefo };
  for ( const ca3aq of Object.keys(soq) as ( keyof SoqKefo )[] ) soq[ca3aq] = kf2SoqHunaqCeq(soq[ca3aq], hunaq);
  const kefoHakek: S2qenaKefo = { ...kf2WopoKefo(hunaq), ...soq, ...kf2HatamaCeq(hunaq, kf2L6daZaz(hunaq)) };
  if ( hunaq.ca3aq === "" ) S2QENAKEFO.set("", kefoHakek);
  return kefoHakek;
}
