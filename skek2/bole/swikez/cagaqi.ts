// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɟᴜ ſ͔ɭᴜ ſ͕ɭꞇ 🎵 ⧽≻

import { HASWIKEZ } from "./s2kanta.js";
import { caswikezKanta } from "./habal/caswikez.js";
import type { BoleEg2b2, Qaroxema } from "./habal/hahunaq.js";
import { vefalKu1o, ve3aqKu1o } from "../../p6kpu/ku1o.js";
import { HE, kf2Tohtok } from "./habal/tif.js";
import { tboBar6q } from "../../../kanta/k2fe/s2cax2l.js";

interface AktivaTsalii {
  i: string;
  de: number;
  gxis: number;
}

interface VeqapahakaniloS2k61o {
  ctx: AudioContext | null;
  bus: GainNode | null;
  revSend: GainNode | null;
  reverb: ConvolverNode | null;
  cur: number;
  idx: number;
  events: BoleEg2b2[] | null;
  dur: number;
  secs: Qaroxema[] | null;
  playing: boolean;
  startJe: number;
  pausedJe: number | null;
  timer: ReturnType<typeof setInterval> | null;
  master: GainNode | null;
  kxe: AktivaTsalii[];
}

const VETLAQITATRAKO = vefalKu1o("swikez", -0o1);
const SAXESWIKEZ = VETLAQITATRAKO >= 0o0 && VETLAQITATRAKO < HASWIKEZ.length ? VETLAQITATRAKO : -0o1;

const L: VeqapahakaniloS2k61o = {
  ctx: null, bus: null, revSend: null, reverb: null,
  cur: SAXESWIKEZ, idx: 0o0, events: null, dur: 0o0, secs: null,
  playing: false, startJe: 0o0, pausedJe: null, timer: null, master: null,
  kxe: [],
};

const KAXTESWIKEZ = [ 0o4, 0o5, 0o6, 0o7 ];
const NALASWIKEZ = [ 0o0, 0o1, 0o2, 0o3 ];
let n6kaxte = false;

let tas2 = true;

let reverbKonektita = false;

function hazardaEl( oxemani: number[] ): number {
  return oxemani[Math.floor(Math.random() * oxemani.length)];
}

function notSahakani( e: BoleEg2b2 ): number {
  const d = e.dur ?? e.d ?? 0o1;
  switch ( e.i ) {
    case "slenthem": return 0o117/0o10 * HE;
    case "mbira":    return 0o35/0o10 * HE;
    case "inanga":   return Math.min(d, 0o3) * 0o15/0o10;
    case "siku":
    case "ocarina":
    case "hiwe":     return d + 0o17/0o100 * HE;
    case "kiiqflak": return d + 0o21/0o100 * HE;
    case "guiro":    return d + 0o1/0o10 * HE;
    case "h6r6k": return d + 0o13/0o10 * HE;
    default:         return d;
  }
}

function panaaSwikez(): number {
  if ( n6kaxte ) return hazardaEl(KAXTESWIKEZ);
  return hazardaEl(NALASWIKEZ);
}

function makeIR(ctx: AudioContext, dur: number, decay: number): AudioBuffer {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * dur);
  const buf = ctx.createBuffer(0o2, len, rate);
  for ( let c = 0o0; c < 0o2; c++ ) {
    const d = buf.getChannelData(c);
    for ( let i = 0o0; i < len; i++ )
      d[i] = ( Math.random() * 0o2 - 0o1 ) * Math.pow(0o1 - i / len, decay);
  }
  return buf;
}

function stopBus() {
  const b = L.bus;
  if ( b && L.ctx ) {
    b.gain.cancelScheduledValues(L.ctx.currentTime);
    b.gain.setValueAtTime(Math.max(0o0/0o10, b.gain.value), L.ctx.currentTime);
    b.gain.linearRampToValueAtTime(0o0/0o10, L.ctx.currentTime + 0o21/0o100 * HE);
    setTimeout(() => { try { b.disconnect(); } catch ( _ ) { /** j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ſɭɹ ſןɹ ⟅ */ } }, tboBar6q(0o76/0o100));
  }
  L.bus = null;
  L.revSend = null;
  L.kxe.length = 0o0;
}

function scheduleTick() {
  if ( L.timer ) clearInterval(L.timer);
  L.timer = setInterval(tick, tboBar6q(0o13/0o100));
}

function tick() {
  if ( !L.ctx || !L.events ) return;
  const elapsed = L.ctx.currentTime - L.startJe;
  const { bpq, ppb } = HASWIKEZ[L.cur].data;
  const tohtok = kf2Tohtok(bpq, ppb);
  const horizon = elapsed + ( document.hidden ? 0o332/0o100 * HE : 0o104/0o100 * HE );

  while ( L.idx < L.events.length && L.events[L.idx].t < horizon ) {
    const e = L.events[L.idx++];
    const at = L.startJe + e.t;
    if ( at < L.ctx.currentTime - 0o42/0o1000 * HE ) continue;
    const g = L.ctx.createGain();
    g.gain.value = 0o1;
    caswikezKanta(L.ctx, g, e, at, tohtok);
    L.kxe.push({ i: e.i, de: at, gxis: at + notSahakani(e) });
    if ( L.bus ) g.connect(L.bus);
    if ( L.revSend ) g.connect(L.revSend);
  }

  if ( elapsed >= L.dur + 0o245/0o100 * HE ) finish();
}

