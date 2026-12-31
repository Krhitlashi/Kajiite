// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ j͑ʃɹ ſɭᴜ }ʃƨᴜ 🎵 ⧽≻

import type { Hate, HateCal, Qaroxema } from "../../skek2/bole/swikez/habal/hahunaq.js";
import { HE, caxomani } from "../../skek2/bole/swikez/habal/tif.js";
import { KNAK2FECAJASAI, knak2fecajasai } from "../../kanta/k2fe/s2cax2l.js";

export type { Hate, HateCal } from "../../skek2/bole/swikez/habal/hahunaq.js";

export interface Tsalii {
  id: number;
  t: number;
  i: string;
  f: number;
  d: number;
  v: number;
  dur?: number;
  cresc?: boolean;
  toot?: boolean;
  g?: number;
  gi?: number;
  gk?: number;
  gj?: number;
  gs?: number;
}

export interface SwikezVop2 {
  no: string;
  hate2: string;
  titolCatlaq: string | null;
  bpq: number;
  ppb: number;
  haqal6kx2: number;
  hatsal2: Tsalii[];
  secs: Qaroxema[];
  instrs: string[];
  grupoj: Hate[];
}

export interface Registro {
  no: string;
  hate2: string;
  titolCatlaq: string | null;
  instrs: string[];
}

function kaltok(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while ( b ) { const r = a % b; a = b; b = r; }
  return a || 0o1;
}

export function knak2fe(x: number, den: number): string {
  const n = Math.round(x * den);
  if ( n === 0o0 ) return "0";
  const kaatse = n < 0o0 ? "-" : "";
  const an = Math.abs(n);
  if ( an % den === 0o0 ) return kaatse + "ꞙɭ" + ( an / den ).toString(0o10).replace( /[0-7]/g, c => KNAK2FECAJASAI[ Number( c ) ] );
  const g = kaltok(an, den);
  return kaatse + "ꞙɭ" + ( an / g ).toString(0o10).replace( /[0-7]/g, c => KNAK2FECAJASAI[ Number( c ) ] ) + "/ꞙɭ" + ( den / g ).toString(0o10).replace( /[0-7]/g, c => KNAK2FECAJASAI[ Number( c ) ] );
}

export function k2fK2fe(k2fe: number, domani: number): string {
  const k2fel2ha = Math.round(k2fe * domani);
  if ( k2fel2ha === 0o0 ) return "0";
  const k61e = k2fel2ha < 0o0 ? "-" : "";
  const h6kuni = Math.abs(k2fel2ha);
  if ( h6kuni % domani === 0o0 ) return k61e + "0o" + ( h6kuni / domani ).toString(0o10);
  const vap6zukani = kaltok(h6kuni, domani);
  return k61e + "0o" + ( h6kuni / vap6zukani ).toString(0o10) + " / 0o" + ( domani / vap6zukani ).toString(0o10);
}

function k2fHe(stih2: number): string {
  return k2fK2fe(stih2 / HE, 0o30000);
}

function vefalK2fe(k2fe: string): number {
  let vem2 = 0o0;
  for ( const caxef2 of k2fe ) {
    const k2feCaxef2 = KNAK2FECAJASAI.indexOf(caxef2);
    vem2 = vem2 * 0o10 + ( k2feCaxef2 < 0o0 ? Number(caxef2) : k2feCaxef2 );
  }
  return vem2;
}

const HAKOJ2WANI = new Set([ "guiro", "h6r6k" ]);

