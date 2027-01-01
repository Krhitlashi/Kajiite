// ≺⧼ ſɟэᶗ‹ ʌ ֭ſɭᴜ ſȷɹ ŋᷠᴜ 🍃 ⧽≻
import * as THREE from "three";
import { kf2Kox2qSlafCac2sex as kf2XcabenLikenanCac2sex } from "../../p6kpu/cac2sex/xcabe-f2ma.js";
import { kf2Kox2qSlafCac2sex as kf2FolisanLikenanCac2sex } from "../../p6kpu/cac2sex/slaf-f2ma.js";
import { kf2TokF2maCac2sex } from "../../p6kpu/cac2sex/fe1af-f2ma.js";
import { kf2LikenanCac2sex } from "../../p6kpu/cac2sex/f2ma.js";
import { kf2LikenanBumpanCac2sex } from "../../p6kpu/cac2sex/f2ma-tok.js";
import { kf2Bufehazace, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { N2kKp6taf, kf2KozuNeberek, n2kKfekoc2kai, sakxoNalaRaqa, sefiniP2somani, type Cel2Raqa } from "./raqa.js";
import { baz2Tona as s2qenaTona } from "../../../kanta/k2fe/fkabe.js";
import { bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { JAQOBS2, LOTABS2 } from "./habs2.js";

export function kf2F2maPukek(cac2sex: THREE.Texture): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map: cac2sex, alphaTest: 0o1/0o2, side: THREE.DoubleSide, roughness: 0o1 });
}

function p6zukaniQan2k(cecax2l: THREE.BufferGeometry, raq: number, l6da: number,
  sefini: number, cepuSefini = sefini): THREE.BufferGeometry {
  const qan2k = cecax2l.attributes.uv;
  for ( let qan2kK2fe = 0o0; qan2kK2fe < qan2k.count; qan2kK2fe++ ) {
    qan2k.setXY(qan2kK2fe, raq + qan2k.getX(qan2kK2fe) * sefini, l6da + qan2k.getY(qan2kK2fe) * cepuSefini);
  }
  return cecax2l;
}

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ j͑ʃͷ̗ᴜʞ 📃 ⟩
function vepaqF2maSlaf(slafK2fe: number, pal6: number, xaqadiKa5ik: number, xaqadiL6da: number,
  tafkaq: number, fkabe: number, vek2fe: number): THREE.BufferGeometry {
  const cecax2l = new THREE.PlaneGeometry(0o1, 0o1, vek2fe, vek2fe);
  const haxekuxa = cecax2l.attributes.position;
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
    const tapuVem2 = haxekuxa.getX(haxekuxaK2fe) * 0o2, sahakaniVem2 = haxekuxa.getY(haxekuxaK2fe) + 0o1/0o2;
    const l6da = xaqadiL6da + fkabe * ( Math.sin(sahakaniVem2 * Math.PI * 0o5/0o4)
      + tapuVem2 * tapuVem2 * sahakaniVem2 * 0o3/0o4 + sahakaniVem2 * sahakaniVem2 );
    haxekuxa.setXYZ(haxekuxaK2fe, tapuVem2 * pal6 / 0o2, l6da, xaqadiKa5ik + sahakaniVem2 * pal6);
  }
  cecax2l.rotateY(tafkaq);
  cecax2l.computeVertexNormals();
  return p6zukaniQan2k(cecax2l, slafK2fe % 0o2 / 0o2, slafK2fe < 0o2 ? 0o1/0o2 : 0o0, 0o1/0o2);
}

function vepaqF2maXet7(ka5ik: number, l6da: number): THREE.BufferGeometry {
  const cecax2l = new THREE.CircleGeometry(0o100, 0o12).rotateX(-Math.PI / 0o2).scale(ka5ik, 0o1, ka5ik);
  const haxekuxa = cecax2l.attributes.position;
  for ( let haxekuxaK2fe = 0o1; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) haxekuxa.setY(haxekuxaK2fe, l6da);
  cecax2l.computeVertexNormals();
  return p6zukaniQan2k(cecax2l, 0o41/0o60, 0o11/0o60, 0o6/0o40);
}

