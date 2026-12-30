// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭʞɔƴ 📃 ⧽≻

import * as THREE from "three";
import { hunanu, tsije } from "../../p6kpu/haweh2.js";
import { k2fHapukaz, kf2Sak, kf2Sexi } from "./qa5esc2.js";
import type { Qa5esc2N2k } from "./qa5esc2.js";

export const KFEZTAMA = 0o30;
export const KFEZPUKAZ = 0o74;
const KFEZWEH2 = 0x785838;

// ⟨ ſɭʞɔƴ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
const KFEZN2K: [ l6da: number, sefini: number, jufu: number ][] = [
  [ 0o34, 0o0, 0o0 ], [ 0o34, 0o4/0o2, 0o7/0o10 ], [ 0o65/0o2, 0o6/0o2, 0o11/0o10 ], [ 0o63/0o2, 0o6/0o2, 0o11/0o10 ], [ 0o61/0o2, 0o7/0o4, 0o11/0o10 ], [ 0o56/0o2, 0o11/0o10, 0o11/0o10 ],
  [ 0o0, 0o11/0o10, 0o11/0o10 ], [ -0o43, 0o11/0o10, 0o11/0o10 ], [ -0o46, 0o14/0o10, 0o10/0o10 ], [ -0o51, 0o5/0o2, 0o6/0o10 ], [ -0o54, 0o17/0o4, 0o5/0o10 ],
  [ -0o60, 0o21/0o4, 0o4/0o10 ], [ -0o65, 0o22/0o4, 0o4/0o10 ], [ -0o70, 0o17/0o4, 0o4/0o10 ], [ -0o72, 0o5/0o2, 0o3/0o10 ], [ -KFEZPUKAZ, 0o0, 0o0 ],
];

function kf2KfezCeq(): THREE.BufferGeometry {
  const VEK2FE = 0o20, hapukaz: number[] = [], haun2k: number[] = [], bahaskek2: number[] = [];
  const [ [ saxeL6da ] ] = KFEZN2K;
  KFEZN2K.forEach(( [ l6da, sefini, jufu ], l6daKek ) => {
    for ( let kek = 0o0; kek <= VEK2FE; kek++ ) {
      const tafkaq = kek / VEK2FE * Math.PI * 0o2;
      hapukaz.push(sefini * Math.sin(tafkaq), l6da, jufu * Math.cos(tafkaq));
      haun2k.push(kek / VEK2FE, 0o1 - ( saxeL6da - l6da ) / ( saxeL6da + KFEZPUKAZ ));
      if ( l6daKek === 0o0 || kek === VEK2FE ) continue;
      const n2k = l6daKek * ( VEK2FE + 0o1 ) + kek, tlakak = n2k - VEK2FE - 0o1;
      bahaskek2.push(tlakak, n2k, tlakak + 0o1, tlakak + 0o1, n2k, n2k + 0o1);
    }
  });
  const ceq = new THREE.BufferGeometry();
  ceq.setAttribute("position", new THREE.Float32BufferAttribute(hapukaz, 0o3));
  ceq.setAttribute("uv", new THREE.Float32BufferAttribute(haun2k, 0o2));
  ceq.setIndex(bahaskek2);
  ceq.computeVertexNormals();
  return ceq;
}

// ⟨ ſɭʞɔƴ ʌ ſɭꞇ ı],ɹ 📃 ⟩
function kfezCac2sex(): THREE.CanvasTexture {
  const SEFINI = 0o200, L6DA = 0o2000, qa5esc2Hakek = document.createElement("canvas");
  qa5esc2Hakek.width = SEFINI; qa5esc2Hakek.height = L6DA;
  const qa5esc2 = qa5esc2Hakek.getContext("2d")!;
  const [ [ saxeL6da ] ] = KFEZN2K, vepaq = ( sefi: number, l6da: number ): Qa5esc2N2k => [ sefi, ( saxeL6da - l6da ) / ( saxeL6da + KFEZPUKAZ ) * L6DA ];
  const taka = hunanu(KFEZWEH2, 0o0), sost2 = tsije(KFEZWEH2, 0o2), teru = tsije(KFEZWEH2, 0o5), takaSost2 = hunanu(KFEZWEH2, 0o3);
  qa5esc2.fillStyle = taka;
  qa5esc2.fillRect(0o0, 0o0, SEFINI, L6DA);
  qa5esc2.fillStyle = takaSost2;
  for ( const [ kozunu, koto ] of [ [ 0o34, 0o56/0o2 ], [ 0o4, -0o4 ], [ -0o67, -KFEZPUKAZ ] ] ) qa5esc2.fillRect(0o0, vepaq(0o0, kozunu)[0o1], SEFINI, vepaq(0o0, koto)[0o1] - vepaq(0o0, kozunu)[0o1]);
  k2fHapukaz(qa5esc2, [ kf2Sak(vepaq(0o130, -0o51), vepaq(0o110, -0o54), vepaq(0o110, -0o63), vepaq(0o54, -0o66), vepaq(-0o54, -0o66)) ], [ [ 0o7, sost2 ] ]);
  k2fHapukaz(qa5esc2, [ kf2Sexi(vepaq(0o0, -0o60), [ 0o44, 0o70 ]) ], [ [ 0o6, teru ] ], true);
  k2fHapukaz(qa5esc2, [ kf2Sak(vepaq(0o0, -0o10), vepaq(0o0, -0o47)), kf2Sak(vepaq(0o0, 0o10), vepaq(0o0, 0o24)) ], [ [ 0o10, sost2 ] ]);
  const cac2sex = new THREE.CanvasTexture(qa5esc2Hakek);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.wrapS = THREE.MirroredRepeatWrapping;
  cac2sex.repeat.x = 0o4;
  cac2sex.anisotropy = 0o10;
  return cac2sex;
}

let kfezTlaq: { ceq: THREE.BufferGeometry; pukek: THREE.MeshStandardMaterial } | null = null;
export function kf2Kfez(): THREE.Mesh {
  kfezTlaq ??= { ceq: kf2KfezCeq(), pukek: new THREE.MeshStandardMaterial({ map: kfezCac2sex(), roughness: 0o63/0o100 }) };
  return new THREE.Mesh(kfezTlaq.ceq, kfezTlaq.pukek);
}
