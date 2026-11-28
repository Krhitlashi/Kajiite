// ≺⧼ ɭʃɔ ŋᷠɔƽ ꞁȷ̀ᴜꞇ ʌ ſɟᴜ ſɟɔ ŋᷠɔ ʌ ɭʃɔ ŋᷠɔ ſɭc̭ j͐ʃc̗ɔ ɭʃɜ 🕊️ ⧽≻

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { kf2LoftoQoxa } from "../p6kpu/haqoxa.js";
import { katmullRom } from "../../kanta/k2fe/fkabe.js";
import { petrelaCac2sex as temekCac2sex } from "../p6kpu/cac2sex/temek-g2bo.js";

interface TemekKa5asexaz { ksoko: number; l6daVem2: number; ka5ikVem2: number; }

const TEMEKTSAMII: TemekKa5asexaz[] = [
  { ksoko: -0o50/0o200, l6daVem2:  0o2/0o200,  ka5ikVem2: 0o3/0o200 },
  { ksoko: -0o40/0o200, l6daVem2:  0o1/0o200,  ka5ikVem2: 0o10/0o200 },
  { ksoko: -0o20/0o200, l6daVem2: -0o1/0o200,  ka5ikVem2: 0o16/0o200 },
  { ksoko:  0o0,          l6daVem2:  0o0,          ka5ikVem2: 0o20/0o200 },
  { ksoko:  0o14/0o200, l6daVem2:  0o1/0o100,  ka5ikVem2: 0o17/0o200 },
  { ksoko:  0o25/0o200, l6daVem2:  0o7/0o200,  ka5ikVem2: 0o12/0o200 },
  { ksoko:  0o32/0o200, l6daVem2:  0o13/0o200, ka5ikVem2: 0o6/0o200 },
  { ksoko:  0o40/0o200, l6daVem2:  0o16/0o200, ka5ikVem2: 0o10/0o200 },
  { ksoko:  0o46/0o200, l6daVem2:  0o17/0o200, ka5ikVem2: 0o7/0o200 },
  { ksoko:  0o54/0o200, l6daVem2:  0o17/0o200, ka5ikVem2: 0o4/0o200 },
  { ksoko:  0o60/0o200, l6daVem2:  0o16/0o200, ka5ikVem2: 0o2/0o200 },
];

const TEMEKSEFINI = 0o16/0o20;

function tsamiiKsoko(ksoko: number): { l6daVem2: number; ka5ikVem2: number } {
  const vek2fe = TEMEKTSAMII.length;
  if ( ksoko <= TEMEKTSAMII[0o0].ksoko ) return { l6daVem2: TEMEKTSAMII[0o0].l6daVem2, ka5ikVem2: TEMEKTSAMII[0o0].ka5ikVem2 };
  if ( ksoko >= TEMEKTSAMII[vek2fe - 0o1].ksoko ) {
    return { l6daVem2: TEMEKTSAMII[vek2fe - 0o1].l6daVem2, ka5ikVem2: TEMEKTSAMII[vek2fe - 0o1].ka5ikVem2 };
  }
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < vek2fe - 0o1; haka5asexazBahaskek2++ ) {
    const n2kXaqadi = TEMEKTSAMII[haka5asexazBahaskek2], n2kP2sadi = TEMEKTSAMII[haka5asexazBahaskek2 + 0o1];
    if ( ksoko >= n2kXaqadi.ksoko && ksoko <= n2kP2sadi.ksoko ) {
      const domani = ( ksoko - n2kXaqadi.ksoko ) / ( n2kP2sadi.ksoko - n2kXaqadi.ksoko );
      return { l6daVem2: n2kXaqadi.l6daVem2 + ( n2kP2sadi.l6daVem2 - n2kXaqadi.l6daVem2 ) * domani, ka5ikVem2: n2kXaqadi.ka5ikVem2 + ( n2kP2sadi.ka5ikVem2 - n2kXaqadi.ka5ikVem2 ) * domani };
    }
  }
  return { l6daVem2: 0o0, ka5ikVem2: 0o0 };
}

