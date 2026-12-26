// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ᴜ̭ᴜ ı],ͷ̗ɔ ſȷᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { ku1oS2cascana, k2reiLiixTohtok, caxoCeqe, kf2S2cascanaPukek,
  kf2Soqe, liixTohtokXafanitapu,
  sozaKek } from "./l2x-soq.js";
import { kf2GelanCac2sex as kf2LalscaceCac2sex } from "../p6kpu/cac2sex/l2x-gelo.js";

const S2qena: [ number, number ][] = [
  [ 0o23/0o100, -0o50/0o100 ],
  [ 0o35/0o100, -0o43/0o100 ],
  [ 0o43/0o100, -0o33/0o100 ],
  [ 0o46/0o100, -0o20/0o100 ],
  [ 0o47/0o100, -0o3/0o100 ],
  [ 0o45/0o100, 0o20/0o100 ],
  [ 0o37/0o100, 0o33/0o100 ],
  [ 0o27/0o100, 0o43/0o100 ],
  [ 0o15/0o100, 0o47/0o100 ],
  [ 0o5/0o100, 0o50/0o100 ],
];

function kf2Kaca(): THREE.ExtrudeGeometry {
  const qoxa = new THREE.Shape();
  qoxa.moveTo(0o0, 0o0);
  qoxa.quadraticCurveTo(0o34/0o100, -0o5/0o100, 0o30/0o100, -0o34/0o100);
  qoxa.quadraticCurveTo(0o24/0o100, -0o52/0o100, 0o12/0o100, -0o56/0o100);
  qoxa.quadraticCurveTo(0o5/0o100, -0o44/0o100, -0o2/0o100, -0o50/0o100);
  qoxa.quadraticCurveTo(-0o10/0o100, -0o40/0o100, -0o12/0o100, -0o46/0o100);
  qoxa.quadraticCurveTo(-0o16/0o100, -0o30/0o100, -0o10/0o100, -0o10/0o100);
  qoxa.quadraticCurveTo(-0o6/0o100, -0o2/0o100, 0o0, 0o0);
  return new THREE.ExtrudeGeometry(qoxa, { depth: 0o2/0o100, bevelEnabled: false });
}

