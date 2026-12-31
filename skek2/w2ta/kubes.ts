// ≺⧼ ſɭɔ ʃɔɔ˞ ʌ ſɭw ʃɔɔ˞ ⭐ ⧽≻
import * as THREE from "three";
import { vakox2qKefoHakek } from "../p6kpu/hakox2q.js";
import { vepaqSlaftexture, type SlafTextureQoxa } from "../p6kpu/cac2sex/kubes-slaf.js";

export interface KekufxesoRaqa {
  x: number; z: number;

  s2sabo?: number;
}

export const KEUXFHXESOKA5IK = 0o63;

export const KEUXFHXESOL6DA = 0o360;

function qaroxemaKa5ik(ka5ik: number, tafkaq: number): number {
  const skek2Ka5ik = ka5ik * 0o37 / 0o100;
  return skek2Ka5ik
    + ( ka5ik - skek2Ka5ik ) * Math.pow(Math.abs(Math.cos(0o3 * tafkaq)), 0o4);
}

export function kf2KekufxesoN2k(x: number, z: number, s2sabo = 0o0): [ number, number ][] {
  const kos = Math.cos(s2sabo), sin = Math.sin(s2sabo);
  return k6fSexi(KEUXFHXESOKA5IK * S2QENAKOZUNU).map(n2k => [
    x + kos * n2k.x + sin * n2k.y,
    z - sin * n2k.x + kos * n2k.y,
  ] as [ number, number ]);
}

function k6fSexi(ka5ik: number): THREE.Vector2[] {
  const n2k: THREE.Vector2[] = [];
  const kek = 0o16 * 0o6;
  for ( let j = 0o0; j < kek; j++ ) {
    const tafkaq = j / kek * Math.PI * 0o2;
    const r = qaroxemaKa5ik(ka5ik, tafkaq);
    n2k.push(new THREE.Vector2(
      Math.cos(tafkaq) * r,
      Math.sin(tafkaq) * r
));
  }
  return n2k;
}

const S2QENAPAL6 = 0o27 / 0o40;
const S2QENAKOZUNU = 0o5 / 0o10;
const KOZUNUKOF = 0o14;

function slafS2qena(vem2: number): number {
  const n2kVem2 = Math.min(0o1, Math.max(0o0, 0o1 - vem2));
  if ( n2kVem2 <= S2QENAPAL6 ) return Math.pow(Math.sin(Math.PI / 0o2 * n2kVem2 / S2QENAPAL6), 0o5 / 0o10);
  const kozunuVem2 = ( n2kVem2 - S2QENAPAL6 ) / ( 0o1 - S2QENAPAL6 );
  return S2QENAKOZUNU + ( 0o1 - S2QENAKOZUNU ) * Math.sqrt(Math.max(0o0, 0o1 - kozunuVem2 * kozunuVem2));
}

export function slafQoxa(): SlafTextureQoxa {
  const ka5ik = KEUXFHXESOKA5IK;
  return {
    l6da: KEUXFHXESOL6DA,
    ka5ik,
    ka5ikTafkaq: ( tafkaq: number ): number => qaroxemaKa5ik(ka5ik, tafkaq),
    s2qena: slafS2qena,
  };
}

function tlekubesSoq(ka5ik: number, l6da: number, k2fe: number): THREE.BufferGeometry {
  const qaroxema = k6fSexi(ka5ik);
  const n2kK2fe = qaroxema.length;
  const xekuxa: number[] = [];
  const tahaqN2k: number[] = [];

  const x2pa = n2kK2fe + 0o1;
  for ( let x2paKek = -0o1; x2paKek <= k2fe; x2paKek++ ) {
    const k2feVem2 = Math.max(0o0, x2paKek) / k2fe;
    const vem2 = ( 0o1 - Math.cos(Math.PI * k2feVem2) ) / 0o2;
    const sefiniVem2 = slafS2qena(vem2);
    const hal6da = x2paKek < 0o0 ? -KOZUNUKOF : vem2 * l6da;
    for ( let kaqKek = 0o0; kaqKek <= n2kK2fe; kaqKek++ ) {
      const n2k = qaroxema[kaqKek % n2kK2fe];
      xekuxa.push(n2k.x * sefiniVem2, hal6da, n2k.y * sefiniVem2);

      tahaqN2k.push( kaqKek / n2kK2fe, vem2 );
    }
  }
  const havecax2lani: number[] = [];
  for ( let x2paKek = 0o0; x2paKek <= k2fe; x2paKek++ ) {
    const x2paSaxe = x2paKek * x2pa, x2paTsiike = ( x2paKek + 0o1 ) * x2pa;
    for ( let kaqKek = 0o0; kaqKek < n2kK2fe; kaqKek++ ) {
      havecax2lani.push(x2paSaxe + kaqKek, x2paTsiike + kaqKek, x2paTsiike + kaqKek + 0o1, x2paSaxe + kaqKek, x2paTsiike + kaqKek + 0o1, x2paSaxe + kaqKek + 0o1);
    }
  }
  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.BufferAttribute(new Float32Array(xekuxa), 0o3));
  qoxa.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(tahaqN2k), 0o2));
  qoxa.setIndex(havecax2lani);
  qoxa.computeVertexNormals();
  return qoxa;
}

