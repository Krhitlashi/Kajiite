// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɟᴜ ֭ſɭƨɹ 🎵 ⧽≻

import { HASWIKEZ } from "../../skek2/bole/swikez/s2kanta.js";
import { caswikezKanta } from "../../skek2/bole/swikez/habal/caswikez.js";
import { F, A4 } from "../../skek2/bole/swikez/habal/p6zuk.js";
import { HE, caxomani, kf2Tohtok } from "../../skek2/bole/swikez/habal/tif.js";
import type { BoleEg2b2, Qaroxema } from "../../skek2/bole/swikez/habal/hahunaq.js";
import { k2reiVacepu } from "../../kanta/s2cel2f/nesakf6ni.js";
import { kfe, hakfe, kuns2bana2d, vaxafaTapu } from "../cas2tas/dom.js";
import type { Tsalii, SwikezVop2, Registro, Hate, HateCal } from "./s2kanta.js";
import { HAKSAKA, knak2fe, generiSwikez, kf2Swikez, parziSwikez, wavDeBuffer } from "./s2kanta.js";
import { knak2fecajasai, tboBar6q } from "../../kanta/k2fe/s2cax2l.js";
import { k2reiHateKnahtaka, vahate } from "../../skek2/bole/swikez/haswikez/hagrupoj.js";

function veb6qai(weh2: number): number {
  if ( weh2 === 0xffffff || weh2 === 0x000000 ) return weh2;
  return weh2 & 0xf8f8f8;
}

function veb6qaiW2d2(cento: number): number {
  const cacaja = Math.round(Math.max(0o0, Math.min(0o1, cento)) * 0xff);
  if ( cacaja <= 0o0 ) return 0o0;
  if ( cacaja >= 0xff ) return 0o1;
  return ( cacaja & 0xf8 ) / 0xff;
}

function rgba(weh2: number, cento = 0o1): string {
  const k = veb6qai(weh2);
  return "rgba(" + ( ( k >> 0o20 ) & 0xff ) + "," + ( ( k >> 0o10 ) & 0xff ) + "," + ( k & 0xff ) + "," + veb6qaiW2d2(cento) + ")";
}

function hunanu(weh2: number, n = 0o1, cento = 0o1): string {
  const havepat6ni = Math.max(0o0, Math.min(0o17, n)) * 0x10;
  const kozui = veb6qai(weh2);
  const kan = ( sov: number ): number => Math.max(0o0, ( ( kozui >> sov ) & 0xff ) - havepat6ni);
  return "rgba(" + kan(0o20) + "," + kan(0o10) + "," + kan(0o0) + "," + veb6qaiW2d2(cento) + ")";
}

function tsijeWeh2(weh2: number, n = 0o1, cento = 0o1): string {
  const havepat6ni = Math.max(0o0, Math.min(0o17, n)) * 0x10;
  const kozui = veb6qai(weh2);
  const kan = ( sov: number ): number => Math.min(0xf8, ( ( kozui >> sov ) & 0xff ) + havepat6ni);
  return "rgba(" + kan(0o20) + "," + kan(0o10) + "," + kan(0o0) + "," + veb6qaiW2d2(cento) + ")";
}

const LUMAMQ = window.matchMedia("(prefers-color-scheme: light)");
let tsijeAktiva = LUMAMQ.matches;
const TEMATIPO = getComputedStyle(document.body).fontFamily;
LUMAMQ.addEventListener("change", ( e ) => { tsijeAktiva = e.matches; s2tlohk2sai1asa(); });

function soza(vem2: number): string {
  const hatW2d2 = tsijeAktiva ? [ 0x08, 0x08, 0x10, 0x20 ] : [ 0x08, 0x10, 0x20, 0x30 ];
  const a = hatW2d2[clamp(vem2, 0o0, 0o3)] / 0xff;
  return tsijeAktiva ? rgba(0x000000, a) : rgba(0xf8f8f8, a);
}

function kp6k2c2Weh2(cento = 0o1): string {
  return tsijeAktiva ? rgba(0x000000, cento) : rgba(0xf8f8f8, cento);
}

function etikedWeh2(weh2: number, cento: number, labAlfo: number): string {
  const fono = tsijeAktiva ? 0xff : 0x00;
  const mik = ( sov: number ): number => ( ( weh2 >> sov ) & 0xff ) * cento + fono * ( 0o1 - cento );
  const lum = ( 0o332/0o2000 ) * mik(0o20) + ( 0o1334/0o2000 ) * mik(0o10) + ( 0o112/0o2000 ) * mik(0o0);
  return lum > 0o200 ? rgba(0x000000, labAlfo) : rgba(0xf8f8f8, labAlfo);
}

interface Instr {
  i: string;
  haksaka: string;
  emoji: string;
  weh2: number;
  hz?: boolean;
  perk?: boolean;
}

const INSTRUMENTOJ: Instr[] = [
  { i: "siku", haksaka: HAKSAKA.siku, emoji: "🪈", weh2: 0x38a088 },
  { i: "ocarina", haksaka: HAKSAKA.ocarina, emoji: "🏺", weh2: 0xa06828 },
  { i: "inanga", haksaka: HAKSAKA.inanga, emoji: "🪕", weh2: 0x98a860 },
  { i: "mbira", haksaka: HAKSAKA.mbira, emoji: "🎶", weh2: 0xc08830 },
  { i: "slenthem", haksaka: HAKSAKA.slenthem, emoji: "🔔", weh2: 0x6878a8 },
  { i: "kar7z", haksaka: HAKSAKA.kar7z, emoji: "🐘", weh2: 0x885020, hz: true },
  { i: "tjurunga", haksaka: HAKSAKA.tjurunga, emoji: "🌀", weh2: 0xa03848, hz: true },
  { i: "kiiqflak", haksaka: HAKSAKA.kiiqflak, emoji: "🦗", weh2: 0xa858a0 },
  { i: "hiwe", haksaka: HAKSAKA.hiwe, emoji: "🏹", weh2: 0x50a8b8 },
  { i: "guiro", haksaka: HAKSAKA.guiro, emoji: "🥁", weh2: 0xb8b020, perk: true },
  { i: "h6r6k", haksaka: HAKSAKA.h6r6k, emoji: "🌧️", weh2: 0x4070c0, perk: true },
];
const INSTRMAP = new Map(INSTRUMENTOJ.map(x => [ x.i, x ]));
function instrDe(i: string): Instr { return INSTRMAP.get(i) ?? INSTRUMENTOJ[0o0]; }

const SEKCIHAWEH2 = [ 0x38a088, 0xa06828, 0x6878a8, 0xc08830, 0xa858a0, 0xa03848, 0x98a860, 0xb8b020 ];

const SONPROK6H6: Record<string, BoleEg2b2> = {
  siku: { t: 0o0, i: "siku", f: F(0o105), d: 0o147/0o100 * HE, v: 0o7/0o10 },
  ocarina: { t: 0o0, i: "ocarina", f: F(0o105), d: 0o147/0o100 * HE, v: 0o7/0o10 },
  inanga: { t: 0o0, i: "inanga", f: F(0o71), d: 0o21/0o10 * HE, v: 0o7/0o10, dur: 0o147/0o100 * HE },
  mbira: { t: 0o0, i: "mbira", f: F(0o117), d: 0o42/0o100 * HE, v: 0o7/0o10 },
  slenthem: { t: 0o0, i: "slenthem", f: F(0o61), d: 0o42/0o100 * HE, v: 0o7/0o10 },
  kar7z: { t: 0o0, i: "kar7z", f: F(0o45), d: 0o147/0o100 * HE, v: 0o7/0o10 },
  tjurunga: { t: 0o0, i: "tjurunga", f: 0o507, d: 0o147/0o100 * HE, v: 0o7/0o10 },
  kiiqflak: { t: 0o0, i: "kiiqflak", f: F(0o131), d: 0o104/0o100 * HE, v: 0o7/0o10 },
  hiwe: { t: 0o0, i: "hiwe", f: F(0o71), d: 0o147/0o100 * HE, v: 0o7/0o10 },
  guiro: { t: 0o0, i: "guiro", d: HE / 0o10, v: 0o7/0o10 },
  h6r6k: { t: 0o0, i: "h6r6k", d: 0o3 * HE, v: 0o7/0o10 },
};

const VICOKMA = 0o124;
const VICOMAL = 0o34;
const PERKVICO = VICOKMA - VICOMAL + 0o1;
const HAVESEFESTAF = PERKVICO + 0o1;
const RULER = 0o60;
const GUTTER = 0o56;
const PILOLARGHO = 0o12;

function midiDe(f: number): number { return 0o105 + 0o14 * Math.log2(Math.max(0o1, f) / A4); }
function x2paDe(n: Tsalii): number {
  if ( instrDe(n.i).perk ) return PERKVICO;
  return Math.max(0o0, Math.min(VICOKMA - VICOMAL, VICOKMA - Math.round(midiDe(n.f))));
}
function fDeX2pa(v: number): number { return F(VICOKMA - v); }

const kix2 = { t0: 0o0, v0: 0o0, pxs: 0o144, rowH: 0o16 };

function e8(): number { return caxomani(swikez.bpq); }
function barLong(): number { return e8() * swikez.ppb; }
function dur(): number { return swikez.haqal6kx2 * barLong(); }
function vahaqal6kx2(sahakani: number): number { return Math.max(0o1, Math.ceil(sahakani / barLong() - 0o1/0o10000)); }
function teqHaqal6kx2(): void {
  const sahakani = swikez.hatsal2.reduce((kmaTif, tsalii) => Math.max(kmaTif, tsalii.t + tsalii.d), 0o0);
  swikez.haqal6kx2 = Math.max(swikez.haqal6kx2, vahaqal6kx2(sahakani));
}
function snap(): number { return kapto > 0o0 ? e8() / kapto : 0o0; }
function kvantigi(t: number): number { const s = snap(); return s > 0o0 ? Math.round(t / s) * s : t; }
function clamp(x: number, a: number, b: number): number { return Math.max(a, Math.min(b, x)); }

function xDeT(t: number): number { return GUTTER + ( t - kix2.t0 ) * kix2.pxs; }
function tDeX(x: number): number { return kix2.t0 + ( x - GUTTER ) / kix2.pxs; }
function hak2q(caswikez: string): boolean { return instrDe(caswikez).perk === true; }
function saxeK2q(): number {
  const saxe = RULER + ( PERKVICO - kix2.v0 ) * kix2.rowH;
  return Math.min(saxe, swikez.instrs.some(hak2q) ? H - kufuQaqun2 - kix2.rowH : H);
}
function yDeX2pa(v: number): number { return v === PERKVICO ? saxeK2q() : RULER + ( v - kix2.v0 ) * kix2.rowH; }
function sefiniTsalii(tsalii: Tsalii): number { return Math.max(hak2q(tsalii.i) ? 0o14 : 0o4, tsalii.d * kix2.pxs); }
function x2paDeY(y: number): number { return kix2.v0 + ( y - RULER ) / kix2.rowH; }
function maxV0(): number { return Math.max(0o0, HAVESEFESTAF - ( H - RULER - kufuQaqun2 ) / kix2.rowH); }

// ⟪ ſɟᴜ ſȷᴜɔ 📃 ⟫

const roll = kfe<HTMLCanvasElement>("rulo");
const k = kuns2bana2d(roll);
const veqapahakaniBut = kfe<HTMLButtonElement>("veqapahakani");
const xekuxaEl = kfe("pozicio");
const qaroxemaCu3uEl = kfe("qaroxemaNuna");
const volumoEl = kfe<HTMLInputElement>("volumo");
const volValEl = kfe("volVal");
const reverbEl = kfe<HTMLInputElement>("reverb");
const revValEl = kfe("revVal");
const swikezMasukf2q = kfe<HTMLSelectElement>("swikezMasukf2q");
const hate2El = kfe<HTMLInputElement>("hate2");
const bpqEl = kfe<HTMLSelectElement>("bpq");
const ppbEl = kfe<HTMLSelectElement>("ppb");
const barojEl = kfe<HTMLInputElement>("haqal6kx2");
const havop2kekaiEl = kfe("havop2kekai");
const kaptoEl = kfe<HTMLSelectElement>("kapto");
const defSahakaniEl = kfe<HTMLSelectElement>("defSahakani");
const veloEl = kfe<HTMLInputElement>("velo");
const velValEl = kfe("velVal");
const zomoTifEl = kfe<HTMLInputElement>("zomoTif");
const zomTempValEl = kfe("zomTempVal");
const zomoX2paEl = kfe<HTMLInputElement>("zomoX2pa");
const zomVicValEl = kfe("zomVicVal");
const sukf2qoNombroEl = kfe("sukf2qoNombro");
const sukf2qoVeloEl = kfe<HTMLInputElement>("sukf2qoVelo");
const sukf2qoVelValEl = kfe("sukf2qoVelVal");
const sukf2qoCrescBut = kfe<HTMLButtonElement>("sukf2qoCresc");
const sukf2qoTootBut = kfe<HTMLButtonElement>("sukf2qoToot");
const instrCatsaraEl = kfe("instrCatsara");
const grupojCatsaraEl = kfe("grupojCatsara");
const hateTlak2But = kfe<HTMLButtonElement>("hateTlak2");
const taboIlaroEl = kfe("taboIlaro");
const historioIlaroEl = kfe("historioIlaro");
const instrAldoniEl = kfe<HTMLSelectElement>("instrAldoni");
const instrAldoniBut = kfe<HTMLButtonElement>("instrAldoniBut");
const qaroxemaCatsaraEl = kfe("qaroxemaCatsara");
const sekciaForigiBut = kfe<HTMLButtonElement>("sekciaForigi");
const sekciaEnmetiBut = kfe<HTMLButtonElement>("sekciaEnmeti");
const sekciaQun2KxeBut = kfe<HTMLButtonElement>("sekciaQun2Kxe");
const sekciaQun2K21eBut = kfe<HTMLButtonElement>("sekciaQun2K21e");
const sekciaKopiiBut = kfe<HTMLButtonElement>("sekciaKopii");
const sekciaAlgluiBut = kfe<HTMLButtonElement>("sekciaAlglui");
const sekciaAlgluiKxeBut = kfe<HTMLButtonElement>("sekciaAlgluiKxe");
const statusoEl = kfe("statuso");

type Ilo = "sukf2qi" | "k2f" | "h2li";

let swikez: SwikezVop2 = elVek2fe(0o0);
const havalaqaz: Registro[] = HASWIKEZ.map((kk, i) => ({
  no: String(kk.no).padStart(0o2, "0"),
  hate2: kk.title,
  titolCatlaq: "muzikSwikez" + i,
  instrs: [ ...kk.instrs ],
}));
let registraKozunu = JSON.stringify(havalaqaz);
const kuba = new Map<string, SwikezVop2>();
const s2tlohk2saijHaswikez = new Set<string>();
let pura = false;
let hasukf2qita = new Set<number>();
let panaaId = 0o1;
let panaaGrupoId = 0o1;
let panaaGiId = 0o1;
let ilo: Ilo = "sukf2qi";
let kapto = 0o2;
let defSahakani = 0o2;
let velo = 0o6/0o10;
let nunInstr = "siku";
const NUNINSTR_TLAQ = "cavaswikezNunInstr";
const TABO_TLAQ = "cavaswikezTabo";
const POZICIO_TLAQ = "cavaswikezPozicio";
const hatGezVesax2z = new Set<string>();
let solo: string | null = null;
let cikla = true;
let metronoma = false;
let qox2n2kLaqazata = true;
let haqaroxemaLaqazata = true;
let s2tlohk2sai = true;
const malfaraStako: string[] = [];
const refaraStako: string[] = [];
let clipboard: Tsalii[] = [];
let clipboardLongo = 0o0;
let clipboardInstrs: string[] = [];
let cutaSwikezNo = "";
let vaxafasai = false;
let W = 0o0, H = 0o0, dpr = 0o1;
let cakaxaQaqun2 = 0o0;
let kufuQaqun2 = 0o0;
let c2w2q = "horizontal-tb";
let tsalii12na: number | null = null;
let sekciaStrek: { a: number; b: number } | null = null;
let n2tanuKfe: HTMLElement | null = null;

type KopiiPudo = "kxe" | "k21e";
type AlgluiPudo = "vaku3a" | "l6ne3unak" | "l6ne3unakK21e" | "kox2q";

const S2Q6K2 = HE / 0o100;
const HATABE = new Set([ "siku", "ocarina", "kar7z", "tjurunga", "hiwe", "h6r6k" ]);
function c2h2Kek(tif: number, saxeTif: number, kufuTif: number): boolean {
  return tif >= saxeTif - S2Q6K2 && tif < kufuTif - S2Q6K2;
}

function tsaliiPerId(id: number): Tsalii | undefined { return swikez.hatsal2.find(n => n.id === id); }
function grupoPerId(id: number): Hate | undefined { return swikez.grupoj.find(g => g.id === id); }
function registraS2tlohk2sai(): boolean { return JSON.stringify(havalaqaz) !== registraKozunu; }
function statuso(s2banani: string): void {
  statusoEl.textContent = s2banani;
  statusoEl.classList.toggle("laqazi", s2banani !== "");
}
statusoEl.addEventListener("click", () => statuso(""));
function s2tlohk2sai1asa(): void { s2tlohk2sai = true; }

function konserviNunInstr(): void {
  try { localStorage.setItem(NUNINSTR_TLAQ, nunInstr); } catch {  }
}

function p2saNunInstr(): void {
  let konservita: string | null = null;
  try { konservita = localStorage.getItem(NUNINSTR_TLAQ); } catch {  }
  if ( konservita && swikez.instrs.includes(konservita) ) nunInstr = konservita;
  else nunInstr = swikez.instrs[0o0] ?? "siku";
}

interface SavitaPozicio {
  swikez: string;
  tempo: number;
  t0: number;
  v0: number;
  pxs: number;
  rowH: number;
}

function legiPozicion(): SavitaPozicio | null {
  try {
    const kruda = localStorage.getItem(POZICIO_TLAQ);
    if ( !kruda ) return null;
    const o = JSON.parse(kruda) as Record<string, unknown>;
    if ( typeof o.swikez !== "string" ) return null;
    for ( const k of [ "tempo", "t0", "v0", "pxs", "rowH" ] ) {
      if ( typeof o[k] !== "number" || !Number.isFinite(o[k] as number) ) return null;
    }
    return {
      swikez: o.swikez,
      tempo: o.tempo as number, t0: o.t0 as number, v0: o.v0 as number,
      pxs: o.pxs as number, rowH: o.rowH as number,
    };
  } catch { return null; }
}

function konserviPozicion(): void {
  try {
    localStorage.setItem(POZICIO_TLAQ, JSON.stringify({
      swikez: swikez.no,
      tempo: clamp(vekumu(), 0o0, dur()),
      t0: kix2.t0, v0: kix2.v0, pxs: kix2.pxs, rowH: kix2.rowH,
    } satisfies SavitaPozicio));
  } catch {  }
}

function restarigiPozicion(no: string): void {
  const p = legiPozicion();
  if ( !p || p.swikez !== no ) return;
  kix2.pxs = clamp(p.pxs, 0o24, 0o1130);
  kix2.rowH = clamp(p.rowH, 0o4, 0o40);
  kix2.t0 = p.t0;
  kix2.v0 = clamp(p.v0, 0o0, maxV0());
  L.pausedJe = clamp(p.tempo, 0o0, dur());
  sinkZomo();
  tlak2Raqa(L.pausedJe);
  tlak2Kama();
  s2tlohk2sai1asa();
}

function sinkGrupoIdentoj(): void {
  let maxG = 0o0, maxGi = 0o0;
  for ( const g of swikez.grupoj ) maxG = Math.max(maxG, g.id);
  for ( const n of swikez.hatsal2 ) {
    if ( n.g != null ) maxG = Math.max(maxG, n.g);
    if ( n.gi != null ) maxGi = Math.max(maxGi, n.gi);
  }
  panaaGrupoId = maxG + 0o1;
  panaaGiId = maxGi + 0o1;
}

