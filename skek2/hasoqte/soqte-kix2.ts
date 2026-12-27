// ≺⧼ j͑ʃɜ ſ͕ɭƨɔ ʌ ſɭꞇ ı],ɹ 👕 ⧽≻

import * as THREE from "three";
import { vepaqS2qena } from "../pudal/hamaz.js";
import { s2qenaKefoHakek } from "../pudal/hamaz/s2qena-kefo.js";
import { t2banuPukek } from "../pudal/hamaz/t2banu.js";
import { kf2KixKadro, kf2KixQena } from "./kix2.js";
import type { Soqte } from "./hasoqte.js";

export type SoqteKixHunaq = "soza" | "nascete" | "pat6";

export function kf2SoqteKix2( soqteKof: Soqte, hunaq?: SoqteKixHunaq ): HTMLCanvasElement {
  const qena = kf2KixQena();
  const s2qena = vepaqS2qena(soqteKof, "c2na1aq", 0o1);
  for ( const soqKakamaha of s2qena.soqHakek ) soqKakamaha.visible = false;
  qena.add(s2qena.hate);
  s2qena.hate.updateMatrixWorld(true);

  const h6kuni = new THREE.Box3();
  for ( const vesto of s2qena.hasoqte ) {
    const kixHakek = !hunaq || vesto.userData.soqteHunaq === hunaq;
    vesto.visible = kixHakek;
    if ( kixHakek ) h6kuni.expandByObject(vesto);
  }
  const c2w2q = hunaq === "soza" ? new THREE.Vector3(0o300, 0o200, -0o600)
    : hunaq === "pat6" ? new THREE.Vector3(0o300, 0o100, 0o600) : new THREE.Vector3(0o300, 0o200, 0o600);
  const pal6Kof = hunaq === "soza" ? 0o6/0o5 : 0o1;
  return kf2KixKadro(qena, h6kuni, c2w2q, pal6Kof);
}

export function kf2T2banuKix2( soqteKof: Soqte, weh2: number | readonly [ number, number ],
  sefiK2fe = 0o0 ): HTMLCanvasElement {
  const qena = kf2KixQena();
  const t2banu = new THREE.Mesh(s2qenaKefoHakek().t2banu, t2banuPukek(weh2, sefiK2fe));
  qena.add(t2banu);
  t2banu.updateMatrixWorld(true);
  const h6kuni = new THREE.Box3();
  h6kuni.expandByObject(t2banu);
  const c2w2q = new THREE.Vector3(0o0, 0o0, 0o400);
  return kf2KixKadro(qena, h6kuni, c2w2q, 0o11/0o10);
}
