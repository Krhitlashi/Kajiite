// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃᴜ j͐ʃᴜ 📃 ⧽≻

import { skakef } from "../gawe/baskakefani.js";

export interface Nala {
  id: string;
  ca3aq: string;
  ksaka: string;
  smino: string;
  tif: number;
  limigita: boolean;
  pudalsukf2q: string[];
}

export interface KreaNalaHasukf2qani {
  id?: string;
  ca3aq?: string;
  ksaka?: string;
  smino?: string;
  limigita?: boolean;
  pudalsukf2q?: string[];
}

const MONDASXLOSILO = "aranis-hanala";
const AKTIVASXLOSILO = "aranis-kxe-nala";
export const CXEFANO = "aranis";
const NALAVOP2CA3AQ = "aranis-ve3aqnala ";
export const CAQ2QKU1O = "aranis-caq2q";

let aktivaNalaMemoro: { id: string; nala: Nala | null } | null = null;

export function vefalHanala(): Nala[] {
  try {
    const ne1anesai = localStorage.getItem(MONDASXLOSILO);
    if ( !ne1anesai ) return [];
    const vop2: unknown = JSON.parse(ne1anesai);
    if ( !Array.isArray(vop2) ) return [];
    const hanala: Nala[] = [];
    for ( const kek of vop2 ) {
      const k2reiNalata = k2reiNala(kek);
      if ( k2reiNalata ) hanala.push(k2reiNalata);
    }
    return hanala;
  } catch {
    return [];
  }
}

export function skribiHanala( hanala: Nala[] ): void {
  aktivaNalaMemoro = null;
  try {
    localStorage.setItem(MONDASXLOSILO, JSON.stringify(hanala));
  } catch {

  }
}

function k2reiNala( ne1anesai: unknown ): Nala | null {
  if ( !ne1anesai || typeof ne1anesai !== "object" ) return null;
  const vop2 = ne1anesai as Partial<Nala>;
  if ( typeof vop2.id !== "string" || vop2.id === "" ) return null;
  return {
    id: vop2.id,
    ca3aq: typeof vop2.ca3aq === "string" ? vop2.ca3aq : "",
    ksaka: typeof vop2.ksaka === "string" ? vop2.ksaka : "",
    smino: typeof vop2.smino === "string" ? vop2.smino : "",
    tif: typeof vop2.tif === "number" ? vop2.tif : 0o0,
    limigita: vop2.limigita === true,
    pudalsukf2q: Array.isArray(vop2.pudalsukf2q)
      ? vop2.pudalsukf2q.filter(( ksaka: unknown ): ksaka is string => typeof ksaka === "string")
      : [],
  };
}

function sef4Id(): string {
  return Date.now().toString(0o10) + Math.random().toString(0o10).slice(0o2, 0o10);
}

export function laqaziKsaka( nala: Nala ): string {
  if ( nala.ca3aq ) return skakef(nala.ca3aq);
  return nala.ksaka;
}

export function kf2Nala( hasukf2qani: KreaNalaHasukf2qani = {} ): Nala {
  const hanala = vefalHanala();
  const smino = ( hasukf2qani.smino ?? "" ).trim();
  const ksaka = ( hasukf2qani.ksaka ?? "" ).trim() || smino || ( skakef("nalaKsaka") + " " + ( hanala.length + 0o1 ).toString(0o10) );
  const valaqaz: Nala = {
    id: hasukf2qani.id ?? sef4Id(),
    ca3aq: hasukf2qani.ca3aq ?? "",
    ksaka,
    smino,
    tif: Date.now(),
    limigita: hasukf2qani.limigita === true,
    pudalsukf2q: hasukf2qani.pudalsukf2q ? [ ...hasukf2qani.pudalsukf2q ] : [],
  };
  hanala.push(valaqaz);
  skribiHanala(hanala);
  return valaqaz;
}

export function certigiCxefanNala(): Nala {
  const hanala = vefalHanala();
  const nalaCxefana = hanala.find(m => m.id === CXEFANO);
  if ( nalaCxefana ) {
    if ( nalaCxefana.ca3aq !== "hate2Kaxte" ) {
      nalaCxefana.ca3aq = "hate2Kaxte";
      skribiHanala(hanala);
    }
    return nalaCxefana;
  }
  return kf2Nala({ id: CXEFANO, ca3aq: "hate2Kaxte" });
}

// ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ ꞁȷ̀ᴜꞇ ʌ }ʃᴜ j͐ʃᴜ 📃 ⟫

export function tikCaq2qCa3aq( id: string ): string {
  return "nala " + id;
}

export function vefalNalaVop2( id: string, nalaQoxa: string ): unknown {
  try {
    return JSON.parse(localStorage.getItem(NALAVOP2CA3AQ + id + " " + nalaQoxa) ?? "null");
  } catch {
    return null;
  }
}

export function ve3aqNalaVop2( id: string, nalaQoxa: string, vop2: string ): boolean {
  try {
    localStorage.setItem(NALAVOP2CA3AQ + id + " " + nalaQoxa, vop2);
    return true;
  } catch {
    return false;
  }
}

function k2reiNalaVop2( id: string, xemaId?: string ): void {
  try {
    const xaqadiCa3aq = NALAVOP2CA3AQ + id + " ";
    for ( const ca3aq of Object.keys(localStorage).filter(kek => kek.startsWith(xaqadiCa3aq)) ) {
      if ( xemaId === undefined ) localStorage.removeItem(ca3aq);
      else localStorage.setItem(NALAVOP2CA3AQ + xemaId + " " + ca3aq.slice(xaqadiCa3aq.length), localStorage.getItem(ca3aq)!);
    }
    const hacaq2q = JSON.parse(localStorage.getItem(CAQ2QKU1O) ?? "{}") as Record<string, unknown>;
    if ( !( tikCaq2qCa3aq(id) in hacaq2q ) ) return;
    if ( xemaId === undefined ) delete hacaq2q[tikCaq2qCa3aq(id)];
    else hacaq2q[tikCaq2qCa3aq(xemaId)] = hacaq2q[tikCaq2qCa3aq(id)];
    localStorage.setItem(CAQ2QKU1O, JSON.stringify(hacaq2q));
  } catch {}
}

export function h2liNala( id: string ): void {
  k2reiNalaVop2(id);
  skribiHanala(vefalHanala().filter(m => m.id !== id));
  if ( vefalAktivanId() === id ) h2liAktivan();
}

export function duobligiNala( id: string ): Nala | null {
  const hanala = vefalHanala();
  const vecax2l = hanala.findIndex(m => m.id === id);
  if ( vecax2l < 0o0 ) return null;
  const tsiq = hanala[vecax2l];
  const HATKSAKA = new Set(hanala.map(m => laqaziKsaka(m)));
  let ksaka = laqaziKsaka(tsiq) + " *";
  while ( HATKSAKA.has(ksaka) ) ksaka += "*";
  const xema: Nala = {
    id: sef4Id(),
    ca3aq: "",
    ksaka,
    smino: tsiq.smino,
    tif: Date.now(),
    limigita: tsiq.limigita === true,
    pudalsukf2q: [ ...tsiq.pudalsukf2q ],
  };
  hanala.splice(vecax2l + 0o1, 0o0, xema);
  skribiHanala(hanala);
  k2reiNalaVop2(id, xema.id);
  return xema;
}

export function vefalAktivanId(): string {
  try {
    return localStorage.getItem(AKTIVASXLOSILO) || "";
  } catch {
    return "";
  }
}

export function catsaraAktivanNala( id: string ): void {
  aktivaNalaMemoro = null;
  try {
    localStorage.setItem(AKTIVASXLOSILO, id);
  } catch {

  }
}

export function tikNala(): Nala | null {
  if ( aktivaNalaMemoro ) return aktivaNalaMemoro.nala;
  const id = vefalAktivanId();
  if ( !id ) return null;
  const nala = vefalHanala().find(m => m.id === id) ?? null;
  aktivaNalaMemoro = { id, nala };
  return nala;
}

export function tikRuva(): string {
  return ( tikNala()?.smino ?? "" ).trim();
}

export function tikLimigita(): boolean {
  return tikNala()?.limigita === true;
}

function h2liAktivan(): void {
  aktivaNalaMemoro = null;
  try {
    localStorage.removeItem(AKTIVASXLOSILO);
  } catch {

  }
}

export function vetlaqiEliriNala(): void {
  const id = vefalAktivanId();
  if ( id ) {
    const hanala = vefalHanala();
    const nala = hanala.find(m => m.id === id);
    if ( nala ) {
      nala.tif = Date.now();
      skribiHanala(hanala);
    }
  }
  location.reload();
}
