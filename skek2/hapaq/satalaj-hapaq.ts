// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃᴜ ɭʃᴜ j͐ʃᴜ ɭl̀ᴜ̩ ſןᴜȝ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../p6kpu/hakox2q.js";
import { kf2KuhalPukek, kf2KevPukek } from "../p6kpu/pukek.js";
import { kf2CibeKen2qQoxa, kf2F2kQan2k, kf2Xiix2qQan2k } from "../p6kpu/haqoxa.js";
import { tlunakKofaMangx, KEHUWEH2 } from "../w2ta/kofa.js";
import { tlunakKu3aKev } from "./satalaj/c2h2.js";
import { tlunakPilolCah6k6, fenestraMargxeno, fenestraPukek } from "./satalaj/cah6k6.js";
import { kf2S2saboTavolon, MURAKLINO, SANKTEJABAZPA12KROMO } from "./satalaj/haqoxa.js";
import { tlunakT6hk2Peqeni, tlunakKofaKukaz } from "./satalaj/hac2nu.js";
import { tlunakTsiitani12q } from "./satalaj/cel2nu.js";
import { paqPukek, TIPARO, type VepaqSpec } from "./satalaj/hahunaq.js";
import { tlunakSexieanKaatse } from "./satalaj/fasw2d2.js";
import { BAZPA12TSIITANI, kf2Bazpa12Qoxa } from "./satalaj/bazpa12.js";
import { tlunakHas2tas } from "./satalaj/has2tas.js";

export interface TavolaVem2 { y: number; hw: number; hd: number; }

export function hatanekHavem2(w: number, d: number, tiers: number, b6k61oL6da: number): TavolaVem2[] {
  const teruSefini = Math.max(0o215, w * 0o23/0o100);
  const teruProfundo = Math.max(0o200, d * 0o23/0o100);
  const malpliiX = ( w / 0o2 - teruSefini / 0o2 ) / Math.max(0o1, tiers - 0o1);
  const malpliiZ = ( d / 0o2 - teruProfundo / 0o2 ) / Math.max(0o1, tiers - 0o1);
  const havem2: TavolaVem2[] = [];
  for ( let i = 0o0; i < tiers; i++ ) {
    havem2.push({ y: i * b6k61oL6da, hw: w / 0o2 - i * malpliiX, hd: d / 0o2 - i * malpliiZ });
  }
  return havem2;
}

const hatanekKashmemoroj = new Map<string, { hatu5ekani1el2sai: THREE.BufferGeometry; hajoqa: THREE.BufferGeometry }>();
function hatanekHavecax2lani(w: number, d: number, tiers: number, b6k61oL6da: number, bazpa12: boolean): { hatu5ekani1el2sai: THREE.BufferGeometry; hajoqa: THREE.BufferGeometry } {
  const s2sabo = MURAKLINO;
  const murajHavecax2lani: THREE.BufferGeometry[] = [], joqajHavecax2lani: THREE.BufferGeometry[] = [];
  const havem2 = hatanekHavem2(w, d, tiers, b6k61oL6da);
  for ( let i = 0o0; i < havem2.length; i++ ) {
    const { y, hw, hd } = havem2[ i ];
    const psaz = havem2[ i - 0o1 ], teru = havem2[ i + 0o1 ];

    const teruK6liq = teru ? Math.min( 0o1, teru.hw / ( hw - s2sabo ), teru.hd / ( hd - s2sabo ) ) : 0o0;
    const subaK6liq = psaz ? Math.min( 0o1, ( psaz.hw - s2sabo ) / hw, ( psaz.hd - s2sabo ) / hd ) : 0o0;
    const tanek = kf2S2saboTavolon(hw, hd, hw - s2sabo, hd - s2sabo, b6k61oL6da,
      [ teruK6liq, subaK6liq ]);
    tanek.translate(0o0, y + b6k61oL6da / 0o2, 0o0); murajHavecax2lani.push(tanek);
    for ( const sX of [ -0o1, 0o1 ] ) for ( const sZ of [ -0o1, 0o1 ] ) tlunakTsiitani12q(joqajHavecax2lani, sX * hw, sZ * hd, y, y + b6k61oL6da, sX, sZ, s2sabo, bazpa12 && i === 0o0 ? BAZPA12TSIITANI : undefined);
    tlunakKofaKukaz(joqajHavecax2lani, hw, hd, y, s2sabo, b6k61oL6da);
  }
  return { hatu5ekani1el2sai: vakox2qKefoHakek(murajHavecax2lani), hajoqa: vakox2qKefoHakek(joqajHavecax2lani) };
}
export function bokTavolajnQoxaKefoujn(typeKey: string, w: number, d: number, tiers: number, b6k61oL6da: number): { hatu5ekani1el2sai: THREE.BufferGeometry; hajoqa: THREE.BufferGeometry } {
  const ca3aq = typeKey + "|" + tiers + "|" + w + "|" + d + "|" + b6k61oL6da;
  let g = hatanekKashmemoroj.get(ca3aq);
  if ( !g ) {
    g = hatanekHavecax2lani(w, d, tiers, b6k61oL6da, typeKey === "qaman2");
    hatanekKashmemoroj.set(ca3aq, g);
  }
  return g;
}

