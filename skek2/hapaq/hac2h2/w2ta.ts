// ≺⧼ ꞁȷ̀ɹ ɭʃᴜ ʌ ſɟɹ ֭ſɭɹ ʌ ᶅſɹ ɭʃᴜ 🪑 ⧽≻
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { tlunakKofaMangx, tlunakKofaCacap2baz2, tlunakKofa } from "../../w2ta/kofa.js";
import { GOLD, GOLDWARM } from "./haqoxa.js";

export function tlunakGekCeh2(
  hate2: THREE.Group,
  hunaq: string,
  hw: number,
  hd: number,
  y: number,
  b6k61oL6da: number,
  etapo: number,
  havem2: number,
  lignaPukek: THREE.MeshStandardMaterial,
  metalaPukek: THREE.MeshStandardMaterial,
  joqaPukek: THREE.Material,
  tolaWeh2: number,
  kusenaWeh2: number,
  hacamu1a: { x: number; z: number; y: number; sefini: number }[]
): void {
  const tlunakSkatolon = ( sefini: number, l6da: number, jufu: number, x: number, z: number, pukek: THREE.Material ) => {
    const zace = new THREE.Mesh(new THREE.BoxGeometry(sefini, l6da, jufu), pukek);
    zace.position.set(x, y + l6da / 0o2, z);
    zace.castShadow = true;
    hate2.add(zace);
  };

  if ( hunaq === "kap2" ) {
    if ( etapo === 0o0 && hw >= 0o300 ) {
      const kofaKanto = -hw + 0o200, kofaKsoko = hd - 0o200;
      tlunakKofaMangx(hate2, kofaKanto, kofaKsoko, y, lignaPukek, joqaPukek);
    }
    const camu1aSefini = Math.min(etapo === 0o0 ? 0o220 : 0o160, hw * 0o2 - 0o200);
    if ( camu1aSefini >= 0o40 && hw >= 0o240 ) {
      const litX = hw - camu1aSefini / 0o2 - 0o30, litZ = -hd + 0o110;
      const soq = new THREE.Mesh(new RoundedBoxGeometry(camu1aSefini, 0o24, 0o140, 0o3, 0o3/0o2), lignaPukek);
      soq.position.set(litX, y + 0o12, litZ);
      soq.castShadow = true;
      hate2.add(soq);
      const tolaPukek = new THREE.MeshStandardMaterial({ color: tolaWeh2, roughness: 0o6/0o10 });
      const tola = new THREE.Mesh(new RoundedBoxGeometry(camu1aSefini - 0o10, 0o4, 0o140 - 0o10, 0o3, 0o3/0o2), tolaPukek);
      tola.position.set(litX, y + 0o12 + 0o12 + 0o2, litZ);
      tola.castShadow = true;
      tola.userData.camutsaHunaq = "tecto";
      hate2.add(tola);
      if ( etapo === 0o0 ) {
        const litRando = new THREE.Mesh(new RoundedBoxGeometry(camu1aSefini + 0o4, 0o4, 0o140 + 0o4, 0o3, 0o10), joqaPukek);
        litRando.position.set(litX, y + 0o12 + 0o12 - 0o2 - 0o1, litZ);
        litRando.castShadow = true;
        hate2.add(litRando);
      }
      const kusenaPukek = new THREE.MeshStandardMaterial({ color: kusenaWeh2, roughness: 0o6/0o10 });
      const kapkuseno = new THREE.Mesh(new RoundedBoxGeometry(0o50, 0o10, 0o140 - 0o10, 0o3, 0o3/0o2), kusenaPukek);
      kapkuseno.position.set(litX + camu1aSefini / 0o2 - 0o30, y + 0o30 + 0o4, litZ);
      kapkuseno.castShadow = true;
      kapkuseno.userData.camutsaHunaq = "kuseno";
      hate2.add(kapkuseno);
      hacamu1a.push({ x: litX, z: litZ, y, sefini: camu1aSefini });
    }
  } else if ( hunaq === "kasafeo" ) {
    if ( hw >= 0o300 && hd >= 0o300 ) {
      const kofaSefini = Math.min(hw * 0o2 - 0o200, 0o500);
      const kofaKsoko = -hd + 0o220;
      tlunakKofa(hate2, 0o0, kofaKsoko, y, kofaSefini, 0o120, lignaPukek, joqaPukek);
      for ( const kantoP2sa of [ -0o1, 0o1 ] ) for ( const ksokoP2sa of [ -0o1, 0o1 ] ) {
        tlunakKofaCacap2baz2(hate2, kantoP2sa * kofaSefini / 0o4, kofaKsoko + ksokoP2sa * 0o150, y, lignaPukek, joqaPukek);
      }
    }
  } else if ( hunaq === "qaman2" && etapo === 0o0 ) {
    const brilaPukek = new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: 0o35/0o100, roughness: 0o4/0o10 });
    const altaro = new THREE.Mesh(new THREE.CylinderGeometry(0o50, 0o60, 0o40, 0o10), metalaPukek);
    altaro.position.set(0o0, y + 0o20, -hd + 0o200);
    altaro.castShadow = true;
    hate2.add(altaro);
    const dci = new THREE.Mesh(new THREE.SphereGeometry(0o30, 0o10, 0o10), brilaPukek);
    dci.position.set(0o0, y + b6k61oL6da * 0o5/0o10, -hd + 0o200);
    hate2.add(dci);
    const tsije = new THREE.PointLight(GOLDWARM, 0o3/0o10, 0o2000, 0o2);
    tsije.position.set(0o0, y + b6k61oL6da * 0o5/0o10, -hd + 0o200);
    hate2.add(tsije);
  }

  if ( havem2 > 0o1 && etapo === havem2 - 0o1 && hd >= 0o200 ) {
    tlunakSkatolon(Math.min(hw * 0o2 - 0o100, 0o400), 0o4, 0o30, 0o0, -hd + 0o24, metalaPukek);
  }
}

