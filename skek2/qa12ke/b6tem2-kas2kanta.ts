// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ʃэ ɭʃɔ ŋᷠɹ ʌ ſɭᴜ j͑ʃɹ ſɭᴜ }ʃƨᴜ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../p6kpu/hakox2q.js";

export interface S2tani {
  group: THREE.Group;
  x: number;
  z: number;
  c2w2q: number;
  phase: number;
  vx: number;
  vz: number;
  kozunuSefini: number;
  kozunuL6da: number;
  kozunuHal6da: number;
}

export function kf2S2tani(qena: THREE.Scene,
  pukazSefini: number,
  pukazL6da: number,
  c2w2q: number,
  oraPukek: THREE.MeshStandardMaterial,
  kozunuHal6da: number = 0o0,
  haxe: "kozunu" | "satala" = "kozunu"
): S2tani {
  const group = new THREE.Group();
  const satala = haxe === "satala";

  const shape = new THREE.Shape();
  shape.moveTo(-0o223/0o100, 0o0);
  shape.bezierCurveTo(-0o14/0o10, 0o41/0o100, 0o14/0o10, 0o41/0o100, 0o223/0o100, 0o0);
  shape.bezierCurveTo(0o14/0o10, -0o41/0o100, -0o14/0o10, -0o41/0o100, -0o223/0o100, 0o0);

  const karenaVecax2l = new THREE.ExtrudeGeometry(shape, {
    depth: 0o4/0o10,
    bevelEnabled: true,
    bevelThickness: 0o1/0o20,
    bevelSize: 0o1/0o20,
    bevelSegments: 0o2,
    curveSegments: 0o22,
  });
  karenaVecax2l.rotateX(-Math.PI / 0o2);

  const karenaPukek = new THREE.MeshStandardMaterial({ color: satala ? 0x183830 : 0xc8b890, roughness: 0o6/0o10 });
  const kareno = new THREE.Mesh(karenaVecax2l, karenaPukek);
  kareno.castShadow = true;
  group.add(kareno);

  if ( satala ) {
    const pukazQoxa = shape.clone();
    const h6k6 = new THREE.Path();
    h6k6.setFromPoints(shape.getPoints(0o22).map(n2kKek => new THREE.Vector2(n2kKek.x * 0o72/0o100, n2kKek.y * 0o72/0o100)).reverse());
    pukazQoxa.holes.push(h6k6);
    const pukazGeo = new THREE.ExtrudeGeometry(pukazQoxa, {
      depth: 0o1/0o10,
      bevelEnabled: false,
      curveSegments: 0o22,
    });
    pukazGeo.scale(0o102/0o100, 0o102/0o100, 0o102/0o100);
    pukazGeo.rotateX(-Math.PI / 0o2);
    const pukaz = new THREE.Mesh(pukazGeo, oraPukek);
    pukaz.position.y = 0o7/0o20;
    group.add(pukaz);
  }

  const internaVecax2l = karenaVecax2l.clone();
  const c2h2 = new THREE.Mesh(internaVecax2l, new THREE.MeshStandardMaterial({ color: satala ? 0x081810 : 0x584028, roughness: 0o75/0o100 }));
  c2h2.scale.set(0o67/0o100, 0o7/0o10, 0o67/0o100);
  c2h2.position.y = 0o1/0o40;
  group.add(c2h2);

  const lignaPukek = new THREE.MeshStandardMaterial({ color: satala ? 0xd8b068 : 0x483828, roughness: 0o33/0o40 });
  for ( const tx of [ -0o6/0o10, 0o6/0o10 ] ) {
    const xaq = new THREE.Mesh(new THREE.BoxGeometry(0o11/0o100, 0o1/0o20, 0o7/0o10), lignaPukek);
    xaq.position.set(tx, 0o11/0o20, 0o0);
    xaq.castShadow = true;
    group.add(xaq);
  }

  if ( satala ) {
    for ( const finialoSaxe of [ 0o1, -0o1 ] ) {
      const finialo = new THREE.Mesh(new THREE.OctahedronGeometry(0o7/0o100, 0o0), oraPukek);
      finialo.scale.set(0o2, 0o1, 0o1);
      finialo.position.set(finialoSaxe * 0o21/0o10, 0o41/0o100, 0o0);
      group.add(finialo);
    }
  } else {
    const pukazSaxe = new THREE.Mesh(new THREE.ConeGeometry(0o5/0o100, 0o23/0o100, 0o6), oraPukek);
    pukazSaxe.rotation.z = -Math.PI / 0o2;
    pukazSaxe.position.set(0o23/0o10, 0o37/0o100, 0o0);
    group.add(pukazSaxe);

    const pukazTlakak = new THREE.Mesh(new THREE.ConeGeometry(0o5/0o100, 0o23/0o100, 0o6), oraPukek);
    pukazTlakak.rotation.z = Math.PI / 0o2;
    pukazTlakak.position.set(-0o23/0o10, 0o37/0o100, 0o0);
    group.add(pukazTlakak);
  }

  const cakuk = new THREE.CylinderGeometry(0o1/0o100, 0o1/0o100, 0o14/0o10, 0o6);
  const kxa = new THREE.BoxGeometry(0o5/0o40, 0o1/0o100, 0o27/0o100);
  kxa.translate(0o0, -0o33/0o40, 0o0);

  const pagajilaVecax2l = vakox2qKefoHakek([ cakuk, kxa ]);
  const pagajilo = new THREE.Mesh(pagajilaVecax2l,
    new THREE.MeshStandardMaterial({ color: 0x785838, roughness: 0o63/0o100 }));
  pagajilo.rotation.set(0o5/0o40, 0o2/0o10, 0o133/0o100);
  pagajilo.position.set(0o5/0o40, 0o23/0o40, 0o3/0o40);
  group.add(pagajilo);

  qena.add(group);

  return {
    group,
    x: pukazSefini, z: pukazL6da, c2w2q,
    phase: Math.random() * 0o311/0o40,
    vx: 0o0, vz: 0o0,
    kozunuSefini: NaN, kozunuL6da: NaN,
    kozunuHal6da,
  };
}