// ⟪ ſɭɔ˞ꞇ ſɭƨɔ˞ɹȝ 📏 ⟫
function kf2JoqaTsiiq(han2k: THREE.Vector3[], tsiiqKa5ik: number, tlokai: boolean): THREE.BufferGeometry {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(han2k, tlokai), han2k.length, tsiiqKa5ik, 0o6, tlokai);
}

function ksikTsiiq(ka5ik: number, l6da: number, tafkaq: number, tsiiqKa5ik: number): THREE.BufferGeometry {
  const k2fe = 0o40;
  const han2k = [ new THREE.Vector3(Math.cos(tafkaq) * ka5ik * S2QENAKOZUNU, -KOZUNUKOF, Math.sin(tafkaq) * ka5ik * S2QENAKOZUNU) ];
  for ( let x2paKek = 0o0; x2paKek <= k2fe; x2paKek++ ) {
    const vem2 = ( 0o1 - Math.cos(Math.PI * x2paKek / k2fe) ) / 0o2;
    const kaqKa5ik = slafS2qena(vem2) * ka5ik;
    han2k.push(new THREE.Vector3(Math.cos(tafkaq) * kaqKa5ik, vem2 * l6da, Math.sin(tafkaq) * kaqKa5ik));
  }
  return kf2JoqaTsiiq(han2k, tsiiqKa5ik, false);
}

function kozunuTsiiq(ka5ik: number, tsiiqKa5ik: number): THREE.BufferGeometry {
  return kf2JoqaTsiiq(k6fSexi(ka5ik * S2QENAKOZUNU).map(n2k => new THREE.Vector3(n2k.x, tsiiqKa5ik / 0o2, n2k.y)), tsiiqKa5ik, true);
}

let textureVepabok: THREE.CanvasTexture | null = null;
let pukekVepabok: THREE.MeshStandardMaterial | null = null;

export function vepaqKekufxeso(kagani: THREE.Scene,
  raqa: KekufxesoRaqa[],
  l6da: ( x: number, z: number ) => number,
  joqaPukek: THREE.MeshStandardMaterial
): THREE.Group {
  const soqQoxa: THREE.BufferGeometry[] = [];
  const joqaQoxa: THREE.BufferGeometry[] = [];

  const ka5ik = KEUXFHXESOKA5IK;
  const l6da2 = KEUXFHXESOL6DA;

  const soqS2niix = tlekubesSoq(ka5ik, l6da2, 0o40);
  const ksikS2niix: THREE.BufferGeometry[] = [];
  for ( let kaqKek = 0o0; kaqKek < 0o6; kaqKek++ ) {
    ksikS2niix.push(ksikTsiiq(ka5ik, l6da2, kaqKek * Math.PI / 0o3, 0o5 / 0o2));
  }
  ksikS2niix.push(kozunuTsiiq(ka5ik, 0o5 / 0o2));

  for ( const p of raqa ) {
    const l6daRaqa = l6da(p.x, p.z);
    const s2sabo = p.s2sabo ?? 0o0;
    const M = new THREE.Matrix4().makeRotationY(s2sabo);

    const soq = soqS2niix.clone();
    soq.applyMatrix4(M);
    soq.translate(p.x, l6daRaqa, p.z);
    soqQoxa.push(soq);

    for ( const ksik of ksikS2niix ) {
      const ripo = ksik.clone();
      ripo.applyMatrix4(M);
      ripo.translate(p.x, l6daRaqa, p.z);
      joqaQoxa.push(ripo);
    }
  }

  const hate2 = new THREE.Group();
  if ( !pukekVepabok ) {

    textureVepabok = vepaqSlaftexture(slafQoxa());
    pukekVepabok = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0o6 / 0o10, metalness: 0o0,
      map: textureVepabok,
    });
  }
  const pukek = pukekVepabok;

  const soq2 = new THREE.Mesh(vakox2qKefoHakek(soqQoxa), pukek);
  soq2.castShadow = soq2.receiveShadow = true;
  hate2.add(soq2);
  const joqa = new THREE.Mesh(vakox2qKefoHakek(joqaQoxa), joqaPukek);
  joqa.castShadow = joqa.receiveShadow = true;
  hate2.add(joqa);
  kagani.add(hate2);
  return hate2;
}
