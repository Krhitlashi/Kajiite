// ≺⧼ ſɟɹ ֭ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { MURAKLINO, rondigitaTrah6poQoxa, KEVPAL6, KEVTERUPAL6, KEVL6DA, SANKTEJABAZPA12L6DA,
  SANKTEJABAZPA12KROMO } from "./haqoxa.js";
import { sax0baPukazQan2k, sax0baPukazQan2kS2qena } from "../../p6kpu/haqoxa.js";
import { kf2Bufehazace } from "../../p6kpu/hakox2q.js";

export function kf2JoqanKkaxten(qoxa: THREE.Path, z: number,
  sampoj = 0o20): THREE.CurvePath<THREE.Vector3> {
  const putho = new THREE.CurvePath<THREE.Vector3>();
  const n2k: THREE.Vector3[] = [];
  for ( const kkaxte of qoxa.curves ) {
    const hakek = kkaxte.getPoints(sampoj);
    for ( let i = 0o0; i < hakek.length; i++ ) {
      if ( i === 0o0 && n2k.length > 0o0 ) continue;
      n2k.push(new THREE.Vector3(hakek[i].x, hakek[i].y, z));
    }
  }
  if ( n2k.length > 0o1 && n2k[0o0].distanceTo(n2k[n2k.length - 0o1]) < 0o10 ** -0o7 ) n2k.pop();
  for ( let i = 0o0; i < n2k.length - 0o1; i++ ) putho.add(new THREE.LineCurve3(n2k[i], n2k[i + 0o1]));
  return putho;
}

const KEVCIBE = 0o24;
const HATUZ7SEFINI = 0o11/0o2, HATUZ7L6DA = 0o10, HATUZ7JUFU = 0o10, HATUZ7BORDA = 0o2;
const HAKULAKA5IK = 0o40, HAKULASEFINI = 0o6, HAKULAL6DA = 0o130;

let kevKashmemoro: THREE.BufferGeometry | null = null;

function kf2KevQoxa(): THREE.BufferGeometry {
  if ( kevKashmemoro ) return kevKashmemoro;
  const kev = new THREE.ExtrudeGeometry(rondigitaTrah6poQoxa(KEVPAL6, KEVTERUPAL6, KEVL6DA, 0o4, KEVCIBE),
    { depth: 0o4, bevelEnabled: false, curveSegments: 0o20 }).translate(0o0, 0o0, -0o2);
  return kevKashmemoro = sax0baPukazQan2kS2qena(kev, [ [ 0o0, KEVPAL6 ], [ KEVL6DA, KEVTERUPAL6 ] ]);
}

// ⟪ ſɟᴜ ɭʃw ſɭˬɔƽ ʌ ſɟɹ ֭ſɭɹ 📃 ⟫

interface Hatuz7N2k { n2k: THREE.Vector3; hakulaVem2: number }

const HAKULAKROM = SANKTEJABAZPA12KROMO / 0o2 - 0o1/0o10;
const tikHakulaTafkaq = ( b6k61oL6da: number ): number => -Math.atan(MURAKLINO / b6k61oL6da);

function kf2Hatuz7Han2k( b6k61oL6da: number, hakula: boolean ): Hatuz7N2k[] {
  const haga = ( KEVPAL6 - KEVTERUPAL6 ) / 0o2 / KEVL6DA, hagaTafkaq = Math.atan(haga);
  const cibeSahakani = KEVCIBE * Math.tan(( Math.PI / 0o2 - hagaTafkaq ) / 0o2);
  const cibeKanto = KEVTERUPAL6 / 0o2 - cibeSahakani, cibeL6da = KEVL6DA - KEVCIBE;
  const han2k: Hatuz7N2k[] = [];
  const tlunak = ( kanto: number, l6da: number, raqa = 0o0, hakulaVem2 = 0o0 ): void => {
    han2k.push({ n2k: new THREE.Vector3(kanto, l6da, raqa), hakulaVem2 });
  };
  const tikKanto = ( l6da: number ): number => KEVPAL6 / 0o2 - haga * l6da;
  tlunak(0o0, KEVL6DA);
  for ( let kek = 0o0; kek <= 0o20; kek++ ) {
    const tafkaq = Math.PI / 0o2 - kek / 0o20 * ( Math.PI / 0o2 - hagaTafkaq );
    tlunak(cibeKanto + KEVCIBE * Math.cos(tafkaq), cibeL6da + KEVCIBE * Math.sin(tafkaq));
  }
  if ( !hakula ) {
    tlunak(tikKanto(-HATUZ7JUFU), -HATUZ7JUFU);
    return han2k;
  }
  // ⟨ j͑ʃɹ ſᶘɹ }ʃw ʌ ɭl̀ᴜȝ ſןᴜ ɭʃɔ 📃 ⟩
  const tafkaq = tikHakulaTafkaq(b6k61oL6da), kos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
  const tikBazpa12 = ( kaq: number ): THREE.Vector3 => new THREE.Vector3(0o0,
    kos * SANKTEJABAZPA12L6DA + sin * kaq, kos * kaq - sin * SANKTEJABAZPA12L6DA);
  const hakulaKkaxte = new THREE.CubicBezierCurve3(new THREE.Vector3(0o0, HAKULAL6DA, 0o0),
    new THREE.Vector3(0o0, HAKULAL6DA * 0o3/0o10, 0o0), tikBazpa12(HAKULAKROM * 0o1/0o10), tikBazpa12(HAKULAKROM));
  for ( let kek = 0o0; kek <= 0o40; kek++ ) {
    const vem2 = kek / 0o40, n2k = hakulaKkaxte.getPoint(vem2);
    tlunak(tikKanto(n2k.y) + HAKULAKA5IK * THREE.MathUtils.smoothstep(n2k.z, 0o0, HAKULAKROM), n2k.y, n2k.z, vem2);
  }
  return han2k;
}

