// ≺⧼ j͑ʃɜ ſ͕ɭƨɔ ʌ ſɭꞇ ı],ɹ 👕 ⧽≻

import * as THREE from "three";
import { vepaqS2qena } from "../pudal/hamaz.js";
import { s2qenaKefoHakek } from "../pudal/hamaz/s2qena-kefo.js";
import { t2banuPukek } from "../pudal/hamaz/t2banu.js";
import { kf2KixKadro, kf2KixQena } from "./kix2.js";
import { SOZAH2 } from "./hasoqte.js";
import type { Soqte } from "./hasoqte.js";

export type SoqteKixHunaq = "soza" | "c2h2" | "nascete" | "pat6" | "tal2te";

export function kf2SoqteKix2( soqteKof: Soqte, hunaq?: SoqteKixHunaq ): HTMLCanvasElement {
  const qena = kf2KixQena();
  const s2qena = vepaqS2qena(soqteKof, "c2na1aq", 0o1);
  for ( const soqKakamaha of s2qena.soqHakek ) soqKakamaha.visible = false;
  const h2 = hunaq === "soza" && soqteKof.sozaHunaq === SOZAH2, kixHunaq = h2 ? "c2h2" : hunaq;
  // ⟨ ɭʃᴜ j͐ʃɹ ɭʃɔ 📃 ⟩
  const { tal2teHunaq = 0o0 } = soqteKof, ptama = tal2teHunaq === 0o2, kcakca = tal2teHunaq === 0o3;
  if ( hunaq === "tal2te" ) for ( const wopoKek of s2qena.soqHakek ) wopoKek.visible = wopoKek === s2qena.wopo || wopoKek === s2qena.tez || wopoKek === s2qena.tu5ekanit2banusaiSak;
  qena.add(s2qena.hate);
  s2qena.hate.updateMatrixWorld(true);

  const h6kuni = new THREE.Box3();
  for ( const vesto of s2qena.hasoqte ) {
    const kixHakek = vesto.visible && ( !kixHunaq || vesto.userData.soqteHunaq === kixHunaq );
    vesto.visible = kixHakek;
    if ( kixHakek ) h6kuni.expandByObject(vesto);
  }
  if ( kcakca && hunaq === "tal2te" ) h6kuni.expandByObject(s2qena.wopo);
  else if ( hunaq === "tal2te" ) h6kuni.makeEmpty().expandByObject(s2qena.hasoqte.filter(vesto => vesto.userData.soqteHunaq === "tal2te")[ptama ? 0o1 : 0o0]).expandByScalar(0o3/0o2);
  const c2w2q = hunaq === "tal2te" ? new THREE.Vector3(kcakca ? 0o0 : ptama ? -0o600 : 0o600, 0o0, 0o200) : hunaq === "soza" && !h2 ? new THREE.Vector3(0o300, 0o200, -0o600)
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
