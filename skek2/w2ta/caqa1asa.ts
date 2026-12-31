// ≺⧼ ſɟᴜ ſ͕ɭᴜ ſᶘᴜ j͑ʃᴜ ⛲ ⧽≻

import * as THREE from "three";
import { kf2SexiHan2k } from "../p6kpu/haqoxa.js";
import { kf2Bufehazace } from "../p6kpu/hakox2q.js";
import { kf2Pukek1asa } from "../qa12ke/1asa.js";
import { kf2QoxaK6h6, kf2K6h6Hapukek } from "../qa12ke/hak6h6/habakawe-katoma.js";
import { tlunakXa3eK6liqC2q } from "../pudal/xa3e/xa3e-k6liq.js";
import { tbo } from "../../kanta/k2fe/s2cax2l.js";

export interface Caqa1asaRaqa { x: number; z: number; s2sabo?: number; p6zukani?: number; }

export const CAQA1ASAKA5IK = 0o600;
const SOST2KA5IK = 0o300;
const CIBEKA5IK = 0o60;
const BORDASEFINI = 0o44;
const BORDAL6DA = 0o40;
const TERUL6DA = 0o4;
const SK2PL6DA = 0o30;
const PA12KA5IK = 0o160;
const PA12L6DA = 0o150;
const VEK2FE = 0o14;

type SexiX2pa = [ ka5ik: number, l6da: number ];

const PA12X2PA: readonly SexiX2pa[] = [ [ 0o70, 0o0 ], [ 0o50, 0o14 ], [ 0o44, 0o60 ], [ 0o60, 0o106 ],
  [ 0o120, 0o124 ], [ 0o150, 0o140 ], [ PA12KA5IK, PA12L6DA ] ];
const PA12KEF: readonly SexiX2pa[] = [ [ 0o140, PA12L6DA ], [ 0o120, 0o132 ], [ 0o0, 0o126 ] ];

export function kf2Sexi(ka5ik: number, p6sca = 0o0): [ number, number ][] {
  const vem2 = ka5ik / CAQA1ASAKA5IK;
  return kf2SexiHan2k(ka5ik, SOST2KA5IK * vem2, CIBEKA5IK * vem2, VEK2FE, p6sca);
}

function kf2SexiQoxa(ka5ik: number, p6sca = 0o0): THREE.Shape {
  return new THREE.Shape(kf2Sexi(ka5ik, p6sca).map(( [ raqa, kaq ] ) => new THREE.Vector2(raqa, -kaq)).reverse());
}

function kf2SexiKof(qoxa: THREE.Shape, kozunuL6da: number, kof: number): THREE.BufferGeometry {
  const zace = new THREE.ExtrudeGeometry(qoxa, { depth: kof, bevelEnabled: false });
  zace.rotateX(-Math.PI / 0o2);
  return zace.translate(0o0, kozunuL6da, 0o0);
}

