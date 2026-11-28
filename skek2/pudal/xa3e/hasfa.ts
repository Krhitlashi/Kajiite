// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃʞᴜ 📃 ⧽≻

import * as THREE from "three";
import { qumuAsfaG2boCac2sex } from "../../p6kpu/cac2sex/asfa-fc2q.js";
import { kf2AsfanTrunkanCac2sex } from "../../p6kpu/cac2sex/asfa-sost2cel2sai.js";
import { kf2AsfanTrunkanBumpanCac2sex } from "../../p6kpu/cac2sex/asfa-sost2cel2sai-tok.js";
import { qumuAsfaSost2cel2saiCac2sex } from "../../p6kpu/cac2sex/asfa-sost2cel2sai-xabe.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { vepaqAsfaKek, vepaqTanekFc2qHasoza } from "./fhac2q.js";
import { HASOZAQAQUN2, PSAZSOST2CEL2SAIKA5IK, hasozaKa5ikLam2v } from "./hasoza.js";
import { N2kKp6taf, n2kKfekoc2kai, kf2C23uK6h6, sakxoC23uRaqa, type Cel2Raqa } from "./raqa.js";
import { bs2, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";

export function vepaqAsfaXa3e(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[]
): void {
  vepaqXabeTu5ekaniRaqa(qena, vem2, l6daRaqa, s2tonaK6si, s2tonaK6h6, s2tonaPaq,
    qumuAsfaG2boCac2sex(true), 0o75/0o100, 0o15, 0o5/0o20, true, 0o53104, hatBs2);
}

export function vepaqAsfaXabe(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[]
): void {
  vepaqXabeTu5ekaniRaqa(qena, vem2, l6daRaqa, s2tonaK6si, s2tonaK6h6, s2tonaPaq,
    qumuAsfaG2boCac2sex(), 0o135/0o100, 0o13, 0o21/0o100, false, 0o53114, hatBs2);
}

function vepaqXabeTu5ekaniRaqa(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  cac2sex: THREE.CanvasTexture,
  l6da: number,
  k2fe: number,
  h6w6: number,
  kcakca: boolean,
  tk2ni: number,
  hatBs2?: readonly Bs2[]
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);

  const pukek = new THREE.MeshStandardMaterial({ map: cac2sex, alphaTest: 0o4/0o10, side: THREE.DoubleSide, roughness: 0o1 });
  const xabe = new THREE.InstancedMesh(
    vepaqAsfaKek(l6da, k2fe, h6w6, kcakca), pukek, vem2);

  const hatC23u = kf2C23uK6h6(Math.max(0o4, Math.floor(vem2 / 0o20)), 0o600, sakxoCasacakai, s2tonaK6si);
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o4);
  let xabeK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( xabeK2fe < vem2 && vatsel2ni++ < 0o10000 ) {
    const c23u = sakxoC23uRaqa(sakxoCasacakai, hatC23u);
    const raq = c23u.raq;
    const kaq = c23u.kaq;
    if ( Math.abs(raq) > 0o600 || Math.abs(kaq) > 0o600 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) ) continue;
    if ( s2tonaK6h6(raq, kaq, 0o2) ) continue;
    if ( s2tonaPaq(raq, kaq, 0o2) ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o2) ) continue;

    const p6zukani = 0o6/0o10 + sakxoCasacakai() * 0o6/0o10;
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    raqaQoxa.compose(new THREE.Vector3(raq, l6daRaqa(raq, kaq), kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    xabe.setMatrixAt(xabeK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  xabe.count = xabeK2fe;
  xabe.instanceMatrix.needsUpdate = true;
  qena.add(xabe);
}

export function vepaqPuf2AsfaXabe(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaCel2: Cel2Raqa[] = [],
  hatBs2?: readonly Bs2[]
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(0o53120);
  const hatPudal = [
    { sost2cel2saiL6da: 0o74/0o10, hasozaL6da: 0o73/0o10, hasozaSefini: 0o16/0o10, k2fe: 0o10, s2sabo: 0o10/0o10, kcakca: false },
    { sost2cel2saiL6da: 0o56/0o10, hasozaL6da: 0o54/0o10, hasozaSefini: 0o12/0o10, k2fe: 0o6, s2sabo: 0o4/0o10, kcakca: true },
    { sost2cel2saiL6da: 0o124/0o10, hasozaL6da: 0o43/0o10, hasozaSefini: 0o12/0o10, k2fe: 0o5, s2sabo: 0o11/0o10, kcakca: false },
  ];
  const tanekVem2 = [ 0o2, 0o3, 0o4 ];
  const hasozaHavecax2lani = hatPudal.map(( pudal, pudalK2fe ) => vepaqTanekFc2qHasoza(pudal, tanekVem2[pudalK2fe]));
  const sost2cel2saiHavecax2lani = hatPudal.map(pudal => new THREE.CylinderGeometry(
    PSAZSOST2CEL2SAIKA5IK.teru, PSAZSOST2CEL2SAIKA5IK.psaz, pudal.sost2cel2saiL6da, 0o7));
  const sost2cel2saiHatPukek = hatPudal.map(( xaqadi, pudalK2fe ) => new THREE.MeshStandardMaterial({
    map: kf2AsfanTrunkanCac2sex(), bumpMap: kf2AsfanTrunkanBumpanCac2sex(),
    bumpScale: 0o6/0o10, color: [ 0xffffff, 0xf8f0f8, 0xe8e0e8 ][pudalK2fe], roughness: 0o7/0o10,
  }));
  const hasozaHatPukek = hatPudal.map(pudal => new THREE.MeshStandardMaterial({
    map: qumuAsfaSost2cel2saiCac2sex(pudal.kcakca), alphaTest: 0o4/0o10, side: THREE.DoubleSide, roughness: 0o1,
  }));
  const k2fe = hatPudal.map(() => Math.ceil(vem2 / hatPudal.length));
  const hasost2cel2sai = sost2cel2saiHavecax2lani.map(( cecax2l, pudalK2fe ) => new THREE.InstancedMesh(cecax2l, sost2cel2saiHatPukek[pudalK2fe], k2fe[pudalK2fe]));
  const hasoza = hasozaHavecax2lani.map(( cecax2l, pudalK2fe ) => new THREE.InstancedMesh(cecax2l, hasozaHatPukek[pudalK2fe], k2fe[pudalK2fe]));
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const neq2qK2fe = hatPudal.map(() => 0o0);
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o4);
  let hatsale1a = 0o0;
  const hatC23u = kf2C23uK6h6(Math.max(0o4, Math.floor(vem2 / 0o20)), 0o600, sakxoCasacakai, s2tonaK6si);

  while ( neq2qK2fe.reduce(( vem2Kozu, vem2Soza ) => vem2Kozu + vem2Soza, 0o0) < vem2 && hatsale1a++ < 0o10000 ) {
    const c23u = sakxoC23uRaqa(sakxoCasacakai, hatC23u);
    const raq = c23u.raq;
    const kaq = c23u.kaq;
    if ( Math.abs(raq) > 0o600 || Math.abs(kaq) > 0o600 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o3) || s2tonaPaq(raq, kaq, 0o3) ) continue;
    let hatsiike = !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o146/0o100 * 0o2 + 0o3);
    if ( !hatsiike ) {
      for ( const cel2 of s2tonaCel2 ) {
        if ( Math.hypot(raq - cel2.raq, kaq - cel2.kaq) <
          ( cel2.ka5ik ?? hasozaKa5ikLam2v(cel2.p6zukani) ) + 0o146/0o100 + HASOZAQAQUN2 ) { hatsiike = true; break; }
      }
    }
    if ( hatsiike ) continue;

    let pudalK2fe = ( sakxoCasacakai() * hatPudal.length ) | 0o0;
    if ( neq2qK2fe[pudalK2fe] >= k2fe[pudalK2fe] ) {
      pudalK2fe = neq2qK2fe.findIndex(( neq2qVem2, pudalK2feP2sadi ) => neq2qVem2 < k2fe[pudalK2feP2sadi]);
      if ( pudalK2fe < 0o0 ) break;
    }
    const pudal = hatPudal[pudalK2fe];
    const p6zukani = 0o5/0o10 + sakxoCasacakai() * 0o11/0o10;
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    const l6da = l6daRaqa(raq, kaq);
    const sost2cel2saiKozunuL6da = l6da + pudal.sost2cel2saiL6da * p6zukani / 0o2;
    const hasozaKozunuL6da = l6da;
    raqaQoxa.compose(new THREE.Vector3(raq, sost2cel2saiKozunuL6da, kaq), tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    hasost2cel2sai[pudalK2fe].setMatrixAt(neq2qK2fe[pudalK2fe], raqaQoxa);
    const tsije = 0o73/0o100 + sakxoCasacakai() * 0o5/0o100;
    weh2.setRGB(tsije, tsije * 0o77/0o100, tsije * 0o101/0o100);
    hasost2cel2sai[pudalK2fe].setColorAt(neq2qK2fe[pudalK2fe], weh2);
    raqaQoxa.compose(new THREE.Vector3(raq, hasozaKozunuL6da, kaq), tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    hasoza[pudalK2fe].setMatrixAt(neq2qK2fe[pudalK2fe], raqaQoxa);
    neq2qK2fe[pudalK2fe]++;
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hasost2cel2sai.forEach(( mesh, pudalK2fe ) => {
    mesh.count = neq2qK2fe[pudalK2fe]; mesh.instanceMatrix.needsUpdate = true; mesh.castShadow = true; qena.add(mesh);
    if ( mesh.instanceColor ) mesh.instanceColor.needsUpdate = true;
  });
  hasoza.forEach(( mesh, pudalK2fe ) => { mesh.count = neq2qK2fe[pudalK2fe]; mesh.instanceMatrix.needsUpdate = true; mesh.castShadow = true; qena.add(mesh); });
}
