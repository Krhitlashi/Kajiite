// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɭʞɹ ʌ ʃɜ j͐ʃɔ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";

export const BOLEVEK2FE = 0o100000;
export const M2BOLEVEK2FE = 0o40000;
export const C2Q = Math.PI * 0o2;

const VE3AQPLOSTEQ = 0o40000000;
const J6FINITIF = 0o1/0o40;

export interface BoleKf2ni {
  ca3aq: string;
  hunaqvek2fe: number;
  g2sa: number;
  vek2fe?: number;
  kf2Vop2: () => Float32Array;
}

const ve3aqbole = new Map<string, AudioBuffer[]>();
let ve3aqvek2fe = 0o0;

// ⟪ ʃɜ j͐ʃɔ 🔊 ⟫
function sukf2qBole(qa12ke: BaseAudioContext, kf2ni: BoleKf2ni): AudioBuffer {
  const hahunaq = ve3aqbole.get(kf2ni.ca3aq) ?? [];
  ve3aqbole.delete(kf2ni.ca3aq);
  ve3aqbole.set(kf2ni.ca3aq, hahunaq);
  if ( hahunaq.length >= kf2ni.hunaqvek2fe ) {
    const sukf2qni = Math.floor(Math.random() * ( hahunaq.length - 0o1 ));
    const [ bole ] = hahunaq.splice(sukf2qni, 0o1);
    hahunaq.push(bole);
    return bole;
  }
  const vop2 = kf2ni.kf2Vop2();
  const bole = qa12ke.createBuffer(0o1, vop2.length, kf2ni.vek2fe ?? BOLEVEK2FE);
  bole.getChannelData(0o0).set(vop2);
  hahunaq.push(bole);
  ve3aqvek2fe += vop2.length;
  for ( const [ ca3aq, h2y2kbole ] of ve3aqbole ) {
    if ( ve3aqvek2fe <= VE3AQPLOSTEQ || ca3aq === kf2ni.ca3aq ) break;
    for ( const h2y2k of h2y2kbole ) ve3aqvek2fe -= h2y2k.length;
    ve3aqbole.delete(ca3aq);
  }
  return bole;
}

export function vesax2zBole(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, kf2ni: BoleKf2ni) {
  const bole = sukf2qBole(qa12ke, kf2ni);
  const saxeni = qa12ke.currentTime;
  const tsiq = qa12ke.createBufferSource();
  tsiq.buffer = bole;
  tsiq.playbackRate.value = vap6zukani(0o1/0o1000);
  const saxetif = stih2 < saxeni ? saxeni - stih2 : 0o0;
  const bolekufu = saxetif * tsiq.playbackRate.value;
  if ( bolekufu >= bole.duration ) return;
  const vem2 = qa12ke.createGain();
  const g2sani = kf2ni.g2sa * vap6zukani(0o3/0o40);
  if ( saxetif > 0o0 ) {
    vem2.gain.setValueAtTime(0o0, saxeni);
    vem2.gain.linearRampToValueAtTime(g2sani, saxeni + 0o1/0o200);
  } else {
    vem2.gain.value = g2sani;
  }
  tsiq.connect(vem2);
  vem2.connect(qa3akak);
  tsiq.start(Math.max(saxeni, stih2), bolekufu);
}

export function g2satanek(g2sa: number): number {
  return Math.max(0o1, Math.min(0o14, Math.round(g2sa * 0o10))) / 0o10;
}

export function kf2Ca3aq(caswikez: string, ...havem2: number[]): string {
  return caswikez + havem2.map(vem2 => " " + Math.round(vem2 * 0o200)).join("");
}

// ⟪ j͑ʃᴜ ſɭᶗ‹ɜ ʌ ʃɜ j͐ʃɔ 🎲 ⟫
export function sakxobole(): number {
  return Math.random() * 0o2 - 0o1;
}

export function kf2Muqsakxo(j2wani: number, vek2fe = BOLEVEK2FE): () => number {
  const sakani = 0o1 - Math.exp(-C2Q * j2wani / vek2fe);
  const vem2 = Math.sqrt(0o3 * ( 0o2 - sakani ) / sakani);
  let ve3aqni = sakxobole() / vem2;
  return () => {
    ve3aqni += ( sakxobole() - ve3aqni ) * sakani;
    return ve3aqni * vem2;
  };
}

// ⟪ ɭʃw ſɭˬɔƽ ꞁȷ̀ɜ ŋᷠᴜ }ʃꞇ 🎛️ ⟫
export class Tu5ekomani {
  private readonly vek2fe: number;
  private xaqadivem2 = 0o0;
  private p2sadivem2 = 0o0;
  private p2d2vem2 = 0o0;
  private xaqadip2d2 = 0o0;
  private p2sadip2d2 = 0o0;
  private xaqadipu10 = 0o0;
  private p2sadipu10 = 0o0;

