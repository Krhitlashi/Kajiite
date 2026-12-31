// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ֭ſɭw }ʃᴜȝ 📃 ⧽≻

import * as THREE from "three";
import type { CanaUnihaqoxa } from "../../../skek2/p6kpu/1ije.js";

export type Vet6lima = "f2m2" | "hata" | "katak" | "1afa";

export interface Vet6Haweh2Csara {
  soza: THREE.Color; sost2: THREE.Color; psaz: THREE.Color;
  sunaHaweh2: THREE.Color; maha: THREE.Color;
  hemiCana: THREE.Color; hemiKozu: THREE.Color;
  sunaHaxekuxa: THREE.Vector3;
  sunaVem2: number; hemiVem2: number; sprajtaVem2: number; t6fani: number; mahaVem2: number;
}

export interface Vet6Kcakca { h2hafaf2: Vet6Haweh2Csara; pukobestaf: Vet6Haweh2Csara; }

export interface ScenaKanta {
  k2fcakuk: THREE.WebGLRenderer;
  qena: THREE.Scene;
  catahaq: THREE.PerspectiveCamera;
  dioritaPukek: THREE.MeshStandardMaterial;
  andezitaPukek: THREE.MeshStandardMaterial;
  eniraPukek: THREE.MeshStandardMaterial;
  oraPukek: THREE.MeshStandardMaterial;
  cana: THREE.Mesh;
  canaajUnihaqoxa: CanaUnihaqoxa;
  hemiTsije: THREE.HemisphereLight;
  suna: THREE.DirectionalLight;
  sunaSprajto: THREE.Sprite;
  k2reiSupknu: ( t: number ) => void;
  k2reiVet6lima: ( v: Vet6lima ) => void;
  k2reiG2z: ( laqazi: boolean ) => void;
  tlak2Q21o: ( t: number ) => void;
  tlak2Sexaz: () => void;
  tlak2Hunanu: ( x: number, z: number ) => boolean;
  k2reiK2fcakuk: () => void;
  plosteqKanaqanidoma: number;
  hacavah2s: THREE.Object3D[];
}