export function vepaqF2maSoqQoxa(sakxo: () => number = Math.random,
  hatanek: readonly ( readonly [ number, number, number, number ] )[] = [
    [ 0o13, 0o13/0o20, 0o5/0o20, 0o1 ], [ 0o10, 0o11/0o20, 0o1/0o10, 0o4 ], [ 0o5, 0o7/0o20, -0o1/0o20, 0o7 ],
  ], vek2fe = 0o4): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  hatanek.forEach(( [ slafVem2, pal6, xaqadiKa5ik, xaqadiL6da ], tanekK2fe ) => {
    const xafanitapu = sakxo() * Math.PI * 0o2;
    for ( let slafK2fe = 0o0; slafK2fe < slafVem2; slafK2fe++ ) {
      const tafkaq = xafanitapu + ( slafK2fe + ( sakxo() - 0o1/0o2 ) * 0o3/0o10 ) / slafVem2 * Math.PI * 0o2;
      hakek.push(vepaqF2maSlaf(( tanekK2fe + ( slafK2fe & 0o1 ) ) % 0o3, pal6 * ( 0o70 + sakxo() * 0o20 ),
        xaqadiKa5ik * ( 0o70 + sakxo() * 0o20 ), xaqadiL6da + sakxo(), tafkaq, 0o3 + sakxo() * 0o3, vek2fe));
    }
  });
  const xet7L6da = hatanek[hatanek.length - 0o1][0o3] + 0o11;
  for ( let xet7K2fe = 0o0; xet7K2fe < 0o5; xet7K2fe++ ) {
    const tafkaq = xet7K2fe * Math.PI * 0o2 * 0o47/0o100, h6kuni = xet7K2fe * 0o5;
    const ka5ik = 0o4/0o100 + sakxo() * 0o3/0o100;
    hakek.push(vepaqF2maXet7(ka5ik, ka5ik * 0o40)
      .translate(Math.cos(tafkaq) * h6kuni, xet7L6da - h6kuni / 0o4, Math.sin(tafkaq) * h6kuni));
  }
  return vakox2qB6Vecax2l(hakek);
}

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ ɭʃɜƽ 📃 ⟩
function vepaqF2maTok(xaqadi: THREE.Vector3, cet2: THREE.Vector3,
  xaqadiKa5ik: number, cet2Ka5ik: number, fkabe: number): THREE.BufferGeometry {
  const sahakani = xaqadi.distanceTo(cet2);
  const cecax2l = new THREE.CylinderGeometry(cet2Ka5ik, xaqadiKa5ik, sahakani, 0o6, 0o3, true).translate(0o0, sahakani / 0o2, 0o0);
  const haxekuxa = cecax2l.attributes.position;
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
    const l6daVem2 = haxekuxa.getY(haxekuxaK2fe) / sahakani;
    haxekuxa.setX(haxekuxaK2fe, haxekuxa.getX(haxekuxaK2fe) + Math.sin(l6daVem2 * Math.PI) * fkabe);
  }
  cecax2l.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0o0, 0o1, 0o0),
    cet2.clone().sub(xaqadi).normalize())).translate(xaqadi.x, xaqadi.y, xaqadi.z);
  cecax2l.computeVertexNormals();
  return p6zukaniQan2k(cecax2l, 0o0, 0o0, 0o1/0o2, Math.min(0o1, sahakani / 0o40));
}

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ ſɟᴜ ı],ɔ ŋᷠᴜ 📃 ⟩
function vepaqF2maCaxema(xaqadi: THREE.Vector3, ka5ik: number): THREE.BufferGeometry[] {
  const pukaz = new THREE.CylinderGeometry(ka5ik, ka5ik / 0o3, ka5ik * 0o3/0o2, 0o10, 0o1, true)
    .translate(xaqadi.x, xaqadi.y + ka5ik * 0o3/0o4, xaqadi.z);
  const sost2 = new THREE.CircleGeometry(ka5ik, 0o10).rotateX(-Math.PI / 0o2);
  sost2.attributes.position.setY(0o0, -ka5ik * 0o3/0o4);
  sost2.computeVertexNormals();
  sost2.translate(xaqadi.x, xaqadi.y + ka5ik * 0o3/0o2, xaqadi.z);
  return [ p6zukaniQan2k(pukaz, 0o0, 0o0, 0o1/0o2, 0o1/0o4), p6zukaniQan2k(sost2, 0o1/0o2, 0o0, 0o1/0o2) ];
}

