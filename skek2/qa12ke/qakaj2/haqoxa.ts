// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſ͕ɭɜ ı],ᴜ 🛣️ ⧽≻

import * as THREE from "three";
import { hakekaf2N2k } from "../hak6h6/hac2q.js";

function tlunakSost2P2somaniKek( qoxa: THREE.Shape, ka5ik: number,
  sost2Y: number, flankaX: number ): void {
  qoxa.lineTo(flankaX, sost2Y);
  for ( const n2k of hakekaf2N2k(ka5ik, 0o0, -Math.PI) )
    qoxa.lineTo(n2k[ 0o0 ], n2k[ 0o1 ] + sost2Y);

  if ( flankaX - ka5ik > 0o1 / 0o1000 ) qoxa.lineTo(-flankaX, sost2Y);
}

export function kf2Qakaj2Qoxa(p2somani: number, sahakani: number): THREE.Shape {
  const qoxa = new THREE.Shape();
  const p2somaniW = p2somani / 0o2, p2somaniL = sahakani / 0o2;
  const ka5ik = Math.min(p2somaniW, p2somaniL);
  const sost2Y = p2somaniL - ka5ik;
  qoxa.moveTo(-p2somaniW, -p2somaniL);
  qoxa.lineTo(p2somaniW, -p2somaniL);
  tlunakSost2P2somaniKek(qoxa, ka5ik, sost2Y, p2somaniW);
  qoxa.lineTo(-p2somaniW, -p2somaniL);
  qoxa.closePath();
  return qoxa;
}

export function kf2Qakaj2KawoniQoxa(p2somani: number, sahakani: number, bordaP2somani: number): THREE.Shape {
  const p2somaniW = p2somani / 0o2, p2somaniL = sahakani / 0o2;
  const ka5ik = Math.min(p2somaniW, p2somaniL);
  const sost2Y = p2somaniL - ka5ik;
  const qoxa = new THREE.Shape();
  const flankaX = p2somaniW + bordaP2somani;
  qoxa.moveTo(-flankaX, -p2somaniL);
  qoxa.lineTo(flankaX, -p2somaniL);
  tlunakSost2P2somaniKek(qoxa, ka5ik + bordaP2somani, sost2Y, flankaX);
  qoxa.lineTo(-flankaX, -p2somaniL);
  qoxa.closePath();
  return qoxa;
}

export function kf2Qakaj2JoqaQoxa(p2somani: number, sahakani: number, bordaP2somani: number,
  kof: number): THREE.BufferGeometry {
  const p6sca = kf2Qakaj2KawoniQoxa(p2somani, sahakani, bordaP2somani);
  const truo = new THREE.Path();
  truo.setFromPoints(kf2Qakaj2Qoxa(p2somani, sahakani).getPoints().reverse());
  p6sca.holes.push(truo);
  const zace = new THREE.ExtrudeGeometry(p6sca,
    { depth: kof, bevelEnabled: false });
  zace.rotateX(-Math.PI / 0o2);
  return zace;
}
