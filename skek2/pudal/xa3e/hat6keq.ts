// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ɭʃэ ſɭɔȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2RokenCac2sex } from "../../p6kpu/cac2sex/t6keq.js";
import { kf2RokenBumpanCac2sex } from "../../p6kpu/cac2sex/t6keq-tok.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { jaqoHaga, sakxoNalaRaqa, sefiniP2somani, type Cel2Raqa } from "./raqa.js";
import { bs2, tsasa, tsasaVem2, SKULPTA as SKULPTAVEM2, SKULPTAPASO,
  SKULPTAORIGINO, tsekeC2h2Nala, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { baz2Tona as s2qenaTona } from "../../../kanta/k2fe/fkabe.js";
import { tlunakXa3eK6liqC2q } from "./xa3e-k6liq.js";

export function vepaqHat6keqQoxaKefou(tk2ni = 0o1): THREE.BufferGeometry {
  const cecax2l = new THREE.SphereGeometry(0o100, 0o20, 0o10);
  const haxekuxa = cecax2l.attributes.position;
  for ( let tom6K2fe = 0o0; tom6K2fe < haxekuxa.count; tom6K2fe++ ) {
    let raq = haxekuxa.getX(tom6K2fe), l6da = haxekuxa.getY(tom6K2fe), kaq = haxekuxa.getZ(tom6K2fe);
    const h6kuni = Math.hypot(raq, l6da, kaq) || 0o1;
    const neberekRaq = raq / h6kuni, neberekL6da = l6da / h6kuni, neberekKaq = kaq / h6kuni;

    const kf2X6mi = ( qan2kRaq: number, qan2kL6da: number, qan2kKaq: number, xafanitapu: number ): number =>
      Math.sin(( neberekRaq * qan2kRaq + neberekL6da * qan2kL6da + neberekKaq * qan2kKaq ) * 0o2 + xafanitapu + tk2ni * 0o55/0o100);
    const ka5ik = 0o1
      + 0o11/0o100 * kf2X6mi(0o1, 0o55/0o100, 0o15/0o40, 0o0)
      + 0o3/0o40 * kf2X6mi(0o1/0o2, 0o123/0o100, 0o35/0o40, 0o103/0o40)
      + 0o1/0o20 * kf2X6mi(0o155/0o100, 0o15/0o40, 0o43/0o40, 0o423/0o100);
    raq *= ka5ik; kaq *= ka5ik;
    l6da *= ka5ik * 0o7/0o10;
    if ( l6da < 0o0 ) l6da *= 0o63/0o100;
    haxekuxa.setXYZ(tom6K2fe, raq, l6da, kaq);
  }
  cecax2l.computeVertexNormals();
  return cecax2l;
}

export function kf2Hat6keqPukek(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    roughness: 0o35/0o40, metalness: 0o0,
    map: kf2RokenCac2sex(),
    bumpMap: kf2RokenBumpanCac2sex(), bumpScale: 0o1/0o20,
  });
}