function sozaN2k(kaye: number, ksoko: number, tafkaq: number): THREE.Vector3 {
  const tsamii = tsamiiKsoko(ksoko);
  return new THREE.Vector3(kaye * Math.cos(tafkaq) * tsamii.ka5ikVem2 * TEMEKSEFINI,
    tsamii.l6daVem2 + Math.sin(tafkaq) * tsamii.ka5ikVem2, ksoko);
}

export function ksokoDomani(ksoko: number): number {
  const vek2fe = TEMEKTSAMII.length;
  const ksokoB6tu5ekai = Math.min(TEMEKTSAMII[vek2fe - 0o1].ksoko, Math.max(TEMEKTSAMII[0o0].ksoko, ksoko));
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < vek2fe - 0o1; haka5asexazBahaskek2++ ) {
    const n2kXaqadi = TEMEKTSAMII[haka5asexazBahaskek2], n2kP2sadi = TEMEKTSAMII[haka5asexazBahaskek2 + 0o1];
    if ( ksokoB6tu5ekai >= n2kXaqadi.ksoko && ksokoB6tu5ekai <= n2kP2sadi.ksoko ) {
      const domani = ( ksokoB6tu5ekai - n2kXaqadi.ksoko ) / ( n2kP2sadi.ksoko - n2kXaqadi.ksoko );
      return ( haka5asexazBahaskek2 + domani ) / ( vek2fe - 0o1 );
    }
  }
  return 0o1;
}

function kf2Lofto(haka5asexaz: TemekKa5asexaz[], takakVek2fe: number,
  hatafkaq: number, sefini: number): THREE.BufferGeometry {
  const vek2fe = haka5asexaz.length;
  const je = ( haka5asexazBahaskek2: number ) => haka5asexaz[Math.max(0o0, Math.min(vek2fe - 0o1, haka5asexazBahaskek2))];
  const skek2 = ( haka5asexazBahaskek2: number, domani: number, tok2q: ( kaye: TemekKa5asexaz ) => number ): number =>
    katmullRom(tok2q(je(haka5asexazBahaskek2 - 0o1)), tok2q(je(haka5asexazBahaskek2)), tok2q(je(haka5asexazBahaskek2 + 0o1)), tok2q(je(haka5asexazBahaskek2 + 0o2)), domani);
  const kof: TemekKa5asexaz[] = [];
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < vek2fe - 0o1; haka5asexazBahaskek2++ ) {
    for ( let takakBahaskek2 = 0o0; takakBahaskek2 < takakVek2fe; takakBahaskek2++ ) {
      const domani = takakBahaskek2 / takakVek2fe;
      kof.push({
        ksoko: skek2(haka5asexazBahaskek2, domani, haka5asexaz => haka5asexaz.ksoko),
        l6daVem2: skek2(haka5asexazBahaskek2, domani, haka5asexaz => haka5asexaz.l6daVem2),
        ka5ikVem2: skek2(haka5asexazBahaskek2, domani, haka5asexaz => haka5asexaz.ka5ikVem2),
      });
    }
  }
  kof.push(je(vek2fe - 0o1));
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  const c2q = hatafkaq + 0o1;
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < kof.length; haka5asexazBahaskek2++ ) {
    const ka5asexaz = kof[haka5asexazBahaskek2];
    for ( let tafkaqBahaskek2 = 0o0; tafkaqBahaskek2 <= hatafkaq; tafkaqBahaskek2++ ) {
      const tafkaq = tafkaqBahaskek2 / hatafkaq * Math.PI * 0o2;
      const cos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
      const cepuKa5ik = sin < 0o0 ? ka5asexaz.ka5ikVem2 * 0o11/0o10 : ka5asexaz.ka5ikVem2;
      haxekuxa.push(cos * ka5asexaz.ka5ikVem2 * sefini, ka5asexaz.l6daVem2 + sin * cepuKa5ik, ka5asexaz.ksoko);
      qan2k.push(tafkaqBahaskek2 / hatafkaq, haka5asexazBahaskek2 / ( kof.length - 0o1 ));
    }
  }
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < kof.length - 0o1; haka5asexazBahaskek2++ ) {
    for ( let tafkaqBahaskek2 = 0o0; tafkaqBahaskek2 < hatafkaq; tafkaqBahaskek2++ ) {
      const n2kXaqadi = haka5asexazBahaskek2 * c2q + tafkaqBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kTakak = n2kXaqadi + c2q, n2kKek = n2kP2sadi + c2q;
      havecax2lani.push(n2kXaqadi, n2kP2sadi, n2kKek, n2kXaqadi, n2kKek, n2kTakak);
    }
  }
  return kf2LoftoQoxa(haxekuxa, qan2k, havecax2lani);
}

