// ≺⧼ ſɭэ ֭ſɭэ ʌ }ʃɔ ɭʃɔ ɽ͑ʃ'w ʌ ſןw ſɭᴜƴ 🛣️ ⧽≻

import * as THREE from "three";
import { kf2QoxaK6h6, kf2K6h6Hapukek } from "./habakawe-katoma.js";
import { tlunakXa3eK6liqC2q } from "../../pudal/xa3e/xa3e-k6liq.js";

function kf2C2qQoxa(ka5ik: number): THREE.Shape {
  const c2q = ka5ik * 0o1/0o4, k = ka5ik - c2q;
  const qoxa = new THREE.Shape();
  qoxa.moveTo(c2q, -k);
  qoxa.lineTo(k, -c2q);
  qoxa.quadraticCurveTo(ka5ik, 0o0, k, c2q);
  qoxa.lineTo(c2q, k);
  qoxa.quadraticCurveTo(0o0, ka5ik, -c2q, k);
  qoxa.lineTo(-k, c2q);
  qoxa.quadraticCurveTo(-ka5ik, 0o0, -k, -c2q);
  qoxa.lineTo(-c2q, -k);
  qoxa.quadraticCurveTo(0o0, -ka5ik, c2q, -k);
  qoxa.closePath();
  return qoxa;
}

// ⟨ ſɭэ ֭ſɭэ ʌ ᶅſɔ ɽ͑ʃ'ɔ 📃 ⟩
function kf2C2qKawoni(ka5ik: number, kof: number, h6k6Ka5ik = 0o0): THREE.ExtrudeGeometry {
  const qoxa = kf2C2qQoxa(ka5ik);
  if ( h6k6Ka5ik > 0o0 ) qoxa.holes.push(new THREE.Path(kf2C2qQoxa(h6k6Ka5ik).getPoints(0o14).reverse()));
  return new THREE.ExtrudeGeometry(qoxa, { depth: kof, bevelEnabled: false });
}

export function vepaqXalKawoniQoxa(
  qena: THREE.Scene,
  haqar: [ number, number ][],
  l6daSukf2q: ( x: number, z: number ) => number,
  dioritaPukek: THREE.MeshStandardMaterial,
  andezitaPukek: THREE.MeshStandardMaterial
): [ number, number ][] {

  const { teruPukek, bordaPukek: subaPukek } = kf2K6h6Hapukek(
    dioritaPukek, andezitaPukek, -0o2, -0o1, -0o1, -0o1 );

  const habakaweKatoma = kf2QoxaK6h6();
  for ( const [ x, z ] of haqar ) {
    tlunakXa3eK6liqC2q(x, z, 0o210);
    for ( const [ xK2pa, zK2pa ] of [ [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ] ) {
      tlunakXa3eK6liqC2q(x + xK2pa * 0o160, z + zK2pa * 0o160, 0o70);
    }
    const y = l6daSukf2q(x, z);
    const e = 0o200;
    const gx = ( l6daSukf2q(x + e, z) - l6daSukf2q(x - e, z) ) / ( 0o2 * e );
    const gz = ( l6daSukf2q(x, z + e) - l6daSukf2q(x, z - e) ) / ( 0o2 * e );
    const p6kpu = new THREE.Vector3(-gx, 0o1, -gz).normalize();
    const s2sabo = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0o0, 0o1, 0o0), p6kpu);
    const orienti = s2sabo.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 0o2, 0o0, 0o0)));
    const qox2n2k = new THREE.Matrix4().makeRotationFromQuaternion(orienti).setPosition(x, y, z);

    const kawoniP6kpu = new THREE.Matrix4().makeTranslation(0o0, 0o0, -0o20);
    habakaweKatoma.tlunakani(kf2C2qKawoni(0o300, 0o40, 0o250), subaPukek, qox2n2k.clone().multiply(kawoniP6kpu));
    habakaweKatoma.tlunakani(kf2C2qKawoni(0o250, 0o40), teruPukek, qox2n2k.clone().multiply(kawoniP6kpu));
  }
  habakaweKatoma.veb6kek(qena, false);
  return haqar;
}
