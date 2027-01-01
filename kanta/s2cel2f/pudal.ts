// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭ(ᴜͷ̗ 🐾 ⧽≻

import { HAPUDAL } from "./hunaq.js";
import { CXEFANO, tikNala } from "./nala.js";
import type { Nala } from "./nala.js";

export const PUDALJ: string[] = HAPUDAL.map(hunaq => hunaq.key);

// ⟪ ɭ(ᴜͷ̗ ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ 📃 ⟫
const PUDALVEM2: Record<string, string> = {
  liixkupukai: "pudalLiixkupukai",
  liixcaxlefai: "pudalLiixcaxlefai",
  liixlpuhasai: "pudalPleŭrobrakia",
  tq2wa: "pudalTq2wa",
  tolxu: "pudalTolxu",
  josce: "pudalJosce",
  temek: "pudalNeĝotemek",
  temekqacel2sai: "pudalTemekqacel2sai",
  liixkozusai: "pudalLiixkozusai",
  tbohu: "pudalTbohu",
  tq2wak6sisai: "pudalTq2wak6sisai",
  lam2v: "pudalBetulo",
  taksal: "pudalLariko",
  tlexlefhxakai: "pudalTlexlefhxakai",
  tlexlefp2sai: "pudalTlexlefp2sai",
  xabe: "pudalXabe",
  asfaxabe: "pudalAsfaXabeBuk2",
  phane: "pudalPhane",
  pha3e: "pudalPha3e",
  fkohne: "pudalFkohne",
  fkopse: "pudalFkopse",
};
for ( const ksaka of PUDALJ ) PUDALVEM2[ksaka] = ksaka;

const HASFAXABE = PUDALJ.filter(ksaka => ksaka.startsWith("pudalAsfaXabe"));

export function pudalsukf2qNala( nala: Pick<Nala, "id" | "pudalsukf2q"> | null ): string[] {
  if ( !nala ) return [ ...PUDALJ ];
  if ( nala.pudalsukf2q.length > 0o0 ) {
    return nala.pudalsukf2q.flatMap(ksaka => ksaka === "pudalAsfaXabe" ? HASFAXABE : [ ksaka ]);
  }
  if ( nala.id === CXEFANO ) {
    return PUDALJ.filter(ksaka => ksaka !== "pudalJosce" && ksaka !== "pudalPhane"
      && ksaka !== "pudalPha3e" && ksaka !== "pudalFkopse" && !ksaka.startsWith("pudalTp2ka"));
  }
  return [ ...PUDALJ ];
}

export function tsekePudal( vem2: string, nala: Pick<Nala, "id" | "pudalsukf2q"> | null = tikNala() ): boolean {
  const ksaka = PUDALVEM2[vem2] ?? vem2;
  if ( !PUDALJ.includes(ksaka) ) return true;
  if ( !nala ) return true;
  return pudalsukf2qNala(nala).includes(ksaka);
}