function signaturaNotoj( i: string, notes: HateCal[] ): string {
  const partoj = notes.map(nt => [
    Math.round(nt.t * 0o1000000), Math.round(nt.f * 0o1000000),
    Math.round(nt.d * 0o1000000), Math.round(nt.v * 0o1000000),
    nt.dur != null ? Math.round(nt.dur * 0o1000000) : -0o1,
    nt.cresc ? 0o1 : 0o0, nt.toot ? 0o1 : 0o0,
  ].join(",")).join(";");
  return i + "|" + partoj;
}

function signaturaGrupo( i: string, len: number, notes: HateCal[] ): string {
  return signaturaNotoj(i, notes) + "|" + Math.round(len * 0o1000000);
}

const grupoForigoj: { defId: number; gj: number }[] = [];

function grupoInstanceStarto(gi: number): { notas: Tsalii[]; starto: number; fino: number } | null {
  const notas = swikez.hatsal2.filter(n => n.gi === gi);
  if ( !notas.length ) return null;
  const def = grupoPerId(notas[0o0].g ?? -0o1);
  const gs = notas.find(n => n.gs != null)?.gs;
  const saxeTif = def?.notes.length ? Math.min(...def.notes.map(nt => nt.t)) : 0o0;
  const starto = gs ?? Math.max(0o0, Math.min(...notas.map(n => n.t)) - saxeTif);
  const nombro = def && def.len > 0o0 ? grupoInstanceNombro(gi, starto, def.len) : 0o1;
  const finoNotoj = Math.max(...notas.map(n => n.t + n.d));
  const fino = def && def.len > 0o0 ? Math.max(finoNotoj, starto + nombro * def.len) : finoNotoj;
  return { notas, starto, fino };
}

function grupoInstanceNombro(gi: number, starto: number, periodo: number): number {
  const notas = swikez.hatsal2.filter(n => n.gi === gi);
  if ( !notas.length || periodo <= 0o0 ) return 0o1;
  if ( notas.some(n => n.gk != null) ) return Math.max(0o1, ...notas.map(n => ( n.gk ?? 0o0 ) + 0o1));
  const maxT = Math.max(...notas.map(n => n.t));
  return Math.max(0o1, Math.floor((maxT - starto) / periodo + 0o1/0o1000000) + 0o1);
}

function k2reiGrupoInstancon( def: Hate, gi: number, starto: number, nombro: number, elekti: boolean ): void {
  swikez.hatsal2 = swikez.hatsal2.filter(n => n.gi !== gi);
  const novaj: Tsalii[] = [];
  for ( let k = 0o0; k < nombro; k++ ) {
    for ( let j = 0o0; j < def.notes.length; j++ ) {
      const nt = def.notes[j];
      const n: Tsalii = {
        id: panaaId++, t: Math.max(0o0, starto + k * def.len + nt.t), i: def.i,
        f: nt.f, d: nt.d, v: nt.v, g: def.id, gi, gk: k, gj: j, gs: starto,
      };
      if ( nt.dur != null ) n.dur = nt.dur;
      if ( nt.cresc ) n.cresc = true;
      if ( nt.toot ) n.toot = true;
      novaj.push(n);
    }
  }
  swikez.hatsal2.push(...novaj);
  if ( elekti ) hasukf2qita = new Set(novaj.map(n => n.id));
}

function neKaL2Kate(tsalii: Tsalii): void {
  delete tsalii.g; delete tsalii.gi; delete tsalii.gk; delete tsalii.gj; delete tsalii.gs;
}

function neKaL2KateDeKek(tseke: ( saxeTif: number, kufuTif: number, kek: Tsalii[] ) => boolean): void {
  const hakate = new Map<number, Map<number, Tsalii[]>>();
  for ( const tsalii of swikez.hatsal2 ) {
    if ( tsalii.gi == null ) continue;
    const hakek = hakate.get(tsalii.gi) ?? new Map<number, Tsalii[]>();
    hakate.set(tsalii.gi, hakek);
    const raqa = tsalii.gk ?? 0o0;
    const kek = hakek.get(raqa);
    if ( kek ) kek.push(tsalii);
    else hakek.set(raqa, [ tsalii ]);
  }
  for ( const [ gi, hakek ] of hakate ) {
    const info = grupoInstanceStarto(gi);
    if ( !info ) continue;
    const def = grupoPerId(info.notas[0o0].g ?? -0o1);
    const sahakani = def?.len ?? 0o0;
    const haxisa = new Set([ ...hakek ].filter(( [ raqa, kek ] ) =>
      tseke(info.starto + raqa * sahakani, info.starto + ( raqa + 0o1 ) * sahakani, kek)).map(( [ raqa ] ) => raqa));
    if ( !haxisa.size ) continue;
    let sef4Gi = gi, saxeRaqa = 0o0, xaqadiRaqa = -0o2;
    for ( const [ raqa, kek ] of [ ...hakek ].sort(( xaqadi, p2sa ) => xaqadi[0o0] - p2sa[0o0]) ) {
      if ( !def || haxisa.has(raqa) ) { kek.forEach(neKaL2Kate); continue; }
      if ( raqa !== xaqadiRaqa + 0o1 ) { sef4Gi = panaaGiId++; saxeRaqa = raqa; }
      xaqadiRaqa = raqa;
      for ( const tsalii of kek ) {
        tsalii.gi = sef4Gi;
        tsalii.gk = raqa - saxeRaqa;
        tsalii.gs = info.starto + saxeRaqa * sahakani;
      }
    }
  }
}

function neKaL2KateDeTif(saxeTif: number, kufuTif: number): void {
  neKaL2KateDeKek(( saxeKek, kufuKek ) => saxeKek < kufuTif - S2Q6K2 && kufuKek > saxeTif + S2Q6K2);
}

function vaweHatsal2(saxeTif: number, kufuTif: number, hacaswikez: Set<string>): void {
  const xaqadini = ( tsalii: Tsalii ): boolean => tsalii.t < saxeTif - S2Q6K2 && tsalii.t + tsalii.d > saxeTif + S2Q6K2;
  const haxisa = new Set(swikez.hatsal2.filter(tsalii => hacaswikez.has(tsalii.i)
    && ( c2h2Kek(tsalii.t, saxeTif, kufuTif) || xaqadini(tsalii) )));
  neKaL2KateDeKek(( _saxeKek, _kufuKek, kek ) => kek.some(tsalii => haxisa.has(tsalii)));
  const hakufu: Tsalii[] = [];
  for ( const tsalii of haxisa ) {
    if ( !xaqadini(tsalii) ) continue;
    const kufu = tsalii.t + tsalii.d - kufuTif;
    if ( kufu > S2Q6K2 && HATABE.has(tsalii.i) ) {
      const kufuTsalii: Tsalii = { ...tsalii, id: panaaId++, t: kufuTif, d: kufu };
      if ( tsalii.dur != null ) kufuTsalii.dur = kufu;
      hakufu.push(kufuTsalii);
    }
    tsalii.d = saxeTif - tsalii.t;
    if ( tsalii.dur != null ) tsalii.dur = tsalii.d;
  }
  swikez.hatsal2 = [ ...swikez.hatsal2.filter(tsalii => !haxisa.has(tsalii) || !c2h2Kek(tsalii.t, saxeTif, kufuTif)), ...hakufu ];
}

function tsekeKate(hatsal2: Tsalii[]): void {
  const hakate = new Map<number, Tsalii[]>();
  for ( const tsalii of hatsal2 ) {
    if ( tsalii.gi == null ) continue;
    const kate = hakate.get(tsalii.gi);
    if ( kate ) kate.push(tsalii);
    else hakate.set(tsalii.gi, [ tsalii ]);
  }
  for ( const kate of hakate.values() ) {
    const def = grupoPerId(kate[0o0].g ?? -0o1);
    const hagk = new Set(kate.map(tsalii => tsalii.gk ?? 0o0));
    const nex2caGk = Math.min(...hagk);
    const kefsai = def && Math.max(...hagk) - nex2caGk + 0o1 === hagk.size
      && kate.length === hagk.size * def.notes.length && kate.every(tsalii => def.notes[tsalii.gj ?? -0o1]);
    if ( !def || !kefsai ) { kate.forEach(neKaL2Kate); continue; }
    const saxeTif = Math.min(...kate.map(tsalii => tsalii.t - ( ( tsalii.gk ?? 0o0 ) - nex2caGk ) * def.len - def.notes[tsalii.gj ?? 0o0].t));
    for ( const tsalii of kate ) { tsalii.gk = ( tsalii.gk ?? 0o0 ) - nex2caGk; tsalii.gs = Math.max(0o0, saxeTif); }
  }
}

function normaligiGrupojn(): void {
  const faritaj = new Set<number>();
  for ( const def of swikez.grupoj ) {
    const gioj = new Set<number>();
    for ( const n of swikez.hatsal2 ) {
      if ( n.g === def.id && n.gi != null ) gioj.add(n.gi);
    }
    for ( const gi of gioj ) {
      if ( faritaj.has(gi) ) continue;
      faritaj.add(gi);
      const ns = swikez.hatsal2.filter(n => n.gi === gi);
      if ( !ns.length ) continue;
      const saxeTif = def.notes.length ? Math.min(...def.notes.map(nt => nt.t)) : 0o0;
      const starto = ns.find(n => n.gs != null)?.gs ?? Math.max(0o0, Math.min(...ns.map(n => n.t)) - saxeTif);
      const nombro = grupoInstanceNombro(gi, starto, def.len);
      k2reiGrupoInstancon(def, gi, starto, nombro, false);
    }
  }
  for ( const n of swikez.hatsal2 ) {
    if ( n.g != null && !grupoPerId(n.g) ) {
      delete n.g; delete n.gi; delete n.gk; delete n.gj; delete n.gs;
    }
  }
}

function sinkroniguGrupojn(): void {
  const influitaj = new Set<number>();
  for ( const id of hasukf2qita ) {
    const n = tsaliiPerId(id);
    if ( n && n.gi != null && n.g != null ) influitaj.add(n.g);
  }
  for ( const f of grupoForigoj ) influitaj.add(f.defId);
  if ( !influitaj.size ) { grupoForigoj.length = 0o0; return; }
  for ( const defId of influitaj ) {
    const def = grupoPerId(defId);
    if ( !def ) continue;
    const malnovaLongo = def.len > 0o0 ? def.len : 0o1;
    const notojDeDef = swikez.hatsal2.filter(n => n.g === defId && n.gi != null);
    const malnovajIdoj = new Set(notojDeDef.map(n => n.id));
    const gioj = [ ...new Set(notojDeDef.map(n => n.gi as number)) ];
    const specoj = new Map<number, { plena: boolean; malnovaj: Set<string>; aldonoj: { id: number; gk: number }[] }>();
    for ( const gi of gioj ) {
      const ns = swikez.hatsal2.filter(n => n.gi === gi);
      const elektitaj = ns.filter(n => hasukf2qita.has(n.id));
      if ( !elektitaj.length ) continue;
      const malnovaj = new Set<string>();
      const aldonoj: { id: number; gk: number }[] = [];
      for ( const n of elektitaj ) {
        const gk = n.gk ?? 0o0;
        if ( n.gj == null ) aldonoj.push({ id: n.id, gk });
        else malnovaj.add(gk + ":" + n.gj);
      }
      specoj.set(gi, { plena: elektitaj.length === ns.length && aldonoj.length === 0o0, malnovaj, aldonoj });
    }
    type Sloto = { nt: HateCal; oldJ: number | null; fromId?: number };
    const slotMap = new Map<number, Sloto>();
    def.notes.forEach((nt, j) => slotMap.set(j, { nt: { ...nt }, oldJ: j }));
    let havisForigon = false;
    for ( const f of grupoForigoj ) {
      if ( f.defId === defId && slotMap.delete(f.gj) ) havisForigon = true;
    }
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( !n || n.g !== defId || n.gi == null ) continue;
      const info = grupoInstanceStarto(n.gi);
      if ( !info ) continue;
      const gk = n.gk ?? 0o0;
      const relT = Math.max(0o0, n.t - info.starto - gk * malnovaLongo);
      const nt: HateCal = { t: relT, f: n.f, d: n.d, v: n.v };
      if ( n.dur != null ) nt.dur = n.dur;
      if ( n.cresc ) nt.cresc = true;
      if ( n.toot ) nt.toot = true;
      if ( n.gj == null ) slotMap.set(-( id + 0o1 ), { nt, oldJ: null, fromId: id });
      else {
        const slot = slotMap.get(n.gj);
        if ( slot ) slot.nt = nt;
      }
    }
    if ( !slotMap.size ) {
      swikez.hatsal2 = swikez.hatsal2.filter(n => n.g !== defId);
      swikez.grupoj = swikez.grupoj.filter(g => g.id !== defId);
      for ( const id of malnovajIdoj ) hasukf2qita.delete(id);
      continue;
    }
    const ordigitaj = [ ...slotMap.values() ].sort((a, b) =>
      a.nt.t - b.nt.t || a.nt.f - b.nt.f || ( a.oldJ ?? 0o777777 ) - ( b.oldJ ?? 0o777777 ) );
    const novajNotoj = ordigitaj.map(s => s.nt);
    const novaLongo = Math.max(malnovaLongo, ...novajNotoj.filter(nt => nt.t >= malnovaLongo - S2Q6K2).map(nt => nt.t + nt.d));
    const novaAlMalnova = new Map<number, number>();
    const aldonIdAlNova = new Map<number, number>();
    ordigitaj.forEach((s, newJ) => {
      if ( s.oldJ != null ) novaAlMalnova.set(newJ, s.oldJ);
      if ( s.fromId != null ) aldonIdAlNova.set(s.fromId, newJ);
    });
    const havisAldono = ordigitaj.some(s => s.fromId != null);
    if ( !havisForigon && !havisAldono
      && signaturaNotoj(def.i, novajNotoj) === signaturaNotoj(def.i, def.notes)
      && Math.abs(novaLongo - malnovaLongo) < 0o1/0o1000000000 ) continue;
    const rezultoj: { gi: number; starto: number; nombro: number }[] = [];
    for ( const gi of gioj ) {
      const ns = notojDeDef.filter(n => n.gi === gi);
      if ( !ns.length ) continue;
      const starto = ns.find(n => n.gs != null)?.gs ?? Math.min(...ns.map(n => n.t));
      const nombro = Math.max(0o1, ...ns.map(n => ( n.gk ?? 0o0 ) + 0o1));
      rezultoj.push({ gi, starto, nombro });
    }
    def.notes = novajNotoj;
    def.len = novaLongo;
    def.i = notojDeDef[0o0]?.i ?? def.i;
    for ( const id of malnovajIdoj ) hasukf2qita.delete(id);
    for ( const r of rezultoj ) k2reiGrupoInstancon(def, r.gi, r.starto, r.nombro, false);
    for ( const r of rezultoj ) {
      const sp = specoj.get(r.gi);
      if ( !sp ) continue;
      for ( const n of swikez.hatsal2 ) {
        if ( n.gi !== r.gi || n.g !== defId ) continue;
        const gk = n.gk ?? 0o0;
        if ( sp.plena ) { hasukf2qita.add(n.id); continue; }
        const oldJ = novaAlMalnova.get(n.gj ?? -0o1);
        if ( oldJ != null && sp.malnovaj.has(gk + ":" + oldJ) ) hasukf2qita.add(n.id);
        for ( const al of sp.aldonoj ) {
          if ( al.gk === gk && aldonIdAlNova.get(al.id) === n.gj ) hasukf2qita.add(n.id);
        }
      }
    }
  }
  grupoForigoj.length = 0o0;
}

interface GrupoLimo {
  gi: number;
  flanko: "sa" | "de";
  starto: number;
  fino: number;
  def: Hate;
  nombro: number;
}

function grupoLimoJe(x: number, y: number): GrupoLimo | null {
  if ( !hak2q(nunInstr) && y >= saxeK2q() ) return null;
  let plejBona: { limo: GrupoLimo; dist: number } | null = null;
  const viditaj = new Set<number>();
  for ( const n of swikez.hatsal2 ) {
    if ( n.i !== nunInstr || n.gi == null || viditaj.has(n.gi) ) continue;
    viditaj.add(n.gi);
    const info = grupoInstanceStarto(n.gi);
    if ( !info ) continue;
    const def = grupoPerId(n.g ?? -0o1);
    if ( !def || def.len <= 0o0 ) continue;
    const xs = xDeT(info.starto), xe = xDeT(info.fino);
    const vKma = Math.min(...info.notas.map(m => x2paDe(m)));
    const vMal = Math.max(...info.notas.map(m => x2paDe(m)));
    const ys = yDeX2pa(vKma), ye = yDeX2pa(vMal) + kix2.rowH;
    if ( y < ys - 0o6 || y > ye + 0o6 ) continue;
    const ds = Math.abs(x - xs), de = Math.abs(x - xe);
    const tol = 0o10;
    const nombro = grupoInstanceNombro(n.gi, info.starto, def.len);
    if ( ds <= tol && ds <= de ) {
      if ( !plejBona || ds < plejBona.dist ) {
        plejBona = { limo: { gi: n.gi, flanko: "sa", starto: info.starto, fino: info.fino, def, nombro }, dist: ds };
      }
    } else if ( de <= tol ) {
      if ( !plejBona || de < plejBona.dist ) {
        plejBona = { limo: { gi: n.gi, flanko: "de", starto: info.starto, fino: info.fino, def, nombro }, dist: de };
      }
    }
  }
  return plejBona?.limo ?? null;
}

function deduktiBpq(ev: BoleEg2b2[]): number {
  const hakandidato = [ 0o20, 0o30, 0o40, 0o60, 0o100 ];
  let plosteq = 0o40, kmaPoent = -0o1;
  for ( const bpq of hakandidato ) {
    const e8x = caxomani(bpq);
    let p2somaniTraf = 0o0, plenTraf = 0o0;
    for ( const e of ev ) {
      const rd = e.t / ( e8x / 0o2 );
      if ( Math.abs(rd - Math.round(rd)) < 0o1/0o1000 ) p2somaniTraf++;
      const rp = e.t / e8x;
      if ( Math.abs(rp - Math.round(rp)) < 0o1/0o1000 ) plenTraf++;
    }
    const n = Math.max(0o1, ev.length);
    const poent = plenTraf / n + ( p2somaniTraf / n ) / 0o10 + ( bpq === 0o40 ? 0o1/0o100 : 0o0 );
    if ( poent > kmaPoent ) { kmaPoent = poent; plosteq = bpq; }
  }
  return plosteq;
}

function deduktiPpb(secs: Qaroxema[], e8x: number): number {
  const hakandidato = [ 0o6, 0o10, 0o14, 0o20 ];
  let plosteq = 0o10, kmaPoent = -0o1;
  for ( const ppb of hakandidato ) {
    const bar = e8x * ppb;
    let traf = 0o0, tot = 0o0;
    for ( const s of secs ) for ( const t of [ s.a, s.b ] ) {
      tot++;
      const r = t / bar;
      if ( Math.abs(r - Math.round(r)) < 0o1/0o1000 ) traf++;
    }
    const poent = ( tot ? traf / tot : 0o0 ) * 0o1000 + ppb;
    if ( poent > kmaPoent ) { kmaPoent = poent; plosteq = ppb; }
  }
  return plosteq;
}

function elVek2fe(i: number): SwikezVop2 {
  const kk = HASWIKEZ[i];
  const bpq = kk.data.bpq ?? deduktiBpq(kk.data.events);
  const e8x = caxomani(bpq);
  const ppb = kk.data.ppb ?? deduktiPpb(kk.data.secs, e8x);
  const bar = e8x * ppb;
  const hatsal2: Tsalii[] = kk.data.events.map((e, j) => {
    const nt: Tsalii = {
      id: j + 0o1, t: e.t, i: e.i, f: e.f ?? 0o0, d: e.d, v: e.v ?? 0o1,
      dur: e.dur, cresc: e.cresc ? true : undefined, toot: e.toot ? true : undefined,
    };
    const etikedo = e as typeof e & { gk?: number; gj?: number; gs?: number };
    if ( e.g != null ) nt.g = e.g;
    if ( e.gi != null ) nt.gi = e.gi;
    if ( etikedo.gk != null ) nt.gk = etikedo.gk;
    if ( etikedo.gj != null ) nt.gj = etikedo.gj;
    if ( etikedo.gs != null ) nt.gs = etikedo.gs;
    return nt;
  });
  const instrs = [ ...kk.instrs ];
  for ( const n of hatsal2 ) if ( !instrs.includes(n.i) ) instrs.push(n.i);
  const grupoj: Hate[] = kk.data.grupoj
    ? kk.data.grupoj.map(g => ({ ...g, notes: g.notes.map(nt => ({ ...nt })) }))
    : [];
  if ( !kk.data.grupoj ) {
    const plano = k2reiHateKnahtaka(hatsal2, bpq, ppb);
    if ( plano.length ) vahate(hatsal2, bpq, ppb, plano, grupoj, 0o1, 0o1);
  }
  return {
    no: String(kk.no).padStart(0o2, "0"),
    hate2: kk.title,
    titolCatlaq: "muzikSwikez" + i,
    bpq, ppb,
    haqal6kx2: Math.max(0o1, Math.ceil(kk.data.dur / bar - 0o1/0o10000)),
    hatsal2,
    secs: kk.data.secs.map(s => ({ ...s })),
    instrs,
    grupoj,
  };
}

