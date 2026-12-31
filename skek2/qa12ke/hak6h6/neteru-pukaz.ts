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

function kf2KozuQox2n2k(x: number, z: number, e: number, l6daSukf2q: ( x: number, z: number ) => number): THREE.Matrix4 {
  const gx = ( l6daSukf2q(x + e, z) - l6daSukf2q(x - e, z) ) / ( 0o2 * e );
  const gz = ( l6daSukf2q(x, z + e) - l6daSukf2q(x, z - e) ) / ( 0o2 * e );
  const p6kpu = new THREE.Vector3(-gx, 0o1, -gz).normalize();
  const s2sabo = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0o0, 0o1, 0o0), p6kpu);
  const orienti = s2sabo.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 0o2, 0o0, 0o0)));
  return new THREE.Matrix4().makeRotationFromQuaternion(orienti).setPosition(x, l6daSukf2q(x, z), z);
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
    const qox2n2k = kf2KozuQox2n2k(x, z, 0o200, l6daSukf2q);

    const kawoniP6kpu = new THREE.Matrix4().makeTranslation(0o0, 0o0, -0o20);
    habakaweKatoma.tlunakani(kf2C2qKawoni(0o300, 0o40, 0o250), subaPukek, qox2n2k.clone().multiply(kawoniP6kpu));
    habakaweKatoma.tlunakani(kf2C2qKawoni(0o250, 0o40), teruPukek, qox2n2k.clone().multiply(kawoniP6kpu));
  }
  habakaweKatoma.veb6kek(qena, false);
  return haqar;
}

// ⟨ ſɭɜ ſɭ,w }ʃw ʌ j͑ʃͷ̗ᴜʞ 📃 ⟩
export interface SlafKozunuRaqa { x: number; z: number; s2sabo: number; }

export const SLAFKOZUNUKA5IK = 0o400;
const SLAFKOZUNUCIBE = 0o40;
const SLAFKOZUNUBORDA = 0o50;

function kf2SlafQoxa(ka5ik: number): THREE.Shape {
  const pukaz = ka5ik * Math.SQRT1_2, n2kSahakani = ka5ik * Math.SQRT2;
  const cibe = SLAFKOZUNUCIBE * Math.SQRT1_2;
  const qoxa = new THREE.Shape();
  qoxa.moveTo(pukaz, pukaz);
  qoxa.absarc(0o0, 0o0, ka5ik, Math.PI / 0o4, Math.PI * 0o7/0o4, false);
  qoxa.lineTo(n2kSahakani - cibe, -cibe);
  qoxa.quadraticCurveTo(n2kSahakani, 0o0, n2kSahakani - cibe, cibe);
  qoxa.closePath();
  return qoxa;
}

export function vepaqSlafKawoniQoxa(
  qena: THREE.Scene,
  haqar: readonly SlafKozunuRaqa[],
  l6daSukf2q: ( x: number, z: number ) => number,
  dioritaPukek: THREE.MeshStandardMaterial,
  andezitaPukek: THREE.MeshStandardMaterial
): void {
  const { teruPukek, bordaPukek } = kf2K6h6Hapukek(dioritaPukek, andezitaPukek, -0o2, -0o1, -0o1, -0o1);
  const habakaweKatoma = kf2QoxaK6h6();
  const teruKa5ik = SLAFKOZUNUKA5IK - SLAFKOZUNUBORDA;
  for ( const { x, z, s2sabo } of haqar ) {
    tlunakXa3eK6liqC2q(x, z, SLAFKOZUNUKA5IK);
    for ( let sahakani = SLAFKOZUNUKA5IK / 0o4; sahakani < SLAFKOZUNUKA5IK * Math.SQRT2; sahakani += 0o40 ) {
      const ka5ik = SLAFKOZUNUKA5IK - sahakani * Math.SQRT1_2;
      tlunakXa3eK6liqC2q(x + Math.cos(s2sabo) * sahakani, z + Math.sin(s2sabo) * sahakani, ka5ik);
    }
    const qox2n2k = kf2KozuQox2n2k(x, z, SLAFKOZUNUKA5IK, l6daSukf2q)
      .multiply(new THREE.Matrix4().makeRotationZ(-s2sabo))
      .multiply(new THREE.Matrix4().makeTranslation(0o0, 0o0, -0o20));
    const borda = kf2SlafQoxa(SLAFKOZUNUKA5IK);
    borda.holes.push(new THREE.Path(kf2SlafQoxa(teruKa5ik).getPoints(0o30).reverse()));
    const hasukf2qani = { depth: 0o40, bevelEnabled: false, curveSegments: 0o30 };
    habakaweKatoma.tlunakani(new THREE.ExtrudeGeometry(borda, hasukf2qani), bordaPukek, qox2n2k);
    habakaweKatoma.tlunakani(new THREE.ExtrudeGeometry(kf2SlafQoxa(teruKa5ik), hasukf2qani), teruPukek, qox2n2k);
  }
  habakaweKatoma.veb6kek(qena, false);
}