function kf2SexiTsiik(hax2pa: readonly SexiX2pa[]): THREE.BufferGeometry {
  const sexi = kf2Sexi(CAQA1ASAKA5IK), pal6 = sexi.length + 0o1;
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  let sahakani = 0o0;
  hax2pa.forEach(( [ ka5ik, l6da ], x2paKek ) => {
    if ( x2paKek > 0o0 ) sahakani += Math.hypot(ka5ik - hax2pa[ x2paKek - 0o1 ][ 0o0 ], l6da - hax2pa[ x2paKek - 0o1 ][ 0o1 ]);
    for ( let kek = 0o0; kek < pal6; kek++ ) {
      const [ raqa, kaq ] = sexi[ kek % sexi.length ];
      haxekuxa.push(raqa * ka5ik / CAQA1ASAKA5IK, l6da, kaq * ka5ik / CAQA1ASAKA5IK);
      qan2k.push(kek / sexi.length * PA12KA5IK * 0o6, sahakani);
      if ( x2paKek === 0o0 || kek === sexi.length ) continue;
      const n2k = x2paKek * pal6 + kek, n2kSaxe = n2k - pal6;
      havecax2lani.push(n2kSaxe, n2k, n2k + 0o1, n2kSaxe, n2k + 0o1, n2kSaxe + 0o1);
    }
  });
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

// ⟨ ſᶘᴜ j͑ʃᴜ 📃 ⟩
function kf2SexiTsiik1asa(hax2pa: readonly SexiX2pa[], haga: number): THREE.BufferGeometry {
  const zace = kf2SexiTsiik(hax2pa);
  const haxekuxa = zace.getAttribute("position"), qan2k = zace.getAttribute("uv");
  const m2m2Jufu = new Float32Array(haxekuxa.count * 0o3), hacu3u = new Float32Array(haxekuxa.count * 0o3);
  const xaqadiKa5ik = hax2pa[ 0o0 ][ 0o0 ];
  const pal6 = haxekuxa.count / hax2pa.length;
  for ( let kek = 0o0; kek < haxekuxa.count; kek++ ) {
    const raqa = haxekuxa.getX(kek), kaq = haxekuxa.getZ(kek), sahakani = Math.hypot(raqa, kaq) || 0o1;
    const ka5ik = hax2pa[ Math.floor(kek / pal6) ][ 0o0 ];
    const jufu = haga > 0o0 ? 0o30 : 0o6 + Math.max(0o0, xaqadiKa5ik - ka5ik) / 0o2;
    qan2k.setY(kek, jufu);
    m2m2Jufu.set([ jufu, -raqa / sahakani / 0o2, -kaq / sahakani / 0o2 ], kek * 0o3);
    if ( haga > 0o0 ) hacu3u.set([ raqa / sahakani, kaq / sahakani, haga ], kek * 0o3);
  }
  zace.setAttribute("aM2m2Jufu", new THREE.BufferAttribute(m2m2Jufu, 0o3));
  zace.setAttribute("aCu3u", new THREE.BufferAttribute(hacu3u, 0o3));
  return zace;
}

function kf2Ksi1asa(ka5ik: number, l6da: number): THREE.BufferGeometry {
  const vek2fe = 0o10;
  return kf2SexiTsiik1asa(Array.from({ length: vek2fe + 0o1 }, ( _, kek ): SexiX2pa => [ ka5ik * ( 0o1 - kek / vek2fe ), l6da ]), 0o0);
}

function kf2K6nel1asa(ka5ik: number, sahakani: number, l6daSaxe: number, l6daTlakak: number): THREE.BufferGeometry {
  const vek2fe = 0o14;
  return kf2SexiTsiik1asa(Array.from({ length: vek2fe + 0o1 }, ( _, kek ): SexiX2pa => {
    const vem2 = kek / vek2fe;
    return [ ka5ik + sahakani * vem2, l6daSaxe + ( l6daTlakak - l6daSaxe ) * vem2 * vem2 ];
  }), 0o1);
}

function kf2Hap1asa(): THREE.BufferGeometry[] {
  const teru1asa = BORDAL6DA - 0o10, pa121asa = PA12L6DA - 0o5;
  return [
    kf2Ksi1asa(CAQA1ASAKA5IK - BORDASEFINI / 0o2, teru1asa),
    kf2Ksi1asa(PA12KA5IK - 0o10, pa121asa),
    kf2K6nel1asa(PA12KA5IK, 0o24, PA12L6DA + 0o2, teru1asa),
    kf2SexiTsiik1asa([ [ 0o10, pa121asa ], [ 0o10, pa121asa + 0o50 ], [ 0o16, pa121asa + 0o64 ], [ 0o30, pa121asa + 0o70 ],
      [ 0o50, pa121asa + 0o62 ], [ 0o64, pa121asa + 0o40 ], [ 0o74, pa121asa ] ], 0o1),
  ];
}

export function vepaqCaqa1asa(
  qena: THREE.Scene,
  haqar: readonly Caqa1asaRaqa[],
  l6daSukf2q: ( x: number, z: number ) => number,
  dioritaPukek: THREE.MeshStandardMaterial,
  andezitaPukek: THREE.MeshStandardMaterial
): { x: number; z: number; r: number }[] {
  const { teruPukek, bordaPukek } = kf2K6h6Hapukek(dioritaPukek, andezitaPukek, 0o0, 0o0, 0o0, 0o0);
  teruPukek.side = bordaPukek.side = THREE.DoubleSide;
  const habakaweKatoma = kf2QoxaK6h6();
  const hap1asa = kf2Hap1asa(), pukek1asa = kf2Pukek1asa(qena, true);
  const hasap2: { x: number; z: number; r: number }[] = [];

  for ( const { x, z, s2sabo = 0o0, p6zukani = 0o1 } of haqar ) {
    const qox2n2k = new THREE.Matrix4().makeRotationY(s2sabo);
    const tikRaqa = ( raqa: number, kaq: number ): THREE.Vector3 =>
      new THREE.Vector3(raqa * p6zukani, 0o0, kaq * p6zukani).applyMatrix4(qox2n2k).add(new THREE.Vector3(x, 0o0, z));
    let l6daPal6 = l6daSukf2q(x, z), l6daKek = l6daPal6;
    for ( const [ raqa, kaq ] of kf2Sexi(CAQA1ASAKA5IK) ) {
      const n2k = tikRaqa(raqa, kaq), l6da = l6daSukf2q(n2k.x, n2k.z);
      l6daPal6 = Math.max(l6daPal6, l6da); l6daKek = Math.min(l6daKek, l6da);
    }
    const jufu = ( l6daPal6 - l6daKek ) / p6zukani + SK2PL6DA;
    qox2n2k.scale(new THREE.Vector3(p6zukani, p6zukani, p6zukani)).setPosition(x, l6daPal6, z);

    const borda = kf2SexiQoxa(CAQA1ASAKA5IK);
    borda.holes.push(new THREE.Path(kf2SexiQoxa(CAQA1ASAKA5IK, -BORDASEFINI).getPoints().reverse()));
    const pa12Borda = kf2SexiQoxa(PA12KA5IK);
    pa12Borda.holes.push(new THREE.Path(kf2SexiQoxa(PA12KA5IK, -0o14).getPoints().reverse()));
    habakaweKatoma.tlunakani(kf2SexiKof(borda, -jufu, jufu + BORDAL6DA), bordaPukek, qox2n2k);
    habakaweKatoma.tlunakani(kf2SexiKof(pa12Borda, PA12L6DA - 0o10, 0o12), bordaPukek, qox2n2k);
    habakaweKatoma.tlunakani(kf2SexiKof(kf2SexiQoxa(CAQA1ASAKA5IK, -BORDASEFINI), TERUL6DA - 0o4, 0o4), teruPukek, qox2n2k);
    for ( const hax2pa of [ PA12X2PA, PA12KEF ] ) habakaweKatoma.tlunakani(kf2SexiTsiik(hax2pa).toNonIndexed(), teruPukek, qox2n2k);

    for ( const zace of hap1asa ) {
      const mesh = new THREE.Mesh(zace, pukek1asa);
      mesh.applyMatrix4(qox2n2k);
      mesh.renderOrder = 0o1;
      mesh.onBeforeRender = () => {
        pukek1asa.uniforms.uStih2.value = tbo(performance.now());
        pukek1asa.uniformsNeedUpdate = true;
      };
      qena.add(mesh);
    }

    hasap2.push({ x, z, r: SOST2KA5IK * p6zukani });
    for ( let csaraKek = 0o0; csaraKek < 0o4; csaraKek++ ) {
      const tafkaq = csaraKek * Math.PI / 0o2;
      for ( const [ sahakani, ka5ik ] of [ [ 0o370, 0o130 ], [ 0o500, 0o70 ] ] ) {
        const n2k = tikRaqa(Math.cos(tafkaq) * sahakani, Math.sin(tafkaq) * sahakani);
        hasap2.push({ x: n2k.x, z: n2k.z, r: ka5ik * p6zukani });
      }
    }
  }
  for ( const { x, z, r } of hasap2 ) tlunakXa3eK6liqC2q(x, z, r + 0o30);
  habakaweKatoma.veb6kek(qena, true);
  return hasap2;
}
