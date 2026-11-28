// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſɟɹȝ 🛣️ ⧽≻

import * as THREE from "three";
import { ANGULATSALETSALIRO, type Kas2kantaQoxaK6h6 } from "./habakawe-katoma.js";
import { K6H6ASEFINI } from "./havecax2l.js";
import { C2KANUKORPADIKECO } from "../qakaj2/c2kanu.js";

export type N2k = [ number, number ];

export const TAFKAQHATONA = 0o40;

export const P2SOMANIC2Q = Math.PI;

export function hakekaf2N2k( ka5ik: number, saxeni: number, gamo: number,
  havepat6ni: number = TAFKAQHATONA ): N2k[] {
  const rez: N2k[] = [];
  for ( let s2cax2l = 0o0; s2cax2l <= havepat6ni; s2cax2l++ ) {
    const tafkaq = saxeni + gamo * s2cax2l / havepat6ni;
    rez.push([ ka5ik * Math.cos(tafkaq), -ka5ik * Math.sin(tafkaq) ]);
  }
  return rez;
}

export function kf2C2qQoxa( p6sca: number, c2h2: number,
  sost2: number, gamo: number ): THREE.Shape {
  const qoxa = new THREE.Shape();
  const p2somaniGamo = gamo / 0o2;
  const hap6sca = hakekaf2N2k(p6sca, sost2 - p2somaniGamo, gamo);
  qoxa.moveTo(hap6sca[ 0o0 ][ 0o0 ], hap6sca[ 0o0 ][ 0o1 ]);
  for ( let s2cax2l = 0o1; s2cax2l < hap6sca.length; s2cax2l++ )
    qoxa.lineTo(hap6sca[ s2cax2l ][ 0o0 ], hap6sca[ s2cax2l ][ 0o1 ]);
  if ( c2h2 > 0o0 ) {

    const hac2h2 = hakekaf2N2k(c2h2, sost2 + p2somaniGamo, -gamo);
    for ( const n2k of hac2h2 ) qoxa.lineTo(n2k[ 0o0 ], n2k[ 0o1 ]);
  } else {
    qoxa.lineTo(0o0, 0o0);
  }
  qoxa.closePath();
  return qoxa;
}

export function kf2C2qQoxaKefo( qoxa: THREE.Shape,
  kof: number ): THREE.ExtrudeGeometry {
  const zace = new THREE.ExtrudeGeometry(qoxa,
    { depth: kof, bevelEnabled: false, curveSegments: TAFKAQHATONA });
  zace.rotateX(-Math.PI / 0o2);
  return zace;
}

export interface C2qKek {
  x: number;
  z: number;

  sost2: number;

  gamo: number;

  p2somani: number;

  p6sca: number;

  teru: number;
}

export function tlunakC2qHakek( habakaweKatoma: Kas2kantaQoxaK6h6,
  hakek: readonly C2qKek[],
  teruPukek: THREE.MeshStandardMaterial,
  bordaPukek: THREE.MeshStandardMaterial,
  mut6qSukf2q: ( x: number, z: number ) => number
): void {
  for ( const kek of hakek ) {
    let m2m2 = mut6qSukf2q(kek.x, kek.z);
    for ( const ka5ik of [ kek.p2somani, kek.p6sca ] ) {
      for ( const n2k of hakekaf2N2k(ka5ik, kek.sost2 - kek.gamo / 0o2,
        kek.gamo, 0o20) ) {
        m2m2 = Math.min(m2m2, mut6qSukf2q(kek.x + n2k[ 0o0 ], kek.z - n2k[ 0o1 ]));
      }
    }

    const kof = Number.isFinite(m2m2)
      ? Math.max(K6H6ASEFINI, kek.teru - ( m2m2 - ANGULATSALETSALIRO ))
      : K6H6ASEFINI;
    const qox2n2k = new THREE.Matrix4().makeTranslation(kek.x, kek.teru - kof, kek.z);
    for ( const [ qoxa, pukek ] of [
      [ kf2C2qQoxa(kek.p2somani, 0o0, kek.sost2, kek.gamo), teruPukek ],
      [ kf2C2qQoxa(kek.p6sca, kek.p2somani, kek.sost2, kek.gamo), bordaPukek ],
    ] as [ THREE.Shape, THREE.MeshStandardMaterial ][] ) {
      habakaweKatoma.tlunakani(kf2C2qQoxaKefo(qoxa, kof), pukek, qox2n2k);
    }

    if ( !Number.isFinite(m2m2) ) {
      const subaQoxa = kf2C2qQoxa(kek.p6sca, 0o0, kek.sost2, kek.gamo);
      const subaMatrico = new THREE.Matrix4().makeTranslation(kek.x,
        kek.teru - kof - C2KANUKORPADIKECO, kek.z);
      habakaweKatoma.tlunakani(kf2C2qQoxaKefo(subaQoxa, C2KANUKORPADIKECO),
        bordaPukek, subaMatrico);
    }
  }
}