export function generiSwikez(d: SwikezVop2): string {
  const n = parseInt(d.no, 0o12);
  const bar = caxomani(d.bpq) * d.ppb;
  const dur = d.haqal6kx2 * bar;
  const hatsal2 = [ ...d.hatsal2 ].sort(( a, b ) => a.t - b.t || a.id - b.id);
  const hacalSak = hatsal2.map(nt => {
    const hakek = [ "t: " + k2fHe(nt.t), "i: " + JSON.stringify(nt.i) ];
    if ( !HAKOJ2WANI.has(nt.i) ) hakek.push("f: " + k2fK2fe(nt.f, 0o100));
    hakek.push("d: " + k2fHe(nt.d));
    hakek.push("v: " + k2fK2fe(nt.v, 0o100));
    if ( nt.dur != null ) hakek.push("dur: " + k2fHe(nt.dur));
    if ( nt.cresc ) hakek.push("cresc: 1");
    if ( nt.toot ) hakek.push("toot: true");
    if ( nt.g != null ) hakek.push("g: 0o" + nt.g.toString(0o10));
    if ( nt.gi != null ) hakek.push("gi: 0o" + nt.gi.toString(0o10));
    if ( nt.gk != null ) hakek.push("gk: 0o" + nt.gk.toString(0o10));
    if ( nt.gj != null ) hakek.push("gj: 0o" + nt.gj.toString(0o10));
    if ( nt.gs != null ) hakek.push("gs: " + k2fHe(nt.gs));
    return "    { " + hakek.join(", ") + " },";
  });
  const hasakQaroxema = [ ...d.secs ].sort(( a, b ) => a.a - b.a).map(s =>
    "    { n: " + JSON.stringify(s.n) + ", a: " + k2fHe(s.a) + ", b: " + k2fHe(s.b) + " },");
  const hasakGrupo = d.grupoj.map(g => {
    const notoj = g.notes.map(nt => {
      const hakek = [
        "t: " + k2fHe(nt.t), "f: " + k2fK2fe(nt.f, 0o100),
        "d: " + k2fHe(nt.d), "v: " + k2fK2fe(nt.v, 0o100),
      ];
      if ( nt.dur != null ) hakek.push("dur: " + k2fHe(nt.dur));
      if ( nt.cresc ) hakek.push("cresc: true");
      if ( nt.toot ) hakek.push("toot: true");
      return "{ " + hakek.join(", ") + " }";
    });
    return "    { id: 0o" + g.id.toString(0o10) + ", n: " + JSON.stringify(g.n) + ", i: " + JSON.stringify(g.i)
      + ", len: " + k2fHe(g.len) + ", notes: [ " + notoj.join(", ") + " ] },";
  });
  const ksaka = d.no + "_·_" + d.hate2.replace( /[^\p{L}\p{M}\p{N}.-]/gu, ( kef ) => {
    if ( kef === " " ) return "_";
    return "~" + ( kef.codePointAt(0o0) ?? 0o0 ).toString(0o10) + "-";
  });
  return [
    "// ≺⧼ ꞁȷ̀ɔ ʌ " + ksaka + " ʌ ſɭᴜͷ̗ ʌ j͑ʃп́ꞇ ſɭɔƴ ⟅ 🎵 ⧽≻",
    "// ꞁȷ̀ɔ ʌ caht2/cavaswikez/cavaswikez.html ʌ ſɭᴜͷ̗ ʌ ſɭэ ֭ſɭэ ⟅",
    "// " + knak2fecajasai(d.bpq, 0o0) + " j͑ʃᴜꞇ ʌ j͑ʃɔ ֭ſɭɔ }ʃꞇ ⟅",
    "// " + knak2fecajasai(d.ppb, 0o0) + " j͑ʃᴜꞇ ʌ ɭʃɜᴜ̩ ɭʃɜƽ ⟅",
    "",
    "import type { BoleEg2b2, Hate, Qaroxema, SpuroDateno } from \"../habal/hahunaq.js\";",
    "import { tboSwikez } from \"../habal/tif.js\";",
    "",
    "export function kf2Swikez" + n + "(): SpuroDateno {",
    "  const ev: BoleEg2b2[] = [",
    ...hacalSak,
    "  ];",
    "  const grupoj: Hate[] = [",
    ...hasakGrupo,
    "  ];",
    "  const secs: Qaroxema[] = [",
    ...hasakQaroxema,
    "  ];",
    "  return tboSwikez({ events: ev.sort(( a, b ) => a.t - b.t), bpq: 0o" + d.bpq.toString(0o10) + ", ppb: 0o" + d.ppb.toString(0o10) + ", dur: " + k2fHe(dur) + ", grupoj, secs });",
    "}",
    "",
  ].join("\n");
}

