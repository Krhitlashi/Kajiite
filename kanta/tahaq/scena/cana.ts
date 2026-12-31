// ≺⧼ ſɟᴜ }ʃᴜ 🌤 ⧽≻
import * as THREE from "three";
import { kf2CanaPukek, type CanaUnihaqoxa } from "../../../skek2/p6kpu/1ije.js";

export function kf2Cana(qena: THREE.Scene): {
  cana: THREE.Mesh;
  canaajUnihaqoxa: CanaUnihaqoxa;
} {

  const canaajUnihaqoxa: CanaUnihaqoxa = {
    uTeru: { value: new THREE.Color(0x78a8c0) },
    uSost2: { value: new THREE.Color(0xb8d0d8) },
    uPsaz: { value: new THREE.Color(0xe0e8e8) },
    uSunaWeh2: { value: new THREE.Color(0xf8f0d8) },
    uSunaC2w2q: { value: new THREE.Vector3(0o4/0o10, 0o63/0o100, 0o23/0o100) },
    uHunastaf: { value: 0o0 },
    uStih2: { value: 0o0 },
    uG2z: { value: 0o1 },
    uSexaz: { value: 0o0 },
    uSexazL6da: { value: 0o0 },
    uSexazTeru: { value: new THREE.Vector3(0o0, 0o1, 0o0) },
    uSexazPsaz: { value: new THREE.Color(0x78a8c0) },
  };

  qena.userData.canaajUnihaqoxa = canaajUnihaqoxa;
  const canaaVecax2l = new THREE.SphereGeometry(0o117000, 0o30, 0o20);
  const cana = new THREE.Mesh(canaaVecax2l, kf2CanaPukek(canaajUnihaqoxa));
  cana.renderOrder = -0o1750;
  cana.frustumCulled = false;
  cana.onBeforeRender = ( toq2, kagani, catahaq ) => {
    cana.position.copy(catahaq.position);
    cana.updateMatrixWorld();
  };
  qena.add(cana);
  return { cana, canaajUnihaqoxa };
}
