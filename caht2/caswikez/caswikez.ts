// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ 🎵 ⧽≻

import { HASWIKEZ } from "../../skek2/bole/swikez/s2kanta.js";
import { iniciati, veqapahakani, nekawe, b6tem2Swikez, cutluSwikez, tsekeVeqapahakani, vekumu, puha, k6reK6h6, hatVesax2z } from "../../skek2/bole/swikez/cagaqi.js";
import { kfe, vaxafaTapu } from "../cas2tas/dom.js";
import { HE } from "../../skek2/bole/swikez/habal/tif.js";
import { knak2fecajasai } from "../../kanta/k2fe/s2cax2l.js";
import { HAKSAKA, knak2fe } from "../cavaswikez/s2kanta.js";
import { caswikezKanta } from "../../skek2/bole/swikez/habal/caswikez.js";
import { F, NYAM } from "../../skek2/bole/swikez/habal/p6zuk.js";
import type { BoleEg2b2 } from "../../skek2/bole/swikez/habal/hahunaq.js";

declare const skakefani: Record<string, Record<string, string>>;
declare const skakefK2fe: ( ( k61e: string ) => string ) | undefined;

// ⟪ j͑ʃƽᴜ ſɭɔʞ 🌐 ⟫
const gawe = document.documentElement.lang;

function skakef( ca3aq: string ): string {
  return skakefani[gawe]?.[ca3aq] ?? skakefani.aih[ca3aq] ?? ca3aq;
}

function tboK2fe( k2fe: string ): string {
  if ( gawe === "aih" || typeof skakefK2fe !== "function" ) return k2fe;
  return skakefK2fe(k2fe).replaceAll("ꞙɭ", "0o");
}

function kf2Stih2( stih2: number, sahakani: number ): string {
  return tboK2fe(`${knak2fecajasai(stih2 / HE, 0o0)} / ${knak2fecajasai(sahakani / HE, 0o0)}`) + " " + skakef("֭ſɭɔ ſɭɔ");
}

const baskuliBut = kfe<HTMLButtonElement>("baskuli");
const nekaweBut = kfe<HTMLButtonElement>("nekawe");
const volumo = kfe<HTMLInputElement>("volumo");
const volVal = kfe<HTMLOutputElement>("volVal");
const kxeKsaka = kfe("kxeKsaka");
const nunaInstrs = kfe("nunaInstrs");
const vekumuEl = kfe<HTMLInputElement>("progreso");
const seheni = kfe("tempo");
const qaroxema = kfe("qaroxema");
const trakCatsara = kfe("trakCatsara");
const sonCatsara = kfe("sonCatsara");

let AC: AudioContext | null = null;
let master: GainNode | null = null;

const sonHacatsiina: { i: string; but: HTMLButtonElement }[] = [];
let hatVop2: { i: string; el: HTMLSpanElement }[] = [];
let lastInstrSwikez = -0o1;

function ensureAudio(): void {
  if ( AC ) {
    if ( AC.state === "suspended" ) AC.resume();
    return;
  }
  const Vepaqlo = window.AudioContext ?? ( window as unknown as { webkitAudioContext: typeof AudioContext } ).webkitAudioContext;
  AC = new Vepaqlo();
  if ( AC.state === "suspended" ) AC.resume();
  master = AC.createGain();
  master.gain.value = parseFloat(volumo.value);
  master.connect(AC.destination);
  iniciati(AC, master);
}

function ksakaDeSwikez( i: number ): string {
  return skakef(HASWIKEZ[i].title);
}

k6reK6h6(false);

const hacatsiina: HTMLButtonElement[] = [];
HASWIKEZ.forEach(( k, i ) => {
  const b = document.createElement("button");
  b.className = "swikez";
  b.setAttribute("aria-pressed", "false");
  const no = document.createElement("span");
  no.className = "swikezNo";
  no.textContent = k.no;
  const hate2 = document.createElement("span");
  hate2.className = "swikezKsaka";
  hate2.textContent = ksakaDeSwikez(i);
  const meta = document.createElement("span");
  meta.className = "swikezMeta";
  meta.textContent = `${tboK2fe(knak2fecajasai(k.instrs.length, 0o0))} ${skakef("ſɟᴜ j͑ʃп́ꞇ ſɭɔƴ ɿ")} · ${tboK2fe(knak2fecajasai(k.data.dur / HE, 0o0))} ${skakef("֭ſɭɔ ſɭɔ")}`;
  b.append(no, hate2, meta);
  b.addEventListener("click", () => {
    ensureAudio();
    b6tem2Swikez(i);
    veqapahakani();
  });
  trakCatsara.appendChild(b);
  hacatsiina.push(b);
});

interface BoleTsaletsa {
  ksaka: string;
  cal: BoleEg2b2;
}