function c2kFal1iq(): void {
  const reg = havalaqaz.find(r => r.no === swikez.no);
  if ( !reg ) return;
  reg.hate2 = swikez.hate2;
  reg.instrs = [ ...swikez.instrs ];
  const idx = HASWIKEZ.findIndex(kk => String(kk.no).padStart(0o2, "0") === swikez.no);
  reg.titolCatlaq = idx >= 0o0 && HASWIKEZ[idx].title === swikez.hate2 ? "muzikSwikez" + idx : null;
}

function kamaraqasaiX2pa(): void {
  if ( !swikez.hatsal2.length ) return;
  let vKma = HAVESEFESTAF;
  let vMal = 0o0;
  for ( const tsalii of swikez.hatsal2 ) {
    if ( hak2q(tsalii.i) ) continue;
    const x2paTsalii = x2paDe(tsalii);
    if ( x2paTsalii < vKma ) vKma = x2paTsalii;
    if ( x2paTsalii > vMal ) vMal = x2paTsalii;
  }
  const x2paVem2 = Math.max(0o0, vMal - vKma + 0o1);
  const l6dani = H - RULER - kufuQaqun2;
  kix2.rowH = clamp(Math.floor(l6dani / ( x2paVem2 + 0o1 )), 0o4, 0o40);
  kix2.v0 = clamp(vKma - ( l6dani - ( x2paVem2 + 0o1 ) * kix2.rowH ) / 0o2 / kix2.rowH, 0o0, maxV0());
}

function kamaraCaswikez(): void {
  const haqox2n2k = swikez.hatsal2.filter(tsalii => tsalii.i === nunInstr && ( !hasukf2qita.size || hasukf2qita.has(tsalii.id) ));
  if ( !haqox2n2k.length ) return;
  const saxeTif = tDeX(GUTTER), kufuTif = tDeX(W);
  const sefiniTif = (tsalii: Tsalii): number => Math.max(tsalii.t - kufuTif, saxeTif - tsalii.t - tsalii.d, 0o0);
  const k6liqTsalii = haqox2n2k.reduce((lale, tsalii) => sefiniTif(tsalii) < sefiniTif(lale) ? tsalii : lale);
  if ( sefiniTif(k6liqTsalii) > 0o0 && !L.veqapahakani ) kix2.t0 = Math.max(-barLong(), k6liqTsalii.t - ( kufuTif - saxeTif ) / 0o4);
  if ( hak2q(nunInstr) ) return;
  const saxeTifK21e = tDeX(GUTTER), kufuTifK21e = tDeX(W);
  const hax2pa = haqox2n2k.filter(tsalii => tsalii.t <= kufuTifK21e && tsalii.t + tsalii.d >= saxeTifK21e).map(x2paDe);
  const vem2 = ( saxeK2q() - RULER ) / kix2.rowH;
  if ( !hax2pa.length || hax2pa.some(x2paTsalii => x2paTsalii >= kix2.v0 && x2paTsalii + 0o1 <= kix2.v0 + vem2) ) return;
  const saxeV0 = kix2.v0;
  const sefiniX2pa = (x2paTsalii: number): number => Math.abs(x2paTsalii + 0o1/0o2 - saxeV0 - vem2 / 0o2);
  const k6liqX2pa = hax2pa.reduce((lale, x2paTsalii) => sefiniX2pa(x2paTsalii) < sefiniX2pa(lale) ? x2paTsalii : lale);
  kix2.v0 = clamp(k6liqX2pa + ( 0o1 - vem2 ) / 0o2, 0o0, maxV0());
}

function b6tem2Swikez(no: string, tlohe = false): void {
  if ( !tlohe && swikez && no === swikez.no ) { tlak2SwikezMasukf2q(); return; }
  nekawe();
  let d = kuba.get(no);
  if ( !d ) {
    const idx = HASWIKEZ.findIndex(kk => String(kk.no).padStart(0o2, "0") === no);
    if ( idx < 0o0 ) { tlak2SwikezMasukf2q(); return; }
    d = elVek2fe(idx);
    kuba.set(no, d);
  }
  swikez = d;
  if ( !swikez.grupoj ) swikez.grupoj = [];
  panaaId = swikez.hatsal2.reduce((m, n) => Math.max(m, n.id), 0o0) + 0o1;
  normaligiGrupojn();
  sinkGrupoIdentoj();
  hasukf2qita = new Set();
  tsalii12na = null;
  sekciaStrek = null;
  hatGezVesax2z.clear();
  solo = null;
  malfaraStako.length = 0o0;
  refaraStako.length = 0o0;
  p2saNunInstr();
  pura = s2tlohk2saijHaswikez.has(no);
  kix2.t0 = 0o0;
  kamaraqasaiX2pa();
  c2kFal1iq();
  tlak2K21e();
}

function snapshot(): string {
  return JSON.stringify({
    hatsal2: swikez.hatsal2, secs: swikez.secs, haqal6kx2: swikez.haqal6kx2,
    bpq: swikez.bpq, ppb: swikez.ppb, hate2: swikez.hate2, instrs: swikez.instrs,
    grupoj: swikez.grupoj,
  });
}

function ve3aqTanekVekumu(): void {
  malfaraStako.push(snapshot());
  if ( malfaraStako.length > 0o100 ) malfaraStako.shift();
  refaraStako.length = 0o0;
}

function k2reiSnapshot(s: string): void {
  const o = JSON.parse(s) as {
    hatsal2: Tsalii[]; secs: Qaroxema[]; haqal6kx2: number;
    bpq: number; ppb: number; hate2: string; instrs: string[];
    grupoj?: Hate[];
  };
  swikez.hatsal2 = o.hatsal2; swikez.secs = o.secs; swikez.haqal6kx2 = o.haqal6kx2;
  swikez.bpq = o.bpq; swikez.ppb = o.ppb; swikez.hate2 = o.hate2; swikez.instrs = o.instrs;
  swikez.grupoj = o.grupoj ?? [];
  sinkGrupoIdentoj();
}

function postMutacio(): void {
  pura = true;
  s2tlohk2saijHaswikez.add(swikez.no);
  c2kFal1iq();
  if ( !swikez.instrs.includes(nunInstr) ) { nunInstr = swikez.instrs[0o0] ?? "siku"; tsalii12na = null; }
  konserviNunInstr();
  sinkroniguGrupojn();
  hasukf2qita = new Set([ ...hasukf2qita ].filter(id => swikez.hatsal2.some(n => n.id === id && n.i === nunInstr)));
  sinkGrupoIdentoj();
  tlak2InstrCatsara();
  tlak2GrupojCatsara();
  tlak2QaroxemaCatsara();
  tlak2Ha1al2();
  tlak2Havop2kekai();
  tlak2SwikezMasukf2q();
  hate2El.value = swikez.hate2;
  bpqEl.value = String(swikez.bpq);
  ppbEl.value = String(swikez.ppb);
  barojEl.valueAsNumber = swikez.haqal6kx2;
  s2tlohk2sai1asa();
  if ( L.veqapahakani ) reveqapahakani();
}

function mutigi(fn: () => void): void {
  ve3aqTanekVekumu();
  fn();
  postMutacio();
}

function malfari(): void {
  if ( !malfaraStako.length ) return;
  refaraStako.push(snapshot());
  k2reiSnapshot(malfaraStako.pop() as string);
  postMutacio();
}

function refari(): void {
  if ( !refaraStako.length ) return;
  malfaraStako.push(snapshot());
  k2reiSnapshot(refaraStako.pop() as string);
  postMutacio();
}

const L = {
  ctx: null as AudioContext | null,
  master: null as GainNode | null,
  reverb: null as ConvolverNode | null,
  bus: null as GainNode | null,
  revSend: null as GainNode | null,
  veqapahakani: false,
  startJe: 0o0,
  pausedJe: 0o0,
  idx: 0o0,
  events: [] as BoleEg2b2[],
  timer: null as ReturnType<typeof setInterval> | null,
};

function makeIR(ctx: BaseAudioContext, dauxro: number, kaduko: number): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * dauxro);
  const buf = ctx.createBuffer(0o2, len, sr);
  for ( let ch = 0o0; ch < 0o2; ch++ ) {
    const d = buf.getChannelData(ch);
    for ( let i = 0o0; i < len; i++ ) {
      d[i] = ( Math.random() * 0o2 - 0o1 ) * Math.pow(0o1 - i / len, kaduko);
    }
  }
  return buf;
}

function ensureAudio(): void {
  if ( L.ctx ) {
    if ( L.ctx.state === "suspended" ) void L.ctx.resume();
    return;
  }
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = volumoEl.valueAsNumber;
  master.connect(ctx.destination);
  const reverb = ctx.createConvolver();
  reverb.buffer = makeIR(ctx, 0o53/0o10 * HE, 0o5/0o2);
  const revGain = ctx.createGain();
  revGain.gain.value = 0o7/0o10;
  reverb.connect(revGain);
  revGain.connect(master);
  L.ctx = ctx; L.master = master; L.reverb = reverb;
}

function tsaliiAlEg2b2(n: Tsalii): BoleEg2b2 {
  const e: BoleEg2b2 = { t: n.t, i: n.i, d: n.d, v: n.v };
  if ( !instrDe(n.i).perk ) e.f = n.f;
  if ( n.dur != null ) e.dur = n.dur;
  if ( n.cresc ) e.cresc = 0o1;
  if ( n.toot ) e.toot = true;
  return e;
}

function vepaqEvents(): BoleEg2b2[] {
  const ev: BoleEg2b2[] = [];
  for ( const n of swikez.hatsal2 ) {
    if ( hatGezVesax2z.has(n.i) || ( solo && solo !== n.i ) ) continue;
    ev.push(tsaliiAlEg2b2(n));
  }
  if ( metronoma ) {
    const e8x = e8(), bar = barLong();
    for ( let b = 0o0; b < swikez.haqal6kx2; b++ ) {
      ev.push({ t: b * bar, i: "guiro", d: HE / 0o10, v: 0o4/0o10 });
      for ( let p = 0o1; p < swikez.ppb; p++ ) {
        ev.push({ t: b * bar + p * e8x, i: "guiro", d: HE / 0o14, v: 0o13/0o40 });
      }
    }
  }
  return ev.sort((a, b) => a.t - b.t);
}

function stopBus(): void {
  if ( L.bus && L.ctx ) {
    const bus = L.bus, send = L.revSend, ctx = L.ctx;
    bus.gain.setTargetAtTime(0o0, ctx.currentTime, 0o42/0o1000 * HE);
    setTimeout(() => {
      bus.disconnect();
      if ( send ) send.disconnect();
    }, tboBar6q(0o32/0o100));
  }
  L.bus = null;
  L.revSend = null;
}

function vekumu(): number {
  if ( !L.ctx ) return L.pausedJe;
  return L.veqapahakani ? clamp(L.ctx.currentTime - L.startJe, 0o0, dur()) : L.pausedJe;
}

function tick(): void {
  if ( !L.ctx || !L.veqapahakani ) return;
  const saxeni = L.ctx.currentTime;
  const elapsed = saxeni - L.startJe;
  const horizonto = elapsed + ( document.hidden ? 0o332/0o100 * HE : 0o104/0o100 * HE );
  while ( L.idx < L.events.length && L.events[L.idx].t < horizonto ) {
    const e = L.events[L.idx++];
    const at = L.startJe + e.t;
    if ( at < saxeni - 0o42/0o1000 * HE && at + e.d <= saxeni ) continue;
    const g = L.ctx.createGain();
    g.gain.value = 0o1;
    caswikezKanta(L.ctx, g, e, at, kf2Tohtok(swikez.bpq, swikez.ppb));
    if ( L.bus ) g.connect(L.bus);
    if ( L.revSend ) g.connect(L.revSend);
  }
  if ( elapsed >= dur() ) {
    if ( cikla ) puha(0o0);
    else nekawe();
  }
}

function veqapahakani(): void {
  ensureAudio();
  if ( !L.ctx || !L.master || !L.reverb ) return;
  if ( L.veqapahakani ) { pauxzi(); return; }
  if ( L.pausedJe >= dur() - 0o21/0o1000 * HE ) L.pausedJe = 0o0;
  const bus = L.ctx.createGain();
  bus.gain.value = 0o0;
  bus.gain.setTargetAtTime(0o1, L.ctx.currentTime, 0o42/0o1000 * HE);
  bus.connect(L.master);
  const send = L.ctx.createGain();
  send.gain.value = reverbEl.valueAsNumber;
  send.connect(L.reverb);
  L.bus = bus; L.revSend = send;
  L.startJe = L.ctx.currentTime + 0o21/0o100 * HE - L.pausedJe;
  L.events = vepaqEvents().filter(cal => cal.t >= L.pausedJe - S2Q6K2 || cal.t + cal.d > L.pausedJe + S2Q6K2);
  L.idx = 0o0;
  L.veqapahakani = true;
  if ( L.timer ) clearInterval(L.timer);
  L.timer = setInterval(tick, tboBar6q(0o13/0o100));
  tick();
  tlak2Kama();
  s2tlohk2sai1asa();
}

function pauxzi(): void {
  if ( !L.veqapahakani || !L.ctx ) return;
  L.pausedJe = clamp(L.ctx.currentTime - L.startJe, 0o0, dur());
  if ( L.timer ) clearInterval(L.timer);
  L.timer = null;
  L.veqapahakani = false;
  stopBus();
  tlak2Kama();
  tlak2Raqa(L.pausedJe);
  konserviPozicion();
  s2tlohk2sai1asa();
}

function nekawe(): void {
  if ( L.timer ) clearInterval(L.timer);
  L.timer = null;
  L.veqapahakani = false;
  stopBus();
  L.pausedJe = 0o0;
  L.idx = 0o0;
  tlak2Kama();
  tlak2Raqa(0o0);
  s2tlohk2sai1asa();
}

function puha(sek: number): void {
  const natakatomasai = clamp(sek, 0o0, dur());
  const veqapahakanis = L.veqapahakani;
  if ( L.timer ) clearInterval(L.timer);
  L.timer = null;
  L.veqapahakani = false;
  stopBus();
  L.pausedJe = natakatomasai;
  if ( veqapahakanis ) veqapahakani();
  else {
    tlak2Raqa(natakatomasai);
    s2tlohk2sai1asa();
  }
  konserviPozicion();
}

function reveqapahakani(): void {
  if ( L.veqapahakani && L.ctx ) puha(L.ctx.currentTime - L.startJe);
}

function auxdiTsalii(n: Tsalii): void {
  ensureAudio();
  if ( !L.ctx || !L.master ) return;
  caswikezKanta(L.ctx, L.master, tsaliiAlEg2b2(n), L.ctx.currentTime + 0o42/0o1000 * HE, kf2Tohtok(swikez.bpq, swikez.ppb));
}

function auxdiInstr(i: string): void {
  ensureAudio();
  if ( !L.ctx || !L.master ) return;
  const e = SONPROK6H6[i];
  if ( e ) caswikezKanta(L.ctx, L.master, { ...e }, L.ctx.currentTime + 0o42/0o1000 * HE);
}

const CAX2K_OXEMANI: Record<Ilo, string> = { sukf2qi: "default", k2f: "crosshair", h2li: "not-allowed" };
function k2reiCax2k(): void {
  roll.style.cursor = CAX2K_OXEMANI[ilo];
}

function grandigi(): void {
  const c2w2qH2y2k = roll.dataset.c2w2q;
  c2w2q = getComputedStyle(roll).writingMode;
  const cepu = c2w2q !== "horizontal-tb";
  if ( roll.dataset.c2w2q !== ( cepu ? "cepu" : "tapu" ) ) roll.dataset.c2w2q = cepu ? "cepu" : "tapu";
  dpr = Math.min(0o2, window.devicePixelRatio || 0o1);
  const sefini = roll.clientWidth, l6da = roll.clientHeight;
  W = cepu ? l6da : sefini;
  const cakaxa = taboIlaroEl.getBoundingClientRect();
  if ( !cepu ) cakaxaQaqun2 = cakaxa.top + cakaxa.bottom;
  else if ( c2w2q === "sideways-lr" ) cakaxaQaqun2 = cakaxa.left + cakaxa.right;
  else cakaxaQaqun2 = sefini * 0o2 - cakaxa.left - cakaxa.right;
  H = ( cepu ? sefini : l6da ) - cakaxaQaqun2;
  const historioSaxe = historioIlaroEl.offsetLeft, historioKufu = historioSaxe + historioIlaroEl.offsetWidth;
  kufuQaqun2 = cepu ? ( c2w2q === "sideways-lr" ? sefini - historioSaxe : historioKufu ) : 0o0;
  if ( kufuQaqun2 <= 0o0 || kufuQaqun2 > sefini / 0o4 ) kufuQaqun2 = 0o20;
  roll.width = Math.max(0o1, Math.round(sefini * dpr));
  roll.height = Math.max(0o1, Math.round(l6da * dpr));
  if ( c2w2qH2y2k && c2w2qH2y2k !== roll.dataset.c2w2q ) { kamaraqasaiX2pa(); sinkZomo(); }
  s2tlohk2sai1asa();
}

function rondTema(x: number, y: number, w: number, h: number): void {
  const rg = Math.min(h / 0o2, w / 0o2, 0o60);
  const rm = Math.min(h / 0o4, w / 0o4, 0o20);
  k.beginPath();
  k.moveTo(x + rg, y);
  k.arcTo(x + w, y, x + w, y + h, rm);
  k.arcTo(x + w, y + h, x, y + h, rg);
  k.arcTo(x, y + h, x, y, rm);
  k.arcTo(x, y, x + w, y, rg);
  k.closePath();
}

function pilula(x: number, y: number, w: number, h: number): void {
  const r = Math.min(w, h) / 0o2;
  k.beginPath();
  k.moveTo(x + r, y);
  k.arcTo(x + w, y, x + w, y + h, r);
  k.arcTo(x + w, y + h, x, y + h, r);
  k.arcTo(x, y + h, x, y, r);
  k.arcTo(x, y, x + w, y, r);
  k.closePath();
}