export function kf2Swikez(havalaqaz: Registro[]): string {
  const hahaxe = [ ...havalaqaz ].sort(( a, b ) => parseInt(a.no, 0o12) - parseInt(b.no, 0o12));
  const uzasAiH = hahaxe.some(r => r.titolCatlaq);
  const hax2pa = [
    "// ≺⧼ ꞁȷ̀ɔ ʌ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɭᴜͷ̗ ʌ ſɟɔ˞ᴜ ɽ͑ʃ'ᴜ ⟅ 🎵 ⧽≻",
    "// ꞁȷ̀ɔ ʌ kanta/ ʌ ſɭᴜͷ̗ ʌ ſɭэ ֭ſɭэ ⟅",
    "// ꞁȷ̀ɔ ʌ caht2/cavaswikez/cavaswikez.html ʌ ſɭᴜͷ̗ ʌ ſɭэ ֭ſɭэ ⟅",
    "// j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃп́ꞇ ſɭɔƴ ⟅",
    "",
    "import type { SpuroDateno } from \"./habal/hahunaq.js\";",
  ];
  if ( uzasAiH ) hax2pa.push("import { AIH } from \"../../../kanta/gawe/baskakefani/aih.js\";");
  for ( const r of hahaxe )
    hax2pa.push("import { kf2Swikez" + parseInt(r.no, 0o12) + " } from \"./haswikez/swikez-" + r.no + ".js\";");
  hax2pa.push(
    "import { kunHate } from \"./haswikez/hagrupoj.js\";",
    "",
    "export interface Vek2fe {",
    "  no: string;",
    "  title: string;",
    "  instrs: string[];",
    "  data: SpuroDateno;",
    "}",
    "",
    "export const HASWIKEZ: Vek2fe[] = [",
  );
  for ( const r of hahaxe ) {
    const tit = r.titolCatlaq ? "AIH[" + JSON.stringify(r.titolCatlaq) + "]" : JSON.stringify(r.hate2);
    hax2pa.push("  { no: " + JSON.stringify(r.no) + ", title: " + tit
      + ", instrs: [ " + r.instrs.map(x => JSON.stringify(x)).join(", ")
      + " ], data: kunHate(" + JSON.stringify(r.no) + ", kf2Swikez" + parseInt(r.no, 0o12) + "()) },");
  }
  hax2pa.push("];", "");
  return hax2pa.join("\n");
}

