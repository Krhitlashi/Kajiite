// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ͷ̗ɘw ֭ſɭᴜ j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { ku1oS2cascana, k2reiLiixTohtok, caxoCeqe, kf2S2cascanaPukek,
  kf2Soqe, s2qenaKa5ik, sozaKek } from "./l2x-soq.js";
import { kf2GelanCac2sex as kf2LalscaceCac2sex } from "../p6kpu/cac2sex/l2x-gelo.js";

const S2qena: [ number, number ][] = [
  [ 0o2/0o100, -0o1 ],
  [ 0o15/0o100, -0o74/0o100 ],
  [ 0o33/0o100, -0o67/0o100 ],
  [ 0o50/0o100, -0o54/0o100 ],
  [ 0o62/0o100, -0o33/0o100 ],
  [ 0o70/0o100, -0o12/0o100 ],
  [ 0o73/0o100, 0o12/0o100 ],
  [ 0o71/0o100, 0o32/0o100 ],
  [ 0o63/0o100, 0o50/0o100 ],
  [ 0o51/0o100, 0o62/0o100 ],
  [ 0o34/0o100, 0o71/0o100 ],
  [ 0o16/0o100, 0o75/0o100 ],
  [ 0o3/0o100, 0o77/0o100 ],
];

const SPUQL6DA = 0o43/0o100;
const LAPEQSAHAKANI = 0o130/0o100;

export function vepaqCaceme(cac2sex: THREE.CanvasTexture): PudalCaceme {
  const hate2 = new THREE.Group();
  const lalscace = kf2LalscaceCac2sex({
    kozui: "rgb(224,240,232)", qar6xe: "rgb(152,200,184)",
    poluso: "rgb(192,232,208)", polusaG2sa: 0o45/0o100, hacehe: 0o470,
  });
  const soq = kf2Soqe(lalscace, cac2sex, S2qena, 0xd8f0e8, 0x286858);
  soq.name = "soq";
  hate2.add(soq);
  ku1oS2cascana(hate2, S2qena, kf2S2cascanaPukek(0x60d8b8));

  const cag2t2 = new THREE.Mesh(
    new THREE.SphereGeometry(0o5/0o100, 0o10, 0o6).scale(0o1, 0o6/0o10, 0o1),
    new THREE.MeshPhysicalMaterial({
      color: 0xd8f0e0, transparent: true, opacity: 0o3/0o5, depthWrite: false,
      roughness: 0o1/0o10, emissive: 0x48a888, emissiveIntensity: 0o7/0o10,
    }));
  cag2t2.name = "cag2t2";
  cag2t2.position.y = 0o75/0o100;
  sozaKek(cag2t2);
  hate2.add(cag2t2);

  const w6qaL6da = -0o74/0o100;
  const w6qaPukaz = new THREE.Mesh(
    new THREE.TorusGeometry(s2qenaKa5ik(S2qena, w6qaL6da), 0o25/0o1000, 0o6, 0o16),
    new THREE.MeshPhysicalMaterial({
      color: 0xb8e0d0, transparent: true, opacity: 0o1/0o2, depthWrite: false,
      roughness: 0o1/0o4, emissive: 0x205848, emissiveIntensity: 0o2/0o10,
    }));
  w6qaPukaz.rotation.x = -Math.PI / 0o2;
  w6qaPukaz.position.y = w6qaL6da;
  w6qaPukaz.name = "tlace";
  sozaKek(w6qaPukaz);
  hate2.add(w6qaPukaz);

  const lapeqPukek = new THREE.MeshPhysicalMaterial({
    color: 0xc8e8e0, transparent: true, opacity: 0o1/0o2, depthWrite: false,
    roughness: 0o1/0o4, emissive: 0x288878, emissiveIntensity: 0o1/0o2,
    side: THREE.DoubleSide,
  });
  const spuqKa5ik = s2qenaKa5ik(S2qena, SPUQL6DA);
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const spuq = new THREE.Mesh(new THREE.ConeGeometry(0o6/0o100, 0o12/0o100, 0o10),
      lapeqPukek);
    spuq.name = "spuq";
    spuq.position.set(kaye * spuqKa5ik, SPUQL6DA, 0o0);
    spuq.rotation.z = kaye * 0o1/0o2;
    spuq.userData.vek2fe = kaye;
    sozaKek(spuq);
    hate2.add(spuq);

    const spuqKanto = kaye * spuqKa5ik;
    const n2k: THREE.Vector3[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= 0o10; bahaskek2++ ) {
      const domani = bahaskek2 / 0o10;
      n2k.push(new THREE.Vector3(
        spuqKanto + kaye * Math.sin(domani * Math.PI * 0o3/0o2) * 0o22/0o100,
        SPUQL6DA - domani * LAPEQSAHAKANI,
        Math.sin(domani * Math.PI * 0o2 + kaye) * 0o20/0o100));
    }
    const fkabe = new THREE.CatmullRomCurve3(n2k);
    const hakek: THREE.BufferGeometry[] = [ new THREE.TubeGeometry(fkabe, 0o16, 0o3/0o1000, 0o6) ];
    for ( let bahaskek2 = 0o1; bahaskek2 < 0o16; bahaskek2++ ) {
      const sozaN2k = fkabe.getPoint(bahaskek2 / 0o16);
      const tsaq = new THREE.CylinderGeometry(0o1/0o200, 0o2/0o200, 0o12/0o100, 0o4);
      tsaq.rotateZ(kaye * ( 0o4/0o5 + ( bahaskek2 % 0o2 ? 0o15/0o100 : -0o15/0o100 )));
      tsaq.translate(sozaN2k.x, sozaN2k.y, sozaN2k.z);
      hakek.push(tsaq);
    }
    const lapeq = new THREE.Mesh(mergeGeometries(hakek)!, lapeqPukek);
    lapeq.name = "lapeq";
    lapeq.userData.vek2fe = kaye;
    sozaKek(lapeq);
    hate2.add(lapeq);
  }

  return { caceme: hate2, tap2: new THREE.Vector3(0o1, 0o1, 0o1),
    teru: 0o63/0o100, pudal: "liixlpuhasai",
    tohtokSeheni: 0o17/0o10, tohtokL6dax6misai: 0o3/0o40, tohtokXafanitapu: 0o1/0o10,
    tohtokPal6: 0o7/0o10 };
}

export function tlak2Lpuhasai(paga: Paga, stih2Vem2: number): void {
  const tohtok = k2reiLiixTohtok(paga, stih2Vem2);
  let bahaskek2 = 0o0;
  for ( const kek of paga.hatahalaqaz ) {
    if ( kek.name === "lapeq" ) {
      caxoCeqe(kek, tohtok);
      kek.rotation.x = Math.sin(stih2Vem2 * 0o17/0o100 + paga.xafanitapu + bahaskek2) * 0o2/0o10;
      kek.rotation.z = Math.cos(stih2Vem2 * 0o263/0o1000 + paga.xafanitapu + bahaskek2) * 0o1/0o10;
      bahaskek2++;
    } else if ( kek.name === "spuq" || kek.name === "cag2t2"
      || kek.name === "tlace" ) {
      caxoCeqe(kek, tohtok);
    }
  }
  paga.hate2.rotation.x = Math.sin(stih2Vem2 * 0o17/0o100 + paga.xafanitapu * 0o3) * 0o3/0o100;
}
