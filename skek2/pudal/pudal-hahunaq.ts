// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןw ɭ(ᴜ j͐ʃᴜ̩ ֭ſɭw }ʃᴜȝ 📃 ⧽≻

import * as THREE from "three";
import type { Hate3ap2 } from "./3ap2-qoxa.js";
import type { Sap2kakai } from "./sap2kakai.js";

export interface Paga {
  hate2: THREE.Group;
  ha3ap2: THREE.Bone[];
  kanto: number;
  ksokoH6kuni: number;
  ksoko: number;
  s2xuruCeqe: boolean;
  vem2?: number;
  kozunuL6da: number;
  c2w2q: number;
  b6: number;
  xafanitapu: number;
  l6dax6misai: number;
  seheni: number;
  seheniKanto: number;
  seheniKsoko: number;
  k6taVem2: number;
  pudal: string;
  sap2kakai?: Sap2kakai;
  geqVem2?: number;
  geqakai?: THREE.Object3D;
  masaVem2?: number;
  p6zukaniVem2?: number;
}

export interface PagaKanta {
  hapaga: Paga[];
  k6si: ( kanto: number ) => number;
  tsasaL6da: ( kanto: number ) => number;
  s2xuru?: { kanto: number; ksoko: number; ka5ikVem2: number; vem2: number };
}

export interface PudalCaceme {
  kf2Caceme: () => Hate3ap2;
  teru: number;
  pudal: string;
  p6zukani?: number;
  h6kuniL6da?: number;
  h6kuniPlosteq?: number;
  seheniP6zuk?: number;
  l6dax6misaiP6zuk?: number;
}