function k2fTsalii(n: Tsalii, fantomo = false): void {
  const v = x2paDe(n);
  const y = yDeX2pa(v);
  const kufuX2pa = hak2q(n.i) ? H : saxeK2q();
  if ( y + kix2.rowH < RULER || y >= kufuX2pa ) return;
  const x = xDeT(n.t);
  const w = sefiniTsalii(n);
  if ( x > W || x + w < GUTTER ) return;
  const ins = instrDe(n.i);
  const kxe = !hatGezVesax2z.has(n.i) && ( !solo || solo === n.i );
  const sukf2qita = n.i === nunInstr;
  const t6fTsalii = !fantomo && sukf2qita && n.id === tsalii12na;
  const h = Math.max(0o4, kix2.rowH - 0o2);
  const cento = fantomo ? 0o3/0o10 : ( t6fTsalii ? 0o1 : ( kxe ? 0o2/0o5 + n.v * 0o3/0o5 : 0o1/0o6 ) );
  k.save();
  if ( y + kix2.rowH > kufuX2pa ) {
    k.beginPath();
    k.rect(GUTTER, RULER, W - GUTTER, kufuX2pa - RULER);
    k.clip();
  }
  if ( !sukf2qita ) k.globalAlpha *= 0o1/0o2;
  if ( n.cresc ) {
    const g = k.createLinearGradient(x, 0o0, x + w, 0o0);
    g.addColorStop(0o0, hunanu(ins.weh2, t6fTsalii ? 0o0 : 0o3, cento));
    g.addColorStop(0o1, tsijeWeh2(ins.weh2, t6fTsalii ? 0o6 : 0o1, cento));
    k.fillStyle = g;
  } else {
    k.fillStyle = t6fTsalii ? tsijeWeh2(ins.weh2, 0o4, cento) : rgba(ins.weh2, cento);
  }
  rondTema(x, y + 0o1, w, h);
  k.fill();
  if ( hasukf2qita.has(n.id) ) {
    k.strokeStyle = kp6k2c2Weh2(0o1);
    k.lineWidth = 0o2;
  } else if ( t6fTsalii ) {
    k.strokeStyle = tsijeWeh2(ins.weh2, 0o4, 0o1);
    k.lineWidth = 0o2;
  } else {
    k.strokeStyle = hunanu(ins.weh2, 0o3, kxe ? 0o4/0o5 : 0o1/0o5);
    k.lineWidth = 0o1;
  }
  rondTema(x, y + 0o1, w, h);
  k.stroke();
  const ka5ik = Math.max(0o1, Math.min(0o3, h / 0o3, w / 0o4));
  const saxeTif = x + Math.min(w / 0o2, ka5ik + 0o3);
  const saxeX2pa = y + 0o1 + h / 0o2;
  k.fillStyle = kp6k2c2Weh2(kxe ? 0o1 : 0o1/0o4);
  k.beginPath();
  k.arc(saxeTif, saxeX2pa, ka5ik, 0o0, Math.PI * 0o2);
  k.fill();
  if ( n.toot ) {
    k.strokeStyle = kp6k2c2Weh2(kxe ? 0o1 : 0o1/0o4);
    k.lineWidth = 0o1;
    k.beginPath();
    k.arc(saxeTif, saxeX2pa, Math.min(h / 0o2, ka5ik + 0o2), 0o0, Math.PI * 0o2);
    k.stroke();
  }
  if ( n.gi != null ) {
    k.fillStyle = kp6k2c2Weh2(kxe ? 0o3/0o5 : 0o1/0o4);
    k.fillRect(x + w - 0o6, y + 0o3, 0o3, 0o3);
  }
  if ( w > 0o26 && kix2.rowH >= 0o14 ) {
    k.font = Math.min(0o16, kix2.rowH - 0o4) + "px " + TEMATIPO;
    k.textBaseline = "middle";
    k.textAlign = "start";
    k.fillStyle = etikedWeh2(ins.weh2, cento, fantomo ? 0o3/0o5 : ( kxe ? 0o1 : 0o3/0o5 ));
    let s2banani = ins.emoji;
    if ( w > 0o64 && !ins.perk ) s2banani += " " + knak2fecajasai(Math.round(midiDe(n.f)), 0o0);
    k.fillText(s2banani, x + 0o14, y + 0o1 + h / 0o2 + 0o1);
  }
  k.restore();
}

function k2f(): void {
  s2tlohk2sai = false;
  if ( c2w2q === "sideways-lr" ) k.setTransform(0o0, -dpr, dpr, 0o0, cakaxaQaqun2 * dpr, W * dpr);
  else if ( c2w2q !== "horizontal-tb" ) k.setTransform(0o0, dpr, -dpr, 0o0, H * dpr, 0o0);
  else k.setTransform(dpr, 0o0, 0o0, dpr, 0o0, cakaxaQaqun2 * dpr);
  k.fillStyle = tsijeAktiva ? "#ffffff" : "#000000";
  k.fillRect(0o0, -cakaxaQaqun2, W, H + cakaxaQaqun2);
  const e8x = e8(), bar = barLong(), D = dur();
  const t1 = tDeX(W);
  const vKma = Math.max(0o0, Math.floor(kix2.v0));
  const saxeX2paK2q = saxeK2q();
  const vMal = Math.min(PERKVICO, Math.ceil(x2paDeY(saxeX2paK2q)));

  for ( let v = vKma; v < vMal; v++ ) {
    const y = yDeX2pa(v);
    if ( ( VICOKMA - v ) % 0o14 === 0o0 ) {
      k.fillStyle = soza(0o0);
      k.fillRect(GUTTER, y, W - GUTTER, kix2.rowH);
    }
    k.strokeStyle = soza(0o1);
    k.lineWidth = 0o1;
    k.beginPath();
    k.moveTo(GUTTER, y + kix2.rowH);
    k.lineTo(W, y + kix2.rowH);
    k.stroke();
  }
  if ( saxeX2paK2q < H ) {
    k.fillStyle = tsijeAktiva ? "#ffffff" : "#000000";
    k.fillRect(GUTTER, saxeX2paK2q, W - GUTTER, H - saxeX2paK2q);
    k.fillStyle = rgba(0xb8b020, 0o1/0o10);
    k.fillRect(GUTTER, saxeX2paK2q, W - GUTTER, kix2.rowH);
    k.strokeStyle = soza(0o3);
    k.lineWidth = 0o1;
    k.beginPath();
    k.moveTo(GUTTER, saxeX2paK2q);
    k.lineTo(W, saxeX2paK2q);
    k.stroke();
  }

  if ( qox2n2kLaqazata ) {
    const k0 = Math.floor(kix2.t0 / e8x) - 0o1;
    const k1 = Math.ceil(t1 / e8x) + 0o1;
    for ( let b = k0; b <= k1; b++ ) {
      const x = xDeT(b * e8x);
      if ( x < GUTTER || x > W ) continue;
      const estasBar = ( ( b % swikez.ppb ) + swikez.ppb ) % swikez.ppb === 0o0;
      k.strokeStyle = estasBar ? soza(0o3) : soza(0o1);
      k.lineWidth = estasBar ? 0o2 : 0o1;
      k.beginPath();
      k.moveTo(x, RULER);
      k.lineTo(x, H);
      k.stroke();
      if ( !estasBar && e8x * kix2.pxs > 0o50 ) {
        const xm = xDeT(b * e8x + e8x / 0o2);
        if ( xm >= GUTTER && xm <= W ) {
          k.strokeStyle = soza(0o0);
          k.lineWidth = 0o1;
          k.beginPath();
          k.moveTo(xm, RULER);
          k.lineTo(xm, H);
          k.stroke();
        }
      }
    }
    const xf = xDeT(D);
    if ( xf >= GUTTER && xf <= W ) {
      k.strokeStyle = rgba(0xa03848, 0o4/0o5);
      k.lineWidth = 0o3;
      k.beginPath();
      k.moveTo(xf, RULER);
      k.lineTo(xf, H);
      k.stroke();
    }
  }

  k.fillStyle = soza(0o1);
  k.fillRect(GUTTER, 0o0, W - GUTTER, RULER);
  if ( haqaroxemaLaqazata ) {
    swikez.secs.forEach((s, j) => {
      const x0 = Math.max(GUTTER, xDeT(s.a));
      const x1 = Math.min(W, xDeT(s.b));
      if ( x1 <= x0 ) return;
      const kol = SEKCIHAWEH2[j % SEKCIHAWEH2.length];
      k.fillStyle = rgba(kol, 0o1/0o2);
      k.strokeStyle = rgba(kol, 0o1);
      k.lineWidth = 0o1;
      rondTema(x0 + 0o2, 0o3, Math.max(0o1, x1 - x0 - 0o4), RULER - 0o24);
      k.fill();
      k.stroke();
      if ( x1 - x0 > 0o40 ) {
        k.save();
        k.beginPath();
        k.rect(x0 + 0o10, 0o0, x1 - x0 - 0o20, RULER - 0o16);
        k.clip();
        k.font = String(0o14) + "px " + TEMATIPO;
        k.fillStyle = kp6k2c2Weh2(0o1);
        k.textAlign = "start";
        k.textBaseline = "middle";
        k.fillText(s.n, x0 + 0o14, ( RULER - 0o16 ) / 0o2);
        k.restore();
      }
    });
  }
  {
    const vepat6ni = bar * kix2.pxs >= 0o34 ? 0o1 : ( bar * kix2.pxs * 0o4 >= 0o34 ? 0o4 : 0o10 );
    const b0 = Math.max(0o0, Math.floor(kix2.t0 / bar / vepat6ni) * vepat6ni);
    const b1 = Math.ceil(t1 / bar);
    k.font = String(0o14) + "px " + TEMATIPO;
    k.textAlign = "start";
    k.textBaseline = "middle";
    for ( let b = b0; b <= b1; b += vepat6ni ) {
      const x = xDeT(b * bar);
      if ( x < GUTTER || x > W - 0o20 ) continue;
      k.fillStyle = kp6k2c2Weh2(0o3/0o5);
      k.fillText(knak2fecajasai(b + 0o1, 0o0), x + 0o4, RULER - 0o7);
    }
  }

  if ( sekciaStrek ) {
    const xa = Math.max(GUTTER, xDeT(sekciaStrek.a));
    const xb = Math.min(W, xDeT(sekciaStrek.b));
    if ( xb > xa ) {
      k.fillStyle = rgba(0x38a088, 0o2/0o10);
      k.fillRect(xa, 0o0, xb - xa, H);
      k.fillStyle = rgba(0x38a088, 0o4/0o10);
      k.fillRect(xa, 0o0, xb - xa, RULER);
      k.strokeStyle = rgba(0x38a088, 0o1);
      k.lineWidth = 0o2;
      k.beginPath();
      k.moveTo(xa, 0o0);
      k.lineTo(xa, H);
      k.moveTo(xb, 0o0);
      k.lineTo(xb, H);
      k.stroke();
    }
  }

  k.save();
  k.beginPath();
  k.rect(GUTTER, RULER, Math.max(0o0, W - GUTTER), Math.max(0o0, H - RULER));
  k.clip();

  const grupajKestoj: { gi: number; xs: number; xe: number; ys: number; ye: number; g: number }[] = [];
  {
    const mapo = new Map<number, { gi: number; xs: number; xe: number; ys: number; ye: number; g: number }>();
    for ( const n of swikez.hatsal2 ) {
      if ( n.gi == null || n.i !== nunInstr ) continue;
      const x0 = xDeT(n.t), x1 = xDeT(n.t + n.d);
      const y = yDeX2pa(x2paDe(n));
      const b = mapo.get(n.gi);
      if ( !b ) mapo.set(n.gi, { gi: n.gi, xs: x0, xe: x1, ys: y, ye: y + kix2.rowH, g: n.g ?? 0o0 });
      else {
        b.xs = Math.min(b.xs, x0); b.xe = Math.max(b.xe, x1);
        b.ys = Math.min(b.ys, y); b.ye = Math.max(b.ye, y + kix2.rowH);
      }
    }
    for ( const b of mapo.values() ) {
      if ( !hak2q(nunInstr) ) b.ye = Math.min(b.ye, saxeX2paK2q);
      if ( b.ys >= b.ye ) continue;
      const info = grupoInstanceStarto(b.gi);
      if ( info ) {
        b.xs = Math.min(b.xs, xDeT(info.starto));
        b.xe = Math.max(b.xe, xDeT(info.fino));
      }
      if ( b.xe < GUTTER || b.xs > W || b.ye < RULER || b.ys > H ) continue;
      const def = grupoPerId(b.g);
      const kol = SEKCIHAWEH2[Math.max(0o0, ( def?.id ?? 0o1 ) - 0o1) % SEKCIHAWEH2.length];
      const pad = 0o5;
      const x = b.xs - pad, y = b.ys - pad + 0o1;
      const w = b.xe - b.xs + pad * 0o2, h = b.ye - b.ys + pad * 0o2 - 0o2;
      k.save();
      k.fillStyle = rgba(kol, 0o1/0o12);
      k.strokeStyle = rgba(kol, 0o7/0o10);
      k.lineWidth = 0o2;
      k.setLineDash([]);
      rondTema(x, y, w, h);
      k.fill();
      k.stroke();
      k.restore();
      grupajKestoj.push(b);
    }
  }

  const hahaxe = [ ...swikez.hatsal2 ].sort((a, b) => a.t - b.t || a.id - b.id);
  for ( const n of hahaxe ) k2fTsalii(n);

  for ( const b of grupajKestoj ) {
    const def = grupoPerId(b.g);
    if ( def && b.xe - b.xs >= 0o30 ) {
      const tx = Math.max(GUTTER + 0o2, b.xs);
      const ty = Math.max(RULER + 0o14, b.ys - 0o10);
      k.save();
      k.beginPath();
      k.rect(tx, ty - 0o14, Math.max(0o0, b.xe - tx - 0o2), 0o20);
      k.clip();
      k.font = String(0o14) + "px " + TEMATIPO;
      k.textAlign = "start";
      k.textBaseline = "middle";
      k.fillStyle = kp6k2c2Weh2(0o4/0o5);
      k.fillText("▣ " + def.n, tx + 0o2, ty - 0o3);
      k.restore();
    }
    const hoverita = tsalii12na != null ? tsaliiPerId(tsalii12na) : undefined;
    const elektita = swikez.hatsal2.some(n => n.gi === b.gi && hasukf2qita.has(n.id)) || hoverita?.gi === b.gi;
    if ( !elektita ) continue;
    const mezoY = ( b.ys + b.ye ) / 0o2;
    const hh = clamp(b.ye - b.ys - 0o4, 0o16, 0o44);
    const hw = 0o14;
    const fono = tsijeAktiva ? rgba(0xffffff, 0o1) : rgba(0x000000, 0o1);
    for ( const hx of [ b.xs, b.xe ] ) {
      k.save();
      k.fillStyle = kp6k2c2Weh2(0o1);
      k.strokeStyle = fono;
      k.lineWidth = 0o2;
      pilula(hx - hw / 0o2, mezoY - hh / 0o2, hw, hh);
      k.fill();
      k.stroke();
      k.restore();
    }
  }

  if ( tamaVaxafa && tamaVaxafa.pudal === "k2f" && tamaVaxafa.k2fKek ) {
    const dz = tamaVaxafa.k2fKek;
    const ins = instrDe(nunInstr);
    const n: Tsalii = { id: -0o1, t: dz.t, i: nunInstr, f: ins.perk ? 0o0 : dz.f, d: dz.d, v: velo };
    k2fTsalii(n, true);
  }

  if ( tamaVaxafa && tamaVaxafa.pudal === "s2tas" ) {
    const x1 = tamaVaxafa.x1 ?? tamaVaxafa.x0, y1 = tamaVaxafa.y1 ?? tamaVaxafa.y0;
    const rx = Math.min(tamaVaxafa.x0, x1), ry = Math.min(tamaVaxafa.y0, y1);
    const rw = Math.abs(x1 - tamaVaxafa.x0), rh = Math.abs(y1 - tamaVaxafa.y0);
    k.fillStyle = kp6k2c2Weh2(0o1/0o6);
    rondTema(rx, ry, rw, rh);
    k.fill();
    k.strokeStyle = kp6k2c2Weh2(0o4/0o5);
    k.lineWidth = 0o1;
    k.stroke();
  }
  k.restore();

  const ludT = tamaVaxafa && tamaVaxafa.pudal === "sercxi" ? ( tamaVaxafa.scrub ?? 0o0 ) : vekumu();
  const xp = xDeT(ludT);
  if ( xp >= GUTTER && xp <= W ) {
    const py = RULER - 0o14;
    pilula(xp - PILOLARGHO / 0o2, py, PILOLARGHO, H - py);
    k.fillStyle = kp6k2c2Weh2(0o1);
    k.fill();
    k.strokeStyle = tsijeAktiva ? rgba(0xffffff, 0o1) : rgba(0x000000, 0o1);
    k.lineWidth = 0o2;
    k.stroke();
  }

  k.fillStyle = soza(0o1);
  k.fillRect(0o0, 0o0, GUTTER, H);
  k.strokeStyle = soza(0o3);
  k.lineWidth = 0o1;
  k.beginPath();
  k.moveTo(GUTTER, 0o0);
  k.lineTo(GUTTER, H);
  k.stroke();
  k.font = String(0o14) + "px " + TEMATIPO;
  k.textAlign = "end";
  k.textBaseline = "middle";
  const etikedTona = kix2.rowH >= 0o20 ? 0o1 : ( kix2.rowH >= 0o12 ? 0o2 : 0o4 );
  for ( let v = vKma; v < vMal; v++ ) {
    const y = yDeX2pa(v) + kix2.rowH / 0o2;
    if ( y + 0o6 > saxeX2paK2q ) break;
    if ( ( VICOKMA - v ) % etikedTona === 0o0 ) {
      const midi = VICOKMA - v;
      k.fillStyle = midi % 0o14 === 0o0 ? rgba(0x38a088, 0o11/0o10) : kp6k2c2Weh2(0o1/0o2);
      k.fillText(knak2fecajasai(midi, 0o0), GUTTER - 0o5, y);
    }
  }
  if ( saxeX2paK2q < H ) {
    k.fillStyle = kp6k2c2Weh2(0o1);
    k.fillText("🥁", GUTTER - 0o6, saxeX2paK2q + kix2.rowH / 0o2);
  }
}

interface TamaVaxafa {
  pudal: "movi" | "grandigi" | "grandigiGrupo" | "s2tas" | "k2f" | "h2li" | "pani" | "pinch" | "sercxi" | "sekcia";
  x0: number;
  y0: number;
  ta?: number;
  x1?: number;
  y1?: number;
  t0?: number;
  v0?: number;
  pxs0?: number;
  rowH0?: number;
  dist0?: number;
  orig?: Map<number, { t: number; f: number; d: number; dur?: number; gs?: number }>;
  klakita?: number;
  tsalii?: Tsalii;
  vasakas?: boolean;
  surok?: boolean;
  scrub?: number;
  k2fKek?: { t: number; v: number; f: number; d: number };
  grupoGi?: number;
  grupoDefId?: number;
  grupoFlanko?: "sa" | "de";
  grupoStarto?: number;
  grupoNombro?: number;
  grupoLastStarto?: number;
  grupoLastNombro?: number;
}

let tamaVaxafa: TamaVaxafa | null = null;
const n2k = new Map<number, { x: number; y: number }>();

function lok(e: { clientX: number; clientY: number }): { x: number; y: number } {
  const r = roll.getBoundingClientRect();
  const tapu = e.clientX - r.left - roll.clientLeft, cepu = e.clientY - r.top - roll.clientTop;
  if ( c2w2q === "sideways-lr" ) return { x: W - cepu, y: tapu - cakaxaQaqun2 };
  if ( c2w2q !== "horizontal-tb" ) return { x: cepu, y: H - tapu };
  return { x: tapu, y: cepu - cakaxaQaqun2 };
}

function tsaliiJe(x: number, y: number): Tsalii | null {
  if ( !hak2q(nunInstr) && y >= saxeK2q() ) return null;
  const hahaxe = [ ...swikez.hatsal2 ].sort((a, b) => a.t - b.t || a.id - b.id);
  for ( let i = hahaxe.length - 0o1; i >= 0o0; i-- ) {
    const n = hahaxe[i];
    if ( n.i !== nunInstr ) continue;
    const v = x2paDe(n);
    const nx = xDeT(n.t), nw = sefiniTsalii(n), ny = yDeX2pa(v);
    if ( x >= nx - 0o2 && x <= nx + nw + 0o2 && y >= ny && y <= ny + kix2.rowH ) return n;
  }
  return null;
}

function grupIdojDe(n: Tsalii): Set<number> {
  const idoj = new Set<number>();
  if ( n.gi == null ) { idoj.add(n.id); return idoj; }
  for ( const m of swikez.hatsal2 ) if ( m.i === n.i && m.gi === n.gi ) idoj.add(m.id);
  if ( !idoj.size ) idoj.add(n.id);
  return idoj;
}

function sukf2qiTsalii(n: Tsalii, tlunakani: boolean): void {
  if ( tlunakani ) {
    if ( hasukf2qita.has(n.id) ) hasukf2qita.delete(n.id);
    else hasukf2qita.add(n.id);
  } else {
    hasukf2qita = new Set([ n.id ]);
  }
}