export function vepaqFe1afSoqQoxa(): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const sost2cel2saiVem2 = 0o13;
  for ( let sost2cel2saiK2fe = 0o0; sost2cel2saiK2fe < sost2cel2saiVem2; sost2cel2saiK2fe++ ) {
    const tafkaq = sost2cel2saiK2fe * Math.PI * 0o2 * 0o47/0o100 + Math.random() / 0o2;
    const h6kuni = 0o24 * Math.sqrt(( sost2cel2saiK2fe + 0o1/0o2 ) / sost2cel2saiVem2);
    const l6da = ( 0o34/0o100 + Math.random() * 0o24/0o100 ) * ( 0o110 - h6kuni );
    const ka5ik = 0o7/0o4 + Math.random() * 0o3/0o4;
    const kozui = new THREE.Vector3(Math.cos(tafkaq) * h6kuni, -0o2, Math.sin(tafkaq) * h6kuni);
    const cet2 = new THREE.Vector3(kozui.x * 0o3/0o2, l6da * 0o5/0o10, kozui.z * 0o3/0o2);
    hakek.push(vepaqF2maTok(kozui, cet2, ka5ik * 0o5/0o4, ka5ik, ( Math.random() - 0o1/0o2 ) * 0o4));
    if ( sost2cel2saiK2fe % 0o3 === 0o2 ) {
      hakek.push(...vepaqF2maCaxema(cet2.setY(cet2.y - 0o1), ka5ik * 0o3));
      continue;
    }
    const tokVem2 = 0o2 + ( sost2cel2saiK2fe & 0o1 );
    for ( let tokK2fe = 0o0; tokK2fe < tokVem2; tokK2fe++ ) {
      const tokTafkaq = tafkaq + ( tokK2fe + Math.random() / 0o4 ) / tokVem2 * Math.PI * 0o2;
      const tokH6kuni = 0o4 + Math.random() * 0o4;
      const tokCet2 = new THREE.Vector3(cet2.x + Math.cos(tokTafkaq) * tokH6kuni,
        cet2.y + l6da * ( 0o3/0o10 + Math.random() / 0o4 ), cet2.z + Math.sin(tokTafkaq) * tokH6kuni);
      hakek.push(vepaqF2maTok(cet2.clone().setY(cet2.y - ka5ik), tokCet2, ka5ik * 0o7/0o10, ka5ik * 0o4/0o10, 0o1));
      const xet7Ka5ik = ka5ik * ( 0o7/0o10 + Math.random() / 0o2 );
      hakek.push(p6zukaniQan2k(new THREE.SphereGeometry(xet7Ka5ik, 0o10, 0o5)
        .scale(0o1, 0o6/0o10, 0o1).translate(tokCet2.x, tokCet2.y, tokCet2.z), 0o3/0o4, 0o5/0o10, 0o1/0o40, 0o2/0o10));
    }
  }
  return vakox2qB6Vecax2l(hakek);
}

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ ɭʃэ ſɭɔȝ 📃 ⟩
export function vepaqXcabeSoqQoxa(): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const kekVem2 = 0o3;
  const xafanitapu = Math.random() * Math.PI * 0o2;
  for ( let kekK2fe = 0o0; kekK2fe < kekVem2; kekK2fe++ ) {
    const ka5ik = ( 0o30 + Math.random() * 0o6 ) * ( 0o1 - kekK2fe * 0o3/0o20 );
    const kekTafkaq = xafanitapu + kekK2fe * Math.PI * 0o2/0o3, h6kuni = kekK2fe === 0o0 ? 0o0 : 0o26;
    const kekXafanitapu = Math.random() * Math.PI * 0o2;
    const t6keq = new THREE.SphereGeometry(0o1, 0o24, 0o6, 0o0, Math.PI * 0o2, 0o0, Math.PI * 0o5/0o10);
    const haxekuxa = t6keq.attributes.position, qan2k = t6keq.attributes.uv;
    for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
      const raq = haxekuxa.getX(haxekuxaK2fe), l6da = haxekuxa.getY(haxekuxaK2fe), kaq = haxekuxa.getZ(haxekuxaK2fe);
      const tafkaq = Math.atan2(kaq, raq), cepuTafkaq = Math.acos(Math.max(-0o1, Math.min(0o1, l6da)));
      const x6mi = 0o1 + 0o1/0o10 * Math.sin(tafkaq * 0o2 + kekXafanitapu) + 0o1/0o20 * Math.sin(tafkaq * 0o3 - kekXafanitapu);
      const soza = Math.sign(l6da) * Math.pow(Math.abs(l6da), 0o3/0o4);
      haxekuxa.setXYZ(haxekuxaK2fe, raq * x6mi * ka5ik, soza * ka5ik * 0o4/0o10, kaq * x6mi * ka5ik * 0o7/0o10);
      const qan2kKa5ik = cepuTafkaq / Math.PI * ka5ik * 0o7/0o400;
      qan2k.setXY(haxekuxaK2fe, 0o1/0o2 + Math.cos(tafkaq) * qan2kKa5ik + Math.cos(kekTafkaq) * h6kuni * 0o3/0o400,
        0o1/0o2 + Math.sin(tafkaq) * qan2kKa5ik + Math.sin(kekTafkaq) * h6kuni * 0o3/0o400);
    }
    t6keq.computeVertexNormals();
    t6keq.translate(Math.cos(kekTafkaq) * h6kuni, 0o0, Math.sin(kekTafkaq) * h6kuni);
    hakek.push(t6keq);
  }
  return vakox2qB6Vecax2l(hakek);
}

