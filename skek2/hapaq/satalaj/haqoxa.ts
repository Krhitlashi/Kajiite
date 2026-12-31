// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ſ͕ɭɜ ı],ᴜ 📃 ⧽≻

import * as THREE from "three";
import { kf2F2kQan2k } from "../../p6kpu/haqoxa.js";

export const MURAKLINO = 0o24;

export const KEVPAL6 = 0o233, KEVTERUPAL6 = KEVPAL6 * 0o45/0o100, KEVL6DA = 0o220;

export const SANKTEJABAZPA12KROMO = 0o120;
export const SANKTEJABAZPA12L6DA = 0o10;

export function rondigitaTrah6poQoxa(k6liqSefini: number, tw: number, h: number, rb: number, rt: number): THREE.Shape {
  const s = new THREE.Shape(), sl = ( k6liqSefini / 0o2 - tw / 0o2 ) / h;
  s.moveTo(-k6liqSefini / 0o2 + rb, 0o0); s.lineTo(k6liqSefini / 0o2 - rb, 0o0);
  s.quadraticCurveTo(k6liqSefini / 0o2, 0o0, k6liqSefini / 0o2 - sl * rt, rt);
  s.lineTo(tw / 0o2 + sl * rt, h - rt); s.quadraticCurveTo(tw / 0o2, h, tw / 0o2 - rt, h);
  s.lineTo(-tw / 0o2 + rt, h); s.quadraticCurveTo(-tw / 0o2, h, -tw / 0o2 - sl * rt, h - rt);
  s.lineTo(-k6liqSefini / 0o2 + sl * rb, rb); s.quadraticCurveTo(-k6liqSefini / 0o2, 0o0, -k6liqSefini / 0o2 + rb, 0o0);
  return s;
}

export function kf2S2saboTavolon(hwB: number, hdB: number, hwT: number, hdT: number,
  l6da: number, kovraP6zuk: readonly [ number, number ] = [ 0o0, 0o0 ]): THREE.BufferGeometry {
  const rB = Math.max(0o4, Math.hypot(hwB, hdB));
  const rT = Math.max(0o4, Math.hypot(hwT, hdT));
  const g = new THREE.CylinderGeometry(rT, rB, l6da, 0o4, 0o1);
  g.rotateY(Math.PI / 0o4);
  return kf2F2kQan2k(g, rB, rT, false, kovraP6zuk);
}

export function kf2SexieanQoxan(w: number, h: number, r1: number, r2: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 0o2;
  s.moveTo(-hw, 0o0);
  s.lineTo(hw, 0o0);
  s.lineTo(hw, h - r2);
  s.absarc(hw - r2, h - r2, r2, 0o0, Math.PI / 0o2, false);
  s.lineTo(-hw + r1, h);
  s.absarc(-hw + r1, h - r1, r1, Math.PI / 0o2, Math.PI, false);
  s.closePath();
  return s;
}

export interface P6scaN2k { jufu: number; kaq: number; jufuXiix2q: number; kaqXiix2q: number; }

export function kf2Hap2somani( ka5ik: number, cibe = 0o4 ): P6scaN2k[] {
  const CIBEVEK2FE = 0o4;
  const cibeSost2 = ka5ik - cibe * Math.SQRT2;
  const han2k: P6scaN2k[] = [];
  for ( let kobe = -0o2; kobe <= 0o2; kobe++ ) for ( let kek = 0o0; kek <= CIBEVEK2FE; kek++ ) {
    if ( ( kobe === -0o2 && kek < CIBEVEK2FE / 0o2 ) || ( kobe === 0o2 && kek > CIBEVEK2FE / 0o2 ) ) continue;
    const kobeTafkaq = kobe * Math.PI / 0o2;
    const tafkaq = kobeTafkaq + ( kek / CIBEVEK2FE - 0o1/0o2 ) * Math.PI / 0o2;
    const jufuXiix2q = Math.cos(tafkaq), kaqXiix2q = Math.sin(tafkaq);
    han2k.push({ jufu: cibeSost2 * Math.cos(kobeTafkaq) + cibe * jufuXiix2q, kaq: cibeSost2 * Math.sin(kobeTafkaq) + cibe * kaqXiix2q,
      jufuXiix2q, kaqXiix2q });
  }
  return han2k;
}
