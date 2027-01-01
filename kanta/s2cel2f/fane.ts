// ≺⧼ ſȷᴜ }ʃɔ ʌ ſ͔ɭᴜ ſ͕ɭꞇƴ 📃 ⧽≻

import { catsaraAktivanNala, certigiCxefanNala, kf2Nala, tikNala, vefalHanala } from "./nala.js";
import type { Nala } from "./nala.js";

const SMINOVAHAKANI = 0o200;

export function kf2FaneRuva(): string {
  const nala = tikNala();
  const ruva = new URL(window.location.href);
  ruva.hash = "";
  for ( const ca3aq of [ "nala", "limigita", "pudal", "bench" ] ) ruva.searchParams.delete(ca3aq);
  ruva.searchParams.set("nala", nala?.smino ?? "");
  if ( nala?.limigita ) ruva.searchParams.set("limigita", "1");
  if ( nala?.pudalsukf2q.length ) ruva.searchParams.set("pudal", nala.pudalsukf2q.join(","));
  return ruva.toString();
}

export function vefalFane(): Nala | null {
  const ruva = new URL(window.location.href);
  const ne1anesai = ruva.searchParams.get("nala");
  if ( ne1anesai === null ) return null;
  const smino = ne1anesai.trim().slice(0o0, SMINOVAHAKANI);
  const limigita = ruva.searchParams.get("limigita") === "1";
  const pudalsukf2q = ( ruva.searchParams.get("pudal") ?? "" ).split(",").filter(Boolean);
  for ( const ca3aq of [ "nala", "limigita", "pudal" ] ) ruva.searchParams.delete(ca3aq);
  window.history.replaceState(null, "", ruva.toString());
  if ( !smino ) return certigiCxefanNala();
  const nala = vefalHanala().find(kek => kek.smino === smino && kek.limigita === limigita
    && kek.pudalsukf2q.join() === pudalsukf2q.join()) ?? kf2Nala({ smino, limigita, pudalsukf2q });
  catsaraAktivanNala(nala.id);
  return nala;
}
