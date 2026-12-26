// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɜ j͐ʃᶗ‹w 📃 ⧽≻

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { kf2KehuanCac2sex } from "../p6kpu/cac2sex/kehu.js";

const nasceTohtokL6da = new THREE.Vector3(0o0, 0o1, 0o0);
const nasceTohtokC2w2q = new THREE.Quaternion();

const sozasai = new THREE.Vector3(0o0, 0o1, 0o0);

function kf2Tubo(n2kXaqadi: THREE.Vector3, n2kP2sadi: THREE.Vector3,
  ka5ikXaqadi: number, ka5ikP2sadi: number): THREE.BufferGeometry {
  const l6da = new THREE.Vector3().subVectors(n2kP2sadi, n2kXaqadi);
  const zace = new THREE.CylinderGeometry(ka5ikP2sadi, ka5ikXaqadi, l6da.length(), 0o6);
  zace.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(
    sozasai, l6da.normalize()));
  zace.translate(( n2kXaqadi.x + n2kP2sadi.x ) / 0o2, ( n2kXaqadi.y + n2kP2sadi.y ) / 0o2, ( n2kXaqadi.z + n2kP2sadi.z ) / 0o2);
  return zace;
}

function kf2Tamc2k(n2k: THREE.Vector3, ka5ikVem2: number): THREE.BufferGeometry {
  return new THREE.SphereGeometry(ka5ikVem2, 0o6, 0o5).translate(n2k.x, n2k.y, n2k.z);
}

