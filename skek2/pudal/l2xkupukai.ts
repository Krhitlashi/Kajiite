// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ƽw ſןw ſɭᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { ku1oS2cascana, k2reiLiixTohtok, caxoCeqe, kf2S2cascanaPukek,
  kf2Soqe, liixTohtokXafanitapu, s2qenaKa5ik, sozaKek } from "./l2x-soq.js";
import { kf2GelanCac2sex as kf2LalscaceCac2sex } from "../p6kpu/cac2sex/l2x-gelo.js";

const S2qena: [ number, number ][] = [
  [ 0o15/0o100, -0o10/0o10 ],
  [ 0o23/0o100, -0o75/0o100 ],
  [ 0o13/0o40, -0o33/0o40 ],
  [ 0o13/0o40, -0o25/0o40 ],
  [ 0o13/0o40, -0o13/0o40 ],
  [ 0o13/0o40, -0o1/0o20 ],
  [ 0o5/0o20, 0o1/0o4 ],
  [ 0o11/0o40, 0o4/0o10 ],
  [ 0o7/0o40, 0o27/0o40 ],
  [ 0o11/0o100, 0o7/0o10 ],
  [ 0o1/0o20, 0o37/0o40 ],
];

export function vepaqCaceme(cac2sex: THREE.CanvasTexture): PudalCaceme {
  const hate2 = new THREE.Group();
  const lalscace = kf2LalscaceCac2sex({
    kozui: "rgb(240,208,216)", qar6xe: "rgb(192,136,168)",
    poluso: "rgb(232,176,192)", polusaG2sa: 0o50/0o100, hacehe: 0o500,
  });
  const soq = kf2Soqe(lalscace, cac2sex, S2qena, 0xe8d8e0, 0x285078);
  soq.name = "soq";
  hate2.add(soq);

  ku1oS2cascana(hate2, S2qena, kf2S2cascanaPukek(0x88c0f0));

  const w6qaL6da = -0o74/0o100;
  const w6qaKa5ik = s2qenaKa5ik(S2qena, w6qaL6da);
  const w6qaPukaz = new THREE.Mesh(
    new THREE.TorusGeometry(w6qaKa5ik, w6qaKa5ik * 0o12/0o100, 0o6, 0o24),
    new THREE.MeshPhysicalMaterial({
      color: 0xd8a8c0, transparent: true, opacity: 0o11/0o20, depthWrite: false,
      roughness: 0o1/0o4, emissive: 0x502038, emissiveIntensity: 0o1/0o4,
    }));
  w6qaPukaz.rotation.x = -Math.PI / 0o2;
  w6qaPukaz.position.y = w6qaL6da;
  w6qaPukaz.name = "tlace";
  sozaKek(w6qaPukaz);
  hate2.add(w6qaPukaz);

  const q6h6 = new THREE.Mesh(
    new THREE.CylinderGeometry(0o40/0o1000, 0o10/0o100, 0o7/0o10, 0o12)
      .translate(0o0, 0o7/0o20, 0o0),
    new THREE.MeshPhysicalMaterial({
      color: 0x986080, transparent: true, opacity: 0o5/0o20, depthWrite: false,
      roughness: 0o1/0o4, emissive: 0x402040, emissiveIntensity: 0o1/0o4,
      side: THREE.DoubleSide,
    }));
  q6h6.name = "q6h6";
  q6h6.position.y = -0o64/0o100;
  sozaKek(q6h6);
  hate2.add(q6h6);
  const koh6 = new THREE.Mesh(
    new THREE.SphereGeometry(0o11/0o100, 0o10, 0o10).scale(0o1, 0o15/0o10, 0o1),
    new THREE.MeshPhysicalMaterial({
      color: 0xa06888, transparent: true, opacity: 0o5/0o20, depthWrite: false,
      roughness: 0o1/0o4, emissive: 0x402040, emissiveIntensity: 0o1/0o4,
    }));
  koh6.name = "koh6";
  koh6.position.y = 0o44/0o100;
  sozaKek(koh6);
  hate2.add(koh6);

  const cag2t2 = new THREE.Mesh(
    new THREE.SphereGeometry(0o4/0o100, 0o10, 0o6).scale(0o1, 0o7/0o10, 0o1),
    new THREE.MeshPhysicalMaterial({
      color: 0xf0d8e0, transparent: true, opacity: 0o3/0o5, depthWrite: false,
      roughness: 0o1/0o10, emissive: 0xc07898, emissiveIntensity: 0o7/0o10,
    }));
  cag2t2.name = "cag2t2";
  cag2t2.position.y = 0o74/0o100;
  sozaKek(cag2t2);
  hate2.add(cag2t2);

  return { caceme: hate2, tap2: new THREE.Vector3(0o1, 0o1, 0o63/0o100),
    teru: 0o1, pudal: "liixkupukai",
    tohtokSeheni: 0o116/0o100, tohtokL6dax6misai: 0o1/0o10, tohtokXafanitapu: 0o1/0o10,
    tohtokPal6: 0o5/0o10 };
}

export function tlak2Bera(paga: Paga, stih2Vem2: number): void {
  const tohtok = k2reiLiixTohtok(paga, stih2Vem2);
  const x6miVem2 = 0o1 + Math.max(0o0, Math.sin(liixTohtokXafanitapu(paga, stih2Vem2) + 0o1/0o4)) * 0o2/0o10;
  const cepuVem2 = 0o1 + ( x6miVem2 - 0o1 ) * 0o1/0o2;
  for ( const kek of paga.hatahalaqaz ) {
    if ( kek.name === "tlace" ) {
      caxoCeqe(kek, tohtok, { kanto: x6miVem2, l6daVem2: cepuVem2, ksoko: x6miVem2 });
    } else if ( kek.name === "q6h6" || kek.name === "koh6" ) {
      const pal6Vem2 = 0o1 + ( x6miVem2 - 0o1 ) * 0o1/0o4;
      caxoCeqe(kek, tohtok, { kanto: pal6Vem2, l6daVem2: 0o1 + ( x6miVem2 - 0o1 ) * 0o1/0o2, ksoko: pal6Vem2 });
    } else if ( kek.name === "cag2t2" ) {
      caxoCeqe(kek, tohtok);
    }
  }
  paga.hate2.rotation.x = Math.sin(stih2Vem2 * 0o17/0o100 + paga.xafanitapu * 0o3) * 0o2/0o100;
  paga.hate2.rotation.z = Math.sin(stih2Vem2 * paga.seheni + paga.xafanitapu) * 0o1/0o100;
}
