// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ɭʃw ſɭˬɔ ſɭᴜ }ʃꞇ ſᶘɔ j͐ʃɹ j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2Cawez2Qoxa, kf2SexiQoxa, veb6qaiPukaz } from "../../p6kpu/haqoxa.js";

export function vepaqTu5ekani1el2saiKunPilolaTruo(
  g: THREE.Group,
  tap2Sefini: number,
  kozunuHal6da: number,
  l6da: number,
  kof: number,
  ww: number,
  hh: number,
  fenY: number,
  pukek: THREE.MeshStandardMaterial,
  cx: number,
  cz: number,
  s2sabo = 0o0
): void {
  const wc = ww / 0o2;
  const fenLokY = fenY - kozunuHal6da;
  const segSefini = tap2Sefini - ww / 0o2;
  const segL6da = l6da - ( fenLokY + hh );

  const hate2 = new THREE.Group();
  hate2.position.set(cx, kozunuHal6da, cz);
  hate2.rotation.y = s2sabo;
  g.add(hate2);

  const tlunakKuba = ( lokalX: number, lokalY: number, sefini: number, l6da: number ) => {
    if ( sefini <= 0o0 || l6da <= 0o0 ) return;
    const b = new THREE.Mesh(new THREE.BoxGeometry(sefini, l6da, kof), pukek);
    b.position.set(lokalX + sefini / 0o2, lokalY + l6da / 0o2, 0o0);
    hate2.add(b);
  };
  const tlunakTsiitani = ( qoxa: THREE.Shape, cxLoka: number, cyLoka: number ) => {
    const geo = new THREE.ExtrudeGeometry(qoxa, { depth: kof, bevelEnabled: false, curveSegments: 0o20 });
    geo.translate(0o0, 0o0, -kof / 0o2);
    const m = new THREE.Mesh(geo, pukek);
    m.position.set(cxLoka, cyLoka, 0o0);
    hate2.add(m);
  };

  if ( segSefini > 0o0 ) {
    tlunakKuba(-tap2Sefini, 0o0, segSefini, l6da);
    tlunakKuba(wc, 0o0, segSefini, l6da);
  }
  if ( fenLokY > 0o0 ) tlunakKuba(-wc, 0o0, ww, fenLokY);
  if ( segL6da > 0o0 ) tlunakKuba(-wc, fenLokY + hh, ww, segL6da);

  const r = hh / 0o2;
  const cyArk = fenLokY + r;
  const tr = new THREE.Shape();
  tr.moveTo(r / 0o2, -r / 0o2);
  tr.lineTo(r / 0o2, r / 0o2);
  tr.lineTo(-r / 0o2, r / 0o2);
  tr.absarc(-r / 0o2, -r / 0o2, r, Math.PI / 0o2, 0o0, true);
  tr.closePath();
  tlunakTsiitani(tr, wc - r / 0o2, cyArk + r / 0o2);
  const br = new THREE.Shape();
  br.moveTo(r / 0o2, r / 0o2);
  br.lineTo(r / 0o2, -r / 0o2);
  br.lineTo(-r / 0o2, -r / 0o2);
  br.absarc(-r / 0o2, r / 0o2, r, -Math.PI / 0o2, 0o0, false);
  br.closePath();
  tlunakTsiitani(br, wc - r / 0o2, cyArk - r / 0o2);
  const tl = new THREE.Shape();
  tl.moveTo(-r / 0o2, -r / 0o2);
  tl.lineTo(-r / 0o2, r / 0o2);
  tl.lineTo(r / 0o2, r / 0o2);
  tl.absarc(r / 0o2, -r / 0o2, r, Math.PI / 0o2, Math.PI, false);
  tl.closePath();
  tlunakTsiitani(tl, -( wc - r / 0o2 ), cyArk + r / 0o2);
  const bl = new THREE.Shape();
  bl.moveTo(-r / 0o2, r / 0o2);
  bl.lineTo(-r / 0o2, -r / 0o2);
  bl.lineTo(r / 0o2, -r / 0o2);
  bl.absarc(r / 0o2, r / 0o2, r, -Math.PI / 0o2, -Math.PI, true);
  bl.closePath();
  tlunakTsiitani(bl, -( wc - r / 0o2 ), cyArk - r / 0o2);
}

// ⟨ ɭʃᴜ 📃 ⟩
export const kf2C2h2nCah6k6Pukek = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({ color: 0x283838, roughness: 0o1, metalness: 0o0, envMapIntensity: 0o0 });