export function vepaqCaceme(cac2sex: THREE.CanvasTexture): PudalCaceme {
  const hate2 = new THREE.Group();
  const lalscace = kf2LalscaceCac2sex({
    kozui: "rgb(224,240,240)", qar6xe: "rgb(160,192,208)",
    poluso: "rgb(192,224,232)", polusaG2sa: 0o45/0o100, hacehe: 0o460,
  });
  const soq = kf2Soqe(lalscace, cac2sex, S2qena, 0xd8e8f0, 0x285878);
  soq.name = "soq";
  hate2.add(soq);
  ku1oS2cascana(hate2, S2qena, kf2S2cascanaPukek(0x78b8f0));

  const kacaPukek = new THREE.MeshPhysicalMaterial({
    color: 0xd0e8f8, transparent: true, opacity: 0o5/0o20, depthWrite: false,
    roughness: 0o1/0o4, emissive: 0x285878, emissiveIntensity: 0o3/0o10,
    side: THREE.DoubleSide,
  });
  const koh6 = new THREE.Mesh(
    new THREE.CylinderGeometry(0o24/0o1000, 0o74/0o1000, 0o1, 0o10),
    new THREE.MeshPhysicalMaterial({
      color: 0x88b0c0, transparent: true, opacity: 0o4/0o20, depthWrite: false,
      roughness: 0o1/0o4, emissive: 0x285878, emissiveIntensity: 0o3/0o10,
      side: THREE.DoubleSide,
    }));
  koh6.name = "koh6";
  koh6.position.y = -0o1/0o4;
  sozaKek(koh6);
  hate2.add(koh6);

  const kacaQoxa = kf2Kaca();
  const w6qaL6da = -0o46/0o100 + 0o2/0o100;
  for ( const kaye of [ 0o1, -0o1 ] ) {
    // ⟨ ſןᴜ ɭʃᴜ 📃 ⟩
    const l6ksabosai = new THREE.Mesh(kacaQoxa, kacaPukek);
    l6ksabosai.name = "l6ksabosai";
    l6ksabosai.position.set(kaye * 0o24/0o100, w6qaL6da, 0o0);
    l6ksabosai.rotation.z = -kaye * 0o3/0o10;
    l6ksabosai.scale.set(kaye * 0o12/0o10, 0o12/0o10, 0o1);
    l6ksabosai.userData.vek2fe = kaye;
    sozaKek(l6ksabosai);
    hate2.add(l6ksabosai);
    for ( const kayeKsoko of [ 0o1, -0o1 ] ) {
      const lukfenu = new THREE.Mesh(kacaQoxa, kacaPukek);
      lukfenu.name = "l6ksabosai";
      lukfenu.position.set(kaye * 0o16/0o100, w6qaL6da + 0o2/0o100, kayeKsoko * 0o16/0o100);
      lukfenu.rotation.y = -kaye * kayeKsoko * 0o5/0o10;
      lukfenu.scale.set(kaye * 0o5/0o10, 0o5/0o10, 0o1);
      lukfenu.userData.vek2fe = kaye;
      sozaKek(lukfenu);
      hate2.add(lukfenu);
    }

    const n2k: THREE.Vector3[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= 0o10; bahaskek2++ ) {
      const domani = bahaskek2 / 0o10;
      n2k.push(new THREE.Vector3(
        kaye * ( 0o20/0o100 + domani * 0o10/0o100 + Math.sin(domani * Math.PI * 0o2) * 0o4/0o100 ),
        w6qaL6da - domani * 0o34/0o100,
        Math.sin(domani * Math.PI) * 0o10/0o100));
    }
    const fkabe = new THREE.CatmullRomCurve3(n2k);
    const hakek: THREE.BufferGeometry[] = [ new THREE.TubeGeometry(fkabe, 0o12, 0o4/0o1000, 0o6) ];
    for ( let bahaskek2 = 0o1; bahaskek2 < 0o10; bahaskek2++ ) {
      const sozaN2k = fkabe.getPoint(bahaskek2 / 0o10);
      const tsaq = new THREE.CylinderGeometry(0o1/0o200, 0o2/0o200, 0o10/0o100, 0o4);
      tsaq.rotateZ(kaye * ( 0o7/0o10 + ( bahaskek2 % 0o2 ? 0o1/0o10 : -0o1/0o10 )));
      tsaq.translate(sozaN2k.x, sozaN2k.y, sozaN2k.z);
      hakek.push(tsaq);
    }
    const lapeq = new THREE.Mesh(mergeGeometries(hakek)!, kacaPukek);
    lapeq.name = "lapeq";
    lapeq.userData.vek2fe = kaye;
    sozaKek(lapeq);
    hate2.add(lapeq);
  }

  const cag2t2 = new THREE.Mesh(
    new THREE.SphereGeometry(0o4/0o100, 0o10, 0o6).scale(0o1, 0o6/0o10, 0o1),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f0f8, transparent: true, opacity: 0o3/0o5, depthWrite: false,
      roughness: 0o1/0o10, emissive: 0x78b8d8, emissiveIntensity: 0o7/0o10,
    }));
  cag2t2.name = "cag2t2";
  cag2t2.position.y = 0o47/0o100;
  sozaKek(cag2t2);
  hate2.add(cag2t2);

  return { caceme: hate2, tap2: new THREE.Vector3(0o1, 0o1, 0o1),
    teru: 0o40/0o100, pudal: "liixcaxlefai",
    tohtokSeheni: 0o15/0o10, tohtokL6dax6misai: 0o1/0o20, tohtokXafanitapu: 0o1/0o20,
    tohtokPal6: 0o6/0o10 };
}

export function tlak2Mnemiopsa(paga: Paga, stih2Vem2: number): void {
  const tohtok = k2reiLiixTohtok(paga, stih2Vem2);
  const xafanitapu = liixTohtokXafanitapu(paga, stih2Vem2);
  let bahaskek2 = 0o0;
  for ( const kek of paga.hatahalaqaz ) {
    if ( kek.name === "l6ksabosai" ) {
      const x6miVem2 = 0o1 + Math.max(0o0, Math.sin(xafanitapu + bahaskek2 * 0o5/0o10)) * 0o12/0o100;
      caxoCeqe(kek, tohtok, { kanto: 0o1 + ( x6miVem2 - 0o1 ) * 0o4/0o5,
        l6daVem2: x6miVem2, ksoko: 0o1 + ( x6miVem2 - 0o1 ) * 0o4/0o5 });
      kek.rotation.x = Math.sin(stih2Vem2 * 0o74/0o100 + paga.xafanitapu + bahaskek2) * 0o2/0o10;
      bahaskek2++;
    } else if ( kek.name === "lapeq" ) {
      caxoCeqe(kek, tohtok);
      kek.rotation.x = Math.sin(stih2Vem2 * 0o61/0o100 + paga.xafanitapu) * 0o15/0o100;
      kek.rotation.z = Math.cos(stih2Vem2 * 0o415/0o1000 + paga.xafanitapu) * 0o1/0o10;
    } else if ( kek.name === "cag2t2" || kek.name === "koh6" ) {
      caxoCeqe(kek, tohtok);
    }
  }
  paga.hate2.rotation.x = Math.sin(stih2Vem2 * 0o17/0o100 + paga.xafanitapu * 0o3) * 0o4/0o100;
}