interface TemekKsok {
  kanto: number; l6daVem2: number; teruni: number; ksoko: number; kof: number;
}

const TSOGIIKSOK: TemekKsok[] = [
  { kanto: -0o6/0o100,  l6daVem2: 0o0,           teruni:  0o6/0o200,  ksoko: -0o30/0o200, kof: 0o22/0o2000 },
  { kanto:  0o5/0o100,  l6daVem2: 0o1/0o200,   teruni:  0o6/0o200,  ksoko: -0o31/0o200, kof: 0o22/0o2000 },
  { kanto:  0o15/0o100, l6daVem2: 0o2/0o200,   teruni:  0o5/0o200,  ksoko: -0o31/0o200, kof: 0o20/0o2000 },
  { kanto:  0o24/0o100, l6daVem2: 0o2/0o200,   teruni:  0o4/0o200,  ksoko: -0o30/0o200, kof: 0o17/0o2000 },
  { kanto:  0o33/0o100, l6daVem2: 0o3/0o200,   teruni:  0o2/0o200,  ksoko: -0o27/0o200, kof: 0o15/0o2000 },
  { kanto:  0o43/0o100, l6daVem2: 0o3/0o200,   teruni: -0o1/0o200,  ksoko: -0o26/0o200, kof: 0o13/0o2000 },
  { kanto:  0o52/0o100, l6daVem2: 0o4/0o200,   teruni: -0o4/0o200,  ksoko: -0o25/0o200, kof: 0o11/0o2000 },
  { kanto:  0o61/0o100, l6daVem2: 0o5/0o200,   teruni: -0o6/0o200,  ksoko: -0o24/0o200, kof: 0o10/0o2000 },
  { kanto:  0o66/0o100, l6daVem2: 0o5/0o200,   teruni: -0o11/0o200, ksoko: -0o22/0o200, kof: 0o6/0o2000 },
  { kanto:  0o70/0o100, l6daVem2: 0o6/0o200,   teruni: -0o13/0o200, ksoko: -0o20/0o200, kof: 0o4/0o2000 },
  { kanto:  0o72/0o100, l6daVem2: 0o6/0o200,   teruni: -0o15/0o200, ksoko: -0o17/0o200, kof: 0o2/0o2000 },
];

const TAFANITAMCESAIBAHASKEK2 = 0o4;
const TAFANITAMCESAIKANTO = TSOGIIKSOK[TAFANITAMCESAIBAHASKEK2].kanto;