export function vepaqJaqoHat6keq(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o2303600,
  raqKozunu = 0o0,
  sefiniRaqa = 0o340,
  kaqXaqadi = 0o26000,
  kaqH6kuni = 0o16000,
  hatBs2?: readonly Bs2[],
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const HAT6KEQQOXAVEM2 = 0o3;
  const hat6keqPukek = kf2Hat6keqPukek();
  const hatHat6keqCakamaha: THREE.InstancedMesh[] = [];
  const hatHat6keqVem2 = new Int32Array(HAT6KEQQOXAVEM2);
  for ( let qoxaK2fe = 0o0; qoxaK2fe < HAT6KEQQOXAVEM2; qoxaK2fe++ ) {
    const cakamaha = new THREE.InstancedMesh(vepaqHat6keqQoxaKefou(0o7 + qoxaK2fe * 0o31),
      hat6keqPukek, vem2);
    cakamaha.userData.k2n2 = "t6keq";
    cakamaha.count = 0o0;
    hatHat6keqCakamaha.push(cakamaha);
  }

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();

  const weh2Csara = [ 0xf0f0f0, 0xffffff, 0xe8e8e0, 0xf0f0e8, 0xe8e8e0, 0xe8f0e0 ];
  const neq2qHat6keq: Cel2Raqa[] = [];
  let hat6keqK2fe = 0o0;
  let vatsel2ni = 0o0;

  const kaqH6w6 = ( kaq: number ): number => s2qenaTona(kaqXaqadi, kaqXaqadi + 0o2000, kaq);
  const raqTu5ekani = ( kaq: number ): number => sefiniP2somani(sefiniRaqa, kaq, kaqH6w6);
  const hat6keqKnocal = ( l6da: number ): number => s2qenaTona(0o1600, 0o3000, l6da);

  while ( hat6keqK2fe < vem2 && vatsel2ni++ < 0o10000 ) {
    const nalaRaqa = sakxoNalaRaqa(sakxoCasacakai);
    const kaq = nalaRaqa?.kaq ?? kaqXaqadi + sakxoCasacakai() * kaqH6kuni;
    if ( !nalaRaqa && sakxoCasacakai() > kaqH6w6(kaq) ) continue;
    const raq = nalaRaqa?.raq ?? raqKozunu + ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * raqTu5ekani(kaq);
    if ( Math.hypot(raq, kaq) < 0o11000 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( !nalaRaqa && sakxoCasacakai() > hat6keqKnocal(l6daRaqa(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o200) ) continue;
    if ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o200) ) continue;
    if ( jaqoHaga(l6daRaqa, raq, kaq) > 0o1 ) continue;

    const p6zukL6da = 0o50 + sakxoCasacakai() * 0o50;

    const p6zukRaq = p6zukL6da * ( 0o33/0o4000 + sakxoCasacakai() * 0o23/0o10000 );
    const p6zukKaq = p6zukL6da * ( 0o33/0o4000 + sakxoCasacakai() * 0o23/0o10000 );
    tafkaqRaqa.set(sakxoCasacakai() * 0o15/0o40, sakxoCasacakai() * Math.PI * 0o2, sakxoCasacakai() * 0o15/0o40);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    const l6da = l6daRaqa(raq, kaq);
    raqaQoxa.compose(new THREE.Vector3(raq, l6da + p6zukL6da * 0o2/0o10, kaq),
      tafkaqS2sabo,
      new THREE.Vector3(p6zukRaq, p6zukL6da * 0o11/0o1200, p6zukKaq));
    const qoxaK2fe = ( sakxoCasacakai() * HAT6KEQQOXAVEM2 ) | 0o0;
    const cakamaha = hatHat6keqCakamaha[qoxaK2fe];
    cakamaha.setMatrixAt(hatHat6keqVem2[qoxaK2fe], raqaQoxa);
    cakamaha.setColorAt(hatHat6keqVem2[qoxaK2fe],
      weh2.setHex(weh2Csara[( sakxoCasacakai() * weh2Csara.length ) | 0o0]));
    hatHat6keqVem2[qoxaK2fe]++;
    neq2qHat6keq.push({ raq, kaq, l6da: l6da, p6zukani: p6zukL6da });
    tlunakXa3eK6liqC2q(raq, kaq, Math.min(0o100, p6zukL6da * 0o11/0o10));
    hat6keqK2fe++;
  }

  for ( let qoxaK2fe = 0o0; qoxaK2fe < HAT6KEQQOXAVEM2; qoxaK2fe++ ) {
    const cakamaha = hatHat6keqCakamaha[qoxaK2fe];
    cakamaha.count = hatHat6keqVem2[qoxaK2fe];
    cakamaha.instanceMatrix.needsUpdate = true;
    if ( cakamaha.instanceColor ) cakamaha.instanceColor.needsUpdate = true;
    qena.add(cakamaha);
  }
  return neq2qHat6keq;
}