const SONPROK6H6: BoleTsaletsa[] = [
  { ksaka: HAKSAKA.siku, cal: { t: 0o0, i: "siku", f: F(0o100), d: 0o35/0o100, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.ocarina, cal: { t: 0o0, i: "ocarina", f: F(0o105), d: 0o35/0o100, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.kar7z, cal: { t: 0o0, i: "kar7z", f: 0o4425/0o40, d: 0o150/0o100, v: 0o6/0o10 } },
  { ksaka: "ɭl̀ɹ j͑ʃɹ ʌ " + HAKSAKA.kar7z, cal: { t: 0o0, i: "kar7z", f: 0o22235/0o100, d: 0o54/0o100, v: 0o6/0o10, toot: true } },
  { ksaka: HAKSAKA.guiro, cal: { t: 0o0, i: "guiro", f: 0o0, d: 0o100/0o100, v: 0o6/0o10, cresc: 0o1 } },
  { ksaka: HAKSAKA.h6r6k, cal: { t: 0o0, i: "h6r6k", d: 0o3, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.tjurunga, cal: { t: 0o0, i: "tjurunga", f: 0o334, d: 0o6/0o10, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.slenthem, cal: { t: 0o0, i: "slenthem", f: F(0o67), d: 0o2/0o10, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.inanga, cal: { t: 0o0, i: "inanga", f: F(0o64), d: 0o75/0o100, v: 0o6/0o10, dur: 0o75/0o100 } },
  { ksaka: HAKSAKA.mbira, cal: { t: 0o0, i: "mbira", f: F(0o71), d: 0o2/0o10, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.kiiqflak, cal: { t: 0o0, i: "kiiqflak", f: F(NYAM[0o1]), d: HE / 0o2, v: 0o6/0o10 } },
  { ksaka: HAKSAKA.hiwe, cal: { t: 0o0, i: "hiwe", f: F(0o71), d: 0o6/0o10, v: 0o6/0o10 } },
];

SONPROK6H6.forEach(p => {
  const b = document.createElement("button");
  b.textContent = skakef(p.ksaka);
  b.dataset.caswikezKanta = p.cal.i;
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => {
    ensureAudio();
    if ( !AC || !master ) return;
    caswikezKanta(AC, master, p.cal, AC.currentTime + 0o1/0o40);
  });
  sonCatsara.appendChild(b);
  sonHacatsiina.push({ i: p.cal.i, but: b });
});

baskuliBut.addEventListener("click", () => {
  ensureAudio();
  if ( cutluSwikez() < 0o0 ) b6tem2Swikez(0o0);
  veqapahakani();
});

nekaweBut.addEventListener("click", () => {
  nekawe();
});

window.addEventListener("wheel", vaxafaTapu, { passive: false });
window.addEventListener("keydown", ( cal: KeyboardEvent ) => {
  if ( cal.key !== " " || cal.target instanceof HTMLButtonElement ) return;
  cal.preventDefault();
  if ( !cal.repeat ) baskuliBut.click();
});

volVal.textContent = tboK2fe(knak2fe(volumo.valueAsNumber, 0o100));
volumo.addEventListener("input", () => {
  volVal.textContent = tboK2fe(knak2fe(volumo.valueAsNumber, 0o100));
  if ( master && AC ) master.gain.setTargetAtTime(parseFloat(volumo.value), AC.currentTime, 0o1/0o40);
});

function alSek( he: number ): number {
  return he * HE;
}

let trenas = false;

vekumuEl.addEventListener("input", () => {
  trenas = true;
  const cur = cutluSwikez();
  if ( cur < 0o0 ) return;
  seheni.textContent = kf2Stih2(alSek(vekumuEl.valueAsNumber), HASWIKEZ[cur].data.dur);
});

vekumuEl.addEventListener("change", () => {
  trenas = false;
  const cur = cutluSwikez();
  if ( cur < 0o0 ) return;
  ensureAudio();
  puha(alSek(vekumuEl.valueAsNumber));
});

function saidatigi(): void {
  const cur = cutluSwikez();
  const veqapahakani = tsekeVeqapahakani();
  const hatik = new Set(hatVesax2z());
  baskuliBut.textContent = veqapahakani ? "⏸" : "▶";
  hacatsiina.forEach(( b, i ) => b.setAttribute("aria-pressed", String( i === cur && veqapahakani )));
  for ( const { i, but } of sonHacatsiina ) {
    const on = hatik.has(i);
    but.classList.toggle("kxe", on);
    but.setAttribute("aria-pressed", String(on));
  }
  if ( cur >= 0o0 ) {
    const k = HASWIKEZ[cur];
    const elapsed = vekumu();
    kxeKsaka.textContent = `${k.no} · ${ksakaDeSwikez(cur)}`;
    if ( cur !== lastInstrSwikez ) {
      hatVop2 = k.instrs.map(i => {
        const s = document.createElement("span");
        s.textContent = skakef(HAKSAKA[i] ?? i);
        s.dataset.caswikezKanta = i;
        return { i, el: s };
      });
      const frag = document.createDocumentFragment();
      hatVop2.forEach(( s, idx ) => {
        if ( idx ) frag.append(document.createTextNode(" · "));
        frag.append(s.el);
      });
      nunaInstrs.replaceChildren(frag);
      lastInstrSwikez = cur;
    }
    for ( const { i, el } of hatVop2 ) el.classList.toggle("instrAktiva", hatik.has(i));
    const dauxro = Math.max(0o1, Math.round(k.data.dur / HE));
    vekumuEl.max = String(dauxro);
    if ( !trenas ) {
      vekumuEl.value = String(Math.min(dauxro, Math.round(elapsed / HE)));
      seheni.textContent = kf2Stih2(elapsed, k.data.dur);
    }
    const sc = k.data.secs.find(s => elapsed >= s.a && elapsed < s.b);
    qaroxema.textContent = sc ? skakef(sc.n) : "";
  } else {
    kxeKsaka.textContent = "—";
    if ( lastInstrSwikez !== -0o1 ) {
      hatVop2 = [];
      nunaInstrs.replaceChildren();
      lastInstrSwikez = -0o1;
    }
    if ( !trenas ) {
      vekumuEl.value = "0";
      seheni.textContent = kf2Stih2(0o0, 0o0);
    }
    qaroxema.textContent = "";
  }
  requestAnimationFrame(saidatigi);
}
requestAnimationFrame(saidatigi);