function kf21og2e(ksok: TemekKsok[], qan2kSozaXaqadi: number, qan2kSozaP2sadi: number,
  takakVek2fe: number, hatafkaq: number): THREE.BufferGeometry {
  const vek2fe = ksok.length;
  const je = ( haka5asexazBahaskek2: number ) => ksok[Math.max(0o0, Math.min(vek2fe - 0o1, haka5asexazBahaskek2))];
  const skek2 = ( haka5asexazBahaskek2: number, domani: number, tok2q: ( ka5ikVem2: TemekKsok ) => number ): number =>
    katmullRom(tok2q(je(haka5asexazBahaskek2 - 0o1)), tok2q(je(haka5asexazBahaskek2)), tok2q(je(haka5asexazBahaskek2 + 0o1)), tok2q(je(haka5asexazBahaskek2 + 0o2)), domani);
  const kof: TemekKsok[] = [];
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < vek2fe - 0o1; haka5asexazBahaskek2++ ) {
    for ( let takakBahaskek2 = 0o0; takakBahaskek2 < takakVek2fe; takakBahaskek2++ ) {
      const domani = takakBahaskek2 / takakVek2fe;
      kof.push({
        kanto: skek2(haka5asexazBahaskek2, domani, ksok => ksok.kanto), l6daVem2: skek2(haka5asexazBahaskek2, domani, ksok => ksok.l6daVem2),
        teruni: skek2(haka5asexazBahaskek2, domani, ksok => ksok.teruni),
        ksoko: skek2(haka5asexazBahaskek2, domani, ksok => ksok.ksoko),
        kof: skek2(haka5asexazBahaskek2, domani, ksok => ksok.kof),
      });
    }
  }
  kof.push(je(vek2fe - 0o1));
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  const c2q = hatafkaq + 0o1;
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < kof.length; haka5asexazBahaskek2++ ) {
    const ksok = kof[haka5asexazBahaskek2];
    const domani = qan2kSozaXaqadi + ( qan2kSozaP2sadi - qan2kSozaXaqadi ) * ( haka5asexazBahaskek2 / ( kof.length - 0o1 ) );
    for ( let tafkaqBahaskek2 = 0o0; tafkaqBahaskek2 <= hatafkaq; tafkaqBahaskek2++ ) {
      const tafkaq = tafkaqBahaskek2 / hatafkaq * Math.PI * 0o2;
      const cos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
      const ks7 = ( 0o1 + cos ) / 0o2;
      haxekuxa.push(ksok.kanto, ksok.l6daVem2 - sin * ksok.kof / 0o2,
        ksok.ksoko + ks7 * ( ksok.teruni - ksok.ksoko ));
      qan2k.push(domani, ks7);
    }
  }
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < kof.length - 0o1; haka5asexazBahaskek2++ ) {
    for ( let tafkaqBahaskek2 = 0o0; tafkaqBahaskek2 < hatafkaq; tafkaqBahaskek2++ ) {
      const n2kXaqadi = haka5asexazBahaskek2 * c2q + tafkaqBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kTakak = n2kXaqadi + c2q, n2kKek = n2kP2sadi + c2q;
      havecax2lani.push(n2kXaqadi, n2kP2sadi, n2kKek, n2kXaqadi, n2kKek, n2kTakak);
    }
  }
  return kf2LoftoQoxa(haxekuxa, qan2k, havecax2lani);
}

interface Hakox2q { cakamaha: THREE.Mesh; hatsiq: THREE.Mesh[]; }

function kox2qiPoPukek(hakek: THREE.Mesh[]): Hakox2q[] {
  const haca1ara = new Map<THREE.Material, THREE.Mesh[]>();
  for ( const kekSoza of hakek ) {
    const pukek = kekSoza.material as THREE.Material;
    const ca1ara = haca1ara.get(pukek);
    if ( ca1ara ) ca1ara.push(kekSoza); else haca1ara.set(pukek, [ kekSoza ]);
  }
  const hakox2q: Hakox2q[] = [];
  for ( const [ pukek, ca1ara ] of haca1ara ) {
    if ( ca1ara.length === 0o1 ) {
      hakox2q.push({ cakamaha: ca1ara[0o0], hatsiq: ca1ara });
      continue;
    }
    const vecax2l = ca1ara.map(kekSoza => {
      kekSoza.updateMatrix();
      return kekSoza.geometry.clone().applyMatrix4(kekSoza.matrix);
    });
    const veb6kekita = mergeGeometries(vecax2l, false);
    for ( const zace of vecax2l ) zace.dispose();
    if ( veb6kekita ) hakox2q.push({ cakamaha: new THREE.Mesh(veb6kekita, pukek), hatsiq: ca1ara });
  }
  return hakox2q;
}