// ⟨ ſɭʞэ 📃 ⟩
export function tlunakCavet2fe(hate2: THREE.Group, z: number, sefini: number, jufu: number,
  y: number, lignaPukek: THREE.Material, joqaPukek: THREE.Material): number {
  const l6da = 0o70;
  const tabuloKof = 0o4;
  const santa = 0o10;
  const teru = y + l6da;
  const kof = 0o4;
  const soq = new THREE.Mesh(
    new RoundedBoxGeometry(sefini - santa, l6da - tabuloKof, jufu - santa, 0o3, 0o2),
    lignaPukek
);
  soq.position.set(0o0, y + ( l6da - tabuloKof ) / 0o2, z);
  soq.castShadow = true;
  hate2.add(soq);
  const hatanek = Math.max(0o3, Math.round(sefini * 0o3/0o200));
  const slabaTona = ( sefini - santa * 0o4 ) / hatanek;
  for ( let i = 0o0; i < hatanek; i++ ) {
    const slabo = new THREE.Mesh(
      new RoundedBoxGeometry(slabaTona * 0o7/0o10, l6da - tabuloKof - 0o20, kof, 0o2, 0o1/0o2),
      lignaPukek
);
    slabo.position.set(-sefini / 0o2 + santa * 0o2 + slabaTona * ( i + 0o5/0o10 ),
      y + ( l6da - tabuloKof ) / 0o2, z + jufu / 0o2 - santa * 0o5/0o10);
    slabo.castShadow = true;
    hate2.add(slabo);
  }
  const kehu = new THREE.Mesh(
    new RoundedBoxGeometry(sefini + santa * 0o2, tabuloKof, jufu + santa * 0o2, 0o3, 0o2),
    lignaPukek
);
  kehu.position.set(0o0, teru - tabuloKof / 0o2, z);
  kehu.castShadow = true;
  hate2.add(kehu);
  const siitsii = new THREE.Mesh(
    new RoundedBoxGeometry(sefini + santa * 0o15/0o10, 0o2, jufu + santa * 0o15/0o10, 0o3, 0o10),
    joqaPukek
);
  siitsii.position.set(0o0, teru - tabuloKof - 0o2, z);
  hate2.add(siitsii);
  for ( const sX of [ -0o1, 0o1 ] ) for ( const sZ of [ -0o1, 0o1 ] ) {
    const fosto = new THREE.Mesh(
      new RoundedBoxGeometry(0o10, l6da - tabuloKof, 0o10, 0o2, 0o1/0o2),
      joqaPukek
);
    fosto.position.set(sX * ( sefini / 0o2 - santa ), y + ( l6da - tabuloKof ) / 0o2, z + sZ * ( jufu / 0o2 - santa ));
    hate2.add(fosto);
  }
  const soklo = new THREE.Mesh(
    new THREE.CylinderGeometry(0o10/0o5, 0o10/0o5, sefini - santa * 0o2, 0o10).rotateZ(Math.PI / 0o2),
    joqaPukek
);
  soklo.position.set(0o0, y + 0o2, z + jufu / 0o2 - santa * 0o5/0o10);
  hate2.add(soklo);
  return teru;
}