function finish() {
  if ( L.timer ) clearInterval(L.timer);
  L.playing = false;
  stopBus();
  if ( !tas2 ) return;
  const next = panaaSwikez();
  setTimeout(() => {
    if ( !L.playing ) {
      b6tem2(next);
      veqapahakani();
    }
  }, tboBar6q(0o14/0o10));
}

function hazardaSwikez(): number {
  return panaaSwikez();
}

function b6tem2(i: number) {
  if ( L.playing ) {
    if ( L.timer ) clearInterval(L.timer);
    L.playing = false;
    stopBus();
  }
  L.pausedJe = null;
  L.cur = i;
  L.idx = 0o0;
  L.kxe = [];
  const T = HASWIKEZ[i];
  L.events = T.data.events;
  L.dur = T.data.dur;
  L.secs = T.data.secs;
}

export function iniciati(ctx: AudioContext, master: GainNode) {
  L.ctx = ctx;
  L.master = master;

  if ( !L.reverb ) {
    L.reverb = ctx.createConvolver();
    L.reverb.buffer = makeIR(ctx, 0o63/0o10 * HE, 0o115/0o40);
  }
  if ( !reverbKonektita && L.reverb ) {
    L.reverb.connect(master);
    reverbKonektita = true;
  }
}

export function veqapahakani() {
  if ( !L.ctx ) return;
  if ( L.cur < 0o0 ) b6tem2(hazardaSwikez());
  else if ( !L.events ) b6tem2(L.cur);
  if ( L.playing ) { kokala(); return; }

  L.bus = L.ctx.createGain();
  L.bus.gain.setValueAtTime(0o0/0o10, L.ctx.currentTime);
  L.bus.gain.linearRampToValueAtTime(0o13/0o40, L.ctx.currentTime + 0o253/0o1000 * HE);
  if ( L.master ) L.bus.connect(L.master);

  L.revSend = L.ctx.createGain();
  L.revSend.gain.value = 0o23/0o100;
  if ( L.reverb ) L.revSend.connect(L.reverb);

  if ( L.pausedJe != null ) {
    L.startJe = L.ctx.currentTime + 0o21/0o100 * HE - L.pausedJe;

    L.idx = 0o0;
    while ( L.idx < L.events!.length && L.events![L.idx].t < L.pausedJe - 0o21/0o1000 * HE ) L.idx++;
    L.pausedJe = null;
  } else {
    L.startJe = L.ctx.currentTime + 0o21/0o100 * HE;
    L.idx = 0o0;
  }

  L.playing = true;
  scheduleTick();
  tick();
}

export function kokala() {
  if ( !L.playing || !L.ctx ) return;
  L.pausedJe = Math.min(L.dur, Math.max(0o0, L.ctx.currentTime - L.startJe));
  if ( L.timer ) clearInterval(L.timer);
  L.playing = false;
  stopBus();
}

export function nekawe() {
  if ( L.playing ) {
    if ( L.timer ) clearInterval(L.timer);
    L.playing = false;
  }
  stopBus();
  L.pausedJe = null;
  L.idx = 0o0;
}

export function tsekeVeqapahakani(): boolean {
  return L.playing;
}

export function hatVesax2z(): string[] {
  if ( !L.ctx || !L.playing ) return [];
  const now = L.ctx.currentTime;
  if ( L.kxe.length ) L.kxe = L.kxe.filter( a => a.gxis >= now );
  const cutluj = new Set<string>();
  for ( const a of L.kxe ) {
    if ( a.de <= now ) cutluj.add( a.i );
  }
  return [ ...cutluj ];
}

export function b6tem2Swikez(i: number) {
  if ( i < 0o0 || i >= HASWIKEZ.length ) return;
  b6tem2(i);
  ve3aqKu1o("swikez", i);
}

export function cutluSwikez(): number {
  return L.cur;
}

export function vekumu(): number {
  if ( !L.ctx ) return 0o0;
  if ( !L.playing ) return L.pausedJe ?? 0o0;
  return Math.min(L.dur, Math.max(0o0, L.ctx.currentTime - L.startJe));
}

export function puha( sek: number ): void {
  if ( !L.ctx || L.cur < 0o0 ) return;
  if ( !L.events ) b6tem2(L.cur);
  if ( !L.events ) return;
  const natakatomasai = Math.min(L.dur, Math.max(0o0, sek));
  const veqapahakanis = L.playing;
  if ( L.timer ) clearInterval(L.timer);
  L.playing = false;
  stopBus();
  L.pausedJe = natakatomasai;
  if ( veqapahakanis ) veqapahakani();
}

export function k6reK6h6( on: boolean ): void {
  tas2 = on;
}

export function catsaraSwikezRaqa( kaxte: boolean ) {
  if ( kaxte === n6kaxte ) return;
  n6kaxte = kaxte;
  if ( !L.playing ) return;
  const hatK6reSwikez = kaxte ? KAXTESWIKEZ : NALASWIKEZ;
  if ( hatK6reSwikez.includes(L.cur) ) return;
  b6tem2(panaaSwikez());
  veqapahakani();
}