// ⟨ ſȷɹ ŋᷠᴜ ʌ j͑ʃп́ɔ ſɭᴜ ſɭˬꞇƽ 📃 ⟩
export const F2MAKA5IK = [ 0o26, 0o34, 0o34 ];
// ⟨ ſȷɹ ŋᷠᴜ ʌ j͑ʃп́ɔ ſɟɹ ᶅſɹȝ 📃 ⟩
export const F2MATAFKAQ = [ Math.PI / 0o10, Math.PI * 0o3/0o10, Math.PI * 0o3/0o10 ];

// ⟨ ŋᷠw ɭʃэȝ ʌ ſȷɹ ŋᷠᴜ 📃 ⟩
const LOTAF2MA: readonly [ number, number ] = [ 0o2/0o10, 0o7/0o10 ];
const JAQOF2MA: readonly [ number, number ] = [ 0o3/0o10, 0o4/0o10 ];
const QUN2NUF2MA: readonly [ number, number ] = [ 0o5/0o10, 0o6/0o10 ];

export function kf2F2maK2fe( sakxoVem2: number, raq: number, kaq: number ): number {
  const saxeniBs2 = bs2(raq, kaq);
  const [ fe1af, slaf ] = LOTABS2.includes(saxeniBs2) ? LOTAF2MA : JAQOBS2.includes(saxeniBs2) ? JAQOF2MA : QUN2NUF2MA;
  return sakxoVem2 < fe1af ? 0o0 : sakxoVem2 < slaf ? 0o1 : 0o2;
}