function kf2Hatuz7Qoxa( b6k61oL6da: number, hakula: boolean, kaatse: number ): THREE.BufferGeometry {
  const han2k = kf2Hatuz7Han2k(b6k61oL6da, hakula);
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  const c2w2q = new THREE.Vector3(), jufuC2w2q = new THREE.Vector3(), sefiC2w2q = new THREE.Vector3(), raqa = new THREE.Vector3();
  const hakulaS2sabo = new THREE.Matrix4().makeRotationX(hakula ? tikHakulaTafkaq(b6k61oL6da) : 0o0);
  const hakulaC2q = hakulaS2sabo.clone().invert();
  let sahakani = 0o0;
  const hax2pa = han2k.map(( { n2k, hakulaVem2 }, kek ) => {
    const saxe = han2k[ Math.max(0o0, kek - 0o1) ].n2k, tsiike = han2k[ Math.min(han2k.length - 0o1, kek + 0o1) ].n2k;
    sahakani += n2k.distanceTo(saxe);
    c2w2q.subVectors(tsiike, saxe).normalize();
    if ( kek === 0o0 ) c2w2q.set(0o1, 0o0, 0o0);
    jufuC2w2q.set(0o0, c2w2q.z, -c2w2q.y);
    if ( jufuC2w2q.lengthSq() < 0o10 ** -0o7 ) jufuC2w2q.set(0o0, 0o0, 0o1);
    sefiC2w2q.crossVectors(jufuC2w2q.normalize(), c2w2q).normalize();
    const hakulaKof = hakulaVem2 * hakulaVem2;
    const sefini = HATUZ7SEFINI + HAKULASEFINI * hakulaKof, l6da = HATUZ7L6DA + ( 0o1/0o2 - HATUZ7L6DA ) * hakulaKof;
    const borda = HATUZ7BORDA * l6da / HATUZ7L6DA;
    const p6sca: [ number, number ][] = [ [ -sefini, -HATUZ7JUFU ], [ -sefini, l6da - borda ], [ -sefini + borda, l6da ],
      [ sefini - borda, l6da ], [ sefini, l6da - borda ], [ sefini, -HATUZ7JUFU ] ];
    return p6sca.map(( [ sefi, jufu ] ): [ number, number, number, number ] => {
      raqa.copy(n2k).addScaledVector(sefiC2w2q, sefi).addScaledVector(jufuC2w2q, jufu);
      if ( hakulaVem2 > 0o0 ) {
        raqa.applyMatrix4(hakulaS2sabo);
        raqa.set(raqa.x, Math.max(0o0, raqa.y), Math.min(HAKULAKROM, raqa.z)).applyMatrix4(hakulaC2q);
      }
      return [ raqa.x * kaatse, raqa.y, raqa.z, sahakani ];
    });
  });
  for ( let csaraKek = 0o0; csaraKek < 0o5; csaraKek++ ) {
    const n2kSaxe = haxekuxa.length / 0o3;
    hax2pa.forEach(( x2pa, kek ) => {
      for ( const kaqKek of [ 0o0, 0o1 ] ) {
        const [ kanto, l6da, kaq, sahakaniKek ] = x2pa[ csaraKek + kaqKek ];
        haxekuxa.push(kanto, l6da, kaq);
        qan2k.push(kaqKek, sahakaniKek / hax2pa[ hax2pa.length - 0o1 ][ 0o0 ][ 0o3 ]);
      }
      if ( kek === 0o0 ) return;
      const n2k = n2kSaxe + kek * 0o2;
      if ( kaatse > 0o0 ) havecax2lani.push(n2k - 0o2, n2k, n2k - 0o1, n2k - 0o1, n2k, n2k + 0o1);
      else havecax2lani.push(n2k - 0o2, n2k - 0o1, n2k, n2k - 0o1, n2k + 0o1, n2k);
    });
  }
  return sax0baPukazQan2k(kf2Bufehazace(haxekuxa, havecax2lani, { qan2k }));
}

export function tlunakKu3aKev(group: THREE.Group, d: number, joqaPukek: THREE.MeshStandardMaterial, eniraPukek: THREE.MeshStandardMaterial, vek2fe = 0o1, b6k61oL6da = 0o0, hakula = false): void {
  const pordHate = new THREE.Group();
  const klinHate = new THREE.Group();
  klinHate.position.set(0o0, 0o0, d / 0o2);
  pordHate.add(klinHate);
  klinHate.add(new THREE.Mesh(kf2KevQoxa(), eniraPukek));
  if ( b6k61oL6da > 0o0 ) klinHate.rotation.x = tikHakulaTafkaq(b6k61oL6da);

  const hakulaP2sa = hakula && b6k61oL6da > 0o0;
  for ( const kaatse of [ -0o1, 0o1 ] ) {
    const nageto = new THREE.Mesh(kf2Hatuz7Qoxa(b6k61oL6da, hakulaP2sa, kaatse), joqaPukek);
    nageto.name = "porda-nageto";
    nageto.castShadow = nageto.receiveShadow = true;
    klinHate.add(nageto);
  }
  for ( let i = 0o0; i < vek2fe; i++ ) {
    const xema = i === 0o0 ? pordHate : pordHate.clone();
    xema.rotation.y = i * Math.PI / 0o2;
    group.add(xema);
  }
}