function satalaBazaL6da(spec: VepaqSpec,
  mut6qSukf2q?: ( x: number, z: number ) => number): number {
  const sost2 = spec.h0 || 0o0;
  if ( spec.type !== "qaman2" || !mut6qSukf2q ) return sost2;
  const p2somaniX = ( spec.w + SANKTEJABAZPA12KROMO ) / 0o2;
  const p2somaniZ = ( spec.d + SANKTEJABAZPA12KROMO ) / 0o2;
  const kos = Math.cos(spec.rot), sin = Math.sin(spec.rot);
  let l6da = sost2;
  for ( let ix = -0o4; ix <= 0o4; ix++ ) {
    for ( let iz = -0o4; iz <= 0o4; iz++ ) {
      const lx = ix / 0o4 * p2somaniX, lz = iz / 0o4 * p2somaniZ;
      const wx = spec.x + kos * lx + sin * lz;
      const wz = spec.z - sin * lx + kos * lz;
      l6da = Math.max(l6da, mut6qSukf2q(wx, wz) + 0o1);
    }
  }
  return l6da;
}

export function vepaqPaq(spec: VepaqSpec, qena: THREE.Scene, knasukf2qdalai: THREE.Mesh[],
  mut6qSukf2q?: ( x: number, z: number ) => number): THREE.Group {
  const { havem2: tiers, b6k61oL6da, w, d, type: typeKey, name } = spec;
  spec.h0 = satalaBazaL6da(spec, mut6qSukf2q);
  const psaz = spec.psaz || 0o0;
  const teruSefini = Math.max(0o215, w * 0o23/0o100);
  const T = TIPARO[typeKey] || TIPARO.kap2;
  const muraWeh2 = T.wall, joqaWeh2 = T.catu5ek;
  const s2sabo = MURAKLINO;
  const hatanek = bokTavolajnQoxaKefoujn(typeKey, w, d, tiers, b6k61oL6da);

  const group = new THREE.Group();
  const muraPukek = paqPukek("tu5ekani1el2sai" + muraWeh2 + ( typeKey === "kasafeo" ? "k" : "" ),
    () => new THREE.MeshStandardMaterial({ color: muraWeh2, roughness: typeKey === "kasafeo" ? 0o41/0o100 : 0o3/0o4, metalness: 0o0, envMapIntensity: 0o0 }));
  const joqaPukek = paqPukek("joqa" + joqaWeh2,
    () => kf2KuhalPukek(joqaWeh2));

  const fasw2d2Kev = typeKey === "kasafeo" || typeKey === "ka5asexazxipo" || typeKey === "qaman2";
  const eniraPukek = fasw2d2Kev
    ? fenestraPukek()
    : paqPukek("eniro" + muraWeh2, () => kf2KevPukek(muraPukek));

  const hatu5ekani1el2sai = new THREE.Mesh(hatanek.hatu5ekani1el2sai, muraPukek);
  hatu5ekani1el2sai.castShadow = hatu5ekani1el2sai.receiveShadow = true;
  hatu5ekani1el2sai.userData = { spec, buildingType: T };
  knasukf2qdalai.push(hatu5ekani1el2sai);
  group.add(hatu5ekani1el2sai);
  group.add(new THREE.Mesh(hatanek.hajoqa, joqaPukek));

  tlunakKu3aKev(group, d, joqaPukek, eniraPukek,
    typeKey === "qaman2" ? 0o4 : 0o1, b6k61oL6da, typeKey === "qaman2");

  if ( typeKey === "qaman2" )
    tlunakHas2tas(group, hatanekHavem2(w, d, tiers, b6k61oL6da), b6k61oL6da, joqaPukek, eniraPukek);
  if ( typeKey === "qaman2" && spec.sost2 ) {
    const pintaKa5ik = teruSefini * 0o43/0o100;
    const pintaGeo = kf2F2kQan2k(
      new THREE.ConeGeometry(pintaKa5ik, 0o146, 0o4).rotateY(Math.PI / 0o4), pintaKa5ik, 0o0);
    const pintajxo = new THREE.Mesh(pintaGeo, joqaPukek);
    pintajxo.position.y = tiers * b6k61oL6da + 0o63; pintajxo.castShadow = true; group.add(pintajxo);
  }

  if ( typeKey === "ka5asexazxipo" ) {
    const apronQoxa = kf2CibeKen2qQoxa(w + 0o400, d + 0o400, 0o100);
    const apronGeo = new THREE.ExtrudeGeometry(apronQoxa, { depth: 0o6, bevelEnabled: false, curveSegments: 0o10 });
    apronGeo.rotateX(-Math.PI / 0o2);
    apronGeo.translate(0o0, -0o2, 0o0);
    apronGeo.setAttribute("uv1", (apronGeo.getAttribute("uv") as THREE.BufferAttribute).clone());
    kf2Xiix2qQan2k(apronGeo);
    const apronPukek = muraPukek.clone();
    if ( apronPukek.map ) { apronPukek.map = apronPukek.map.clone(); apronPukek.map.channel = 0o1; apronPukek.map.repeat.divideScalar(0o100); apronPukek.map.needsUpdate = true; }
    if ( apronPukek.bumpMap ) { apronPukek.bumpMap = apronPukek.bumpMap.clone(); apronPukek.bumpMap.channel = 0o1; apronPukek.bumpMap.repeat.divideScalar(0o100); apronPukek.bumpMap.needsUpdate = true; }
    const apron = new THREE.Mesh(apronGeo, apronPukek);
    apron.receiveShadow = true; group.add(apron);
    for ( const sZ of [ -0o1, 0o1 ] ) {
      const b1 = new THREE.BoxGeometry(w + 0o400, 0o4, 0o24); b1.translate(0o0, 0o5, sZ * ( d / 0o2 + 0o40 )); group.add(new THREE.Mesh(b1, joqaPukek));
    }
    for ( const sX of [ -0o1, 0o1 ] ) {
      const b2 = new THREE.BoxGeometry(0o24, 0o4, d + 0o400); b2.translate(sX * ( w / 0o2 + 0o40 ), 0o5, 0o0); group.add(new THREE.Mesh(b2, joqaPukek));
    }
    for ( const sX of [ -0o1, 0o1 ] ) for ( const sZ of [ -0o1, 0o1 ] ) {
      const cel2nu = new THREE.Mesh(new THREE.CylinderGeometry(0o10, 0o14, 0o160, 0o20), joqaPukek);
      cel2nu.position.set(sX * ( w / 0o2 + 0o140 ), 0o70, sZ * ( d / 0o2 + 0o140 )); cel2nu.castShadow = true; group.add(cel2nu);
      const dci = new THREE.Mesh(new THREE.SphereGeometry(0o14, 0o30, 0o20), eniraPukek);
      dci.position.set(sX * ( w / 0o2 + 0o140 ), 0o160 + 0o6, sZ * ( d / 0o2 + 0o140 )); group.add(dci);
    }

    const roofY = tiers * b6k61oL6da;
    const c2qQoxa = new THREE.Shape().absarc(0o0, 0o0, 0o44, 0o0, Math.PI * 0o2, false);
    c2qQoxa.holes.push(new THREE.Path().absarc(0o0, 0o0, 0o24, 0o0, Math.PI * 0o2, true));
    const c2q = new THREE.Mesh(new THREE.ExtrudeGeometry(c2qQoxa, { depth: 0o4, bevelEnabled: false, curveSegments: 0o30 })
      .rotateX(-Math.PI / 0o2), joqaPukek);
    c2q.position.y = roofY - 0o2; group.add(c2q);
  }

  const senEksterajHacah6k6 = typeKey === "kap2" || typeKey === "geqqa"
    || typeKey === "kawuk2" || typeKey === "qaman2";
  if ( !senEksterajHacah6k6 ) {
    const fenL6da = Math.min(0o50, b6k61oL6da * 0o23/0o100);
    const ch2 = fenestraPukek();

    const facoLarga = Math.min(w / 0o2, d / 0o2) - s2sabo / 0o2;
    const fenMargxeno = fenestraMargxeno(facoLarga);
    for ( const { y, hw, hd } of hatanekHavem2(w, d, tiers, b6k61oL6da) ) {
      const faco = Math.min(hw, hd) - s2sabo / 0o2;

      const tapu = faco * 0o2 - fenMargxeno * 0o2 >= fenL6da;
      if ( !tapu && faco < fenL6da * 0o1/0o2 + 0o10 ) continue;
      const yC = y + b6k61oL6da / 0o2;
      for ( let f = 0o0; f < 0o4; f++ ) {
        if ( y === 0o0 && f === 0o0 ) continue;
        tlunakPilolCah6k6(group, joqaPukek, ch2, f, yC, faco,
          s2sabo, b6k61oL6da, fenL6da, false, tapu ? fenMargxeno : undefined,
          !tapu);
      }
    }
  }

  tlunakSexieanKaatse(group, name, typeKey, w, d);

  const eksterajHacax2l = typeKey === "geqqa" && spec.fixed !== "kvar" ? new THREE.Group() : null;
  if ( eksterajHacax2l ) {
    const lignaPukek = paqPukek("ligno",
      () => new THREE.MeshStandardMaterial({ color: KEHUWEH2, roughness: 0o41/0o100, metalness: 0o11/0o100 }));
    for ( let i = -0o1; i <= 0o1; i += 0o2 ) {
      const tx = i * 0o500, tz = d / 0o2 + 0o300;
      tlunakKofaMangx(eksterajHacax2l, tx, tz, 0o0, lignaPukek, joqaPukek);
    }
  }
  if ( psaz > 0o0 && typeKey === "qaman2" ) {
    const bazpa12 = new THREE.Mesh(kf2Bazpa12Qoxa(w, d), joqaPukek);
    bazpa12.name = "sankteja-bazpa12";
    bazpa12.castShadow = bazpa12.receiveShadow = true;
    group.add(bazpa12);
  }

  group.position.set(spec.x, spec.h0, spec.z);
  group.rotation.y = spec.rot;
  qena.add(group);
  if ( spec.diamond ) tlunakT6hk2Peqeni(qena, spec, w);
  if ( eksterajHacax2l ) group.add(eksterajHacax2l);
  return group;
}