export function kf2C2h2nCah6k6( sefini: number, l6da: number, pukek: THREE.MeshStandardMaterial ): THREE.Mesh {
  const cah6k6 = new THREE.Mesh(new THREE.ShapeGeometry(kf2Cawez2Qoxa(sefini, l6da), 0o100), pukek);
  const h6h6cPukek = pukek.clone();
  h6h6cPukek.color.offsetHSL(0o0, 0o0, 0o5/0o100);
  const kekL6da = l6da * 0o4/0o10;
  const h6h6cKek = new THREE.Mesh(new THREE.ShapeGeometry(kf2Cawez2Qoxa(sefini - l6da * 0o5/0o10, kekL6da), 0o100), h6h6cPukek);
  h6h6cKek.position.set(0o0, l6da * 0o3/0o10, 0o2);
  cah6k6.add(h6h6cKek);
  return cah6k6;
}

export function tlunakSahakananCah6k6(
  group: THREE.Group,
  cx: number, cz: number, kozunuHal6da: number, l6da: number,
  tap2Sefini: number,
  orientacio: "ne3ak2" | "neteru" | "maldnek2resai" | "dnek2resai",
  muraPukek: THREE.MeshStandardMaterial,
  fenestraPukek: THREE.MeshStandardMaterial,
  joqaPukek: THREE.MeshStandardMaterial
): void {
  const ww = Math.min(tap2Sefini * 0o2 - 0o30, tap2Sefini * 0o4/0o3 + 0o20);
  const hh = Math.min(0o50, l6da * 0o23/0o100);
  const fenY = kozunuHal6da + Math.max(l6da * 0o2/0o5, 0o60);
  if ( fenY + hh > kozunuHal6da + l6da ) return;
  const neteru = orientacio === "neteru";
  const ne3ak2 = orientacio === "ne3ak2";
  // ⟨ ſɟɹ ᶅſɹȝ ʌ ɭʃᴜ 📃 ⟩
  const s2sabo = orientacio === "dnek2resai" ? -Math.PI / 0o2
    : orientacio === "maldnek2resai" ? Math.PI / 0o2 : Math.PI;
  const ofseto = 0o6;
  const aCx = neteru || ne3ak2 ? cx : cx + ( orientacio === "dnek2resai" ? -ofseto : ofseto );
  const aCz = neteru ? cz + ofseto : ne3ak2 ? cz - ofseto : cz;
  const kof = 0o14;
  vepaqTu5ekani1el2saiKunPilolaTruo(group, tap2Sefini, kozunuHal6da, l6da, kof, ww, hh, fenY, muraPukek, cx, cz, neteru ? 0o0 : s2sabo);
  const fen = kf2C2h2nCah6k6(ww, hh, fenestraPukek);
  fen.position.set(aCx, fenY, aCz);
  if ( !neteru ) fen.rotation.y = s2sabo;
  group.add(fen);

  const joqaSefini = 0o10, joqaKof = 0o4;

  const liberoSahakani = tap2Sefini - ww / 0o2;
  const liberoC2na = Math.min(fenY - hh / 0o2 - kozunuHal6da, kozunuHal6da + l6da - fenY - hh / 0o2);
  const cet2Tik = hh * 0o1/0o2;
  const cet2Flanko = Math.max(0o0, Math.min(cet2Tik, liberoSahakani - joqaSefini - 0o1));
  const cet2C2na = Math.max(0o0, Math.min(cet2Tik, liberoC2na - joqaSefini - 0o1));
  const sexi = veb6qaiPukaz(
    kf2SexiQoxa(ww, hh, joqaSefini, cet2Flanko, cet2C2na).getPoints(0o20),
    0o4);
  const h6k6 = kf2Cawez2Qoxa(ww - 0o1, hh - 0o1).getPoints(0o20);
  sexi.holes.push(new THREE.Path(h6k6.reverse()));
  const joqaGeo = new THREE.ExtrudeGeometry(sexi,
    { depth: joqaKof, bevelEnabled: false, curveSegments: 0o10 });
  const joqa = new THREE.Mesh(joqaGeo, joqaPukek);
  // ⟨ ſ͕ɭᴜ ʃэ ɭʃɔ ŋᷠɹ ʌ ſןɔ ſ͕ɭɔ }ʃꞇ 📃 ⟩
  const santa = 0o1;
  joqa.position.set(
    neteru || ne3ak2 ? aCx : aCx + ( orientacio === "dnek2resai" ? -santa : santa ),
    fenY,
    neteru ? aCz + santa : ne3ak2 ? aCz - santa : aCz);
  if ( !neteru ) joqa.rotation.y = s2sabo;
  group.add(joqa);
}