function grupoInstanceJe(x: number, y: number): { gi: number; def: Hate; starto: number } | null {
  const mapo = new Map<number, { gi: number; def: Hate; starto: number; xs: number; xe: number; ys: number; ye: number }>();
  for ( const n of swikez.hatsal2 ) {
    if ( n.i !== nunInstr || n.gi == null || n.g == null ) continue;
    const def = grupoPerId(n.g);
    if ( !def || def.len <= 0o0 ) continue;
    const info = grupoInstanceStarto(n.gi);
    if ( !info ) continue;
    const x0 = xDeT(n.t), x1 = xDeT(n.t + n.d);
    const y0 = yDeX2pa(x2paDe(n)), y1 = y0 + kix2.rowH;
    const b = mapo.get(n.gi);
    if ( !b ) mapo.set(n.gi, { gi: n.gi, def, starto: info.starto, xs: Math.min(x0, xDeT(info.starto)), xe: Math.max(x1, xDeT(info.fino)), ys: y0, ye: y1 });
    else {
      b.xs = Math.min(b.xs, x0); b.xe = Math.max(b.xe, x1);
      b.ys = Math.min(b.ys, y0); b.ye = Math.max(b.ye, y1);
    }
  }
  let plejBona: { gi: number; def: Hate; starto: number; areo: number } | null = null;
  for ( const b of mapo.values() ) {
    const pad = 0o5;
    if ( x < b.xs - pad || x > b.xe + pad || y < b.ys - pad || y > b.ye + pad ) continue;
    const areo = ( b.xe - b.xs + pad * 0o2 ) * ( b.ye - b.ys + pad * 0o2 );
    if ( !plejBona || areo < plejBona.areo ) plejBona = { gi: b.gi, def: b.def, starto: b.starto, areo };
  }
  return plejBona ? { gi: plejBona.gi, def: plejBona.def, starto: plejBona.starto } : null;
}

function alligiNovanNoton(n: Tsalii): void {
  if ( n.gi != null || n.g != null ) return;
  const x = xDeT(n.t + n.d / 0o2);
  const y = yDeX2pa(x2paDe(n)) + kix2.rowH / 0o2;
  const g = grupoInstanceJe(x, y);
  if ( !g || g.def.i !== nunInstr || g.def.len <= 0o0 ) return;
  const gk = Math.max(0o0, Math.floor(( n.t - g.starto ) / g.def.len + 0o1/0o1000000));
  n.g = g.def.id;
  n.gi = g.gi;
  n.gk = gk;
  n.gs = g.starto;
}

function forigiTsalii(n: Tsalii): void {
  const idoj = grupIdojDe(n);
  swikez.hatsal2 = swikez.hatsal2.filter(m => !idoj.has(m.id));
  for ( const id of idoj ) hasukf2qita.delete(id);
}

function forigiUnuTsaliin(n: Tsalii): void {
  if ( n.gi != null && n.g != null && n.gj != null ) grupoForigoj.push({ defId: n.g, gj: n.gj });
  swikez.hatsal2 = swikez.hatsal2.filter(m => m.id !== n.id);
  hasukf2qita.delete(n.id);
}

function x2paTsaliiDeY(ksokoY: number): number {
  return clamp(Math.floor(x2paDeY(Math.min(ksokoY, saxeK2q() - 0o1))), 0o0, VICOKMA - VICOMAL);
}

function sinkZomo(): void {
  zomoTifEl.valueAsNumber = Math.round(kix2.pxs);
  zomTempValEl.textContent = knak2fecajasai(kix2.pxs, 0o0);
  zomoX2paEl.valueAsNumber = Math.round(kix2.rowH);
  zomVicValEl.textContent = knak2fecajasai(kix2.rowH, 0o0);
}

roll.addEventListener("pointerdown", (e: PointerEvent) => {
  e.preventDefault();
  const { x, y } = lok(e);
  n2k.set(e.pointerId, { x, y });
  roll.setPointerCapture(e.pointerId);
  if ( n2k.size === 0o2 ) {
    const [ p1, p2 ] = [ ...n2k.values() ];
    if ( tamaVaxafa?.vasakas ) { tamaVaxafa = null; postMutacio(); }
    tamaVaxafa = {
      pudal: "pinch",
      x0: ( p1.x + p2.x ) / 0o2, y0: ( p1.y + p2.y ) / 0o2,
      dist0: Math.max(0o1, Math.hypot(p1.x - p2.x, p1.y - p2.y)),
      pxs0: kix2.pxs, rowH0: kix2.rowH, t0: kix2.t0, v0: kix2.v0,
    };
    return;
  }
  if ( e.button === 0o1 || e.button === 0o2 ) {
    vaxafasai = false;
    tamaVaxafa = { pudal: "pani", x0: x, y0: y, t0: kix2.t0, v0: kix2.v0 };
    return;
  }
  const piloX = xDeT(vekumu());
  if ( y >= RULER - 0o16 && y <= H && Math.abs(x - piloX) <= PILOLARGHO / 0o2 + 0o3 ) {
    tamaVaxafa = { pudal: "sercxi", x0: x, y0: y, scrub: clamp(tDeX(x), 0o0, dur()) };
    s2tlohk2sai1asa();
    return;
  }
  if ( y < RULER ) {
    sekciaStrek = null;
    tamaVaxafa = { pudal: "sekcia", x0: x, y0: y, ta: clamp(kvantigi(tDeX(x)), 0o0, dur()) };
    tlak2SekciaIlaro();
    s2tlohk2sai1asa();
    return;
  }
  if ( ilo === "sukf2qi" ) {
    const limo = grupoLimoJe(x, y);
    if ( limo ) {
      const info = grupoInstanceStarto(limo.gi);
      hasukf2qita = new Set(info ? info.notas.map(m => m.id) : []);
      tamaVaxafa = {
        pudal: "grandigiGrupo", x0: x, y0: y,
        grupoGi: limo.gi, grupoDefId: limo.def.id, grupoFlanko: limo.flanko,
        grupoStarto: limo.starto, grupoNombro: limo.nombro,
      };
      tlak2Ha1al2();
      s2tlohk2sai1asa();
      return;
    }
  }
  const n = tsaliiJe(x, y);
  if ( ilo === "h2li" ) {
    tamaVaxafa = { pudal: "h2li", x0: x, y0: y };
    if ( n ) {
      ve3aqTanekVekumu();
      if ( e.altKey && n.gi != null ) forigiTsalii(n);
      else if ( n.gi != null ) forigiUnuTsaliin(n);
      else forigiTsalii(n);
      tamaVaxafa.vasakas = true;
      tamaVaxafa.surok = true;
      s2tlohk2sai1asa();
    }
    return;
  }
  if ( ilo === "k2f" ) {
    if ( n ) {
      sukf2qiTsalii(n, e.shiftKey);
      auxdiTsalii(n);
      tlak2Ha1al2();
      s2tlohk2sai1asa();
      return;
    }
    const v = x2paTsaliiDeY(y);
    const t = Math.max(0o0, kvantigi(tDeX(x)));
    tamaVaxafa = {
      pudal: "k2f", x0: x, y0: y,
      k2fKek: { t, v, f: fDeX2pa(v), d: defSahakani * e8() },
    };
    s2tlohk2sai1asa();
    return;
  }
  if ( n ) {
    const nx = xDeT(n.t), nw = sefiniTsalii(n);
    if ( e.altKey && n.gi != null ) {
      const idoj = grupIdojDe(n);
      if ( e.shiftKey ) {
        const jam = [ ...idoj ].every(id => hasukf2qita.has(id));
        for ( const id of idoj ) {
          if ( jam ) hasukf2qita.delete(id);
          else hasukf2qita.add(id);
        }
      } else {
        hasukf2qita = idoj;
      }
    } else if ( !hasukf2qita.has(n.id) ) sukf2qiTsalii(n, e.shiftKey);
    else if ( e.shiftKey ) hasukf2qita.delete(n.id);
    auxdiTsalii(n);
    const orig = new Map<number, { t: number; f: number; d: number; dur?: number; gs?: number }>();
    for ( const id of hasukf2qita ) {
      const m = tsaliiPerId(id);
      if ( m ) orig.set(id, { t: m.t, f: m.f, d: m.d, dur: m.dur, gs: m.gs });
    }
    const pukaz = x > nx + nw - 0o6 && nw > 0o14;
    const klakita = !pukaz && !e.altKey && !e.shiftKey && hasukf2qita.has(n.id) && hasukf2qita.size > 0o1 ? n.id : undefined;
    tamaVaxafa = { pudal: pukaz ? "grandigi" : "movi", x0: x, y0: y, orig, tsalii: n, klakita };
    tlak2Ha1al2();
    s2tlohk2sai1asa();
  } else {
    if ( !e.shiftKey ) hasukf2qita = new Set();
    tamaVaxafa = { pudal: "s2tas", x0: x, y0: y };
    tlak2Ha1al2();
    s2tlohk2sai1asa();
  }
});

roll.addEventListener("pointermove", (e: PointerEvent) => {
  const { x, y } = lok(e);
  if ( n2k.has(e.pointerId) ) n2k.set(e.pointerId, { x, y });
  if ( !tamaVaxafa ) {
    const tsalii = tsaliiJe(x, y);
    const tsaliiK2fe = tsalii ? tsalii.id : null;
    if ( tsaliiK2fe !== tsalii12na ) {
      tsalii12na = tsaliiK2fe;
      s2tlohk2sai1asa();
    }
    return;
  }
  const g = tamaVaxafa;
  g.x1 = x; g.y1 = y;
  if ( g.pudal === "pinch" ) {
    if ( n2k.size < 0o2 ) return;
    const [ p1, p2 ] = [ ...n2k.values() ];
    const dist = Math.max(0o1, Math.hypot(p1.x - p2.x, p1.y - p2.y));
    const f = dist / ( g.dist0 ?? 0o1 );
    const cx = ( p1.x + p2.x ) / 0o2, cy = ( p1.y + p2.y ) / 0o2;
    const tMez = ( g.t0 ?? 0o0 ) + ( g.x0 - GUTTER ) / ( g.pxs0 ?? 0o1 );
    const vMez = ( g.v0 ?? 0o0 ) + ( g.y0 - RULER ) / ( g.rowH0 ?? 0o1 );
    kix2.pxs = clamp(( g.pxs0 ?? 0o1 ) * f, 0o24, 0o1130);
    kix2.rowH = clamp(( g.rowH0 ?? 0o1 ) * f, 0o4, 0o40);
    kix2.t0 = tMez - ( cx - GUTTER ) / kix2.pxs;
    kix2.v0 = clamp(vMez - ( cy - RULER ) / kix2.rowH, 0o0, maxV0());
    sinkZomo();
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "sercxi" ) {
    g.scrub = clamp(tDeX(x), 0o0, dur());
    tlak2Raqa(g.scrub);
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "sekcia" ) {
    const t = clamp(kvantigi(tDeX(x)), 0o0, dur());
    const ta = g.ta ?? t;
    const lo = Math.min(ta, t), hi = Math.max(ta, t);
    const nova = hi - lo > 0o1/0o1000000 ? { a: lo, b: hi } : null;
    if ( nova?.a !== sekciaStrek?.a || nova?.b !== sekciaStrek?.b ) {
      sekciaStrek = nova;
      s2tlohk2sai1asa();
    }
    return;
  }
  if ( g.pudal === "pani" ) {
    if ( Math.hypot(x - g.x0, y - g.y0) > 0o4 ) vaxafasai = true;
    kix2.t0 = ( g.t0 ?? 0o0 ) - ( x - g.x0 ) / kix2.pxs;
    kix2.v0 = clamp(( g.v0 ?? 0o0 ) - ( y - g.y0 ) / kix2.rowH, 0o0, maxV0());
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "s2tas" ) {
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "h2li" ) {
    const n = tsaliiJe(x, y);
    if ( n ) {
      if ( !g.surok ) { ve3aqTanekVekumu(); g.surok = true; }
      if ( e.altKey && n.gi != null ) forigiTsalii(n);
      else if ( n.gi != null ) forigiUnuTsaliin(n);
      else forigiTsalii(n);
      g.vasakas = true;
      s2tlohk2sai1asa();
    }
    return;
  }
  if ( g.pudal === "k2f" && g.k2fKek ) {
    const minD = snap() || e8() / 0o2;
    const tFin = Math.max(g.k2fKek.t + minD, kvantigi(tDeX(x)));
    g.k2fKek.d = tFin - g.k2fKek.t;
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "grandigiGrupo" && g.grupoGi != null && g.grupoDefId != null && g.grupoStarto != null ) {
    const def = grupoPerId(g.grupoDefId);
    if ( !def || def.len <= 0o0 ) return;
    const periodo = def.len;
    const tSnap = kvantigi(tDeX(x));
    const nunaNombro = Math.max(0o1, g.grupoNombro ?? 0o1);
    let novaStarto = g.grupoStarto;
    let novaNombro = nunaNombro;
    if ( g.grupoFlanko === "de" ) {
      novaNombro = Math.max(0o1, Math.round((tSnap - novaStarto) / periodo));
    } else {
      let k = Math.round((g.grupoStarto - tSnap) / periodo);
      k = clamp(k, -( nunaNombro - 0o1 ), Math.floor(g.grupoStarto / periodo + 0o1/0o1000000));
      novaStarto = g.grupoStarto - k * periodo;
      novaNombro = nunaNombro + k;
    }
    if ( g.grupoLastStarto === novaStarto && g.grupoLastNombro === novaNombro ) return;
    if ( !g.surok ) { ve3aqTanekVekumu(); g.surok = true; }
    k2reiGrupoInstancon(def, g.grupoGi, novaStarto, novaNombro, true);
    g.grupoLastStarto = novaStarto;
    g.grupoLastNombro = novaNombro;
    g.vasakas = true;
    tlak2Ha1al2();
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "movi" && g.orig ) {
    const hamidi = [ ...g.orig ].filter(([ id ]) => !instrDe(tsaliiPerId(id)?.i ?? "").perk).map(([ , tsalii ]) => Math.round(midiDe(tsalii.f)));
    const giTutaj = new Set<number>();
    const kalkuloj = new Map<number, { tutaj: number; elektitaj: number }>();
    for ( const m of swikez.hatsal2 ) {
      if ( m.gi == null ) continue;
      const r = kalkuloj.get(m.gi) ?? { tutaj: 0o0, elektitaj: 0o0 };
      r.tutaj++;
      if ( g.orig.has(m.id) ) r.elektitaj++;
      kalkuloj.set(m.gi, r);
    }
    for ( const [ gi, r ] of kalkuloj ) if ( r.tutaj === r.elektitaj ) giTutaj.add(gi);
    const saxeMin = Math.min(...[ ...g.orig ].map(([ id, tsalii ]) => {
      const m = tsaliiPerId(id);
      if ( m && m.gi != null && giTutaj.has(m.gi) && tsalii.gs != null ) return Math.min(tsalii.t, tsalii.gs);
      return tsalii.t;
    }));
    const dt = Math.max(kvantigi(tDeX(x)) - kvantigi(tDeX(g.x0)), -saxeMin);
    const dv = clamp(Math.round(x2paDeY(y)) - Math.round(x2paDeY(g.y0)),
      Math.min(0o0, Math.max(...hamidi) - 0o166), Math.max(0o0, Math.min(...hamidi) - 0o10));
    if ( ( dt !== 0o0 || dv !== 0o0 ) && !g.surok ) { ve3aqTanekVekumu(); g.surok = true; }
    for ( const [ id, o ] of g.orig ) {
      const m = tsaliiPerId(id);
      if ( !m ) continue;
      m.t = o.t + dt;
      if ( m.gi != null && giTutaj.has(m.gi) && o.gs != null ) m.gs = Math.max(0o0, o.gs + dt);
      if ( !instrDe(m.i).perk ) m.f = dv === 0o0 ? o.f : F(Math.round(midiDe(o.f)) - dv);
    }
    g.vasakas = g.vasakas || dt !== 0o0 || dv !== 0o0;
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "grandigi" && g.tsalii && g.orig ) {
    const o = g.orig.get(g.tsalii.id);
    if ( !o ) return;
    const dt = kvantigi(tDeX(x)) - kvantigi(tDeX(g.x0));
    const minD = snap() || e8() / 0o4;
    const sef4D = Math.max(minD, o.d + dt);
    if ( sef4D !== g.tsalii.d ) {
      if ( !g.surok ) { ve3aqTanekVekumu(); g.surok = true; }
      g.tsalii.d = sef4D;
      if ( g.tsalii.dur != null ) g.tsalii.dur = sef4D;
      g.vasakas = true;
      s2tlohk2sai1asa();
    }
  }
});

function tlakakakCan2k(e: PointerEvent): void {
  n2k.delete(e.pointerId);
  if ( !tamaVaxafa ) return;
  const g = tamaVaxafa;
  tamaVaxafa = null;
  if ( g.pudal === "pinch" ) { sinkZomo(); return; }
  if ( g.pudal === "sercxi" ) { puha(g.scrub ?? 0o0); return; }
  if ( g.pudal === "sekcia" ) {
    if ( !sekciaStrek ) puha(clamp(g.ta ?? 0o0, 0o0, dur()));
    tlak2SekciaIlaro();
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "pani" ) return;
  if ( g.pudal === "s2tas" ) {
    const x1 = g.x1 ?? g.x0, y1 = g.y1 ?? g.y0;
    if ( Math.abs(x1 - g.x0) > 0o4 || Math.abs(y1 - g.y0) > 0o4 ) {
      const ta = tDeX(Math.min(g.x0, x1)), tb = tDeX(Math.max(g.x0, x1));
      const saxeX2pa = Math.min(g.y0, y1), kufuX2pa = Math.min(Math.max(g.y0, y1), hak2q(nunInstr) ? H : saxeK2q() - 0o1);
      for ( const n of swikez.hatsal2 ) {
        if ( n.i !== nunInstr ) continue;
        const saxeTsalii = yDeX2pa(x2paDe(n));
        if ( n.t + n.d >= ta && n.t <= tb && saxeTsalii + kix2.rowH >= saxeX2pa && saxeTsalii <= kufuX2pa ) {
          hasukf2qita.add(n.id);
        }
      }
    }
    tlak2Ha1al2();
    s2tlohk2sai1asa();
    return;
  }
  if ( g.pudal === "k2f" && g.k2fKek ) {
    const dz = g.k2fKek;
    const ins = instrDe(nunInstr);
    const n: Tsalii = { id: panaaId++, t: dz.t, i: nunInstr, f: ins.perk ? 0o0 : dz.f, d: dz.d, v: velo };
    if ( nunInstr === "inanga" ) n.dur = dz.d;
    ve3aqTanekVekumu();
    alligiNovanNoton(n);
    swikez.hatsal2.push(n);
    teqHaqal6kx2();
    hasukf2qita = new Set([ n.id ]);
    auxdiTsalii(n);
    postMutacio();
    return;
  }
  if ( g.pudal === "movi" && g.klakita != null && !g.vasakas ) {
    hasukf2qita = new Set([ g.klakita ]);
    tlak2Ha1al2();
    s2tlohk2sai1asa();
  }
  if ( g.vasakas ) { teqHaqal6kx2(); postMutacio(); }
}

roll.addEventListener("pointerup", tlakakakCan2k);
roll.addEventListener("pointercancel", ( e: PointerEvent ) => {
  if ( tamaVaxafa?.pudal === "k2f" ) { tamaVaxafa = null; s2tlohk2sai1asa(); }
  tlakakakCan2k(e);
});
roll.addEventListener("pointerleave", () => {
  if ( tsalii12na === null ) return;
  tsalii12na = null;
  s2tlohk2sai1asa();
});
roll.addEventListener("contextmenu", ( e: MouseEvent ) => {
  e.preventDefault();
  if ( vaxafasai ) { vaxafasai = false; return; }
  if ( !sekciaStrek ) return;
  const { x } = lok(e);
  const t = tDeX(x);
  if ( t < sekciaStrek.a || t > sekciaStrek.b ) return;
  n2tanuH6w6i();
});

roll.addEventListener("dblclick", (e: MouseEvent) => {
  const { x, y } = lok(e);
  if ( y < RULER ) return;
  const n = tsaliiJe(x, y);
  if ( n ) { auxdiTsalii(n); return; }
  if ( ilo !== "sukf2qi" ) return;
  const v = x2paTsaliiDeY(y);
  const t = Math.max(0o0, kvantigi(tDeX(x)));
  const ins = instrDe(nunInstr);
  mutigi(() => {
    const nn: Tsalii = { id: panaaId++, t, i: nunInstr, f: ins.perk ? 0o0 : fDeX2pa(v), d: defSahakani * e8(), v: velo };
    if ( nunInstr === "inanga" ) nn.dur = nn.d;
    alligiNovanNoton(nn);
    swikez.hatsal2.push(nn);
    teqHaqal6kx2();
    hasukf2qita = new Set([ nn.id ]);
    tsalii12na = nn.id;
    auxdiTsalii(nn);
  });
});