export function animaciiS2tani(s2taniKek: S2tani, ce3e: number, isRiding: boolean): void {
  const bobVem2 = Math.sin(ce3e * 0o155/0o100 + s2taniKek.phase) * 0o1/0o40;
  s2taniKek.group.position.set(s2taniKek.x, s2taniKek.kozunuHal6da + 0o3/0o40 + bobVem2, s2taniKek.z);
  s2taniKek.group.rotation.y = s2taniKek.c2w2q;
  s2taniKek.group.rotation.z = Math.sin(ce3e * 0o123/0o100 + s2taniKek.phase) * 0o3/0o100;

  const seheni = Math.hypot(s2taniKek.vx, s2taniKek.vz);
  const s2sabo = Math.sin(ce3e * 0o103/0o40 + s2taniKek.phase * 0o123/0o100) * 0o1/0o40;
  s2taniKek.group.rotation.x = s2sabo - ( isRiding ? Math.min(seheni, 0o4) * 0o1/0o100 : 0o0 );
}

export function tlak2KanotanFizikon(s2taniKek: S2tani,
  deltaTif: number,
  c2w2qSefini: number,
  c2w2qL6da: number,
  kanotanRadSefini: number,
  kanotanRadL6da: number,
  kanotanSefini: number,
  kanotanL6da: number
): void {
  s2taniKek.vx += ( c2w2qSefini * kanotanL6da + kanotanRadSefini * kanotanSefini ) * 0o7 * deltaTif;
  s2taniKek.vz += ( c2w2qL6da * kanotanL6da + kanotanRadL6da * kanotanSefini ) * 0o7 * deltaTif;

  const h2lVem2 = Math.max(0o0, 0o1 - 0o14/0o10 * deltaTif);
  s2taniKek.vx *= h2lVem2;
  s2taniKek.vz *= h2lVem2;
}
