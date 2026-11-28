// ≺⧼ ſɟэᶗ‹ ʌ ֭ſɭᴜ ſȷɹ ŋᷠᴜ 🍃 ⧽≻
import * as THREE from "three";
import { kf2Kox2qSlafCac2sex as kf2XcabenLikenanCac2sex } from "../../p6kpu/cac2sex/xcabe-f2ma.js";
import { kf2Kox2qSlafCac2sex as kf2FolisanLikenanCac2sex } from "../../p6kpu/cac2sex/slaf-f2ma.js";
import { kf2TokF2maCac2sex } from "../../p6kpu/cac2sex/fe1af-f2ma.js";
import { kf2LikenanCac2sex } from "../../p6kpu/cac2sex/f2ma.js";
import { kf2LikenanBumpanCac2sex } from "../../p6kpu/cac2sex/f2ma-tok.js";
import { kf2Bufehazace, vakox2qDuKefoHakek, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { N2kKp6taf, n2kKfekoc2kai, sefiniP2somani, type Cel2Raqa } from "./raqa.js";
import { glataTona as s2qenaTona } from "../../../kanta/k2fe/fkabe.js";

export function vepaqF2maSoqQoxa(): THREE.BufferGeometry {
  const has2nasce = 0o40, c2q = 0o4;
  const cabole = 0o10/0o10;
  const soqG2sa = 0o15/0o100;
  const xafanitapu1 = Math.random() * Math.PI * 0o2;
  const xafanitapu2 = Math.random() * Math.PI * 0o2;
  const l6da = ( p6zukani: number, tafkaq: number ): number => {
    const kupolo = Math.max(0o0, Math.cos(p6zukani * 0o16/0o10));
    const s2kux = 0o15/0o100 * Math.sin(tafkaq * 0o3 + xafanitapu1) * Math.sin(p6zukani * Math.PI)
      + 0o1/0o10 * Math.sin(tafkaq * 0o7 + xafanitapu2) * Math.sin(p6zukani * Math.PI * 0o3/0o2);
    return soqG2sa * kupolo * ( 0o1 + s2kux );
  };
  const haxekuxa: number[] = [];
  const qan2kCax2l: number[] = [];
  const havecax2lani: number[] = [];
  haxekuxa.push(0o0, l6da(0o0, 0o0), 0o0);
  qan2kCax2l.push(0o5/0o10, 0o5/0o10);
  for ( let ka5ik = 0o1; ka5ik <= c2q; ka5ik++ ) {
    const p6zukani = ka5ik / c2q;
    for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < has2nasce; haxekuxaK2fe++ ) {
      const tafkaq = haxekuxaK2fe / has2nasce * Math.PI * 0o2;
      const raq = Math.cos(tafkaq) * cabole * p6zukani;
      const kaq = Math.sin(tafkaq) * cabole * p6zukani;
      haxekuxa.push(raq, l6da(p6zukani, tafkaq), kaq);
      qan2kCax2l.push(raq * 0o5/0o10 + 0o5/0o10, kaq * 0o5/0o10 + 0o5/0o10);
    }
  }
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < has2nasce; haxekuxaK2fe++ ) {
    const haxekuxaK2feP2sadi = ( haxekuxaK2fe + 0o1 ) % has2nasce;
    havecax2lani.push(0o0, 0o1 + haxekuxaK2fe, 0o1 + haxekuxaK2feP2sadi);
  }
  for ( let ka5ik = 0o1; ka5ik < c2q; ka5ik++ ) {
    const tanek = 0o1 + ( ka5ik - 0o1 ) * has2nasce;
    const kxe = 0o1 + ka5ik * has2nasce;
    for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < has2nasce; haxekuxaK2fe++ ) {
      const haxekuxaK2feP2sadi = ( haxekuxaK2fe + 0o1 ) % has2nasce;
      havecax2lani.push(tanek + haxekuxaK2fe, kxe + haxekuxaK2fe, kxe + haxekuxaK2feP2sadi);
      havecax2lani.push(tanek + haxekuxaK2fe, kxe + haxekuxaK2feP2sadi, tanek + haxekuxaK2feP2sadi);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k: qan2kCax2l });
}

