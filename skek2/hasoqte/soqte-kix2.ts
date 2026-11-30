// ≺⧼ j͑ʃɜ ſ͕ɭƨɔ ʌ ſɭꞇ ı],ɹ 👕 ⧽≻

import * as THREE from "three";
import { vepaqS2qena } from "../pudal/hamaz.js";
import { kf2KixKadro, kf2KixQena } from "./kix2.js";
import type { Soqte } from "./hasoqte.js";

export function kf2SoqteKix2( o: Soqte ): HTMLCanvasElement {
  const qena = kf2KixQena();
  const s2qena = vepaqS2qena(o, "c2na1aq", 0o1);
  for ( const soqKakamaha of s2qena.soqHakek ) soqKakamaha.visible = false;
  qena.add(s2qena.hate);
  s2qena.hate.updateMatrixWorld(true);

  const h6kuni = new THREE.Box3();
  for ( const vesto of s2qena.hasoqte ) h6kuni.expandByObject(vesto);
  return kf2KixKadro(qena, h6kuni);
}
