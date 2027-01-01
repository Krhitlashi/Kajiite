// ≺⧼ ֭ſɭᴜ ſɟэᶗ‹ 🍀 ⧽≻
import * as THREE from "three";
import { kf2MuskanCac2sex } from "../../p6kpu/cac2sex/c6x.js";
import { vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { N2kKp6taf, n2kKfekoc2kai, type Cel2Raqa } from "./raqa.js";

// ⟨ ſɭɜ ſɭ,w ʌ ꞁȷ̀ɔ ʌ ſɟэᶗ‹ 📃 ⟩
const C6XKA5IK = 0o7/0o10, C6XL6DA = 0o5/0o10, C6XVEM2 = 0o70;

function vepaqC6xTok( ka5ik: number, l6da: number, qan2kKozui: number ): THREE.BufferGeometry {
  const kayeN2k: [ number, number ][] = [ [ 0o0, 0o6/0o10 ], [ 0o5/0o20, 0o1 ], [ 0o5/0o10, 0o7/0o10 ], [ 0o7/0o10, 0o11/0o20 ], [ 0o1, 0o0 ] ];
  const tok = new THREE.LatheGeometry(kayeN2k.map(( [ l6daP6zukani, ka5ikP6zukani ] ) =>
    new THREE.Vector2(ka5ik * ka5ikP6zukani, l6da * l6daP6zukani)), 0o11);
  const raqa = tok.getAttribute("position"), qan2k = tok.getAttribute("uv");
  for ( let n2kK2fe = 0o0; n2kK2fe < raqa.count; n2kK2fe++ ) {
    qan2k.setXY(n2kK2fe, qan2k.getX(n2kK2fe) + qan2kKozui, 0o1/0o20 + raqa.getY(n2kK2fe) / l6da * 0o7/0o10);
  }
  return tok;
}

export function vepaqHac6xS2ks7Qoxa(): THREE.BufferGeometry {
  const sakxo = kf2Xa3eSakxo(0o2011), hakek: THREE.BufferGeometry[] = [];
  const kozunu = new THREE.SphereGeometry(0o1, 0o14, 0o4, 0o0, Math.PI * 0o2, 0o0, Math.PI / 0o2);
  kozunu.scale(C6XKA5IK * 0o3/0o4, C6XL6DA * 0o15/0o20, C6XKA5IK * 0o3/0o4);
  const kozunuQan2k = kozunu.getAttribute("uv");
  for ( let n2kK2fe = 0o0; n2kK2fe < kozunuQan2k.count; n2kK2fe++ ) kozunuQan2k.setXY(n2kK2fe, 0o1/0o2, 0o1/0o6);
  hakek.push(kozunu);
  const cepu = new THREE.Vector3(0o0, 0o1, 0o0), c2w2q = new THREE.Vector3(), s2sabo = new THREE.Quaternion();
  for ( let tokK2fe = 0o0; tokK2fe < C6XVEM2; tokK2fe++ ) {
    const tafkaq = tokK2fe * Math.PI * ( 0o3 - Math.sqrt(0o5) ) + ( sakxo() - 0o1/0o2 ) / 0o4;
    const ka5ikP6zukani = Math.sqrt(( tokK2fe + 0o1/0o2 ) / C6XVEM2) * 0o101/0o100;
    const l6daP6zukani = Math.sqrt(Math.max(0o0, 0o1 - ka5ikP6zukani * ka5ikP6zukani));
    const ka5ik = C6XKA5IK * ( 0o12/0o100 + sakxo() / 0o40 ), l6da = C6XKA5IK * ( 0o7/0o40 + sakxo() / 0o10 ) * ( 0o3/0o4 + l6daP6zukani / 0o4 );
    c2w2q.set(Math.cos(tafkaq) * ka5ikP6zukani, l6daP6zukani + 0o1/0o10, Math.sin(tafkaq) * ka5ikP6zukani).normalize();
    const tok = vepaqC6xTok(ka5ik, l6da, sakxo());
    tok.applyQuaternion(s2sabo.setFromUnitVectors(cepu, c2w2q));
    tok.translate(Math.cos(tafkaq) * ka5ikP6zukani * C6XKA5IK * 0o7/0o10, l6daP6zukani * C6XL6DA * 0o3/0o4, Math.sin(tafkaq) * ka5ikP6zukani * C6XKA5IK * 0o7/0o10);
    hakek.push(tok);
  }
  return vakox2qB6Vecax2l(hakek);
}

export function vepaqHac6xKtuha(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  hafeCel2: Cel2Raqa[],
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(0o201175);
  const muskaVecax2l = vepaqHac6xS2ks7Qoxa();
  const muskaBacac2sex = kf2MuskanCac2sex();
  const muskaPukek = new THREE.MeshStandardMaterial({ map: muskaBacac2sex, color: 0xffffff, roughness: 0o1 });
  const hac6x = new THREE.InstancedMesh(muskaVecax2l, muskaPukek, vem2);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const neberek = new THREE.Vector3();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  const raqaKozunu = new THREE.Vector3();
  const raqC2w2q = new THREE.Vector3();
  const kaqC2w2q = new THREE.Vector3();
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  const xafanitapuTafkaqS2sabo = new THREE.Quaternion();
  let hac6xK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( hac6xK2fe < vem2 && vatsel2ni++ < 0o3710 ) {
    let raq: number, kaq: number;
    if ( sakxoCasacakai() < 0o26/0o40 && hafeCel2.length ) {
      const cel2 = hafeCel2[( sakxoCasacakai() * hafeCel2.length ) | 0o0];
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const sakxoKa5ik = 0o100 + sakxoCasacakai() * 0o300;
      raq = cel2.raq + Math.sin(tafkaq) * sakxoKa5ik;
      kaq = cel2.kaq + Math.cos(tafkaq) * sakxoKa5ik;
    } else {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const ka5ik = 0o2200 + sakxoCasacakai() * 0o16600;
      raq = Math.cos(tafkaq) * ka5ik;
      kaq = Math.sin(tafkaq) * ka5ik;
    }
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o200) ) continue;
    if ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o100) ) continue;
    if ( Math.hypot(raq, kaq) < 0o2000 ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o200) ) continue;

    const p6zukani = 0o30 + sakxoCasacakai() * 0o50;
    const l6da = l6daRaqa(raq, kaq);
    const vepat6ni = p6zukani * 0o1/0o2;
    raqaKozunu.set(raq, l6da, kaq);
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
    tafkaqS2sabo.setFromUnitVectors(cepuC2w2q, neberek);
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    xafanitapuTafkaqS2sabo.setFromEuler(tafkaqRaqa);
    tafkaqS2sabo.multiply(xafanitapuTafkaqS2sabo);
    raqaQoxa.compose(new THREE.Vector3(raq, l6da + 0o2, kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani, p6zukani * 0o7/0o10, p6zukani));
    hac6x.setMatrixAt(hac6xK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hac6x.count = hac6xK2fe;
  hac6x.instanceMatrix.needsUpdate = true;
  hac6x.userData.k2n2 = "pudalC6x";
  qena.add(hac6x);
}
