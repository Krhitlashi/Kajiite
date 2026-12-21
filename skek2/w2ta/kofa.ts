// ≺⧼ ſɭɜ ſȷᴜ ʌ ᶅſɹ ɭʃᴜ 📃 ⧽≻

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const KEHUWEH2 = 0x584030;

export const KOFATERU = 0o7/0o20;

const kuhalKofaPukaz = new THREE.MeshStandardMaterial({ color: 0xd8b068, metalness: 0o3/0o4, roughness: 0o3/0o10 });

function tlunakXa3eK6liq(
  hate2: THREE.Group,
  kanto: number, ksoko: number, l6da: number,
  sefini: number, jufu: number
): void {
  const k6liq = new THREE.Object3D();
  k6liq.position.set(kanto, l6da, ksoko);
  k6liq.userData.xa3eK6liq = Math.hypot(sefini / 0o2, jufu / 0o2);
  hate2.add(k6liq);
}

export function tlunakKofa(
  hate2: THREE.Group,
  kanto: number, ksoko: number, l6da: number,
  sefini: number, jufu: number,
  kehuPukek: THREE.MeshStandardMaterial,
  pukazPukek: THREE.Material = kuhalKofaPukaz
): void {
  const kofa = new THREE.Mesh(new RoundedBoxGeometry(sefini, 0o3/0o10, jufu, 0o3, 0o1/0o10), kehuPukek);
  kofa.position.set(kanto, l6da + 0o2/0o10, ksoko);
  kofa.castShadow = true;
  hate2.add(kofa);
  const pukaz = new THREE.Mesh(new RoundedBoxGeometry(sefini + 0o1/0o20, 0o1/0o20, jufu + 0o1/0o20, 0o3, 0o1/0o10), pukazPukek);
  pukaz.position.set(kanto, l6da + 0o2/0o10 + 0o3/0o20 - 0o1/0o40 - 0o1/0o100, ksoko);
  pukaz.castShadow = true;
  hate2.add(pukaz);
  tlunakXa3eK6liq(hate2, kanto, ksoko, l6da, sefini, jufu);
}

export function tlunakKofaCacap2baz2(
  hate2: THREE.Group,
  kanto: number, ksoko: number, l6da: number,
  kofaCacap2baz2Pukek: THREE.MeshStandardMaterial,
  pukazPukek: THREE.Material = kuhalKofaPukaz,
  tafkaq = 0o0
): void {
  const kofaCacap2baz2 = new THREE.Mesh(new RoundedBoxGeometry(0o12/0o10, 0o3/0o10, 0o4/0o10, 0o3, 0o1/0o20), kofaCacap2baz2Pukek);
  kofaCacap2baz2.position.set(kanto, l6da + 0o3/0o20, ksoko);
  kofaCacap2baz2.rotation.y = tafkaq;
  kofaCacap2baz2.castShadow = true;
  hate2.add(kofaCacap2baz2);
  const pukaz = new THREE.Mesh(new RoundedBoxGeometry(0o12/0o10 + 0o1/0o20, 0o1/0o20, 0o4/0o10 + 0o1/0o20, 0o3, 0o1/0o10), pukazPukek);
  pukaz.position.set(kanto, l6da + 0o3/0o20 + 0o3/0o20 - 0o1/0o40 - 0o1/0o100, ksoko);
  pukaz.rotation.y = tafkaq;
  pukaz.castShadow = true;
  hate2.add(pukaz);
  tlunakXa3eK6liq(hate2, kanto, ksoko, l6da, 0o12/0o10, 0o4/0o10);
}

export function tlunakKofaMangx(
  hate2: THREE.Group,
  kanto: number, ksoko: number, l6da: number,
  kehuPukek: THREE.MeshStandardMaterial,
  pukazPukek: THREE.Material,
  namaTlVek2fe = false
): void {
  tlunakKofa(hate2, kanto, ksoko, l6da, 0o16/0o10, 0o12/0o10, kehuPukek, pukazPukek);
  const kofaCacap2baz2X2pa: [ number, number ][] = namaTlVek2fe
    ? [ [ 0o14/0o10, 0o0 ], [ -0o14/0o10, 0o0 ], [ 0o0, 0o12/0o10 ] ]
    : [ [ 0o14/0o10, 0o0 ], [ -0o14/0o10, 0o0 ], [ 0o0, 0o12/0o10 ], [ 0o0, -0o12/0o10 ] ];
  for ( const [ kantoKozonu, ksokoKozonu ] of kofaCacap2baz2X2pa ) {
    tlunakKofaCacap2baz2(hate2, kanto + kantoKozonu, ksoko + ksokoKozonu, l6da, kehuPukek, pukazPukek, ksokoKozonu === 0o0 ? Math.PI / 0o2 : 0o0);
  }
}