export function vepaqNeq2qHat6keq(qena: THREE.Scene,
  raq: number, kaq: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  p6zukani: number,
  s2sabo = -0o1,
  tk2ni = 0o11
): THREE.InstancedMesh {
  const hat6keqCecax2l = vepaqHat6keqQoxaKefou(tk2ni);
  const hat6keq = new THREE.InstancedMesh(hat6keqCecax2l, kf2Hat6keqPukek(), 0o1);
  const weh2Csara = [ 0xf0f0f0, 0xffffff, 0xe8e8e0, 0xf0f0e8, 0xe8e8e0, 0xe8f0e0 ];
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  tafkaqRaqa.set(s2sabo >= 0o0 ? 0o0 : Math.random() * 0o15/0o40,
    s2sabo >= 0o0 ? s2sabo : Math.random() * Math.PI * 0o2,
    s2sabo >= 0o0 ? 0o0 : Math.random() * 0o15/0o40);
  tafkaqS2sabo.setFromEuler(tafkaqRaqa);
  const l6da = l6daRaqa(raq, kaq);

  const p6zukL6da = p6zukani * 0o11/0o12;
  const p6zukRaqKaq = p6zukani * ( 0o35/0o40 + Math.random() * 0o23/0o100 );
  raqaQoxa.compose(new THREE.Vector3(raq, l6da + p6zukL6da * 0o20, kaq),
    tafkaqS2sabo, new THREE.Vector3(p6zukRaqKaq, p6zukL6da, p6zukRaqKaq));
  hat6keq.setMatrixAt(0o0, raqaQoxa);
  hat6keq.setColorAt(0o0, weh2.setHex(weh2Csara[( Math.random() * weh2Csara.length ) | 0o0]));
  hat6keq.instanceMatrix.needsUpdate = true;
  if ( hat6keq.instanceColor ) hat6keq.instanceColor.needsUpdate = true;
  qena.add(hat6keq);
  return hat6keq;
}

export function vepaqSoqHat6keq(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(0o301625);
  const hat6keqCecax2l = vepaqHat6keqQoxaKefou(0o33);
  const hat6keq = new THREE.InstancedMesh(hat6keqCecax2l,
    kf2Hat6keqPukek(), vem2);
  hat6keq.userData.k2n2 = "t6keq";

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const weh2Csara = [ 0x88a090, 0x98a898, 0x88a090, 0xa8b890, 0xb8c8a0, 0x98a898 ];
  const neq2qHat6keq: Cel2Raqa[] = [];

  let tom6K2fe = 0o0;
  for ( let vatsel2ni = 0o0; tom6K2fe < vem2 && vatsel2ni < 0o40000; vatsel2ni++ ) {
    const nalaRaqa = sakxoNalaRaqa(sakxoCasacakai);
    const tafkaq = nalaRaqa ? 0o0 : sakxoCasacakai() * Math.PI * 0o2;
    const sakxoKa5ik = nalaRaqa ? 0o0 : 0o2200 + sakxoCasacakai() * 0o16000;
    const raq = nalaRaqa?.raq ?? Math.sin(tafkaq) * sakxoKa5ik;
    const kaq = nalaRaqa?.kaq ?? Math.cos(tafkaq) * sakxoKa5ik;
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o200)
      || ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o100) ) ) continue;

    const p6zukL6da = 0o40 + sakxoCasacakai() * 0o40;
    tafkaqRaqa.set(sakxoCasacakai() * 0o15/0o40, sakxoCasacakai() * Math.PI * 0o2, sakxoCasacakai() * 0o15/0o40);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    const l6da = l6daRaqa(raq, kaq);
    raqaQoxa.compose(new THREE.Vector3(raq, l6da + p6zukL6da * 0o2/0o10, kaq),
      tafkaqS2sabo,
      new THREE.Vector3(p6zukL6da * ( 0o35/0o4000 + sakxoCasacakai() * 0o15/0o4000 ),
        p6zukL6da * 0o7/0o1000,
        p6zukL6da * ( 0o35/0o4000 + sakxoCasacakai() * 0o15/0o4000 )));
    hat6keq.setMatrixAt(tom6K2fe, raqaQoxa);
    hat6keq.setColorAt(tom6K2fe++, weh2.setHex(weh2Csara[( sakxoCasacakai() * weh2Csara.length ) | 0o0]));
    neq2qHat6keq.push({ raq, kaq, l6da: l6da, p6zukani: p6zukL6da });
    tlunakXa3eK6liqC2q(raq, kaq, Math.min(0o100, p6zukL6da * 0o11/0o10));
  }

  hat6keq.count = tom6K2fe;
  hat6keq.instanceMatrix.needsUpdate = true;
  if ( hat6keq.instanceColor ) hat6keq.instanceColor.needsUpdate = true;

  qena.add(hat6keq);
  return neq2qHat6keq;
}

