// ≺⧼ ſᶘᴜ j͐ʃɔ ſᶘᴜ ʌ }ʃɹƽ 📃 ⧽≻

import * as THREE from "three";
import { vepaqC2kanu, C2KANUK6H6AKMAERPONO } from "../../skek2/qa12ke/qakaj2/c2kanu.js";
import { tlunakKu3aKev } from "../../skek2/hapaq/satalaj/c2h2.js";
import { vepaqPaq } from "../../skek2/hapaq/satalaj-hapaq.js";
import { vepaqHak6h6 } from "../../skek2/qa12ke/hak6h6.js";
import { kas2kantaHasoza } from "../../skek2/qa12ke/hak6h6/hahunaq.js";
import { STUPARISERO, K6H6AKMARL6DA } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { SANKTEJABAZPA12L6DA, SANKTEJABAZPA12KROMO }
  from "../../skek2/hapaq/satalaj/haqoxa.js";

function cel2nu(thaweni: boolean, vop2lna: string): void {
  if ( !thaweni ) throw new Error(`( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ${vop2lna}`);
}

{
  const qena = new THREE.Scene();
  const pukek = new THREE.MeshStandardMaterial({
    map: new THREE.Texture(), bumpMap: new THREE.Texture(),
  });
  const sahakani = 0o2000;
  vepaqC2kanu(qena, 0o0, 0o0, sahakani, 0o0, 0o340, pukek, () => 0o0);
  const cakamahaj = qena.children[0o0].children.filter(( m2rap2 ): m2rap2 is THREE.Mesh =>
    ( m2rap2 as THREE.Mesh ).isMesh);
  cel2nu(cakamahaj.length > 0o0, "ſɟɹƽ ꞁȷ̀ᴜ }ʃw ｡ ſןɔ ʌ j͑ʃɜ ſɭ,ᴜ");
  for ( const cakamaha of cakamahaj ) {
    const mat = cakamaha.material as THREE.MeshStandardMaterial;
    cel2nu(mat.map?.channel === 0o1 && mat.bumpMap?.channel === 0o1,
      "ſɟɹƽ ꞁȷ̀ᴜ }ʃw ｡ ſןɔ ʌ ſɟɹ ɭʃᴜ ʌ j͐ʃƽɜ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
    const zace = cakamaha.geometry;
    const uv1 = zace.getAttribute("uv1") as THREE.BufferAttribute;
    const tom6nu = zace.getAttribute("normal") as THREE.BufferAttribute;
    let malgpukaz = Infinity, pal6 = -Infinity;
    for ( let i = 0o0; i < uv1.count; i++ ) {
      if ( Math.abs(tom6nu.getX(i)) < 0o7/0o10 ) continue;
      malgpukaz = Math.min(malgpukaz, uv1.getX(i));
      pal6 = Math.max(pal6, uv1.getX(i));
    }
    cel2nu(pal6 - malgpukaz > sahakani * 0o3/0o4,
      "ſɟɹƽ ꞁȷ̀ᴜ }ʃw ｡ j͐ʃƽɜ ʌ ſɭᴜc̗ ɭʃɜ ｡ j͑ʃᴜ ſȷᴜ ʌ ſɭᴜ ʌ j͑ʃᴜ ꞁȷ̀ᴜ");
  }
  qena.updateMatrixWorld(true);
  for ( const x of [ -C2KANUK6H6AKMAERPONO / 0o2, sahakani + C2KANUK6H6AKMAERPONO / 0o2 ] ) {
    const cabole = new THREE.Raycaster(new THREE.Vector3(x, -0o200, 0o0), new THREE.Vector3(0o0, 0o1, 0o0));
    cel2nu(cabole.intersectObjects(qena.children, true).length > 0o0,
      "ſ̀ȷᴜ ſɭᴜƽ ʌ ſɟɹƽ ꞁȷ̀ᴜ }ʃw ｡ ſןɔ ʌ ſɭɜʞ ɭl̀ᴜ ʌ ſɭэ ֭ſɭэ ʌ ɭl̀ᴜȝ ſןᴜ ɭʃɔ");
  }
}

{
  const hate2 = new THREE.Group();
  const pukek = new THREE.MeshStandardMaterial();
  tlunakKu3aKev(hate2, 0o1000, pukek, pukek, 0o1, 0o400, true);
  const hakula: THREE.Object3D[] = [];
  hate2.traverse(m2rap2 => {
    if ( m2rap2.name === "porda-nageto" ) hakula.push(m2rap2);
  });
  cel2nu(hakula.length === 0o2, "ſɭᴜc̗ ɭʃɜ ʌ ſɭᴜ ʃэ ʌ ſɟᴜ ｡ ſןɔ ʌ ſɭɹ ſᶘɔ");
  const kozunuSefini = 0o233;
  const teruSefini = kozunuSefini * 0o45/0o100;
  const z = -0o1 + 0o7 / 0o2;
  for ( const [ vecax2lani, kaatse ] of [ -0o1, 0o1 ].entries() ) {
    const nageto = hakula[vecax2lani] as THREE.Mesh;
    const zace = nageto.geometry;
    zace.computeBoundingBox();
    const plosteq = zace.boundingBox!.clone().expandByScalar(0o1/0o10);
    const hakxawa = [
      new THREE.Vector3(kaatse * kozunuSefini / 0o2, 0o0, z),
      new THREE.Vector3(kaatse * teruSefini / 0o2, 0o220, z),
    ];
    for ( const natakatomasai of hakxawa )
      cel2nu(plosteq.containsPoint(natakatomasai), "ſɭᴜc̗ ɭʃɜ ʌ ſɭᴜ ʃэ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɟɹƽ ʌ ſᶘᴜ ſɟᴜ");
    nageto.parent!.updateMatrix();
    const nalaLimo = plosteq.clone().applyMatrix4(nageto.parent!.matrix);
    const eksteraCelo = new THREE.Vector3(kaatse * kozunuSefini / 0o2, SANKTEJABAZPA12L6DA,
      0o400 + SANKTEJABAZPA12KROMO / 0o2);
    cel2nu(nalaLimo.containsPoint(eksteraCelo), "ſɭᴜc̗ ɭʃɜ ʌ ſɭᴜ ʃэ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ j͑ʃɜ ſɭ,ᴜ ʌ ſןᴜ ſᶘɹ");
  }
}

{
  const qena = new THREE.Scene();
  const mut6q = ( x: number, z: number ): number => x * 0o1/0o4;
  const hate2 = vepaqPaq({
    x: 0o0, z: 0o0, type: "qaman2", name: "tsaletsa", havem2: 0o7,
    w: 0o1000, d: 0o1000, b6k61oL6da: 0o300, psaz: 0o700, rot: 0o0, h0: 0o0,
  }, qena, [], mut6q);
  const bazpa12 = hate2.getObjectByName("sankteja-bazpa12") as THREE.Mesh;
  cel2nu(!!bazpa12, "ſןɔ ʌ ɭl̀ᴜȝ ſןᴜ ɭʃɔ");
  cel2nu(bazpa12.castShadow && bazpa12.receiveShadow,
    "ɭl̀ᴜȝ ſןᴜ ɭʃɔ ｡ ſןɔ ʌ ֭ſɭw }ʃᴜ }ʃw");
  const p2somani = ( 0o1000 + 0o72 ) / 0o2;
  cel2nu(hate2.position.y >= mut6q(p2somani, 0o0),
    "ɭl̀ᴜȝ ſןᴜ ɭʃɔ ｡ j͑ʃᴜ ꞁȷ̀ᴜ ʌ ſɭɜ ſɭ,w");
}

{
  kas2kantaHasoza.length = 0o0;
  const qena = new THREE.Scene();
  const mut6q = ( x: number, z: number ): number => z > 0o100 && z < 0o300 ? 0o140 : -0o200;
  const t6g6 = new THREE.MeshStandardMaterial();
  const t6hna = new THREE.MeshStandardMaterial();
  vepaqHak6h6(qena, [ {
    pts: [ [ 0o0, 0o0 ], [ 0o0, 0o100 ], [ 0o0, 0o200 ], [ 0o0, 0o300 ], [ 0o0, 0o400 ] ],
    w: 0o160, capat6: true,
    l6daSukf2q: ( x, z ) => 0o200 - z * 0o1/0o2,
    mut6qSukf2q: mut6q,
  } ], mut6q, t6g6, t6hna);
  for ( const kek of kas2kantaHasoza ) {
    for ( const [ x, y, z ] of [ [ kek.x1, kek.y0, kek.z1 ],
      [ kek.x2, kek.y1, kek.z2 ] ] ) {
      cel2nu(y >= mut6q(x, z) + K6H6AKMARL6DA - 0o1/0o10,
        "j͑ʃɜ ſɭ,ᴜ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ｡ j͑ʃᴜ ꞁȷ̀ᴜ ʌ ſɭɜ ſɭ,w");
    }
  }
}

{
  kas2kantaHasoza.length = 0o0;
  const qena = new THREE.Scene();
  const mut6q = (): number => -0o200;
  const tsasa = (): number => 0o0;
  vepaqHak6h6(qena, [ {
    pts: [ [ 0o0, 0o0 ], [ 0o0, 0o100 ], [ 0o0, 0o200 ], [ 0o0, 0o300 ], [ 0o0, 0o400 ] ],
    w: 0o160, capat6: true,
    l6daSukf2q: ( x, z ) => 0o100 - z,
    mut6qSukf2q: mut6q,
  } ], mut6q, new THREE.MeshStandardMaterial(), new THREE.MeshStandardMaterial(), [],
  { tsasaSukf2q: tsasa } );
  const subakvaj = kas2kantaHasoza.filter(kek => kek.z1 >= 0o200);
  cel2nu(subakvaj.length > 0o0, "ſןɔ ʌ j͑ʃɜ ſɭ,ᴜ ʌ j͑ʃᴜ ꞁȷ̀ᴜ ʌ ſᶘᴜ j͑ʃᴜ ｡ ſᶘᴜ j͐ʃɔ ſᶘᴜ");
  const natakatomasai = mut6q() + K6H6AKMARL6DA + STUPARISERO;
  for ( const kek of subakvaj ) {
    cel2nu(kek.y0 >= natakatomasai - 0o1/0o10, "j͑ʃɜ ſɭ,ᴜ ʌ j͑ʃᴜ ꞁȷ̀ᴜ ʌ ſᶘᴜ j͑ʃᴜ ｡ ſןɔ ʌ ꞁȷ̀ꞇʞ ʌ ſɭɹ ſȷɔ ɭʃɜ }ʃᴜ");
    cel2nu(kek.y0 <= tsasa() - K6H6AKMARL6DA + 0o1/0o10,
      "j͑ʃɜ ſɭ,ᴜ ｡ ꞁȷ̀ꞇʞ ʌ ɭl̀ᴜ ʌ j͑ʃɜ ſɭ,ᴜ ʌ ſᶘᴜ j͑ʃᴜ");
  }
}

console.log("( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) j͑ʃɜ ſɭ,ᴜ ʌ ſɭɹ ſᶘɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ｡ ſןɔ");