export function vepaqFe1afSoqQoxa(): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const kekVem2 = 0o4;
  for ( let kekK2fe = 0o0; kekK2fe < kekVem2; kekK2fe++ ) {
    const raq = ( Math.random() - 0o5/0o10 ) * 0o4/0o10;
    const kaq = ( Math.random() - 0o5/0o10 ) * 0o4/0o10;
    const l6da = 0o5/0o10 + Math.random() * 0o4/0o10;
    const sefini = 0o16/0o100 + Math.random() * 0o1/0o10;
    const tafkaq = Math.random() * Math.PI * 0o2;
    const qoxaXaqadi = new THREE.PlaneGeometry(sefini, l6da).translate(0o0, l6da / 0o2, 0o0);
    const qoxaP2sadi = qoxaXaqadi.clone().applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 0o2));
    const kek = vakox2qDuKefoHakek(qoxaXaqadi, qoxaP2sadi);
    kek.applyMatrix4(new THREE.Matrix4().makeRotationY(tafkaq));
    kek.translate(raq, 0o0, kaq);
    hakek.push(kek);
  }
  return vakox2qB6Vecax2l(hakek);
}

export function vepaqXcabeSoqQoxa(): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const kekVem2 = 0o3 + ( ( Math.random() * 0o3 ) | 0o0 );
  for ( let tom6K2fe = 0o0; tom6K2fe < kekVem2; tom6K2fe++ ) {
    const ka5ik = 0o2/0o10 + Math.random() * 0o2/0o10;
    const raq = ( Math.random() - 0o1/0o2 ) * 0o4/0o10;
    const kaq = ( Math.random() - 0o1/0o2 ) * 0o4/0o10;
    const l6k = new THREE.SphereGeometry(ka5ik, 0o10, 0o6);
    const haxekuxa = l6k.attributes.position;
    const qan2kCax2l = new Float32Array(haxekuxa.count * 0o2);
    for ( let tom6K2feP2sadi = 0o0; tom6K2feP2sadi < haxekuxa.count; tom6K2feP2sadi++ ) {
      qan2kCax2l[tom6K2feP2sadi * 0o2] = haxekuxa.getX(tom6K2feP2sadi) / ( 0o2 * ka5ik ) + 0o1/0o2;
      qan2kCax2l[tom6K2feP2sadi * 0o2 + 0o1] = haxekuxa.getZ(tom6K2feP2sadi) / ( 0o2 * ka5ik ) + 0o1/0o2;
    }
    l6k.setAttribute("uv", new THREE.BufferAttribute(qan2kCax2l, 0o2));
    l6k.applyMatrix4(new THREE.Matrix4().makeScale(0o1, 0o3/0o10, 0o1));
    l6k.translate(raq, ka5ik * 0o2/0o10, kaq);
    hakek.push(l6k);
  }
  return vakox2qB6Vecax2l(hakek);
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
    { cecax2l: vepaqFe1afSoqQoxa(), cac2sex: kf2TokF2maCac2sex() },
    { cecax2l: vepaqF2maSoqQoxa(), cac2sex: kf2FolisanLikenanCac2sex() },
    { cecax2l: vepaqXcabeSoqQoxa(), cac2sex: kf2XcabenLikenanCac2sex() },
  ].map(( qoxaKek ) => {
    const caxlefkakai = new THREE.InstancedMesh(qoxaKek.cecax2l,
      new THREE.MeshStandardMaterial({
        map: qoxaKek.cac2sex, alphaTest: 0o15/0o40, side: THREE.DoubleSide,
        transparent: true, depthWrite: false, roughness: 0o1,
      }), vem2);
    return { caxlefkakai, kekVem2: 0o0 };
  });

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const xafanitapuTafkaqS2sabo = new THREE.Quaternion();
  const cepu = new THREE.Vector3(0o0, 0o1, 0o0);
  const neberek = new THREE.Vector3();
  const raqaKozunu = new THREE.Vector3();
  const raqC2w2q = new THREE.Vector3();
  const kaqC2w2q = new THREE.Vector3();
  const hafeHatKek = [ ...hafeCel2, ...hafeHat6keq ];
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o4);
  let f2maK2fe = 0o0;
  let vatsel2ni = 0o0;

  const kaqH6w6 = ( kaq: number ): number => s2qenaTona(0o260, 0o300, kaq);
  const raqTu5ekani = ( kaq: number ): number => sefiniP2somani(0o340, kaq, kaqH6w6);
  const l6daKnocal = ( l6da: number ): number => s2qenaTona(0o14, 0o26, l6da);

  while ( f2maK2fe < vem2 && vatsel2ni++ < 0o10000 ) {
    let raq: number, kaq: number;
    if ( jaqo ) {
      kaq = 0o260 + sakxoCasacakai() * 0o160;
      if ( sakxoCasacakai() > kaqH6w6(kaq) ) continue;
      raq = ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * raqTu5ekani(kaq);
    } else if ( hafeHatKek.length && sakxoCasacakai() < 0o3/0o4 ) {
      const kek = hafeHatKek[( sakxoCasacakai() * hafeHatKek.length ) | 0o0];
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const sakxoKa5ik = 0o1 + sakxoCasacakai() * 0o3;
      raq = kek.raq + Math.sin(tafkaq) * sakxoKa5ik;
      kaq = kek.kaq + Math.cos(tafkaq) * sakxoKa5ik;
    } else {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const ka5ik = 0o20 + 0o160 * Math.sqrt(sakxoCasacakai());
      raq = Math.cos(tafkaq) * ka5ik;
      kaq = Math.sin(tafkaq) * ka5ik;
    }
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o2) ) continue;
    if ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o2) ) continue;
    if ( Math.hypot(raq, kaq) < 0o20 ) continue;
    if ( jaqo && sakxoCasacakai() > l6daKnocal(l6daRaqa(raq, kaq)) ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o2) ) continue;

    const p6zukani = 0o6/0o10 + sakxoCasacakai() * 0o12/0o10;
    const vepat6ni = p6zukani * 0o1/0o2;
    raqaKozunu.set(raq, l6daRaqa(raq, kaq), kaq);
    raqC2w2q.set(raq + vepat6ni, l6daRaqa(raq + vepat6ni, kaq), kaq).sub(raqaKozunu);
    kaqC2w2q.set(raq, l6daRaqa(raq, kaq + vepat6ni), kaq).sub(raqaKozunu);
    neberek.crossVectors(kaqC2w2q, raqC2w2q).normalize();
    const neberekL6da = neberek.y;
    const neberekTapu = Math.hypot(neberek.x, neberek.z);
    const hagaPuf2 = Math.PI / 0o20;
    if ( neberekTapu > 0o1/0o2000 && Math.atan2(neberekTapu, Math.max(neberekL6da, 0o1/0o2000)) > hagaPuf2 ) {
      const hagaS2karanu = Math.tan(hagaPuf2);
      const neberekRaqTapu = neberek.x / neberekTapu;
      const neberekKaqTapu = neberek.z / neberekTapu;
      neberek.set(neberekRaqTapu * hagaS2karanu, 0o1, neberekKaqTapu * hagaS2karanu);
    }
    neberek.normalize();
    tafkaqS2sabo.setFromUnitVectors(cepu, neberek);
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    xafanitapuTafkaqS2sabo.setFromEuler(tafkaqRaqa);
    tafkaqS2sabo.multiply(xafanitapuTafkaqS2sabo);
    raqaQoxa.compose(new THREE.Vector3(raq, raqaKozunu.y + 0o1/0o40, kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    const sakxoVem2 = sakxoCasacakai();
    const qoxaK2fe = sakxoVem2 < 0o4/0o10 ? 0o0 : sakxoVem2 < 0o7/0o10 ? 0o1 : 0o2;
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

function vepaqSost2cel2saiSoqL6k(): THREE.BufferGeometry {
  const sakxoCasacakai = kf2Xa3eSakxo(0o62455);
  const cecax2l = new THREE.IcosahedronGeometry(0o1, 0o1);
  const haxekuxa = cecax2l.attributes.position.array as Float32Array;
  const vem2 = haxekuxa.length / 0o3;
  const xaqadiC2w2q = new Float32Array(vem2 * 0o3);
  xaqadiC2w2q.set(haxekuxa);
  const hatS2kux: [ number, number, number, number ][] = [];
  for ( let s2kuxK2fe = 0o0; s2kuxK2fe < 0o6; s2kuxK2fe++ ) {
    const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
    const tafkaqCepu = Math.acos(0o2 * sakxoCasacakai() - 0o1);
    const ka5ik = 0o3/0o10 + sakxoCasacakai() * 0o3/0o10;
    hatS2kux.push([ Math.sin(tafkaqCepu) * Math.cos(tafkaq), Math.cos(tafkaqCepu), Math.sin(tafkaqCepu) * Math.sin(tafkaq), ka5ik ]);
  }
  for ( let tom6K2fe = 0o0; tom6K2fe < vem2; tom6K2fe++ ) {
    const xaqadiRaq = xaqadiC2w2q[tom6K2fe * 0o3], xaqadiL6da = xaqadiC2w2q[tom6K2fe * 0o3 + 0o1], xaqadiKaq = xaqadiC2w2q[tom6K2fe * 0o3 + 0o2];
    let g2sa = 0o0;
    for ( const [ s2kuxRaq, s2kuxL6da, s2kuxKaq, s2kuxKa5ik ] of hatS2kux ) {
      const h6kuni = Math.sqrt(( xaqadiRaq - s2kuxRaq ) ** 0o2 + ( xaqadiL6da - s2kuxL6da ) ** 0o2 + ( xaqadiKaq - s2kuxKaq ) ** 0o2);
      g2sa += Math.max(0o0, 0o1 - h6kuni / s2kuxKa5ik) * 0o14/0o100;
    }
    g2sa += Math.sin(xaqadiRaq * 0o4) * Math.sin(xaqadiL6da * 0o7) * Math.sin(xaqadiKaq * 0o11) * 0o4/0o100
      + Math.sin(xaqadiRaq * 0o13 + 0o1) * Math.cos(xaqadiL6da * 0o20 + 0o2) * 0o3/0o100;
    const p6zukani = 0o1 + g2sa;
    haxekuxa[tom6K2fe * 0o3] = xaqadiRaq * p6zukani;
    haxekuxa[tom6K2fe * 0o3 + 0o1] = xaqadiL6da * p6zukani * 0o6/0o10;
    haxekuxa[tom6K2fe * 0o3 + 0o2] = xaqadiKaq * p6zukani;
  }
  const qan2kCax2l = new Float32Array(vem2 * 0o2);
  for ( let tom6K2fe = 0o0; tom6K2fe < vem2; tom6K2fe++ ) {
    if ( xaqadiC2w2q[tom6K2fe * 0o3 + 0o1] >= 0o0 ) {
      qan2kCax2l[tom6K2fe * 0o2] = xaqadiC2w2q[tom6K2fe * 0o3] * 0o33/0o100 + 0o5/0o10;
      qan2kCax2l[tom6K2fe * 0o2 + 0o1] = xaqadiC2w2q[tom6K2fe * 0o3 + 0o2] * 0o33/0o100 + 0o5/0o10;
    } else {
      qan2kCax2l[tom6K2fe * 0o2] = -0o1; qan2kCax2l[tom6K2fe * 0o2 + 0o1] = -0o1;
    }
  }
  cecax2l.setAttribute("uv", new THREE.BufferAttribute(qan2kCax2l, 0o2));
  cecax2l.computeVertexNormals();
  return cecax2l;
}

export function vepaqSost2cel2saiF2ma(qena: THREE.Scene,
  hatSost2cel2sai: THREE.InstancedMesh[],
  tk2ni = 0o62451
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const soqBacac2sex = kf2LikenanCac2sex();
  const soqK2w2kBacac2sex = kf2LikenanBumpanCac2sex();

  const l6kCecax2l = vepaqSost2cel2saiSoqL6k();
  const l6kPukek = new THREE.MeshStandardMaterial({
    map: soqBacac2sex, bumpMap: soqK2w2kBacac2sex, bumpScale: 0o3/0o10,
    alphaTest: 0o10/0o40, side: THREE.DoubleSide, roughness: 0o1, color: 0xffffff,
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
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  const surokTafkaqS2sabo = new THREE.Quaternion();
  const c2w2qTafkaqS2sabo = new THREE.Quaternion();
  let l6kK2fe = 0o0;

  for ( const sost2cel2sai of hatSost2cel2saiCakamaha ) {
    for ( let tom6K2fe = 0o0; tom6K2fe < sost2cel2sai.count; tom6K2fe++ ) {
      if ( sakxoCasacakai() > 0o1/0o3 ) continue;
      sost2cel2sai.getMatrixAt(tom6K2fe, raqaQoxa);
      raqaQoxa.decompose(raqa, tafkaqS2sabo, p6zukaniRaqa);
      const l6da = p6zukaniRaqa.y;
      const hatL6kVem2 = 0o1 + ( ( sakxoCasacakai() * 0o3 ) | 0o0 );
      for ( let l6kK2feP2sadi = 0o0; l6kK2feP2sadi < hatL6kVem2; l6kK2feP2sadi++ ) {
        const l6daP6zukani = 0o1/0o10 + sakxoCasacakai() * 0o1/0o2;
        const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
        const ka5ik = ( 0o3/0o10 - l6daP6zukani * ( 0o3/0o10 - 0o7/0o40 ) ) * p6zukaniRaqa.x;
        l6daC2w2q.set(0o0, ( l6daP6zukani - 0o1/0o2 ) * l6da, 0o0).applyQuaternion(tafkaqS2sabo);
        c2w2q.set(Math.cos(tafkaq), 0o0, Math.sin(tafkaq)).applyQuaternion(tafkaqS2sabo);
        sost2cel2saiSozaKozunu.copy(raqa).add(l6daC2w2q).addScaledVector(c2w2q, ka5ik + 0o1/0o40);
        surokTafkaqS2sabo.setFromUnitVectors(cepuC2w2q, c2w2q);
        c2w2qTafkaqS2sabo.setFromAxisAngle(c2w2q, sakxoCasacakai() * Math.PI * 0o2);
        surokTafkaqS2sabo.premultiply(c2w2qTafkaqS2sabo);
        const p6zukani = 0o1/0o10 + sakxoCasacakai() * 0o1/0o20;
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