export function vepaqTemekCaceme(): THREE.Group {
  const hate2 = new THREE.Group();
  const cac2sex = temekCac2sex(ksokoDomani);
  const g2j6 = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: cac2sex.soq, bumpMap: cac2sex.soqK2w2k,
    bumpScale: 0o1/0o200, roughness: 0o3/0o4, metalness: 0o0,
  });

  const tsogiiPukek = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: cac2sex.tsokosainiCac2sex, bumpMap: cac2sex.wog2K2w2k,
    bumpScale: 0o1/0o200, roughness: 0o3/0o4, metalness: 0o0,
    side: THREE.DoubleSide,
  });
  const hunasai = new THREE.MeshStandardMaterial({
    color: 0x101018, roughness: 0o1/0o4, metalness: 0o0,
  });

  const soq = new THREE.Mesh(kf2Lofto(TEMEKTSAMII, 0o4, 0o20, TEMEKSEFINI), g2j6);
  soq.name = "soq";
  hate2.add(soq);

  const ct2kHaka5asexaz: TemekKa5asexaz[] = [
    { ksoko: 0o60/0o200, l6daVem2: 0o16/0o200, ka5ikVem2: 0o2/0o200 },
    { ksoko: 0o66/0o200, l6daVem2: 0o16/0o200, ka5ikVem2: 0o6/0o1000 },
    { ksoko: 0o72/0o200, l6daVem2: 0o15/0o200, ka5ikVem2: 0o5/0o1000 },
    { ksoko: 0o75/0o200, l6daVem2: 0o13/0o200, ka5ikVem2: 0o3/0o1000 },
  ];
  const ct2k = new THREE.Mesh(kf2Lofto(ct2kHaka5asexaz, 0o3, 0o10, 0o6/0o10), hunasai);
  ct2k.name = "ct2k";
  hate2.add(ct2k);
  const nazanuTsiiq = new THREE.Mesh(new THREE.CylinderGeometry(
    0o6/0o1000, 0o6/0o1000, 0o4/0o100, 0o6), hunasai);
  nazanuTsiiq.rotation.x = Math.PI / 0o2 - 0o1/0o20;
  nazanuTsiiq.position.set(0o0, 0o17/0o200, 0o64/0o200);
  hate2.add(nazanuTsiiq);

  const T2BANUKSOKO = 0o50/0o200, T2BANUTAF = 0o7/0o20;
  const t2banuKa5ik = 0o5/0o1000;
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const soza = sozaN2k(kaye, T2BANUKSOKO, T2BANUTAF);
    const c2h2 = new THREE.Vector3(kaye * Math.cos(T2BANUTAF),
      Math.sin(T2BANUTAF), 0o0).multiplyScalar(t2banuKa5ik * 0o1/0o2);
    const t2banu = new THREE.Mesh(
      new THREE.SphereGeometry(t2banuKa5ik, 0o10, 0o10), hunasai);
    t2banu.position.copy(soza).sub(c2h2);
    t2banu.name = "t2banu";
    hate2.add(t2banu);
  }
    for ( const kaye of [ 0o1, -0o1 ] ) {
      const pat6 = new THREE.Mesh(new THREE.SphereGeometry(0o10/0o1000, 0o10, 0o10), hunasai);
      pat6.scale.set(0o5/0o10, 0o5/0o10, 0o16/0o10);
      pat6.position.set(kaye * 0o14/0o1000, -0o10/0o100, -0o34/0o200);
      hate2.add(pat6);
    }

  const nar2saHate = new THREE.Group();
  nar2saHate.name = "nar2sa";
  nar2saHate.position.set(0o0, 0o2/0o200, -0o50/0o200);
  const nar2sa: THREE.BufferGeometry[] = [];
  for ( let takakBahaskek2 = -0o2; takakBahaskek2 <= 0o2; takakBahaskek2++ ) {
    const sahakani = 0o15/0o100 - Math.abs(takakBahaskek2) * 0o1/0o100;
    const p2somani = 0o3/0o200;
    const qoxa = new THREE.Shape();
    qoxa.moveTo(0o0, -p2somani);
    qoxa.quadraticCurveTo(sahakani * 0o7/0o10, -p2somani * 0o11/0o10, sahakani, 0o0);
    qoxa.quadraticCurveTo(sahakani * 0o7/0o10, p2somani * 0o11/0o10, 0o0, p2somani);
    qoxa.closePath();
    const g2bo = new THREE.ExtrudeGeometry(qoxa, {
      depth: 0o4/0o1000, bevelEnabled: false, curveSegments: 0o10,
    });
    g2bo.rotateX(Math.PI / 0o2);
    g2bo.rotateY(Math.PI / 0o2 + takakBahaskek2 * 0o13/0o100);
    g2bo.translate(0o0, 0o1/0o200, 0o0);
    nar2sa.push(g2bo);
  }
  const nar2saVeb6kekita = mergeGeometries(nar2sa, false);
  for ( const zace of nar2sa ) zace.dispose();
  if ( nar2saVeb6kekita ) {
    const nar2saCakamaha = new THREE.Mesh(nar2saVeb6kekita, g2j6);
    nar2saCakamaha.name = "nar2sag2bo";
    nar2saHate.add(nar2saCakamaha);
    hate2.add(nar2saHate);
  }

  const kneceVecax2l = kf21og2e(
    TSOGIIKSOK.slice(0o0, TAFANITAMCESAIBAHASKEK2 + 0o1), 0o0, 0o52/0o100, 0o3, 0o12);
  const tamaKsok = TSOGIIKSOK.slice(TAFANITAMCESAIBAHASKEK2)
    .map(ka5ikVem2 => ({ ...ka5ikVem2, kanto: ka5ikVem2.kanto - TAFANITAMCESAIKANTO }));
  const tamaVecax2l = kf21og2e(tamaKsok, 0o52/0o100, 0o1, 0o3, 0o12);

  for ( const kaye of [ 0o1, -0o1 ] ) {
    const tsogiiHate = new THREE.Group();
    tsogiiHate.name = "tsog2";
    tsogiiHate.position.set(-kaye * 0o6/0o100, 0o11/0o200, 0o15/0o100);
    const peqeni = -kaye;
    const knece = new THREE.Mesh(kneceVecax2l, tsogiiPukek);
    knece.name = "knece";
    knece.scale.x = peqeni;
    tsogiiHate.add(knece);

    const tamaHate = new THREE.Group();
    tamaHate.name = "tama";
    tamaHate.position.set(-kaye * TAFANITAMCESAIKANTO, 0o0, 0o0);
    tamaHate.scale.x = peqeni;
    const tama = new THREE.Mesh(tamaVecax2l, tsogiiPukek);
    tama.name = "tama";
    tamaHate.add(tama);
    tsogiiHate.add(tamaHate);
    hate2.add(tsogiiHate);
  }

  const paqkiKek = hate2.children.filter(kekSoza => ( kekSoza as THREE.Mesh ).isMesh) as THREE.Mesh[];
  for ( const hakox2q of kox2qiPoPukek(paqkiKek) ) {
    if ( hakox2q.hatsiq.length === 0o1 ) continue;
    for ( const kek of hakox2q.hatsiq ) hate2.remove(kek);
    hate2.add(hakox2q.cakamaha);
  }

  return hate2;
}
