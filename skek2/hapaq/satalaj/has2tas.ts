// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃɹ ɭʃᴜɔ˞ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { kf2Cawez2Qoxa, kf2Xiix2qQan2k } from "../../p6kpu/haqoxa.js";
import { MURAKLINO } from "./haqoxa.js";

const S2TASKA5IK = 0o20, S2TASLAQN2K = 0o60, S2TASN2K = 0o200;
const S2TASP6SCA = 0o3;

export interface S2tasHavem2 { y: number; hw: number; hd: number; }
interface S2tasHavecax2lani { joqa: THREE.BufferGeometry; kev: THREE.BufferGeometry; }

const hahaba = new Map<string, S2tasHavecax2lani>();

function kf2S2tas( pal6: number, l6da: number, raqa: number, kaq: number, p6sca: number ): THREE.BufferGeometry {
  const s2tas = new THREE.ExtrudeGeometry(kf2Cawez2Qoxa(Math.max(pal6, l6da), Math.min(pal6, l6da)),
    { depth: p6sca + 0o2, bevelEnabled: false, curveSegments: 0o14 });
  s2tas.translate(0o0, -Math.min(pal6, l6da) / 0o2, -0o2);
  if ( l6da > pal6 ) s2tas.rotateZ(Math.PI / 0o2);
  s2tas.translate(raqa, kaq, 0o0);
  return kf2Xiix2qQan2k(s2tas);
}

function kf2Has2tas( havem2: S2tasHavem2[], b6k61oL6da: number ): S2tasHavecax2lani {
  const hajoqa: THREE.BufferGeometry[] = [], hakev: THREE.BufferGeometry[] = [];
  const klinaTafkaq = Math.atan(MURAKLINO / b6k61oL6da), s2tasL6da = S2TASKA5IK * 0o2;
  havem2.forEach(( { y, hw, hd }, vem2Kek ) => {
    if ( vem2Kek === 0o0 ) return;
    for ( let facoVecax2l = 0o0; facoVecax2l < 0o4; facoVecax2l++ ) {
      const facaPal6 = facoVecax2l % 0o2 === 0o0 ? hw : hd, facaH6kuni = facoVecax2l % 0o2 === 0o0 ? hd : hw;
      const tl2te = ( s2tas: THREE.BufferGeometry ): THREE.BufferGeometry => s2tas
        .rotateX(-klinaTafkaq)
        .translate(0o0, y + b6k61oL6da / 0o2, facaH6kuni - MURAKLINO / 0o2)
        .rotateY(facoVecax2l * Math.PI / 0o2);
      if ( vem2Kek === havem2.length - 0o1 ) {
        hajoqa.push(tl2te(kf2S2tas(s2tasL6da, S2TASN2K, 0o0, 0o0, S2TASP6SCA)));
        continue;
      }
      const n2kRaqa = facaPal6 - S2TASN2K / 0o2;
      hakev.push(tl2te(kf2S2tas(n2kRaqa * 0o2 + s2tasL6da - 0o2, s2tasL6da - 0o2, 0o0, -S2TASLAQN2K, S2TASP6SCA)));
      const n2kPukaz = facaPal6 - S2TASN2K / 0o2 >= S2TASN2K * 0o5/0o10;
      for ( const pukaz of [ -0o1, 0o1 ] ) {
        hajoqa.push(tl2te(kf2S2tas(s2tasL6da, s2tasL6da, pukaz * n2kRaqa, -S2TASLAQN2K, S2TASP6SCA + 0o2)));
        if ( n2kPukaz ) hajoqa.push(tl2te(kf2S2tas(s2tasL6da, s2tasL6da, pukaz * n2kRaqa, S2TASLAQN2K, S2TASP6SCA)));
      }
      for ( const kaq of [ 0o0, S2TASLAQN2K ] )
        hajoqa.push(tl2te(kf2S2tas(S2TASN2K * 0o3/0o4, s2tasL6da, 0o0, kaq, S2TASP6SCA)));
    }
  });
  return { joqa: vakox2qKefoHakek(hajoqa), kev: vakox2qKefoHakek(hakev) };
}

export function tlunakHas2tas( group: THREE.Group, havem2: S2tasHavem2[], b6k61oL6da: number,
  joqaPukek: THREE.MeshStandardMaterial, kevPukek: THREE.MeshStandardMaterial ): void {
  const ca3aq = b6k61oL6da + "|" + havem2.map(( { hw, hd } ) => hw + "," + hd).join("|");
  let haba = hahaba.get(ca3aq);
  if ( !haba ) { haba = kf2Has2tas(havem2, b6k61oL6da); hahaba.set(ca3aq, haba); }
  for ( const [ qoxa, pukek ] of [ [ haba.kev, kevPukek ], [ haba.joqa, joqaPukek ] ] as const ) {
    const s2tas = new THREE.Mesh(qoxa, pukek);
    s2tas.receiveShadow = true;
    group.add(s2tas);
  }
}