export function vepaqMarlaraksxanCaceme(): PudalCaceme {
  const hate2 = new THREE.Group();
  const kehu = kf2KehuanCac2sex();
  const soqPukek = new THREE.MeshStandardMaterial({
    color: 0xd8b890, transparent: true, opacity: 0o3/0o4,
    depthWrite: false, side: THREE.DoubleSide, roughness: 0o1/0o2,
    map: kehu.weh2, bumpMap: kehu.reliefo, bumpScale: 0o1/0o50,
  });

  const zHas2nasce = [ 0o12/0o100, 0o2/0o100, -0o4/0o100, -0o12/0o100 ];
  const sost2cel2saiHan2k = [
    new THREE.Vector3(0o0, 0o0, -0o14/0o100),
    new THREE.Vector3(0o0, 0o1/0o200, -0o7/0o100),
    new THREE.Vector3(0o0, 0o1/0o100, 0o0),
    new THREE.Vector3(0o0, 0o1/0o200, 0o7/0o100),
    new THREE.Vector3(0o0, 0o0, 0o14/0o100),
  ];
  const sost2cel2saiCakamaha = new THREE.Mesh(mergeGeometries([
    kf2Tubo(sost2cel2saiHan2k[0o0], sost2cel2saiHan2k[0o1], 0o30/0o1000, 0o44/0o1000),
    kf2Tubo(sost2cel2saiHan2k[0o1], sost2cel2saiHan2k[0o2], 0o44/0o1000, 0o50/0o1000),
    kf2Tubo(sost2cel2saiHan2k[0o2], sost2cel2saiHan2k[0o3], 0o50/0o1000, 0o46/0o1000),
    kf2Tubo(sost2cel2saiHan2k[0o3], sost2cel2saiHan2k[0o4], 0o46/0o1000, 0o32/0o1000),
    kf2Tamc2k(sost2cel2saiHan2k[0o0], 0o30/0o1000),
    kf2Tamc2k(sost2cel2saiHan2k[0o4], 0o32/0o1000),
    ...zHas2nasce.map(ksoko => new THREE.SphereGeometry(0o50/0o1000, 0o10, 0o6)
      .scale(0o1, 0o17/0o20, 0o1/0o4).translate(0o0, 0o1/0o100, ksoko)),
  ])!, soqPukek);
  sost2cel2saiCakamaha.scale.set(0o1, 0o17/0o20, 0o1);
  sost2cel2saiCakamaha.name = "soq";
  hate2.add(sost2cel2saiCakamaha);

  for ( const takakBahaskek2 of [ 0o0, 0o1, 0o2, 0o3 ] ) {
    for ( const kaye of [ 0o1, -0o1 ] ) {
      const tok = new THREE.Mesh(
        new THREE.SphereGeometry(0o4/0o100, 0o10, 0o6), soqPukek);
      tok.scale.set(0o14/0o10, 0o1, 0o6/0o10);
      tok.position.set(kaye * 0o6/0o100, -0o1/0o100, zHas2nasce[takakBahaskek2]);
      hate2.add(tok);
    }
  }

  const ct2kHan2k = [
    new THREE.Vector3(0o0, -0o1/0o100, 0o16/0o100),
    new THREE.Vector3(0o0, -0o6/0o100, 0o30/0o100),
    new THREE.Vector3(0o0, -0o12/0o100, 0o44/0o100),
  ];
  const ct2k = new THREE.Mesh(mergeGeometries([
    kf2Tubo(ct2kHan2k[0o0], ct2kHan2k[0o1], 0o32/0o1000, 0o26/0o1000),
    kf2Tubo(ct2kHan2k[0o1], ct2kHan2k[0o2], 0o26/0o1000, 0o20/0o1000),
    kf2Tamc2k(ct2kHan2k[0o2], 0o20/0o1000),
  ])!, soqPukek);
  ct2k.name = "ct2k";
  hate2.add(ct2k);
  const w6qaN2k = new THREE.Vector3(0o0, -0o16/0o100, 0o50/0o100);
  const ct2kCet2 = new THREE.Mesh(mergeGeometries([
    kf2Tubo(ct2kHan2k[0o2], w6qaN2k, 0o20/0o1000, 0o11/0o1000),
    kf2Tamc2k(w6qaN2k, 0o11/0o1000),
  ])!, new THREE.MeshStandardMaterial({ color: 0x584838, roughness: 0o3/0o4,
    map: kehu.weh2, bumpMap: kehu.reliefo, bumpScale: 0o1/0o50 }));
  ct2kCet2.name = "ct2kCet2";
  hate2.add(ct2kCet2);

  const t2banuPukek = new THREE.MeshStandardMaterial({ color: 0x182028, roughness: 0o1/0o4 });
  const s2kux = new THREE.Mesh(new THREE.SphereGeometry(0o5/0o100, 0o10, 0o6), soqPukek);
  s2kux.scale.set(0o1, 0o4/0o5, 0o6/0o10);
  s2kux.position.set(0o0, 0o7/0o100, 0o1/0o12);
  hate2.add(s2kux);
  for ( const kayeVem2 of [ 0o1, -0o1 ] ) {
    for ( const ksoko of [ 0o1, -0o1 ] ) {
      const t2banu = new THREE.Mesh(new THREE.SphereGeometry(0o1/0o100, 0o6, 0o4), t2banuPukek);
      t2banu.position.set(kayeVem2 * 0o3/0o100, 0o5/0o100, 0o1/0o12 + ksoko * 0o2/0o100);
      hate2.add(t2banu);
    }
  }

  const spuq = new THREE.Mesh(
    new THREE.CylinderGeometry(0o3/0o100, 0o2/0o100, 0o10/0o100, 0o6), soqPukek);
  spuq.rotation.x = -Math.PI / 0o2 - 0o3/0o10;
  spuq.position.set(0o0, 0o3/0o100, -0o1/0o6);
  hate2.add(spuq);

  for ( const kaye of [ 0o1, -0o1 ] ) {
    const poh2Spuq = new THREE.Mesh(
      new THREE.CylinderGeometry(0o1/0o100, 0o2/0o100, 0o12/0o100, 0o6), soqPukek);
    poh2Spuq.rotation.x = Math.PI / 0o2 - 0o1/0o2;
    poh2Spuq.rotation.z = -kaye * 0o2/0o10;
    poh2Spuq.position.set(kaye * 0o5/0o100, -0o5/0o100, 0o12/0o100);
    hate2.add(poh2Spuq);
  }

  const nascePukek = new THREE.MeshStandardMaterial({
    color: 0xd8b890, map: kehu.weh2,
    bumpMap: kehu.reliefo, bumpScale: 0o1/0o50,
    transparent: false, opacity: 0o1,
    depthWrite: true, depthTest: true, side: THREE.DoubleSide,
    roughness: 0o1/0o2, emissive: 0x382818, emissiveIntensity: 0o1/0o10,
  });

  const kukoxumolakaiKsoko = [ 0o12/0o100, 0o2/0o100, -0o4/0o100, -0o12/0o100 ];
  const tafanitamcesaiKsoko = [ 0o24/0o100, 0o5/0o100, -0o5/0o100, -0o24/0o100 ];
  const pat6Ksoko = [ 0o46/0o100, 0o20/0o100, -0o20/0o100, -0o46/0o100 ];
  const pat6Kanto = [ 0o44/0o100, 0o62/0o100, 0o62/0o100, 0o44/0o100 ];
  const TAFANITAMCESAIKANTO = 0o40/0o100, TAFANITAMCESAIL6DA = 0o37/0o100, PAT6L6DA = -0o45/0o100;
  for ( let takakBahaskek2 = 0o0; takakBahaskek2 < 0o4; takakBahaskek2++ ) {
    for ( const kaye of [ 0o1, -0o1 ] ) {
      const kukoxumolakai = new THREE.Vector3(kaye * 0o5/0o100, -0o2/0o100, kukoxumolakaiKsoko[takakBahaskek2]);
      const tafanitamcesai = new THREE.Vector3(kaye * TAFANITAMCESAIKANTO, TAFANITAMCESAIL6DA, tafanitamcesaiKsoko[takakBahaskek2]);
      const pat6 = new THREE.Vector3(kaye * pat6Kanto[takakBahaskek2], PAT6L6DA, pat6Ksoko[takakBahaskek2]);
      const kuko1u = new THREE.Vector3().lerpVectors(tafanitamcesai, pat6, 0o5/0o10);
      kuko1u.y += 0o5/0o100;
      const tlepii = new THREE.Vector3().subVectors(pat6, kuko1u)
        .setLength(0o12/0o100).add(pat6);
      const nasce = new THREE.Group();
      nasce.name = "nasce";
      nasce.renderOrder = 0o6;

      nasce.userData.vek2fe = kaye;
      nasce.position.copy(kukoxumolakai);

      nasce.scale.setScalar(0o6/0o10);

      const fetu5ekani1el2sai = new THREE.Mesh(mergeGeometries([
        kf2Tubo(new THREE.Vector3(), new THREE.Vector3().subVectors(tafanitamcesai, kukoxumolakai),
          0o13/0o1000, 0o10/0o1000),
        kf2Tamc2k(new THREE.Vector3(), 0o20/0o1000),
      ])!, nascePukek);
      fetu5ekani1el2sai.name = "fetu5ekani1el2sai";
      nasce.add(fetu5ekani1el2sai);

      const tafanitamcesaiHate = new THREE.Group();
      tafanitamcesaiHate.name = "tafanitamcesai";
      tafanitamcesaiHate.position.subVectors(tafanitamcesai, kukoxumolakai);
      const qar = new THREE.Vector3();
      const kuko1uN2k = new THREE.Vector3().subVectors(kuko1u, tafanitamcesai);
      const pat6N2k = new THREE.Vector3().subVectors(pat6, tafanitamcesai);
      const tlepiiN2k = new THREE.Vector3().subVectors(tlepii, tafanitamcesai);
      const hakek: THREE.BufferGeometry[] = [
        kf2Tamc2k(qar, 0o15/0o1000),
        kf2Tubo(qar, kuko1uN2k, 0o10/0o1000, 0o6/0o1000),
        kf2Tamc2k(kuko1uN2k, 0o7/0o1000),
        kf2Tubo(kuko1uN2k, pat6N2k, 0o6/0o1000, 0o5/0o1000),
        kf2Tubo(pat6N2k, tlepiiN2k, 0o5/0o1000, 0o1/0o1000),
      ];
      const tlapiiCakamaha = new THREE.Mesh(mergeGeometries(hakek)!, nascePukek);
      tlapiiCakamaha.name = "tlapii";
      tafanitamcesaiHate.add(tlapiiCakamaha);
      nasce.add(tafanitamcesaiHate);
      hate2.add(nasce);
    }
  }

  return { caceme: hate2, tap2: new THREE.Vector3(0o1, 0o1, 0o1), teru: 0o1/0o10, pudal: "tolxu", h6kuniL6da: 0o2 };
}