export function vepaqTu5ekaniHat6keq(qena: THREE.Scene,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(0o701234);
  const QOXAVEM2 = 0o3;
  const pukek = kf2Hat6keqPukek();
  const vem2Puf2 = SKULPTAVEM2 * 0o4;
  const hatCakamaha: THREE.InstancedMesh[] = [];
  const hat6keqVem2 = new Int32Array(QOXAVEM2);
  for ( let qoxaK2fe = 0o0; qoxaK2fe < QOXAVEM2; qoxaK2fe++ ) {
    const cakamaha = new THREE.InstancedMesh(vepaqHat6keqQoxaKefou(0o11 + qoxaK2fe * 0o27), pukek, vem2Puf2);
    cakamaha.userData.k2n2 = "t6keq";
    cakamaha.count = 0o0;
    hatCakamaha.push(cakamaha);
  }

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const weh2Csara = [ 0x98a0a0, 0x888890, 0xa8a8a8, 0x909898, 0xb0a898 ];
  const neq2qHat6keq: Cel2Raqa[] = [];
  const h6kuni = SKULPTAPASO;

  for ( let kaqK2fe = 0o0; kaqK2fe < SKULPTAVEM2; kaqK2fe++ ) {
    for ( let raqK2fe = 0o0; raqK2fe < SKULPTAVEM2; raqK2fe++ ) {
      const raq = SKULPTAORIGINO[0o0] + ( raqK2fe + 0o1/0o2 ) * h6kuni;
      const kaq = SKULPTAORIGINO[0o1] + ( kaqK2fe + 0o1/0o2 ) * h6kuni;
      if ( tsasa(raq, kaq) || !tsekeC2h2Nala(raq, kaq) ) continue;

      if ( !( tsasa(raq + h6kuni, kaq) || tsasa(raq - h6kuni, kaq)
        || tsasa(raq, kaq + h6kuni) || tsasa(raq, kaq - h6kuni) ) ) continue;
      if ( sakxoCasacakai() > 0o5/0o10 ) continue;
      const raqHat6keq = raq + ( sakxoCasacakai() - 0o1/0o2 ) * h6kuni * 0o7/0o10;
      const kaqHat6keq = kaq + ( sakxoCasacakai() - 0o1/0o2 ) * h6kuni * 0o7/0o10;
      const l6da = l6daRaqa(raqHat6keq, kaqHat6keq);
      if ( l6da < tsasaVem2(raqHat6keq, kaqHat6keq) - 0o10 ) continue;
      if ( s2tonaK6h6(raqHat6keq, kaqHat6keq, 0o100) ) continue;
      if ( s2tonaPaq && s2tonaPaq(raqHat6keq, kaqHat6keq, 0o100) ) continue;
      const p6zukL6da = 0o5/0o40 + sakxoCasacakai() * 0o5/0o40;
      const p6zukRaqKaq = p6zukL6da * ( 0o35/0o40 + sakxoCasacakai() * 0o15/0o40 );
      tafkaqRaqa.set(sakxoCasacakai() * 0o15/0o40, sakxoCasacakai() * Math.PI * 0o2, sakxoCasacakai() * 0o15/0o40);
      tafkaqS2sabo.setFromEuler(tafkaqRaqa);
      raqaQoxa.compose(new THREE.Vector3(raqHat6keq, l6da + p6zukL6da * 0o20, kaqHat6keq), tafkaqS2sabo,
        new THREE.Vector3(p6zukRaqKaq, p6zukL6da * 0o7/0o10, p6zukRaqKaq));
      const qoxaK2fe = ( sakxoCasacakai() * QOXAVEM2 ) | 0o0;
      if ( hat6keqVem2[qoxaK2fe] >= vem2Puf2 ) continue;
      hatCakamaha[qoxaK2fe].setMatrixAt(hat6keqVem2[qoxaK2fe], raqaQoxa);
      hatCakamaha[qoxaK2fe].setColorAt(hat6keqVem2[qoxaK2fe], weh2.setHex(weh2Csara[( sakxoCasacakai() * weh2Csara.length ) | 0o0]));
      hat6keqVem2[qoxaK2fe]++;
      neq2qHat6keq.push({ raq: raqHat6keq, kaq: kaqHat6keq, l6da: l6da, p6zukani: p6zukL6da });
      tlunakXa3eK6liqC2q(raqHat6keq, kaqHat6keq, Math.min(0o100, p6zukL6da * 0o110));
    }
  }

  for ( let qoxaK2fe = 0o0; qoxaK2fe < QOXAVEM2; qoxaK2fe++ ) {
    const cakamaha = hatCakamaha[qoxaK2fe];
    cakamaha.count = hat6keqVem2[qoxaK2fe];
    cakamaha.instanceMatrix.needsUpdate = true;
    if ( cakamaha.instanceColor ) cakamaha.instanceColor.needsUpdate = true;
    qena.add(cakamaha);
  }
  return neq2qHat6keq;
}