export function vepaqF2ma(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  hafeCel2: Cel2Raqa[],
  hafeHat6keq: Cel2Raqa[],
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  jaqo = false,
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(0o72331);

  const hatQoxa = [
    { cecax2l: vepaqFe1afSoqQoxa(), cac2sex: kf2TokF2maCac2sex(), k2n2: "pudalF2mafe1afai" },
    { cecax2l: vepaqF2maSoqQoxa(), cac2sex: kf2FolisanLikenanCac2sex(), k2n2: "pudalF2manl'asai" },
    { cecax2l: vepaqXcabeSoqQoxa(), cac2sex: kf2XcabenLikenanCac2sex(), k2n2: "pudalF2mac6xai" },
  ].map(( qoxaKek ) => {
    const caxlefkakai = new THREE.InstancedMesh(qoxaKek.cecax2l,
      kf2F2maPukek(qoxaKek.cac2sex), vem2);
    caxlefkakai.userData.k2n2 = qoxaKek.k2n2;
    return { caxlefkakai, kekVem2: 0o0 };
  });

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const xafanitapuTafkaqS2sabo = new THREE.Quaternion();
  const cepu = new THREE.Vector3(0o0, 0o1, 0o0);
  const raqaKozunu = new THREE.Vector3();
  const hafeHatKek = [ ...hafeCel2, ...hafeHat6keq ];
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  let f2maK2fe = 0o0;
  let vatsel2ni = 0o0;

  const kaqH6w6 = ( kaq: number ): number => s2qenaTona(0o26000, 0o30000, kaq);
  const raqTu5ekani = ( kaq: number ): number => sefiniP2somani(0o340, kaq, kaqH6w6);
  const l6daKnocal = ( l6da: number ): number => s2qenaTona(0o1400, 0o2600, l6da);

  while ( f2maK2fe < vem2 && vatsel2ni++ < 0o10000 ) {
    let raq: number, kaq: number;
    if ( jaqo ) {
      kaq = 0o26000 + sakxoCasacakai() * 0o16000;
      if ( sakxoCasacakai() > kaqH6w6(kaq) ) continue;
      raq = ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * raqTu5ekani(kaq);
    } else if ( hafeHatKek.length && sakxoCasacakai() < 0o3/0o4 ) {
      const kek = hafeHatKek[( sakxoCasacakai() * hafeHatKek.length ) | 0o0];
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const sakxoKa5ik = 0o100 + sakxoCasacakai() * 0o300;
      raq = kek.raq + Math.sin(tafkaq) * sakxoKa5ik;
      kaq = kek.kaq + Math.cos(tafkaq) * sakxoKa5ik;
    } else {
      const nalaRaqa = sakxoNalaRaqa(sakxoCasacakai);
      const tafkaq = nalaRaqa ? 0o0 : sakxoCasacakai() * Math.PI * 0o2;
      const ka5ik = nalaRaqa ? 0o0 : 0o2000 + 0o16000 * Math.sqrt(sakxoCasacakai());
      raq = nalaRaqa?.raq ?? Math.cos(tafkaq) * ka5ik;
      kaq = nalaRaqa?.kaq ?? Math.sin(tafkaq) * ka5ik;
    }
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o200) ) continue;
    if ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o200) ) continue;
    if ( Math.hypot(raq, kaq) < 0o2000 ) continue;
    if ( jaqo && sakxoCasacakai() > l6daKnocal(l6daRaqa(raq, kaq)) ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o200) ) continue;

    const p6zukani = 0o6/0o10 + sakxoCasacakai() * 0o12/0o10;
    const sakxoVem2 = sakxoCasacakai();
    const qoxaK2fe = kf2F2maK2fe(sakxoVem2, raq, kaq);
    const kozu = kf2KozuNeberek(l6daRaqa, raq, kaq, p6zukani * F2MAKA5IK[qoxaK2fe], F2MATAFKAQ[qoxaK2fe]);
    if ( !kozu ) continue;
    tafkaqS2sabo.setFromUnitVectors(cepu, kozu.neberek);
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    xafanitapuTafkaqS2sabo.setFromEuler(tafkaqRaqa);
    tafkaqS2sabo.multiply(xafanitapuTafkaqS2sabo);
    raqaQoxa.compose(raqaKozunu.set(raq, kozu.l6da - p6zukani * 0o2, kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    hatQoxa[qoxaK2fe].caxlefkakai.setMatrixAt(hatQoxa[qoxaK2fe].kekVem2++, raqaQoxa);
    f2maK2fe++;
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  for ( const qoxaKek of hatQoxa ) {
    qoxaKek.caxlefkakai.count = qoxaKek.kekVem2;
    qoxaKek.caxlefkakai.instanceMatrix.needsUpdate = true;
    qena.add(qoxaKek.caxlefkakai);
  }
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ j͑ʃᴜꞇ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
function kf2Sost2cel2saiFkabe(cecax2l: THREE.BufferGeometry, fkabe: number): THREE.BufferGeometry {
  const haxekuxa = cecax2l.attributes.position;
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
    const tafkaq = haxekuxa.getX(haxekuxaK2fe) * fkabe, ka5ik = haxekuxa.getY(haxekuxaK2fe) + 0o1 / fkabe;
    haxekuxa.setX(haxekuxaK2fe, Math.sin(tafkaq) * ka5ik);
    haxekuxa.setY(haxekuxaK2fe, Math.cos(tafkaq) * ka5ik - 0o1 / fkabe);
  }
  cecax2l.computeVertexNormals();
  return cecax2l;
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ j͑ʃᴜꞇ ʌ ſɭᴜ ſɭˬꞇƽ 📃 ⟩
function kf2Sost2cel2saiKa5ik(cecax2l: THREE.BufferGeometry): ( l6daP6zukani: number ) => number {
  const haxekuxa = cecax2l.attributes.position;
  const kerKa5ik = new Map<number, number>();
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
    const l6da = Math.round(haxekuxa.getY(haxekuxaK2fe) * 0o10000) / 0o10000 + 0o1/0o2;
    const ka5ik = Math.hypot(haxekuxa.getX(haxekuxaK2fe), haxekuxa.getZ(haxekuxaK2fe));
    kerKa5ik.set(l6da, Math.max(ka5ik, kerKa5ik.get(l6da) ?? 0o0));
  }
  const hatKer = [ ...kerKa5ik ].sort(( xaqadi, p2sadi ) => xaqadi[0o0] - p2sadi[0o0]);
  return ( l6daP6zukani ) => {
    const kerK2fe = Math.min(hatKer.length - 0o1, Math.max(0o1, hatKer.findIndex(ker => ker[0o0] >= l6daP6zukani)));
    const [ xaqadiL6da, xaqadiKa5ik ] = hatKer[kerK2fe - 0o1], [ p2sadiL6da, p2sadiKa5ik ] = hatKer[kerK2fe];
    return xaqadiKa5ik + ( p2sadiKa5ik - xaqadiKa5ik ) * ( l6daP6zukani - xaqadiL6da ) / ( p2sadiL6da - xaqadiL6da );
  };
}

export function vepaqSost2cel2saiF2ma(qena: THREE.Scene,
  hatSost2cel2sai: THREE.InstancedMesh[],
  tk2ni = 0o62451
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const soqBacac2sex = kf2LikenanCac2sex();
  const soqK2w2kBacac2sex = kf2LikenanBumpanCac2sex();

  const l6kCecax2l = kf2Sost2cel2saiFkabe(vepaqF2maSoqQoxa(kf2Xa3eSakxo(0o62455), [
    [ 0o11, 0o7/0o10, 0o3/0o20, 0o0 ], [ 0o6, 0o5/0o10, -0o1/0o10, 0o3 ],
  ], 0o2), 0o3/0o400);
  const l6kPukek = new THREE.MeshStandardMaterial({
    map: soqBacac2sex, bumpMap: soqK2w2kBacac2sex, bumpScale: 0o1/0o50,
    alphaTest: 0o1/0o2, side: THREE.DoubleSide, roughness: 0o1, color: 0xffffff,
  });

  const hatSost2cel2saiCakamaha = hatSost2cel2sai.flatMap(sost2cel2sai =>
    ( sost2cel2sai.userData.hatSost2cel2sai as THREE.InstancedMesh[] | undefined ) ?? [ sost2cel2sai ]);
  const vanekalani = hatSost2cel2saiCakamaha.reduce(( vem2, sost2cel2sai ) => vem2 + sost2cel2sai.count, 0o0) * 0o4;
  const hatL6k = new THREE.InstancedMesh(l6kCecax2l, l6kPukek, vanekalani);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const raqa = new THREE.Vector3();
  const p6zukaniRaqa = new THREE.Vector3();
  const l6daC2w2q = new THREE.Vector3();
  const c2w2q = new THREE.Vector3();
  const sost2cel2saiSozaKozunu = new THREE.Vector3();
  const cepuC2w2q = new THREE.Vector3();
  const surokTafkaqS2sabo = new THREE.Quaternion();
  const surokRaqaQoxa = new THREE.Matrix4();
  const tapuC2w2q = new THREE.Vector3();
  let l6kK2fe = 0o0;

  for ( const sost2cel2sai of hatSost2cel2saiCakamaha ) {
    const ka5ikS2qena = ( sost2cel2sai.userData.ka5ikS2qena as ( ( l6daP6zukani: number ) => number ) | undefined )
      ?? kf2Sost2cel2saiKa5ik(sost2cel2sai.geometry);
    for ( let tom6K2fe = 0o0; tom6K2fe < sost2cel2sai.count; tom6K2fe++ ) {
      if ( sakxoCasacakai() > 0o1/0o3 ) continue;
      sost2cel2sai.getMatrixAt(tom6K2fe, raqaQoxa);
      raqaQoxa.decompose(raqa, tafkaqS2sabo, p6zukaniRaqa);
      const l6da = p6zukaniRaqa.y;
      const hatL6kVem2 = 0o1 + ( ( sakxoCasacakai() * 0o3 ) | 0o0 );
      for ( let l6kK2feP2sadi = 0o0; l6kK2feP2sadi < hatL6kVem2; l6kK2feP2sadi++ ) {
        const l6daP6zukani = 0o1/0o10 + sakxoCasacakai() * 0o1/0o2;
        const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
        const ka5ik = ka5ikS2qena(l6daP6zukani) * p6zukaniRaqa.x;
        l6daC2w2q.set(0o0, ( l6daP6zukani - 0o1/0o2 ) * l6da, 0o0).applyQuaternion(tafkaqS2sabo);
        c2w2q.set(Math.cos(tafkaq), 0o0, Math.sin(tafkaq)).applyQuaternion(tafkaqS2sabo);
        sost2cel2saiSozaKozunu.copy(raqa).add(l6daC2w2q).addScaledVector(c2w2q, ka5ik * 0o75/0o100);
        cepuC2w2q.set(0o0, sakxoCasacakai() < 0o1/0o2 ? 0o1 : -0o1, 0o0).applyQuaternion(tafkaqS2sabo);
        surokTafkaqS2sabo.setFromRotationMatrix(surokRaqaQoxa.makeBasis(tapuC2w2q.crossVectors(c2w2q, cepuC2w2q), c2w2q, cepuC2w2q));
        const p6zukani = ( 0o5/0o40 + sakxoCasacakai() * 0o1/0o20 ) * Math.min(0o1, Math.max(0o1/0o4, ka5ik / 0o20));
        raqaQoxa.compose(sost2cel2saiSozaKozunu, surokTafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatL6k.setMatrixAt(l6kK2fe++, raqaQoxa);
      }
    }
  }

  hatL6k.count = l6kK2fe;
  hatL6k.instanceMatrix.needsUpdate = true;
  qena.add(hatL6k);
  return hatL6k;
}