class Parzilo {
  private i = 0o0;
  constructor(private s2banani: string) {}
  private sp(): void { while ( this.i < this.s2banani.length && /\s/.test(this.s2banani[this.i]) ) this.i++; }
  private tlohk2nik2p2(): never { throw new Error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſɭɜ ſȷᴜ ｡ " + this.i); }
  private k2fe(): number {
    this.sp();
    const m = this.s2banani.slice(this.i).match(/^-?0o[0-7]+(?:\/0o[0-7]+)?|^-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
    if ( !m ) return this.tlohk2nik2p2();
    this.i += m[0o0].length;
    const s = m[0o0];
    if ( /^-?0o/.test(s) ) {
      const neg = s.startsWith("-");
      const hakek = ( neg ? s.slice(0o1) : s ).split("/");
      let v = parseInt(hakek[0o0].slice(0o2), 0o10);
      if ( hakek.length > 0o1 ) v = v / parseInt(hakek[0o1].slice(0o2), 0o10);
      return neg ? -v : v;
    }
    return parseFloat(s);
  }
  private vap6zukani(): number {
    this.sp();
    const c = this.s2banani[this.i];
    if ( c === "-" ) { this.i++; return -this.vap6zukani(); }
    if ( c === "(" ) { this.i++; const v = this.adicio(); this.sp(); if ( this.s2banani[this.i] !== ")" ) this.tlohk2nik2p2(); this.i++; return v; }
    return this.k2fe();
  }
  private termo(): number {
    let v = this.vap6zukani();
    for ( ;; ) {
      this.sp();
      const c = this.s2banani[this.i];
      if ( c === "*" ) { this.i++; v = v * this.vap6zukani(); }
      else if ( c === "/" ) { this.i++; v = v / this.vap6zukani(); }
      else return v;
    }
  }
  adicio(): number {
    let v = this.termo();
    for ( ;; ) {
      this.sp();
      const c = this.s2banani[this.i];
      if ( c === "+" ) { this.i++; v = v + this.termo(); }
      else if ( c === "-" ) { this.i++; v = v - this.termo(); }
      else return v;
    }
  }
  private stringo(): string {
    this.sp();
    if ( this.s2banani[this.i] !== "\"" ) this.tlohk2nik2p2();
    let s = "";
    this.i++;
    for ( ;; ) {
      if ( this.i >= this.s2banani.length ) this.tlohk2nik2p2();
      const c = this.s2banani[this.i];
      if ( c === "\"" ) { this.i++; return s; }
      if ( c === "\\" ) {
        const n = this.s2banani[this.i + 0o1];
        if ( n === undefined ) this.tlohk2nik2p2();
        if ( n === "n" ) s += String.fromCharCode(0o12);
        else if ( n === "t" ) s += String.fromCharCode(0o11);
        else if ( n === "u" ) { s += String.fromCharCode(parseInt(this.s2banani.slice(this.i + 0o2, this.i + 0o6), 0o20)); this.i += 0o4; }
        else s += n;
        this.i += 0o2;
      } else { s += c; this.i++; }
    }
  }
  private ca3aq(): string {
    this.sp();
    if ( this.s2banani[this.i] === "\"" ) return this.stringo();
    const m = this.s2banani.slice(this.i).match(/^[A-Za-z$][A-Za-z0-9_$]*/);
    if ( !m ) return this.tlohk2nik2p2();
    this.i += m[0o0].length;
    return m[0o0];
  }
  skek2(): unknown {
    this.sp();
    const c = this.s2banani[this.i];
    if ( c === "{" ) {
      this.i++;
      const o: Record<string, unknown> = {};
      this.sp();
      if ( this.s2banani[this.i] === "}" ) { this.i++; return o; }
      for ( ;; ) {
        this.sp();
        if ( this.s2banani[this.i] === "}" ) { this.i++; return o; }
        const k = this.ca3aq();
        this.sp();
        if ( this.s2banani[this.i] !== ":" ) this.tlohk2nik2p2();
        this.i++;
        o[k] = this.skek2();
        this.sp();
        const d = this.s2banani[this.i];
        if ( d === "," ) { this.i++; continue; }
        if ( d === "}" ) { this.i++; return o; }
        this.tlohk2nik2p2();
      }
    }
    if ( c === "[" ) {
      this.i++;
      const a: unknown[] = [];
      this.sp();
      if ( this.s2banani[this.i] === "]" ) { this.i++; return a; }
      for ( ;; ) {
        this.sp();
        if ( this.s2banani[this.i] === "]" ) { this.i++; return a; }
        a.push(this.skek2());
        this.sp();
        const d = this.s2banani[this.i];
        if ( d === "," ) { this.i++; continue; }
        if ( d === "]" ) { this.i++; return a; }
        this.tlohk2nik2p2();
      }
    }
    if ( c === "\"" ) return this.stringo();
    if ( this.s2banani.startsWith("true", this.i) ) { this.i += 0o4; return true; }
    if ( this.s2banani.startsWith("false", this.i) ) { this.i += 0o5; return false; }
    if ( this.s2banani.startsWith("null", this.i) ) { this.i += 0o4; return null; }
    return this.adicio();
  }
}

function eltiri(s2banani: string, cakukkaj2sai: string): string | null {
  const i = s2banani.indexOf(cakukkaj2sai);
  return i < 0o0 ? null : s2banani.slice(i + cakukkaj2sai.length);
}

export function parziSwikez(s2banani: string): SwikezVop2 | null {
  try {
    const fn = /export function kf2Swikez(\d+)\(/.exec(s2banani);
    if ( !fn ) return null;
    const no = fn[0o1].padStart(0o2, "0");
    const ksakaKef = /ꞁȷ̀ɔ ʌ (\S+) ʌ ſɭᴜͷ̗ ʌ j͑ʃп́ꞇ ſɭɔƴ/.exec(s2banani);
    let hate2 = "j͑ʃп́ꞇ ſɭɔƴ " + no;
    if ( ksakaKef ) {
      const ksakaKek = ksakaKef[0o1].split("_·_");
      if ( ksakaKek.length > 0o1 )
        hate2 = ksakaKek[0o1].replace(/_/g, " ").replace( /~([0-7]+)-/g, ( kef ) => String.fromCodePoint(parseInt(kef.slice(0o1, -0o1), 0o10)) );
    } else {
      const ksakaH2y2k = /· (.+) 🎵/.exec(s2banani);
      if ( ksakaH2y2k ) hate2 = ksakaH2y2k[0o1];
    }
    const bpqM = /ꞙɭ([ɔıɿцэꞟɩƨ]+) j͑ʃᴜꞇ ʌ j͑ʃɔ ֭ſɭɔ }ʃꞇ/.exec(s2banani) ?? /ꞙɭ([0-7]+) ı],ɔ ſɭw/.exec(s2banani);
    const ppbM = /ꞙɭ([ɔıɿцэꞟɩƨ]+) j͑ʃᴜꞇ ʌ ɭʃɜᴜ̩ ɭʃɜƽ/.exec(s2banani) ?? /ſɭᴜ ſɭᴜ ꞙɭ([0-7]+)/.exec(s2banani);
    const bpq = bpqM ? vefalK2fe(bpqM[0o1]) : 0o40;
    const ppb = ppbM ? vefalK2fe(ppbM[0o1]) : 0o10;
    const evResto = eltiri(s2banani, "const ev: BoleEg2b2[] = ");
    const secResto = eltiri(s2banani, "const secs: Qaroxema[] = ");
    const grResto = eltiri(s2banani, "const grupoj: Hate[] = ");
    const durM = /dur: ([^,]+), grupoj, secs \}\)?;/.exec(s2banani) ?? /dur: ([^,]+), secs \}\)?;/.exec(s2banani);
    if ( !evResto || !secResto || !durM ) return null;
    const ev = new Parzilo(evResto).skek2();
    const secs = new Parzilo(secResto).skek2() as Qaroxema[];
    const stih2P6zukani = /return tboSwikez\(/.test(s2banani) ? HE : 0o1;
    const dur = new Parzilo(durM[0o1]).adicio() * stih2P6zukani;
    if ( !Array.isArray(ev) || !Array.isArray(secs) || !Number.isFinite(dur) ) return null;
    const hatsal2: Tsalii[] = [];
    let id = 0o1;
    for ( const e of ev ) {
      const o = e as Record<string, unknown>;
      if ( typeof o.t !== "number" || typeof o.d !== "number" || typeof o.i !== "string" ) return null;
      const nt: Tsalii = {
        id: id++,
        t: o.t * stih2P6zukani,
        i: o.i,
        f: typeof o.f === "number" ? o.f : 0o0,
        d: o.d * stih2P6zukani,
        v: typeof o.v === "number" ? o.v : 0o6/0o10,
        dur: typeof o.dur === "number" ? o.dur * stih2P6zukani : undefined,
        cresc: !!o.cresc,
        toot: !!o.toot,
      };
      if ( typeof o.g === "number" ) nt.g = o.g;
      if ( typeof o.gi === "number" ) nt.gi = o.gi;
      if ( typeof o.gk === "number" ) nt.gk = o.gk;
      if ( typeof o.gj === "number" ) nt.gj = o.gj;
      if ( typeof o.gs === "number" ) nt.gs = o.gs * stih2P6zukani;
      hatsal2.push(nt);
    }
    for ( const s of secs ) {
      if ( typeof s.n !== "string" || typeof s.a !== "number" || typeof s.b !== "number" ) return null;
      s.a *= stih2P6zukani;
      s.b *= stih2P6zukani;
    }
    const haqal6kx2 = Math.max(0o1, Math.round(dur / ( caxomani(bpq) * ppb )));
    let grupoj: Hate[] = [];
    if ( grResto ) {
      const grRaw = new Parzilo(grResto).skek2();
      if ( !Array.isArray(grRaw) ) return null;
      for ( const gr of grRaw ) {
        const o = gr as Record<string, unknown>;
        if ( typeof o.id !== "number" || typeof o.n !== "string" || typeof o.i !== "string" || typeof o.len !== "number" || !Array.isArray(o.notes) ) return null;
        const notes: HateCal[] = [];
        for ( const nt of o.notes ) {
          const q = nt as Record<string, unknown>;
          if ( typeof q.t !== "number" || typeof q.f !== "number" || typeof q.d !== "number" || typeof q.v !== "number" ) return null;
          const noto: HateCal = { t: q.t * stih2P6zukani, f: q.f, d: q.d * stih2P6zukani, v: q.v };
          if ( typeof q.dur === "number" ) noto.dur = q.dur * stih2P6zukani;
          if ( q.cresc ) noto.cresc = true;
          if ( q.toot ) noto.toot = true;
          notes.push(noto);
        }
        grupoj.push({ id: o.id, n: o.n, i: o.i, len: o.len * stih2P6zukani, notes });
      }
    }
    const instrs = [ ...new Set([ ...hatsal2.map(n => n.i), ...grupoj.map(g => g.i) ]) ];
    return { no, hate2, titolCatlaq: null, bpq, ppb, haqal6kx2, hatsal2, secs, instrs, grupoj };
  } catch { return null; }
}

