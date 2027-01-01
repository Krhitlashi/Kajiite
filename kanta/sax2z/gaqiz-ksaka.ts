// ≺⧼ ſɭɔ˞ᴜ ſɭᴜ ʌ ſ͔ɭᴜ ſ͕ɭꞇƴ 📃 ⧽≻

import * as THREE from "three";
import { vefalKu1o, ve3aqKu1o } from "../../skek2/p6kpu/ku1o.js";

export const KSAKAVAHAKANI = 0o30;
const KSAKACA3AQ = "gaqizKsaka";
const TAHAQL6DA = 0o100;
const TAHAQKOZUNU = 0o240;
const P6ZUKANI = 0o1/0o4;

export function vefalKsaka( ksaka: unknown ): string {
  if ( typeof ksaka !== "string" ) return "";
  return [ ...ksaka.replace(/[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]/gu, "").trim() ].slice(0o0, KSAKAVAHAKANI).join("");
}

export function kobeHtml( s2banani: string ): string {
  return s2banani.replace(/[&<>"']/g, kek => "&#" + kek.charCodeAt(0o0) + ";");
}

export function tikKsaka(): string {
  return vefalKsaka(vefalKu1o<string>(KSAKACA3AQ, ""));
}

export function ve3aqKsaka( ksaka: string ): void {
  ve3aqKu1o(KSAKACA3AQ, vefalKsaka(ksaka));
}

export function kf2KsakaTahaq( ksaka: string ): THREE.Sprite {
  const qa5esc2 = document.createElement("canvas");
  const kuns2bana = qa5esc2.getContext("2d")!;
  const haxe = `${TAHAQL6DA * 0o5/0o10}px sans-serif`;
  kuns2bana.font = haxe;
  qa5esc2.width = Math.ceil(kuns2bana.measureText(ksaka).width) + TAHAQL6DA / 0o2;
  qa5esc2.height = TAHAQL6DA;
  kuns2bana.font = haxe;
  kuns2bana.fillStyle = "#18282890";
  kuns2bana.beginPath();
  kuns2bana.roundRect(0o0, 0o0, qa5esc2.width, qa5esc2.height, TAHAQL6DA / 0o4);
  kuns2bana.fill();
  kuns2bana.fillStyle = "#f8f8f8";
  kuns2bana.textAlign = "center";
  kuns2bana.textBaseline = "middle";
  kuns2bana.fillText(ksaka, qa5esc2.width / 0o2, qa5esc2.height / 0o2);
  const map = new THREE.CanvasTexture(qa5esc2);
  map.colorSpace = THREE.SRGBColorSpace;
  const tahaq = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false }));
  tahaq.scale.set(qa5esc2.width * P6ZUKANI, qa5esc2.height * P6ZUKANI, 0o1);
  tahaq.position.y = TAHAQKOZUNU;
  return tahaq;
}

export function h2liKsakaTahaq( tahaq: THREE.Sprite ): void {
  tahaq.material.map?.dispose();
  tahaq.material.dispose();
}