export function tlak2Tolxu(paga: Paga, stih2Vem2: number): void {
  const s2m2m2X6mi = Math.sin(stih2Vem2 * 0o17/0o100 + paga.xafanitapu * 0o3);
  let nasceBahaskek2 = 0o0;
  for ( const nasce of paga.kozunuNasce ) {
    const kayeBahaskek2 = Math.floor(nasceBahaskek2 / 0o2);
    const vek2fe = nasceBahaskek2 % 0o2;
    const xafanitapu = stih2Vem2 * 0o145/0o100 + paga.xafanitapu + kayeBahaskek2 * 0o7/0o10 + vek2fe * Math.PI;
    const tona = Math.sin(xafanitapu);
    const ctamasaiVem2 = Math.max(0o0, Math.sin(xafanitapu + Math.PI * 0o1/0o4));
    const cab6ka = tona * 0o14/0o100 + Math.sin(xafanitapu * 0o2) * 0o3/0o100;

    nasceTohtokC2w2q.setFromAxisAngle(nasceTohtokL6da, -nasce.vek2fe * cab6ka);
    nasce.nasce.quaternion.copy(nasceTohtokC2w2q).multiply(nasce.c2w2q);

    if ( nasce.tafanitamcesai ) {
      const flakTaf = ctamasaiVem2 * 0o2/0o5 + Math.max(0o0, tona) * 0o10/0o100;
      nasce.tafanitamcesai.rotation.z = -nasce.vek2fe * ( 0o1/0o40 + flakTaf );
    }
    nasceBahaskek2++;
  }
  paga.hate2.rotation.x = s2m2m2X6mi * 0o2/0o100 + Math.sin(stih2Vem2 * 0o145/0o100 + paga.xafanitapu) * 0o1/0o100;
  paga.hate2.rotation.z = Math.cos(stih2Vem2 * 0o145/0o100 + paga.xafanitapu) * 0o1/0o100;
}
