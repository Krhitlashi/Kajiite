// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃᴜ ſɭᶗ‹ɜ ʌ ı],ᴜ ſ̀ȷɔ 📃 ⧽≻

import * as THREE from "three";
import { kf2Sakxo } from "../../p6kpu/caq2q.js";
import { vegetajxaRuva } from "../../../kanta/mut6q-havop2/3ohk2ni52sai.js";

export function kf2S2sabo(sakxoCasacakai: () => number, fkabeTafkaq: number, tafkaq: number): THREE.Quaternion {
  const xaqadiS2sabo = new THREE.Quaternion().setFromEuler(new THREE.Euler(0o0, tafkaq, 0o0));
  const c2w2q = sakxoCasacakai() * Math.PI * 0o2;
  const kxaS2sabo = ( sakxoCasacakai() - 0o4/0o10 ) * fkabeTafkaq;
  const s2sabo = new THREE.Quaternion().setFromAxisAngle(
    new THREE.Vector3(Math.sin(c2w2q), 0o0, Math.cos(c2w2q)), kxaS2sabo);
  return s2sabo.multiply(xaqadiS2sabo);
}

export function kf2HafeRaqa(kozuni: THREE.Vector3, tafkaqS2sabo: THREE.Quaternion): ( hafe: THREE.Vector3 ) => THREE.Vector3 {
  return ( hafe ) => kozuni.clone().add(hafe.clone().applyQuaternion(tafkaqS2sabo));
}

export function kf2SakxoWeh2(sakxoCasacakai: () => number, weh2: THREE.Color, weh2Cax2lo: number[]): THREE.Color {
  weh2.setHex(weh2Cax2lo[( sakxoCasacakai() * weh2Cax2lo.length ) | 0o0]);
  weh2.offsetHSL(0o0, 0o0, ( sakxoCasacakai() - 0o4/0o10 ) * 0o1/0o10);
  return weh2;
}

export const XA3ETK2NI = 0x682878F5;

export const kf2Xa3eSakxo = (tk2ni: number): ( () => number ) =>
  kf2Sakxo(vegetajxaRuva(tk2ni), XA3ETK2NI);