window.addEventListener("wheel", vaxafaTapu, { passive: false });

roll.addEventListener("wheel", (e: WheelEvent) => {
  if ( !e.ctrlKey && !e.altKey && !e.shiftKey && Math.abs(e.deltaX) > Math.abs(e.deltaY) && document.body.scrollWidth > document.body.clientWidth + 0o1 ) return;
  e.preventDefault();
  const { x, y } = lok(e);
  const tsalii = tsaliiJe(x, y);
  tsalii12na = tsalii ? tsalii.id : null;
  if ( e.ctrlKey ) {
    const tSub = tDeX(x);
    kix2.pxs = clamp(kix2.pxs * Math.pow(0o12/0o10, -e.deltaY / 0o100), 0o24, 0o1130);
    kix2.t0 = tSub - ( x - GUTTER ) / kix2.pxs;
  } else if ( e.altKey ) {
    const vSub = x2paDeY(y);
    kix2.rowH = clamp(kix2.rowH * Math.pow(0o12/0o10, -e.deltaY / 0o100), 0o4, 0o40);
    kix2.v0 = clamp(vSub - ( y - RULER ) / kix2.rowH, 0o0, maxV0());
  } else if ( e.shiftKey ) {
    kix2.v0 = clamp(kix2.v0 + e.deltaY / kix2.rowH / 0o4, 0o0, maxV0());
  } else {
    const vem2 = ( e.deltaY + e.deltaX ) * ( c2w2q === "sideways-lr" ? -0o1 : 0o1 );
    kix2.t0 = clamp(kix2.t0 + vem2 / kix2.pxs, -barLong(), dur());
  }
  sinkZomo();
  s2tlohk2sai1asa();
}, { passive: false });

function h2lSukf2qita(): void {
  if ( !hasukf2qita.size ) return;
  mutigi(() => {
    const idoj = [ ...hasukf2qita ];
    for ( const id of idoj ) {
      const n = tsaliiPerId(id);
      if ( !n ) continue;
      if ( n.gi != null && n.g != null && n.gj != null ) grupoForigoj.push({ defId: n.g, gj: n.gj });
      swikez.hatsal2 = swikez.hatsal2.filter(m => m.id !== n.id);
    }
    hasukf2qita = new Set();
  });
}

function tlak2SekciaIlaro(): void {
  sekciaForigiBut.disabled = !sekciaStrek;
  sekciaEnmetiBut.disabled = false;
  sekciaQun2KxeBut.disabled = !sekciaStrek;
  sekciaQun2K21eBut.disabled = !sekciaStrek;
  sekciaKopiiBut.disabled = !sekciaStrek && hasukf2qita.size === 0o0;
  sekciaAlgluiBut.disabled = clipboard.length === 0o0;
  sekciaAlgluiKxeBut.disabled = clipboard.length === 0o0 && clipboardLongo <= 0o0;
}

function vaweStrek( pudo: KopiiPudo ): void {
  if ( !sekciaStrek ) return;
  const { a, b } = sekciaStrek;
  if ( b - a <= 0o0 ) return;
  mutigi(() => {
    vaweHatsal2(a, b, new Set(pudo === "k21e" ? swikez.hatsal2.map(tsalii => tsalii.i) : [ nunInstr ]));
    hasukf2qita = new Set([ ...hasukf2qita ].filter(id => swikez.hatsal2.some(n => n.id === id)));
    sekciaStrek = null;
  });
  statuso(pudo === "kxe" ? "j͑ʃ'ᴜ ᶅſɔ j͐ʃ ʌ j͐ʃэ j͑ʃw ſɭʞɹȝ ꞁȷ̀ᴜꞇ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ 🧹" : "j͑ʃ'ᴜ ᶅſɔ j͐ʃ ʌ ſɭɹ ſᶘɔ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ 🧽");
}

function forigiStrek( a: number, b: number ): void {
  const len = b - a;
  neKaL2KateDeTif(a, b);
  swikez.hatsal2 = swikez.hatsal2
    .filter(n => !c2h2Kek(n.t, a, b))
    .map(n => {
      const m = n.t >= b - S2Q6K2 ? { ...n, t: Math.max(0o0, n.t - len) } : n;
      if ( m.gs != null && m.gs >= b - S2Q6K2 ) m.gs = Math.max(0o0, m.gs - len);
      return m;
    });
  const map = (t: number): number => t < a ? t : ( t <= b ? a : t - len );
  swikez.secs = swikez.secs
    .map(s => ({ ...s, a: map(s.a), b: map(s.b) }))
    .filter(s => s.b - s.a > 0o1/0o1000000);
  swikez.haqal6kx2 = Math.max(0o1, Math.ceil(( dur() - len ) / barLong() - 0o1/0o10000));
  hasukf2qita = new Set();
  sekciaStrek = null;
  if ( L.pausedJe > dur() ) L.pausedJe = dur();
}

function sekciaForigi(): void {
  if ( !sekciaStrek ) return;
  const { a, b } = sekciaStrek;
  if ( b - a <= 0o0 ) return;
  mutigi(() => forigiStrek( a, b ));
  statuso("}ʃɔ ſ̀ȷw }ʃᴜƽ ʌ j͑ʃƨꞇ ֭ſɭɹ 🗑️");
}

function sekciaEnmeti(): void {
  const a = sekciaStrek ? sekciaStrek.a : clamp(kvantigi(vekumu()), 0o0, dur());
  const len = sekciaStrek ? sekciaStrek.b - a : barLong();
  if ( len <= 0o0 ) return;
  mutigi(() => {
    neKaL2KateDeTif(a, a);
    for ( const n of swikez.hatsal2 ) {
      if ( n.t >= a - S2Q6K2 ) n.t += len;
      if ( n.gs != null && n.gs >= a - S2Q6K2 ) n.gs += len;
    }
    for ( const s of swikez.secs ) {
      if ( s.a >= a ) { s.a += len; s.b += len; }
      else if ( s.b > a ) s.b += len;
    }
    swikez.haqal6kx2 = vahaqal6kx2(dur() + len);
    sekciaStrek = null;
  });
  statuso("ſ̀ȷw }ʃᴜƽ ʌ ſ͕ɭᴜ ſ͕ɭw }ʃɹ ➕");
}

function cataElekton(): void {
  if ( !sekciaStrek ) return;
  const { a, b } = sekciaStrek;
  if ( b - a <= 0o0 ) return;
  clipboard = swikez.hatsal2
    .filter(n => c2h2Kek(n.t, a, b))
    .map(n => ({ ...n, t: Math.max(0o0, n.t - a) }));
  clipboardLongo = b - a;
  clipboardInstrs = [ ...swikez.instrs ];
  cutaSwikezNo = swikez.no;
  mutigi(() => forigiStrek( a, b ));
  statuso("ſɟᴜ ɭʃᴜ ʌ ſᶘᴜ j͐ʃɹ " + knak2fecajasai(clipboard.length, 0o0) + " ✂️");
  tlak2SekciaIlaro();
}

function kopiiElekton( pudo: KopiiPudo = "k21e" ): void {
  let fontoj: Tsalii[] = [];
  let bazo = 0o0;
  let strekLongo = 0o0;
  if ( sekciaStrek ) {
    const { a, b } = sekciaStrek;
    bazo = a;
    strekLongo = b - a;
    fontoj = swikez.hatsal2.filter(n => c2h2Kek(n.t, a, b) && ( pudo === "k21e" || n.i === nunInstr ));
  } else {
    fontoj = [ ...hasukf2qita ]
      .map(id => tsaliiPerId(id))
      .filter((n): n is Tsalii => !!n && ( pudo === "k21e" || n.i === nunInstr ));
    if ( !fontoj.length ) return;
    bazo = Math.min(...fontoj.map(n => n.t));
  }
  let grupoKreita = false;
  if ( pudo === "kxe" && fontoj.length ) {
    const grupoStarto = sekciaStrek ? bazo : Math.min(...fontoj.map(n => n.t));
    const notes: HateCal[] = [ ...fontoj ]
      .sort((a, b) => a.t - b.t || a.f - b.f || a.id - b.id)
      .map(n => {
        const nt: HateCal = { t: Math.max(0o0, n.t - grupoStarto), f: n.f, d: n.d, v: n.v };
        if ( n.dur != null ) nt.dur = n.dur;
        if ( n.cresc ) nt.cresc = true;
        if ( n.toot ) nt.toot = true;
        return nt;
      });
    const len = sekciaStrek ? strekLongo : Math.max(...notes.map(nt => nt.t + nt.d));
    const notojOrdono = [ ...fontoj ].sort((a, b) => a.t - b.t || a.f - b.f || a.id - b.id);
    const signo = signaturaGrupo(nunInstr, len, notes);
    const ekz = swikez.grupoj.find(g => signaturaGrupo(g.i, g.len, g.notes) === signo);
    mutigi(() => {
      let def = ekz;
      if ( !def ) {
        def = {
          id: panaaGrupoId++,
          n: "֭ſɭᴜ ſᶘᴜ j͐ʃɹ " + knak2fecajasai(swikez.grupoj.length + 0o1, 0o0),
          i: nunInstr, len, notes,
        };
        swikez.grupoj.push(def);
      }
      const gi = panaaGiId++;
      const ordo = new Map(notojOrdono.map((n, j) => [ n.id, j ]));
      for ( const n of fontoj ) {
        n.g = def.id; n.gi = gi;
        n.gk = 0o0; n.gj = ordo.get(n.id) ?? 0o0; n.gs = grupoStarto;
      }
    });
    grupoKreita = true;
  }
  clipboard = fontoj.map(n => ({ ...n, t: Math.max(0o0, n.t - bazo) }));
  clipboardLongo = sekciaStrek ? strekLongo : clipboard.reduce((m, n) => Math.max(m, n.t + n.d), 0o0);
  clipboardInstrs = pudo === "kxe"
    ? [ nunInstr ]
    : ( sekciaStrek ? [ ...swikez.instrs ] : [ ...new Set(fontoj.map(n => n.i)) ] );
  cutaSwikezNo = swikez.no;
  statuso("ſɟw ɭʃᴜ ʌ ſᶘᴜ j͐ʃɹ " + knak2fecajasai(clipboard.length, 0o0) + ( grupoKreita ? " ｡ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ 🧱" : " 📋" ));
  tlak2SekciaIlaro();
}

function algluiElekton( pudo: AlgluiPudo = "kox2q" ): void {
  if ( !clipboard.length && ( pudo === "kox2q" || clipboardLongo <= 0o0 ) ) return;
  const bazo = sekciaStrek ? sekciaStrek.a : Math.max(0o0, kvantigi(vekumu()));
  const haxisa = new Set(pudo === "l6ne3unak" && clipboardInstrs.includes(nunInstr) ? [ nunInstr ] : clipboardInstrs);
  mutigi(() => {
    const gluaLongo = clipboardLongo;
    if ( pudo === "vaku3a" ) {
      neKaL2KateDeTif(bazo, bazo);
      for ( const n of swikez.hatsal2 ) {
        if ( n.t < bazo - S2Q6K2 ) continue;
        n.t += gluaLongo;
        if ( n.gs != null ) n.gs += gluaLongo;
      }
      for ( const s of swikez.secs ) {
        if ( s.a >= bazo ) { s.a += gluaLongo; s.b += gluaLongo; }
        else if ( s.b > bazo ) s.b += gluaLongo;
      }
    } else if ( pudo !== "kox2q" ) vaweHatsal2(bazo, bazo + gluaLongo, haxisa);
    const giMap = new Map<number, number>();
    let senGi: number | null = null;
    let senG: number | null = null;
    const sef4 = clipboard.filter(tsalii => haxisa.has(tsalii.i)).map(n => {
      const m: Tsalii = { ...n, id: panaaId++, t: Math.max(0o0, bazo + n.t) };
      if ( cutaSwikezNo !== swikez.no ) { neKaL2Kate(m); return m; }
      if ( n.gi != null ) {
        let gi = giMap.get(n.gi);
        if ( gi === undefined ) { gi = panaaGiId++; giMap.set(n.gi, gi); }
        m.gi = gi;
      } else if ( n.g != null ) {
        if ( senGi === null ) { senGi = panaaGiId++; senG = n.g; }
        if ( senGi !== null && n.g === senG ) m.gi = senGi;
        else { delete m.g; delete m.gi; }
      }
      return m;
    });
    tsekeKate(sef4);
    for ( const m of sef4 ) if ( !swikez.instrs.includes(m.i) ) swikez.instrs.push(m.i);
    swikez.hatsal2.push(...sef4);
    if ( sef4.length && !sef4.some(m => m.i === nunInstr) ) nunInstr = sef4[0o0].i;
    hasukf2qita = new Set(sef4.map(n => n.id));
    teqHaqal6kx2();
    sekciaStrek = null;
  });
}

function n2tanuKobe(): void {
  if ( !n2tanuKfe ) return;
  const kfeN2tanu = n2tanuKfe;
  n2tanuKfe = null;
  kfeN2tanu.remove();
}

function n2tanuBut( s2banani: string, ago: () => void ): HTMLButtonElement {
  const but = document.createElement("button");
  but.type = "button";
  but.textContent = s2banani;
  but.addEventListener("click", () => {
    n2tanuKobe();
    ago();
  });
  return but;
}

function n2tanuCiihii( ksakaSak: string, ...hatBut: HTMLButtonElement[] ): HTMLElement {
  const vico = document.createElement("ciihii");
  if ( ksakaSak ) {
    const hate = document.createElement("label");
    hate.textContent = ksakaSak;
    vico.appendChild(hate);
  }
  const butCatsara = document.createElement("sabosuc2w2q");
  butCatsara.append(...hatBut);
  vico.appendChild(butCatsara);
  return vico;
}

function n2tanuH6w6i(): void {
  n2tanuKobe();
  const n2tanu = document.createElement("thala");
  n2tanu.className = "n2tase aih";
  n2tanu.setAttribute("popover", "auto");
  const ksakaSak = document.createElement("p");
  ksakaSak.className = "vn";
  ksakaSak.textContent = "ſɭ,ɔ ſ͔ɭɔ }ʃꞇ";
  n2tanu.appendChild(ksakaSak);
  n2tanu.appendChild(n2tanuCiihii("", n2tanuBut("ſɟᴜ ɭʃᴜ ✂️", cataElekton)));
  n2tanu.appendChild(n2tanuCiihii("j͑ʃ'ᴜ ᶅſɔ",
    n2tanuBut("j͐ʃэ j͑ʃw ſɭʞɹȝ ꞁȷ̀ᴜꞇ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ", () => vaweStrek("kxe")),
    n2tanuBut("ſɭɹ ſᶘɔ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ", () => vaweStrek("k21e"))));
  n2tanu.appendChild(n2tanuCiihii("ſɟw ɭʃᴜ",
    n2tanuBut("j͐ʃэ j͑ʃw ſɭʞɹȝ ꞁȷ̀ᴜꞇ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ", () => kopiiElekton("kxe")),
    n2tanuBut("ſɭɹ ſᶘɔ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ", () => kopiiElekton("k21e"))));
  const vaku3aBut = n2tanuBut("j͑ʃ'ᴜ ſɭw ſ̀ȷᴜ", () => algluiElekton("vaku3a"));
  const l6ne3unakBut = n2tanuBut("j͐ʃэ j͑ʃw ſɭʞɹȝ ꞁȷ̀ᴜꞇ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ", () => algluiElekton("l6ne3unak"));
  const l6ne3unakK21eBut = n2tanuBut("ſɭɹ ſᶘɔ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ", () => algluiElekton("l6ne3unakK21e"));
  const kox2qBut = n2tanuBut("j͑ʃ'ᴜ ſɭɜ ı],ɹȝ", () => algluiElekton("kox2q"));
  const vop2Qu = clipboard.length === 0o0 && clipboardLongo <= 0o0;
  vaku3aBut.disabled = vop2Qu;
  l6ne3unakBut.disabled = vop2Qu;
  l6ne3unakK21eBut.disabled = vop2Qu;
  kox2qBut.disabled = clipboard.length === 0o0;
  n2tanu.appendChild(n2tanuCiihii("ſɟɹƽ", vaku3aBut, kox2qBut));
  n2tanu.appendChild(n2tanuCiihii("j͐ʃэ }ʃɔ ſ̀ȷw }ʃᴜƽ", l6ne3unakBut, l6ne3unakK21eBut));
  n2tanu.appendChild(n2tanuCiihii("", n2tanuBut("ſ̀ȷw }ʃᴜƽ ʌ ſ͕ɭᴜ ſ͕ɭw }ʃɹ ➕", sekciaEnmeti)));
  n2tanu.addEventListener("toggle", () => {
    if ( n2tanu.matches(":popover-open") ) return;
    if ( n2tanuKfe === n2tanu ) n2tanuKfe = null;
    n2tanu.remove();
  });
  document.body.appendChild(n2tanu);
  n2tanuKfe = n2tanu;
  n2tanu.showPopover();
  k2reiVacepu();
}

function transponi(hap2somani: number): void {
  if ( !hasukf2qita.size ) return;
  const hatsal2Sak = swikez.hatsal2.filter(n => hasukf2qita.has(n.id) && !instrDe(n.i).perk);
  if ( !hatsal2Sak.length ) return;
  const hamidi = hatsal2Sak.map(n => Math.round(midiDe(n.f)));
  const vaxafa = clamp(hap2somani, Math.min(0o0, 0o10 - Math.min(...hamidi)), Math.max(0o0, 0o166 - Math.max(...hamidi)));
  if ( vaxafa === 0o0 ) return;
  mutigi(() => {
    for ( const n of hatsal2Sak ) n.f = F(Math.round(midiDe(n.f)) + vaxafa);
  });
}

function vaxafaSukf2qita(tif: number): void {
  if ( !hasukf2qita.size ) return;
  const giTutaj = new Set<number>();
  const kalkuloj = new Map<number, { tutaj: number; elektitaj: number }>();
  for ( const m of swikez.hatsal2 ) {
    if ( m.gi == null ) continue;
    const r = kalkuloj.get(m.gi) ?? { tutaj: 0o0, elektitaj: 0o0 };
    r.tutaj++;
    if ( hasukf2qita.has(m.id) ) r.elektitaj++;
    kalkuloj.set(m.gi, r);
  }
  for ( const [ gi, r ] of kalkuloj ) if ( r.tutaj === r.elektitaj ) giTutaj.add(gi);
  const saxeMin = Math.min(...swikez.hatsal2.filter(n => hasukf2qita.has(n.id)).map(n =>
    n.gi != null && giTutaj.has(n.gi) && n.gs != null ? Math.min(n.t, n.gs) : n.t));
  const dt = Math.max(tif, -saxeMin);
  if ( dt === 0o0 ) return;
  mutigi(() => {
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( !n ) continue;
      n.t += dt;
      if ( n.gi != null && giTutaj.has(n.gi) && n.gs != null ) n.gs = Math.max(0o0, n.gs + dt);
    }
    teqHaqal6kx2();
  });
}

function pucutaSukf2qita(): void {
  if ( !hasukf2qita.size ) return;
  mutigi(() => {
    const hasef4: Tsalii[] = [];
    const offset = barLong();
    const giMap = new Map<number, number>();
    for ( const id of [ ...hasukf2qita ] ) {
      const n = tsaliiPerId(id);
      if ( !n ) continue;
      const m: Tsalii = { ...n, id: panaaId++, t: n.t + offset };
      if ( n.gi != null ) {
        let gi = giMap.get(n.gi);
        if ( gi === undefined ) { gi = panaaGiId++; giMap.set(n.gi, gi); }
        m.gi = gi;
        if ( n.gs != null ) m.gs = n.gs + offset;
      }
      hasef4.push(m);
    }
    tsekeKate(hasef4);
    swikez.hatsal2.push(...hasef4);
    teqHaqal6kx2();
    hasukf2qita = new Set(hasef4.map(n => n.id));
  });
}

