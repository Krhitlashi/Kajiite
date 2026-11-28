// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןw ɭ(ᴜ j͐ʃᴜ̩ ֭ſɭw }ʃᴜȝ 📃 ⧽≻

import * as THREE from "three";

export interface Paga {
  hate2: THREE.Group;
  soq: THREE.Mesh;
  nar2sa?: THREE.Object3D;
  hatahalaqaz: THREE.Object3D[];
  has2nasce: THREE.Object3D[];
  hakaca: THREE.Object3D[];
  kozunuNasce: Array<{ nasce: THREE.Object3D; c2w2q: THREE.Quaternion; cakukkaj2sai: THREE.Vector3;
                       tafanitamcesai?: THREE.Object3D; vek2fe: number }>;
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
  pudal: string;

  tohtokSeheni: number;
  tohtokL6dax6misai: number;
  tohtokXafanitapu: number;
  tap2: number;
  kozunuP6zuk: THREE.Vector3;
}

export interface PagaKanta {
  hapaga: Paga[];
  k6si: ( kanto: number ) => number;
  tsasaL6da: ( kanto: number ) => number;
  s2xuru?: { kanto: number; ksoko: number; ka5ikVem2: number; vem2: number };
}

export interface PudalCaceme {
  caceme: THREE.Group;
  tap2: THREE.Vector3;
  teru: number;
  pudal: string;
  h6kuniL6da?: number;
  h6kuniPlosteq?: number;
  seheniP6zuk?: number;
  l6dax6misaiP6zuk?: number;

  tohtokSeheni?: number;
  tohtokL6dax6misai?: number;
  tohtokXafanitapu?: number;
  tohtokPal6?: number;
}
