// ≺⧼ ɭʃᴜ̩ᴜ j͐ʃȝᴜ ʌ ſɭꞇ ı],ɹ 🏃 ⧽≻

import * as THREE from "three";
import { HASOQTE } from "./hasoqte.js";
import { kf2KixKadro, kf2KixQena } from "./kix2.js";
import { catsaraHaba } from "./soqte-vop2.js";
import type { SoqteMasukf2q } from "./soqte-vop2.js";
import { kataTahalaqaz, vepaqS2qena } from "../pudal/hamaz.js";
import type { S2qena, TahalaqazHaku1o } from "../pudal/hamaz.js";
import { TAHALAQAZHUNAQSAK } from "../pudal/hamaz/tahalaqaz-hunaq.js";

const HAHAKU1O: readonly Partial<TahalaqazHaku1o>[] = [
  {}, { vaxafa: 0o242, xafanitapu: 0o0 }, { vaxafa: 0o470, xafanitapu: -0o1/0o4 }, { qun2: true, l6daK6h6: 0o100 },
  { vejaqo: true, vejaqoL6da: 0o11, vejaqoKa5ik: 0o30 }, { kula: true, vaxafa: 0o121 }, { kula: true, kulaTabe: true },
];
const KIXKOF = 0o13, KIXC2W2Q = new THREE.Vector3(0o500, 0o100, 0o400);
let kixS2qena: { qena: THREE.Scene; s2qena: S2qena } | null = null;

function vefalKixS2qena(): { qena: THREE.Scene; s2qena: S2qena } {
  if ( kixS2qena ) return kixS2qena;
  const qena = kf2KixQena(), s2qena = vepaqS2qena(HASOQTE[0o0], "c2na1aq", 0o1);
  qena.add(s2qena.hate);
  kixS2qena = { qena, s2qena };
  return kixS2qena;
}

// ⟨ ɭʃᴜ̩ᴜ j͐ʃȝᴜ ʌ ſɭꞇ ı],ɹ 📃 ⟩
export function kf2TahalaqazKix2( haba: SoqteMasukf2q, k2fe: number, hahunaq: readonly ( readonly number[] )[] ): HTMLCanvasElement[] {
  const { qena, s2qena } = vefalKixS2qena(), n2k = new THREE.Vector3();
  catsaraHaba(s2qena, haba);
  return hahunaq.map(hunaq => {
    s2qena.tahalaqazHunaq = TAHALAQAZHUNAQSAK.map(( sak, kek ) => kek === k2fe ? hunaq : sak);
    s2qena.tahalaqazS2k61o.saxe = true;
    s2qena.tahalaqazS2k61o.kulaXafanitapu = 0o1;
    s2qena.tu5ekanit2banusaiK6h6 = -0o3;
    s2qena.hate.position.set(0o0, 0o0, 0o0);
    s2qena.hate.rotation.set(0o0, 0o0, 0o0);
    kataTahalaqaz(s2qena, { stih2H6tuni: 0o0, stih2: 0o1, ...HAHAKU1O[k2fe] });
    s2qena.hate.updateMatrixWorld(true);
    const h6kuni = new THREE.Box3();
    for ( const tamc2k of s2qena.han2k.bones.slice(0o1) ) h6kuni.expandByPoint(n2k.setFromMatrixPosition(tamc2k.matrixWorld));
    return kf2KixKadro(qena, h6kuni.expandByObject(s2qena.wopo).expandByScalar(KIXKOF), KIXC2W2Q, 0o1);
  });
}