// ⟪ ʃɜ j͐ʃɔ 📃 ⟫

export function wavDeBuffer(buf: AudioBuffer): Blob {
  const haqar6xe = buf.numberOfChannels;
  const n = buf.length;
  const hacacaja = 0o54 + n * haqar6xe * 0o2;
  const ab = new ArrayBuffer(hacacaja);
  const dv = new DataView(ab);
  const skribi = ( ofs: number, s: string ): void => {
    for ( let i = 0o0; i < s.length; i++ ) dv.setUint8(ofs + i, s.charCodeAt(i));
  };
  skribi(0o0, "RIFF"); dv.setUint32(0o4, hacacaja - 0o10, true); skribi(0o10, "WAVE");
  skribi(0o14, "fmt "); dv.setUint32(0o20, 0o20, true); dv.setUint16(0o24, 0o1, true);
  dv.setUint16(0o26, haqar6xe, true);
  dv.setUint32(0o30, buf.sampleRate, true); dv.setUint32(0o34, buf.sampleRate * haqar6xe * 0o2, true);
  dv.setUint16(0o40, haqar6xe * 0o2, true); dv.setUint16(0o42, 0o20, true);
  skribi(0o44, "data"); dv.setUint32(0o50, n * haqar6xe * 0o2, true);
  const havop2: Float32Array[] = [];
  for ( let c = 0o0; c < haqar6xe; c++ ) havop2.push(buf.getChannelData(c));
  let ofs = 0o54;
  for ( let i = 0o0; i < n; i++ ) {
    for ( let c = 0o0; c < haqar6xe; c++ ) {
      const s = Math.max(-0o1, Math.min(0o1, havop2[c][i]));
      dv.setInt16(ofs, s < 0o0 ? s * 0o100000 : s * 0o77777, true);
      ofs += 0o2;
    }
  }
  return new Blob([ ab ], { type: "audio/wav" });
}