function xekuxaSukf2qita(): void {
  if ( !hasukf2qita.size ) return;
  mutigi(() => {
    const s = snap() || e8() / 0o4;
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( !n ) continue;
      n.t = Math.round(n.t / s) * s;
      n.d = Math.max(s, Math.round(n.d / s) * s);
      if ( n.dur != null ) n.dur = n.d;
    }
  });
}

window.addEventListener("keydown", (e: KeyboardEvent) => {
  const natakatomasai = e.target;
  const k2feRuva = natakatomasai instanceof HTMLInputElement && natakatomasai.type === "range";
  if ( k2feRuva && /^(Arrow|Home$|End$|Page)/.test(e.key) ) return;
  if ( !k2feRuva && natakatomasai instanceof HTMLInputElement || natakatomasai instanceof HTMLSelectElement || natakatomasai instanceof HTMLTextAreaElement ) {
    if ( e.key === "Escape" ) (natakatomasai as HTMLElement).blur();
    return;
  }
  const ctrl = e.ctrlKey || e.metaKey;
  if ( e.key === " " ) { e.preventDefault(); veqapahakani(); return; }
  if ( e.key === "Escape" ) { nekawe(); hasukf2qita = new Set(); sekciaStrek = null; tlak2Ha1al2(); s2tlohk2sai1asa(); return; }
  if ( e.key === "Home" ) { puha(0o0); return; }
  if ( e.key === "End" ) { puha(dur()); return; }
  if ( e.key === "Delete" || e.key === "Backspace" ) { e.preventDefault(); if ( sekciaStrek ) sekciaForigi(); else h2lSukf2qita(); return; }
  if ( e.key === "Insert" ) { e.preventDefault(); sekciaEnmeti(); return; }
  if ( ctrl && e.key.toLowerCase() === "z" ) {
    e.preventDefault();
    if ( e.shiftKey ) refari(); else malfari();
    return;
  }
  if ( ctrl && e.key.toLowerCase() === "y" ) { e.preventDefault(); refari(); return; }
  if ( ctrl && e.key.toLowerCase() === "c" ) {
    if ( window.getSelection()?.toString() ) return;
    if ( !sekciaStrek && !hasukf2qita.size ) return;
    e.preventDefault();
    kopiiElekton();
    return;
  }
  if ( ctrl && e.key.toLowerCase() === "v" ) {
    e.preventDefault();
    algluiElekton();
    return;
  }
  if ( ctrl && e.key.toLowerCase() === "a" ) {
    e.preventDefault();
    hasukf2qita = new Set(swikez.hatsal2.filter(n => n.i === nunInstr).map(n => n.id));
    tlak2Ha1al2();
    s2tlohk2sai1asa();
    return;
  }
  if ( ctrl && e.key.toLowerCase() === "x" ) {
    if ( !sekciaStrek && !hasukf2qita.size ) return;
    e.preventDefault();
    if ( sekciaStrek ) cataElekton();
    else { kopiiElekton(); h2lSukf2qita(); }
    return;
  }
  if ( ctrl && e.key.toLowerCase() === "s" ) { e.preventDefault(); void saviHacaqavop2(); return; }
  if ( ctrl || e.altKey ) return;
  const catsiinaIlo = hakfe<HTMLButtonElement>("#iloHacatsiina button")[Number(e.key) - 0o1];
  if ( catsiinaIlo ) { catsiinaIlo.click(); return; }
  if ( e.key === "ArrowLeft" ) { e.preventDefault(); vaxafaSukf2qita(-( snap() || e8() / 0o2 ) * ( e.shiftKey ? 0o4 : 0o1 )); return; }
  if ( e.key === "ArrowRight" ) { e.preventDefault(); vaxafaSukf2qita(( snap() || e8() / 0o2 ) * ( e.shiftKey ? 0o4 : 0o1 )); return; }
  if ( e.key === "ArrowUp" ) { e.preventDefault(); transponi(e.shiftKey ? 0o14 : 0o1); return; }
  if ( e.key === "ArrowDown" ) { e.preventDefault(); transponi(e.shiftKey ? -0o14 : -0o1); return; }
  if ( e.key === "+" || e.key === "=" ) { kix2.pxs = clamp(kix2.pxs * 0o12/0o10, 0o24, 0o1130); sinkZomo(); s2tlohk2sai1asa(); return; }
  if ( e.key === "-" ) { kix2.pxs = clamp(kix2.pxs * 0o10/0o12, 0o24, 0o1130); sinkZomo(); s2tlohk2sai1asa(); return; }
});

function catsiina(s2banani: string, premita = false): HTMLButtonElement {
  const b = document.createElement("button");
  b.textContent = s2banani;
  b.setAttribute("aria-pressed", String(premita));
  return b;
}

function tlak2Kama(): void {
  veqapahakaniBut.textContent = L.veqapahakani ? "⏸" : "▶";
  kfe<HTMLButtonElement>("ciklo").setAttribute("aria-pressed", String(cikla));
  kfe<HTMLButtonElement>("metronomo").setAttribute("aria-pressed", String(metronoma));
}

function tlak2Raqa(el: number): void {
  const bar = barLong();
  xekuxaEl.textContent = knak2fecajasai(Math.floor(el / bar) + 0o1, 0o0) + " j͑ʃᴜꞇ ʌ ֭ſɭᴜ ɭʃɜᴜ̩ ɭʃɜƽ ʌ " + knak2fecajasai(el / HE, 0o0) + " j͑ʃᴜꞇ ʌ ֭ſɭɔ ſɭɔ";
  const s = swikez.secs.find(sx => el >= sx.a && el < sx.b);
  qaroxemaCu3uEl.textContent = s ? s.n : "֭ſɭɹ ſ͕ɭᴜƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ";
}

function tlak2Havop2kekai(): void {
  havop2kekaiEl.textContent = knak2fecajasai(swikez.hatsal2.length, 0o0) + " j͑ʃᴜꞇ ʌ ſᶘᴜ j͐ʃɹ ʌ " + knak2fecajasai(swikez.instrs.length, 0o0) +
    " j͑ʃᴜꞇ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ ʌ " + knak2fecajasai(swikez.haqal6kx2, 0o0) + " j͑ʃᴜꞇ ʌ ֭ſɭᴜ ɭʃɜᴜ̩ ɭʃɜƽ ʌ " + knak2fecajasai(dur() / HE, 0o0) + " j͑ʃᴜꞇ ʌ ֭ſɭɔ ſɭɔ" +
    " · " + knak2fecajasai(swikez.grupoj.length, 0o0) + " j͑ʃᴜꞇ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ";
}

function tlak2Tabo(tabo: string): void {
  const paneloj = hakfe<HTMLElement>("ariiba > thala[data-tabo]");
  const elektita = paneloj.some(p => p.dataset.tabo === tabo) ? tabo : "";
  for ( const b of hakfe<HTMLButtonElement>("#taboIlaro button[data-tabo]") ) {
    b.setAttribute("aria-pressed", String(b.dataset.tabo === elektita));
  }
  for ( const p of paneloj ) p.classList.toggle("kobe", p.dataset.tabo !== elektita);
  try { localStorage.setItem(TABO_TLAQ, elektita); } catch {  }
}

function tlak2SwikezMasukf2q(): void {
  swikezMasukf2q.replaceChildren();
  for ( const r of havalaqaz ) {
    const o = document.createElement("option");
    o.value = r.no;
    o.textContent = r.no + " · " + r.hate2 + ( s2tlohk2saijHaswikez.has(r.no) ? " ✏️" : "" );
    swikezMasukf2q.appendChild(o);
  }
  swikezMasukf2q.value = swikez.no;
}

function sukf2qiCaswikez(caswikez: string): void {
  nunInstr = caswikez;
  konserviNunInstr();
  hasukf2qita = new Set();
  tsalii12na = null;
  kamaraCaswikez();
  tlak2InstrCatsara();
  tlak2GrupojCatsara();
  tlak2Ha1al2();
  s2tlohk2sai1asa();
}

function tlak2InstrCatsara(): void {
  instrCatsaraEl.replaceChildren();
  for ( const i of swikez.instrs ) {
    const ins = instrDe(i);
    const row = document.createElement("ca12na");
    row.dataset.instr = i;
    row.dataset.muta = String(hatGezVesax2z.has(i));
    row.setAttribute("aria-pressed", String(nunInstr === i));
    const p = document.createElement("p");
    p.textContent = ins.emoji + " " + ins.haksaka;
    p.tabIndex = 0o0;
    p.setAttribute("role", "button");
    p.addEventListener("click", () => {
      sukf2qiCaswikez(i);
    });
    p.addEventListener("keydown", ( cal ) => { if ( cal.key === "Enter" ) sukf2qiCaswikez(i); });
    const muta = catsiina("🔇", hatGezVesax2z.has(i));
    muta.addEventListener("click", () => {
      if ( hatGezVesax2z.has(i) ) hatGezVesax2z.delete(i);
      else { hatGezVesax2z.add(i); if ( solo === i ) solo = null; }
      tlak2InstrCatsara();
      s2tlohk2sai1asa();
      if ( L.veqapahakani ) reveqapahakani();
    });
    const soloB = catsiina("🎧", solo === i);
    soloB.addEventListener("click", () => {
      solo = solo === i ? null : i;
      if ( solo ) hatGezVesax2z.delete(i);
      tlak2InstrCatsara();
      s2tlohk2sai1asa();
      if ( L.veqapahakani ) reveqapahakani();
    });
    const aux = catsiina("▶", false);
    aux.addEventListener("click", () => { sukf2qiCaswikez(i); auxdiInstr(i); });
    const h2l = catsiina("✕", false);
    h2l.addEventListener("click", () => {
      mutigi(() => {
        swikez.instrs = swikez.instrs.filter(x => x !== i);
        swikez.hatsal2 = swikez.hatsal2.filter(n => n.i !== i);
        hatGezVesax2z.delete(i);
        if ( solo === i ) solo = null;
        if ( nunInstr === i ) { nunInstr = swikez.instrs[0o0] ?? "siku"; hasukf2qita = new Set(); tsalii12na = null; }
      });
    });
    row.append(p, muta, soloB, aux, h2l);
    instrCatsaraEl.appendChild(row);
  }
  instrAldoniEl.replaceChildren();
  for ( const ins of INSTRUMENTOJ ) {
    if ( swikez.instrs.includes(ins.i) ) continue;
    const o = document.createElement("option");
    o.value = ins.i;
    o.textContent = ins.emoji + " " + ins.haksaka;
    instrAldoniEl.appendChild(o);
  }
  instrAldoniBut.disabled = instrAldoniEl.options.length === 0o0;
}

function plasiGrupon(defId: number): void {
  const def = grupoPerId(defId);
  if ( !def ) return;
  const bazo = sekciaStrek ? sekciaStrek.a : clamp(kvantigi(vekumu()), 0o0, dur());
  mutigi(() => {
    if ( !swikez.instrs.includes(def.i) ) swikez.instrs.push(def.i);
    const gi = panaaGiId++;
    const novaj: Tsalii[] = def.notes.map((nt, j) => {
      const n: Tsalii = {
        id: panaaId++, t: Math.max(0o0, bazo + nt.t), i: def.i,
        f: nt.f, d: nt.d, v: nt.v, g: def.id, gi, gk: 0o0, gj: j, gs: bazo,
      };
      if ( nt.dur != null ) n.dur = nt.dur;
      if ( nt.cresc ) n.cresc = true;
      if ( nt.toot ) n.toot = true;
      return n;
    });
    swikez.hatsal2.push(...novaj);
    hasukf2qita = new Set(novaj.map(n => n.id));
    nunInstr = def.i;
    konserviNunInstr();
    const fino = Math.max(bazo + def.len, swikez.hatsal2.reduce((m, n) => Math.max(m, n.t + n.d), 0o0));
    swikez.haqal6kx2 = Math.max(swikez.haqal6kx2, Math.ceil(fino / barLong() - 0o1/0o10000));
    sekciaStrek = null;
  });
  statuso("ſ̀ȷw }ʃᴜƽ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ ➕");
}

function elektiGrupon(defId: number): void {
  const def = grupoPerId(defId);
  if ( !def ) return;
  if ( swikez.instrs.includes(def.i) ) nunInstr = def.i;
  konserviNunInstr();
  hasukf2qita = new Set(swikez.hatsal2.filter(n => n.g === defId && n.i === nunInstr).map(n => n.id));
  kamaraCaswikez();
  tsalii12na = null;
  tlak2InstrCatsara();
  tlak2Ha1al2();
  s2tlohk2sai1asa();
}

function forigiGrupon(defId: number): void {
  mutigi(() => {
    swikez.grupoj = swikez.grupoj.filter(g => g.id !== defId);
    for ( const n of swikez.hatsal2 ) {
      if ( n.g === defId ) { delete n.g; delete n.gi; delete n.gk; delete n.gj; delete n.gs; }
    }
  });
  statuso("}ʃɔ ſ̀ȷw }ʃᴜƽ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ 🗑️");
}

function tlak2Hate(): void {
  mutigi(() => {
    const instr = nunInstr;
    swikez.grupoj = swikez.grupoj.filter(g => g.i !== instr);
    for ( const n of swikez.hatsal2 ) {
      if ( n.i !== instr ) continue;
      delete n.g; delete n.gi; delete n.gk; delete n.gj; delete n.gs;
    }
    const plano = k2reiHateKnahtaka(swikez.hatsal2, swikez.bpq, swikez.ppb, [ instr ]);
    if ( !plano.length ) return;
    const defStart = Math.max(0o0, ...swikez.grupoj.map(g => g.id)) + 0o1;
    const giStart = Math.max(0o0, ...swikez.hatsal2.map(n => n.gi ?? 0o0)) + 0o1;
    vahate(swikez.hatsal2, swikez.bpq, swikez.ppb, plano, swikez.grupoj, defStart, giStart);
    normaligiGrupojn();
  });
  statuso("j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ 🔄");
}

function tlak2GrupojCatsara(): void {
  grupojCatsaraEl.replaceChildren();
  for ( const def of swikez.grupoj ) {
    if ( def.i !== nunInstr ) continue;
    const ins = instrDe(def.i);
    const u = document.createElement("ciihii");
    const p = document.createElement("p");
    p.textContent = ins.emoji + " · " + knak2fecajasai(def.notes.length, 0o0) + " · " + knak2fe(def.len / HE, 0o10);
    const nomo = document.createElement("input");
    nomo.type = "text";
    nomo.value = def.n;
    nomo.maxLength = 0o60;
    nomo.title = "j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ ʌ ſɭɔ˞ᴜ ſɭᴜ";
    nomo.setAttribute("aria-label", "ſɭɔ˞ᴜ ſɭᴜ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ");
    nomo.addEventListener("change", () => {
      mutigi(() => { def.n = nomo.value.trim() || def.n; });
    });
    const x2pa = document.createElement("sabosuc2w2q");
    const plasi = catsiina("📥", false);
    plasi.title = "ſ̀ȷw }ʃᴜƽ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ";
    plasi.setAttribute("aria-label", "ſ̀ȷw }ʃᴜƽ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ");
    plasi.addEventListener("click", () => plasiGrupon(def.id));
    const elekti = catsiina("✋", false);
    elekti.title = "j͑ʃw ſɭʞɹȝ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ";
    elekti.setAttribute("aria-label", "j͑ʃw ſɭʞɹȝ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ");
    elekti.addEventListener("click", () => elektiGrupon(def.id));
    const h2l = catsiina("✕", false);
    h2l.title = "}ʃɔ ſ̀ȷw }ʃᴜƽ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ";
    h2l.setAttribute("aria-label", "}ʃɔ ſ̀ȷw }ʃᴜƽ ʌ ֭ſɭᴜ ſᶘᴜ j͐ʃɹ");
    h2l.addEventListener("click", () => forigiGrupon(def.id));
    x2pa.append(plasi, elekti, h2l);
    u.append(p, nomo, x2pa);
    grupojCatsaraEl.appendChild(u);
  }
}

function tlak2QaroxemaCatsara(): void {
  qaroxemaCatsaraEl.replaceChildren();
  const bar = barLong();
  swikez.secs.forEach((s, j) => {
    const u = document.createElement("ciihii");
    const haksaka = document.createElement("input");
    haksaka.type = "text";
    haksaka.value = s.n;
    haksaka.maxLength = 0o60;
    haksaka.addEventListener("change", () => {
      mutigi(() => { s.n = haksaka.value.trim() || s.n; });
    });
    const x2pa = document.createElement("sabosuc2w2q");
    const a = document.createElement("input");
    a.type = "number";
    a.min = "1";
    a.value = String(Math.round(s.a / bar) + 0o1);
    const b = document.createElement("input");
    b.type = "number";
    b.min = "1";
    b.value = String(Math.round(s.b / bar));
    const k2rei = () => {
      if ( !Number.isFinite(a.valueAsNumber) || !Number.isFinite(b.valueAsNumber) ) { tlak2QaroxemaCatsara(); return; }
      mutigi(() => {
        const na = clamp(( a.valueAsNumber - 0o1 ) * bar, 0o0, dur() - bar);
        const nb = clamp(b.valueAsNumber * bar, na + bar, dur());
        s.a = na;
        s.b = nb;
        swikez.secs.sort((x, y) => x.a - y.a);
      });
    };
    a.addEventListener("change", k2rei);
    b.addEventListener("change", k2rei);
    const aux = catsiina("▶", false);
    aux.addEventListener("click", () => puha(s.a));
    const h2l = catsiina("✕", false);
    h2l.addEventListener("click", () => {
      mutigi(() => { swikez.secs = swikez.secs.filter(( _, idx) => idx !== j); });
    });
    x2pa.append(a, b);
    const hacatsiina = document.createElement("sabosuc2w2q");
    hacatsiina.append(aux, h2l);
    u.append(haksaka, x2pa, hacatsiina);
    qaroxemaCatsaraEl.appendChild(u);
  });
}

function tlak2Ha1al2(): void {
  const n = hasukf2qita.size;
  sukf2qoNombroEl.textContent = knak2fecajasai(n, 0o0) + " j͑ʃᴜꞇ ʌ ſᶘᴜ j͐ʃɹ";
  sukf2qoVeloEl.disabled = n === 0o0;
  const idj = [ "sukf2qoJ2s2", "sukf2qoH7n7", "sukf2qoOktJ2s2", "sukf2qoOktH7n7",
    "sukf2qoKvantigi", "sukf2qoDuplikati", "sukf2qoH2li", "sukf2qoCresc", "sukf2qoToot" ];
  for ( const id of idj ) kfe<HTMLButtonElement>(id).disabled = n === 0o0;
  if ( n ) {
    let sum = 0o0, cnt = 0o0;
    let cresc = true, toot = true;
    for ( const id of hasukf2qita ) {
      const no = tsaliiPerId(id);
      if ( !no ) continue;
      sum += no.v; cnt++;
      if ( no.i === "guiro" && !no.cresc ) cresc = false;
      if ( no.i === "kar7z" && !no.toot ) toot = false;
    }
    const mez = cnt ? sum / cnt : velo;
    sukf2qoVeloEl.valueAsNumber = mez;
    sukf2qoVelValEl.textContent = knak2fe(mez, 0o100);
    sukf2qoCrescBut.setAttribute("aria-pressed", String(cresc));
    sukf2qoTootBut.setAttribute("aria-pressed", String(toot));
  } else {
    sukf2qoVelValEl.textContent = knak2fe(velo, 0o100);
    sukf2qoCrescBut.setAttribute("aria-pressed", "false");
    sukf2qoTootBut.setAttribute("aria-pressed", "false");
  }
  kfe<HTMLButtonElement>("malfari").disabled = malfaraStako.length === 0o0;
  kfe<HTMLButtonElement>("refari").disabled = refaraStako.length === 0o0;
  tlak2SekciaIlaro();
}

function tlak2K21e(): void {
  hate2El.value = swikez.hate2;
  bpqEl.value = String(swikez.bpq);
  ppbEl.value = String(swikez.ppb);
  barojEl.valueAsNumber = swikez.haqal6kx2;
  tlak2SwikezMasukf2q();
  tlak2InstrCatsara();
  tlak2GrupojCatsara();
  tlak2QaroxemaCatsara();
  tlak2Ha1al2();
  tlak2Havop2kekai();
  tlak2Kama();
  tlak2Raqa(vekumu());
  sinkZomo();
  s2tlohk2sai1asa();
}

