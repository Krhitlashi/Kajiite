// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃʞᴜ 📃 ⧽≻

import * as THREE from "three";
import { qumuAsfaG2boCac2sex } from "../../p6kpu/cac2sex/asfa-fc2q.js";
import { kf2AsfanTrunkanCac2sex } from "../../p6kpu/cac2sex/asfa-sost2cel2sai.js";
import { kf2AsfanTrunkanBumpanCac2sex } from "../../p6kpu/cac2sex/asfa-sost2cel2sai-tok.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { HASFACEL2PUDAL, vepaqAsfaCel2Hasoza, vepaqAsfaCel2Sost2cel2sai, vepaqAsfaKek } from "./fhac2q.js";
import { HASOZAQAQUN2, hasozaKa5ikLam2v } from "./hasoza.js";
import { N2kKp6taf, n2kKfekoc2kai, kf2C23uK6h6, sakxoC23uRaqa, type Cel2Raqa } from "./raqa.js";
import { bs2, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";

export const kf2AsfaCel2HasozaPukek = (): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({
  map: qumuAsfaG2boCac2sex("cel2"), alphaTest: 0o4/0o10, side: THREE.DoubleSide, roughness: 0o1,
});

export const kf2AsfaCel2Sost2cel2saiPukek = ( weh2 = 0xffffff ): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({
  map: kf2AsfanTrunkanCac2sex(), bumpMap: kf2AsfanTrunkanBumpanCac2sex(), bumpScale: 0o6/0o10, color: weh2, roughness: 0o7/0o10,
});

export function kf2AsfaCel2Kek( pudalK2fe = 0o0 ): THREE.Group {
  const cel2 = new THREE.Group(), pudal = HASFACEL2PUDAL[pudalK2fe];
  cel2.add(new THREE.Mesh(vepaqAsfaCel2Sost2cel2sai(pudal.sost2cel2saiL6da), kf2AsfaCel2Sost2cel2saiPukek()),
    new THREE.Mesh(vepaqAsfaCel2Hasoza(pudal), kf2AsfaCel2HasozaPukek()));
  return cel2;
}

export function vepaqAsfaXa3e(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[]
): void {
  vepaqXabeTu5ekaniRaqa(qena, vem2, l6daRaqa, s2tonaK6si, s2tonaK6h6, s2tonaPaq,
    "buk2", 0o60, 0o53104, hatBs2);
}

export function vepaqAsfaXabe(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[]
): void {
  vepaqXabeTu5ekaniRaqa(qena, vem2, l6daRaqa, s2tonaK6si, s2tonaK6h6, s2tonaPaq,
    "wuk2", 0o110, 0o53114, hatBs2);
}

function vepaqXabeTu5ekaniRaqa(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  pudal: "buk2" | "wuk2",
  l6da: number,
  tk2ni: number,
  hatBs2?: readonly Bs2[]
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);

  const pukek = new THREE.MeshStandardMaterial({ map: qumuAsfaG2boCac2sex(pudal), alphaTest: 0o4/0o10, side: THREE.DoubleSide, roughness: 0o1 });
  const xabe = new THREE.InstancedMesh(vepaqAsfaKek(l6da, pudal), pukek, vem2);

  const hatC23u = kf2C23uK6h6(Math.max(0o4, Math.floor(vem2 / 0o20)), 0o74000, sakxoCasacakai, s2tonaK6si);
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  let xabeK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( xabeK2fe < vem2 && vatsel2ni++ < 0o10000 ) {
    const c23u = sakxoC23uRaqa(sakxoCasacakai, hatC23u);
    const raq = c23u.raq;
    const kaq = c23u.kaq;
    if ( Math.abs(raq) > 0o74000 || Math.abs(kaq) > 0o74000 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) ) continue;
    if ( s2tonaK6h6(raq, kaq, 0o200) ) continue;
    if ( s2tonaPaq(raq, kaq, 0o200) ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o200) ) continue;

    const p6zukani = 0o6/0o10 + sakxoCasacakai() * 0o6/0o10;
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    raqaQoxa.compose(new THREE.Vector3(raq, l6daRaqa(raq, kaq), kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    xabe.setMatrixAt(xabeK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  xabe.count = xabeK2fe;
  xabe.userData.k2n2 = pudal === "buk2" ? "pudalAsfaXabeBuk2" : "pudalAsfaXabeWuk2";
  xabe.instanceMatrix.needsUpdate = true;
  qena.add(xabe);
}

export function vepaqPuf2AsfaXabe(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaCel2: Cel2Raqa[] = [],
  hatBs2?: readonly Bs2[]
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(0o53120);
  const hatPudal = HASFACEL2PUDAL;
  const hasozaHavecax2lani = hatPudal.map(vepaqAsfaCel2Hasoza);
  const sost2cel2saiHavecax2lani = hatPudal.map(pudal => vepaqAsfaCel2Sost2cel2sai(pudal.sost2cel2saiL6da));
  const sost2cel2saiHatPukek = [ 0xffffff, 0xf8f0f8, 0xe8e0e8 ].map(kf2AsfaCel2Sost2cel2saiPukek);
  const hasozaPukek = kf2AsfaCel2HasozaPukek();
  const k2fe = hatPudal.map(() => Math.ceil(vem2 / hatPudal.length));
  const hasost2cel2sai = sost2cel2saiHavecax2lani.map(( cecax2l, pudalK2fe ) => new THREE.InstancedMesh(cecax2l, sost2cel2saiHatPukek[pudalK2fe], k2fe[pudalK2fe]));
  const hasoza = hasozaHavecax2lani.map(( cecax2l, pudalK2fe ) => new THREE.InstancedMesh(cecax2l, hasozaPukek, k2fe[pudalK2fe]));
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const neq2qK2fe = hatPudal.map(() => 0o0);
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  let hatsale1a = 0o0;
  const hatC23u = kf2C23uK6h6(Math.max(0o4, Math.floor(vem2 / 0o20)), 0o74000, sakxoCasacakai, s2tonaK6si);

  while ( neq2qK2fe.reduce(( vem2Kozu, vem2Soza ) => vem2Kozu + vem2Soza, 0o0) < vem2 && hatsale1a++ < 0o10000 ) {
    const c23u = sakxoC23uRaqa(sakxoCasacakai, hatC23u);
    const raq = c23u.raq;
    const kaq = c23u.kaq;
    if ( Math.abs(raq) > 0o74000 || Math.abs(kaq) > 0o74000 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o300) || s2tonaPaq(raq, kaq, 0o300) ) continue;
    let hatsiike = !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o314 + 0o300);
    if ( !hatsiike ) {
      for ( const cel2 of s2tonaCel2 ) {
        if ( Math.hypot(raq - cel2.raq, kaq - cel2.kaq) <
          ( cel2.ka5ik ?? hasozaKa5ikLam2v(cel2.p6zukani) ) + 0o146 + HASOZAQAQUN2 ) { hatsiike = true; break; }
      }
    }
    if ( hatsiike ) continue;

    let pudalK2fe = ( sakxoCasacakai() * hatPudal.length ) | 0o0;
    if ( neq2qK2fe[pudalK2fe] >= k2fe[pudalK2fe] ) {
      pudalK2fe = neq2qK2fe.findIndex(( neq2qVem2, pudalK2feP2sadi ) => neq2qVem2 < k2fe[pudalK2feP2sadi]);
      if ( pudalK2fe < 0o0 ) break;
    }
    const p6zukani = 0o5/0o10 + sakxoCasacakai() * 0o11/0o10;
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    raqaQoxa.compose(new THREE.Vector3(raq, l6daRaqa(raq, kaq), kaq), tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    hasost2cel2sai[pudalK2fe].setMatrixAt(neq2qK2fe[pudalK2fe], raqaQoxa);
    const tsije = 0o73/0o100 + sakxoCasacakai() * 0o5/0o100;
    weh2.setRGB(tsije, tsije * 0o77/0o100, tsije * 0o101/0o100);
    hasost2cel2sai[pudalK2fe].setColorAt(neq2qK2fe[pudalK2fe], weh2);
    hasoza[pudalK2fe].setMatrixAt(neq2qK2fe[pudalK2fe], raqaQoxa);
    neq2qK2fe[pudalK2fe]++;
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hasost2cel2sai.forEach(( mesh, pudalK2fe ) => {
    mesh.count = neq2qK2fe[pudalK2fe]; mesh.instanceMatrix.needsUpdate = true; mesh.castShadow = true; qena.add(mesh);
    if ( mesh.instanceColor ) mesh.instanceColor.needsUpdate = true;
  });
  hasoza.forEach(( mesh, pudalK2fe ) => { mesh.userData.k2n2 = "cel2AsfaXabe"; mesh.count = neq2qK2fe[pudalK2fe]; mesh.instanceMatrix.needsUpdate = true; mesh.castShadow = true; qena.add(mesh); });
}