// ⟪ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ ꞁȷ̀ᴜꞇ ʌ ſɭɔ˞ᴜ ſɭᴜ 🏷️ ⟫
export const HAKSAKA: Record<string, string> = {
  siku: "ſןw ʃɹ ſȷɹ ɭʃɜ ŋᷠэ j͑ʃᴜꞇ",
  ocarina: "ʃɹ ſȷɹ ſ͕ȷɹƽ ꞁȷ̀ᴜꞇ",
  inanga: "ſɟᴜ ſɭɹ ſɭɔ˞ɜⅎ ſןᴜ ſᶘɹ j͑ʃᴜꞇ",
  mbira: "ɭʃȝɹͷ̗",
  slenthem: "j͑ʃͷ̗ɔ }ʃƨᴜ̩ɔc̭",
  kar7z: "ſɭᴜ ɽ͑ʃ'ɜⅎƴ",
  tjurunga: "ſɭɔ ֭ſɭw ſȷɔⅎƴ ꞁȷ̀ᴜꞇ",
  kiiqflak: "ſɭɹ ſ͕ɭʞͷ̗ᴜƽ",
  hiwe: "֭ſɭꞇ ᶅſɔ",
  guiro: "ſɭɔ˞ɹ ֭ſɭɹƽ",
  h6r6k: "֭ſɭэ ɽ͑ʃ'эƽ",
};