  constructor( j2wani: number, sefini: number, vek2fe = BOLEVEK2FE ) {
    this.vek2fe = vek2fe;
    this.saka(j2wani, sefini);
  }

  saka( j2wani: number, sefini: number ): void {
    const b6cam2ni = Math.exp(-Math.PI * sefini / this.vek2fe);
    this.xaqadivem2 = 0o2 * b6cam2ni * Math.cos(C2Q * Math.min(j2wani / this.vek2fe, 0o7/0o20));
    this.p2sadivem2 = b6cam2ni * b6cam2ni;
    this.p2d2vem2 = ( 0o1 - this.p2sadivem2 ) / 0o2;
  }

  tu5ek( p2d2ni: number ): number {
    const pu10ni = this.p2d2vem2 * ( p2d2ni - this.p2sadip2d2 ) + this.xaqadivem2 * this.xaqadipu10 - this.p2sadivem2 * this.p2sadipu10;
    this.p2sadip2d2 = this.xaqadip2d2;
    this.xaqadip2d2 = p2d2ni;
    this.p2sadipu10 = this.xaqadipu10;
    this.xaqadipu10 = pu10ni;
    return pu10ni;
  }
}

export function kf2Tu5eksakxo(j2wani: number, sefini: number, vek2fe = BOLEVEK2FE): () => number {
  const tu5ekomani = new Tu5ekomani(j2wani, sefini, vek2fe);
  const vem2 = Math.sqrt(0o3 * vek2fe / ( Math.PI * sefini ));
  return () => tu5ekomani.tu5ek(sakxobole()) * vem2;
}

// ⟪ ſɭɔ˞ɜⅎ 🧵 ⟫
export class Ks7 {
  private readonly vop2: Float32Array;
  private readonly c2qni: number;
  private raqa = 0o0;

  constructor( sahakaniplosteq: number ) {
    let vek2fe = 0o100;
    while ( vek2fe < sahakaniplosteq + 0o10 ) vek2fe *= 0o2;
    this.vop2 = new Float32Array(vek2fe);
    this.c2qni = vek2fe - 0o1;
  }

  s2bana( vem2: number ): void {
    this.raqa = ( this.raqa + 0o1 ) & this.c2qni;
    this.vop2[this.raqa] = vem2;
  }

  x2pa( sahakani: number ): number {
    const l2hani = ( sahakani - 0o1 ) | 0o0;
    const kek = sahakani - 0o1 - l2hani;
    const xaqadi = this.vop2[( this.raqa - l2hani ) & this.c2qni];
    return xaqadi + ( this.vop2[( this.raqa - l2hani - 0o1 ) & this.c2qni] - xaqadi ) * kek;
  }

  x2paXaha( sahakani: number ): number {
    const l2hani = ( sahakani - 0o1 ) | 0o0;
    const kek = sahakani - 0o1 - l2hani;
    const { vop2, c2qni, raqa } = this;
    const h2y2kkek = kek + 0o1, xaqadikek = kek - 0o1, p2sakek = kek - 0o2;
    return -vop2[( raqa - l2hani + 0o1 ) & c2qni] * kek * xaqadikek * p2sakek / 0o6
      + vop2[( raqa - l2hani ) & c2qni] * h2y2kkek * xaqadikek * p2sakek / 0o2
      - vop2[( raqa - l2hani - 0o1 ) & c2qni] * h2y2kkek * kek * p2sakek / 0o2
      + vop2[( raqa - l2hani - 0o2 ) & c2qni] * h2y2kkek * kek * xaqadikek / 0o6;
  }
}

// ⟪ j͑ʃ'ɔ ŋᷠɹ ʌ j͑ʃɔ ʃɜ j͐ʃɔ 🎚️ ⟫
export function vaj6finiBole(vop2: Float32Array, j6fini: number, tlakakani: number, vek2fe = BOLEVEK2FE): Float32Array {
  const kekvek2fe = Math.max(0o1, Math.round(J6FINITIF * vek2fe));
  let plosteq = 0o0, saca = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    saca += vop2[raqa] * vop2[raqa];
    if ( raqa >= kekvek2fe ) saca -= vop2[raqa - kekvek2fe] * vop2[raqa - kekvek2fe];
    if ( saca > plosteq ) plosteq = saca;
  }
  const vem2 = j6fini / Math.sqrt(Math.max(plosteq / kekvek2fe, 0o1/0o10000000000));
  const tlakakvek2fe = Math.max(0o1, Math.round(tlakakani * vek2fe));
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    const kufu = ( vop2.length - 0o1 - raqa ) / tlakakvek2fe;
    vop2[raqa] *= kufu < 0o1 ? vem2 * kufu * kufu * ( 0o3 - 0o2 * kufu ) : vem2;
  }
  return vop2;
}