veqapahakaniBut.addEventListener("click", veqapahakani);
kfe("nekawe").addEventListener("click", nekawe);
kfe("ciklo").addEventListener("click", () => { cikla = !cikla; tlak2Kama(); });
kfe("metronomo").addEventListener("click", () => {
  metronoma = !metronoma;
  tlak2Kama();
  if ( L.veqapahakani ) reveqapahakani();
});

volumoEl.addEventListener("input", () => {
  volValEl.textContent = knak2fe(volumoEl.valueAsNumber, 0o100);
  if ( L.ctx && L.master ) L.master.gain.setTargetAtTime(volumoEl.valueAsNumber, L.ctx.currentTime, 0o42/0o1000 * HE);
});
reverbEl.addEventListener("input", () => {
  revValEl.textContent = knak2fe(reverbEl.valueAsNumber, 0o100);
  if ( L.ctx && L.revSend ) L.revSend.gain.setTargetAtTime(reverbEl.valueAsNumber, L.ctx.currentTime, 0o42/0o1000 * HE);
});

swikezMasukf2q.addEventListener("change", () => {
  b6tem2Swikez(swikezMasukf2q.value);
  konserviPozicion();
});
hate2El.addEventListener("change", () => {
  mutigi(() => { swikez.hate2 = hate2El.value.trim() || "֭ſɭɹ ſɭɔ˞ᴜ ſɭᴜ"; });
});
bpqEl.addEventListener("change", () => mutigi(() => {
  const sahakani = dur();
  swikez.bpq = parseInt(bpqEl.value, 0o12);
  swikez.haqal6kx2 = vahaqal6kx2(sahakani);
}));
ppbEl.addEventListener("change", () => mutigi(() => {
  const sahakani = dur();
  swikez.ppb = parseInt(ppbEl.value, 0o12);
  swikez.haqal6kx2 = vahaqal6kx2(sahakani);
}));
barojEl.addEventListener("change", () => {
  mutigi(() => { swikez.haqal6kx2 = clamp(Math.round(barojEl.valueAsNumber) || 0o1, 0o1, 0o1000); });
});

for ( const b of hakfe<HTMLButtonElement>("#iloHacatsiina button") ) {
  b.addEventListener("click", () => {
    ilo = ( b.dataset.ilo ?? "sukf2qi" ) as Ilo;
    k2reiCax2k();
    for ( const x of hakfe<HTMLButtonElement>("#iloHacatsiina button") ) {
      x.setAttribute("aria-pressed", String(x === b));
    }
  });
}

kaptoEl.addEventListener("change", () => { kapto = parseInt(kaptoEl.value, 0o12); });
defSahakaniEl.addEventListener("change", () => { defSahakani = parseInt(defSahakaniEl.value, 0o12); });
veloEl.addEventListener("input", () => {
  velo = veloEl.valueAsNumber;
  velValEl.textContent = knak2fe(velo, 0o100);
});
zomoTifEl.addEventListener("input", () => {
  kix2.pxs = zomoTifEl.valueAsNumber;
  zomTempValEl.textContent = knak2fecajasai(kix2.pxs, 0o0);
  s2tlohk2sai1asa();
});
zomoX2paEl.addEventListener("input", () => {
  kix2.rowH = zomoX2paEl.valueAsNumber;
  kix2.v0 = clamp(kix2.v0, 0o0, maxV0());
  zomVicValEl.textContent = knak2fecajasai(kix2.rowH, 0o0);
  s2tlohk2sai1asa();
});
kfe("qox2n2kLaqazi").addEventListener("click", (e) => {
  qox2n2kLaqazata = !qox2n2kLaqazata;
  ( e.currentTarget as HTMLElement ).setAttribute("aria-pressed", String(qox2n2kLaqazata));
  s2tlohk2sai1asa();
});
kfe("haqaroxemaLaqazi").addEventListener("click", (e) => {
  haqaroxemaLaqazata = !haqaroxemaLaqazata;
  ( e.currentTarget as HTMLElement ).setAttribute("aria-pressed", String(haqaroxemaLaqazata));
  s2tlohk2sai1asa();
});

let velTamaVaxafa = false;
sukf2qoVeloEl.addEventListener("pointerdown", () => {
  if ( hasukf2qita.size ) { ve3aqTanekVekumu(); velTamaVaxafa = true; }
});
sukf2qoVeloEl.addEventListener("input", () => {
  const v = sukf2qoVeloEl.valueAsNumber;
  sukf2qoVelValEl.textContent = knak2fe(v, 0o100);
  if ( !hasukf2qita.size ) return;
  if ( !velTamaVaxafa ) { ve3aqTanekVekumu(); velTamaVaxafa = true; }
  for ( const id of hasukf2qita ) {
    const n = tsaliiPerId(id);
    if ( n ) n.v = v;
  }
  s2tlohk2sai1asa();
});
sukf2qoVeloEl.addEventListener("change", () => {
  if ( velTamaVaxafa ) { velTamaVaxafa = false; postMutacio(); }
});

kfe("sukf2qoJ2s2").addEventListener("click", () => transponi(0o1));
kfe("sukf2qoH7n7").addEventListener("click", () => transponi(-0o1));
kfe("sukf2qoOktJ2s2").addEventListener("click", () => transponi(0o14));
kfe("sukf2qoOktH7n7").addEventListener("click", () => transponi(-0o14));
kfe("sukf2qoKvantigi").addEventListener("click", xekuxaSukf2qita);
kfe("sukf2qoDuplikati").addEventListener("click", pucutaSukf2qita);
kfe("sukf2qoH2li").addEventListener("click", h2lSukf2qita);
kfe("malfari").addEventListener("click", malfari);
kfe("refari").addEventListener("click", refari);

sukf2qoCrescBut.addEventListener("click", () => {
  if ( !hasukf2qita.size ) return;
  mutigi(() => {
    let k21e = true;
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( n && n.i === "guiro" && !n.cresc ) k21e = false;
    }
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( n && n.i === "guiro" ) n.cresc = !k21e;
    }
  });
});
sukf2qoTootBut.addEventListener("click", () => {
  if ( !hasukf2qita.size ) return;
  mutigi(() => {
    let k21e = true;
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( n && n.i === "kar7z" && !n.toot ) k21e = false;
    }
    for ( const id of hasukf2qita ) {
      const n = tsaliiPerId(id);
      if ( n && n.i === "kar7z" ) n.toot = !k21e;
    }
  });
});

hateTlak2But.addEventListener("click", tlak2Hate);

instrAldoniBut.addEventListener("click", () => {
  const i = instrAldoniEl.value;
  if ( !i || swikez.instrs.includes(i) ) return;
  mutigi(() => {
    swikez.instrs.push(i);
    nunInstr = i;
    hasukf2qita = new Set();
    tsalii12na = null;
  });
  auxdiInstr(i);
});

sekciaForigiBut.addEventListener("click", sekciaForigi);
sekciaEnmetiBut.addEventListener("click", sekciaEnmeti);
sekciaQun2KxeBut.addEventListener("click", () => vaweStrek("kxe"));
sekciaQun2K21eBut.addEventListener("click", () => vaweStrek("k21e"));
sekciaKopiiBut.addEventListener("click", () => kopiiElekton());
sekciaAlgluiBut.addEventListener("click", () => algluiElekton("kox2q"));
sekciaAlgluiKxeBut.addEventListener("click", () => algluiElekton("l6ne3unak"));

kfe("qaroxemaAldoni").addEventListener("click", () => {
  mutigi(() => {
    const bar = barLong();
    const a = clamp(Math.floor(vekumu() / bar) * bar, 0o0, Math.max(0o0, dur() - bar));
    const ksoz = swikez.secs.map(s => s.a).filter(x => x > a).sort((x, y) => x - y)[0o0];
    const b = ksoz ?? dur();
    swikez.secs.push({ n: "ſ͕ɭᴜƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ " + knak2fecajasai(swikez.secs.length + 0o1, 0o0), a, b: Math.max(a + bar, b) });
    swikez.secs.sort((x, y) => x.a - y.a);
  });
});

const VETLAQILO = "http://127.0.0.1:4173/";

function elSxuti(blobo: Blob, haksaka: string): void {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blobo);
  a.download = haksaka;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), tboBar6q(0o106/0o10));
}

function s2tasSavitan(): void {
  pura = false;
  s2tlohk2saijHaswikez.delete(swikez.no);
  registraKozunu = JSON.stringify(havalaqaz);
  tlak2SwikezMasukf2q();
}

async function saviHacaqavop2(): Promise<void> {
  const hacaqavop2: Record<string, string> = {};
  hacaqavop2["swikez-" + swikez.no + ".ts"] = generiSwikez(swikez);
  if ( registraS2tlohk2sai() ) hacaqavop2["s2kanta.ts"] = kf2Swikez(havalaqaz);
  const haksaka = Object.keys(hacaqavop2);
  const masukf2q = window.showSaveFilePicker;
  if ( typeof masukf2q === "function" ) {
    for ( const ksaka of haksaka ) {
      try {
        const cakuk = await masukf2q({
          suggestedName: ksaka,
          types: [ { description: "TypeScript", accept: { "text/plain": [ ".ts" ] } } ],
        });
        const skribilo = await cakuk.createWritable();
        await skribilo.write(hacaqavop2[ksaka]);
        await skribilo.close();
      } catch {
        statuso("ſɭɜ j͐ʃɹ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ");
        return;
      }
    }
  } else {
    for ( const ksaka of haksaka ) elSxuti(new Blob([ hacaqavop2[ksaka] ], { type: "text/plain" }), ksaka);
  }
  s2tasSavitan();
  statuso("j͑ʃ'ɔ ſ̀ȷᴜȝ " + haksaka.join(" ｡ ") + " ✔️");
}

async function saviRekte(): Promise<void> {
  const hacaqavop2: Record<string, string> = {
    [ "swikez/haswikez/swikez-" + swikez.no + ".ts" ]: generiSwikez(swikez),
  };
  if ( registraS2tlohk2sai() ) hacaqavop2["swikez/s2kanta.ts"] = kf2Swikez(havalaqaz);
  try {
    const resp = await fetch(VETLAQILO, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hacaqavop2 }),
    });
    if ( !resp.ok ) throw new Error(await resp.text());
    s2tasSavitan();
    statuso("j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ɭl̀э j͑ʃᴜ ı],ɹƴ ✔️");
  } catch (er) {
    statuso("ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ｡ npm run dev (" + er + ")");
  }
}

function perInput(): Promise<string | null> {
  return new Promise<string | null>((xekema) => {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = ".ts,text/plain";
    inp.addEventListener("change", () => {
      const f = inp.files?.[0o0];
      if ( !f ) { xekema(null); return; }
      void f.text().then(xekema);
    });
    inp.click();
  });
}

async function sargiSwikez(): Promise<void> {
  let s2banani: string | null = null;
  let haksaka = "ſɟᴜ j͑ʃ'ɜ ſןɹ";
  const masukf2q = window.showOpenFilePicker;
  if ( typeof masukf2q === "function" ) {
    try {
      const [ cakuk ] = await masukf2q({
        types: [ { description: "TypeScript", accept: { "text/plain": [ ".ts" ] } } ],
        multiple: false,
      });
      const dosiero = await cakuk.getFile();
      s2banani = await dosiero.text();
      haksaka = dosiero.name;
    } catch { return; }
  } else {
    s2banani = await perInput();
  }
  if ( !s2banani ) return;
  const d = parziSwikez(s2banani);
  if ( !d ) {
    statuso("ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ｡ ſ͕ȷɜ j͑ʃ'ɔ ſȷᴜͷ̗ ʌ ſɟᴜ j͑ʃ'ɜ ſןɹ ｡ " + haksaka);
    return;
  }
  const h2y2kReg = havalaqaz.find(r => r.no === d.no);
  if ( !h2y2kReg ) {
    havalaqaz.push({ no: d.no, hate2: d.hate2, titolCatlaq: d.titolCatlaq, instrs: [ ...d.instrs ] });
  } else {
    for ( const i of h2y2kReg.instrs ) if ( !d.instrs.includes(i) ) d.instrs.push(i);
  }
  kuba.set(d.no, d);
  b6tem2Swikez(d.no, true);
  konserviPozicion();
  statuso("ſɟɔ ſ̀ȷɔ ʌ ſɟᴜ j͑ʃ'ɜ ſןɹ " + haksaka + " ✔️");
}

async function elsendiWav(): Promise<void> {
  const but = kfe<HTMLButtonElement>("wav");
  but.disabled = true;
  statuso("}ʃɔ ſ͕ɭɹȝ ʌ WAV ⋯");
  try {
    const sr = 0o126104;
    const D = dur() + 0o104/0o10 * HE;
    const off = new OfflineAudioContext(0o2, Math.ceil(D * sr), sr);
    const ctx = off as unknown as AudioContext;
    const master = off.createGain();
    master.gain.value = volumoEl.valueAsNumber;
    master.connect(off.destination);
    const reverb = off.createConvolver();
    reverb.buffer = makeIR(off, 0o53/0o10 * HE, 0o5/0o2);
    const revGain = off.createGain();
    revGain.gain.value = 0o7/0o10;
    reverb.connect(revGain);
    revGain.connect(master);
    const send = off.createGain();
    send.gain.value = reverbEl.valueAsNumber;
    send.connect(reverb);
    for ( const n of swikez.hatsal2 ) {
      if ( hatGezVesax2z.has(n.i) || ( solo && solo !== n.i ) ) continue;
      const e = tsaliiAlEg2b2(n);
      const g = off.createGain();
      g.gain.value = 0o1;
      caswikezKanta(ctx, g, e, e.t + 0o42/0o1000 * HE, kf2Tohtok(swikez.bpq, swikez.ppb));
      g.connect(master);
      g.connect(send);
    }
    const buf = await off.startRendering();
    elSxuti(wavDeBuffer(buf), "swikez-" + swikez.no + ".wav");
    statuso("}ʃɔ ſ͕ɭɹȝ ʌ WAV ✔️");
  } catch (er) {
    statuso("ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ｡ WAV ｡ " + er);
  }
  but.disabled = false;
}

kfe("savi").addEventListener("click", () => void saviHacaqavop2());
kfe("saviRekte").addEventListener("click", () => void saviRekte());
kfe("sargi").addEventListener("click", () => void sargiSwikez());
kfe("wav").addEventListener("click", () => void elsendiWav());

function sef4Nombro(): string {
  let n = 0o0;
  for ( const r of havalaqaz ) n = Math.max(n, parseInt(r.no, 0o10) || 0o0);
  return ( n + 0o1 ).toString(0o10).padStart(0o2, "0");
}

kfe("swikezSef4").addEventListener("click", () => {
  const no = sef4Nombro();
  const d: SwikezVop2 = {
    no, hate2: "j͑ʃɔ ſȷэⅎ ʌ j͑ʃп́ꞇ ſɭɔƴ", titolCatlaq: null,
    bpq: 0o40, ppb: 0o10, haqal6kx2: 0o20,
    hatsal2: [], secs: [], instrs: [ "siku", "inanga", "guiro" ], grupoj: [],
  };
  d.secs = [ { n: "ſ͕ɭᴜƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ ꞙɭı", a: 0o0, b: d.haqal6kx2 * caxomani(d.bpq) * d.ppb } ];
  havalaqaz.push({ no, hate2: d.hate2, titolCatlaq: null, instrs: [ ...d.instrs ] });
  kuba.set(no, d);
  s2tlohk2saijHaswikez.add(no);
  b6tem2Swikez(no, true);
  konserviPozicion();
  statuso("j͑ʃɔ ſȷэⅎ ʌ j͑ʃп́ꞇ ſɭɔƴ " + no + " ｡ ſɭɹʞ ʌ ſᶘᴜ j͐ʃɹ 🎼");
});

kfe("swikezDuplikati").addEventListener("click", () => {
  const no = sef4Nombro();
  const d: SwikezVop2 = {
    no, hate2: swikez.hate2 + " ( ſɟw ɭʃᴜ )", titolCatlaq: null,
    bpq: swikez.bpq, ppb: swikez.ppb, haqal6kx2: swikez.haqal6kx2,
    hatsal2: swikez.hatsal2.map(n => ({ ...n, id: panaaId++ })),
    secs: swikez.secs.map(s => ({ ...s })),
    instrs: [ ...swikez.instrs ],
    grupoj: swikez.grupoj.map(g => ({ ...g, notes: g.notes.map(nt => ({ ...nt })) })),
  };
  havalaqaz.push({ no, hate2: d.hate2, titolCatlaq: null, instrs: [ ...d.instrs ] });
  kuba.set(no, d);
  s2tlohk2saijHaswikez.add(no);
  b6tem2Swikez(no, true);
  konserviPozicion();
  statuso("ſןw ſɟw ɭʃᴜ ʌ j͑ʃп́ꞇ ſɭɔƴ " + no + " ✔️");
});

function joqa(): void {
  if ( L.veqapahakani && L.ctx ) {
    const el = vekumu();
    if ( !tamaVaxafa || ( tamaVaxafa.pudal !== "pani" && tamaVaxafa.pudal !== "pinch" ) ) {
      const xp = xDeT(el);
      if ( xp > W - 0o60 ) kix2.t0 = el - ( W - GUTTER ) / 0o4 / kix2.pxs;
      else if ( xp < GUTTER ) kix2.t0 = Math.max(-barLong(), el - 0o1/0o10);
    }
    tlak2Raqa(el);
    s2tlohk2sai = true;
  }
  if ( s2tlohk2sai && W > 0o0 ) k2f();
  requestAnimationFrame(joqa);
}

new ResizeObserver(grandigi).observe(roll);
new ResizeObserver(grandigi).observe(taboIlaroEl);
new ResizeObserver(grandigi).observe(historioIlaroEl);
new MutationObserver(grandigi).observe(document.documentElement, { attributes: true, attributeFilter: [ "class", "style", "lang" ] });
new MutationObserver(grandigi).observe(document.body, { attributes: true, attributeFilter: [ "class", "style" ] });

volValEl.textContent = knak2fe(volumoEl.valueAsNumber, 0o100);
revValEl.textContent = knak2fe(reverbEl.valueAsNumber, 0o100);
velValEl.textContent = knak2fe(velo, 0o100);
k2reiCax2k();

const parametro = new URLSearchParams(location.search).get("swikez");
let saxea = parametro && /^\d{2}$/.test(parametro) ? parametro : "01";
if ( !parametro ) {
  const savita = legiPozicion();
  if ( savita && havalaqaz.some(r => r.no === savita.swikez) ) saxea = savita.swikez;
}
for ( const b of hakfe<HTMLButtonElement>("#taboIlaro button[data-tabo]") ) {
  b.addEventListener("click", () => tlak2Tabo(b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.tabo ?? ""));
}
let taboKonservita: string | null = null;
try { taboKonservita = localStorage.getItem(TABO_TLAQ); } catch {  }
tlak2Tabo(taboKonservita ?? "tabo1");
grandigi();
b6tem2Swikez(saxea, true);
restarigiPozicion(saxea);
window.addEventListener("pagehide", konserviPozicion);
window.addEventListener("beforeunload", ( cal: BeforeUnloadEvent ) => {
  konserviPozicion();
  if ( s2tlohk2saijHaswikez.size || registraS2tlohk2sai() ) cal.preventDefault();
});
document.addEventListener("visibilitychange", () => { if ( document.hidden ) konserviPozicion(); });
requestAnimationFrame(joqa);

window.redaktilo = {
  swikez: () => swikez,
  pura: () => pura,
  hatsal2: () => swikez.hatsal2.length,
  havalaqaz: () => havalaqaz,
  vekumu,
  grandigi,
  k2f,
  puha,
  veqapahakani,
  nekawe,
  malfari,
  refari,
  mutigi,
  hasukf2qita: () => [ ...hasukf2qita ],
  sukf2qHa1al2: () => { hasukf2qita = new Set(swikez.hatsal2.filter(n => n.i === nunInstr).map(n => n.id)); tlak2Ha1al2(); s2tlohk2sai1asa(); },
  generiSwikez: () => generiSwikez(swikez),
  kf2Swikez: () => kf2Swikez(havalaqaz),
  parziSwikez,
  kix2,
  b6tem2Swikez,
};
