// ≺⧼ ɭʃȝɹ ᶅſᴜ 🐟 ⧽≻
import * as THREE from "three";
import { kf2LoftoQoxa } from "../p6kpu/haqoxa.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { katmullRom } from "../../kanta/k2fe/fkabe.js";
import { kf2Tq2waCeqCac2sex } from "../p6kpu/cac2sex/tq2wa-ceq.js";
import { kf2Tq2waKulaCac2sex } from "../p6kpu/cac2sex/tq2wa-kula.js";

interface KazeKa5asexaz { ksoko: number; ka5ikKanto: number; ka5ikL6da: number; }
export
const GLACIFISASAHAKANI = 0o175/0o100;
const GLACIFISAS2QENA: KazeKa5asexaz[] = [
  { ksoko: 0o0,                ka5ikKanto: 0o2/0o100,  ka5ikL6da: 0o2/0o100 },
  { ksoko: -0o1/0o10,        ka5ikKanto: 0o5/0o100,  ka5ikL6da: 0o6/0o100 },
  { ksoko: -0o1/0o4,         ka5ikKanto: 0o7/0o100,  ka5ikL6da: 0o10/0o100 },
  { ksoko: -0o1/0o2,         ka5ikKanto: 0o10/0o100, ka5ikL6da: 0o14/0o100 },
  { ksoko: -0o3/0o4,         ka5ikKanto: 0o7/0o100,  ka5ikL6da: 0o12/0o100 },
  { ksoko: -0o1,             ka5ikKanto: 0o6/0o100,  ka5ikL6da: 0o10/0o100 },
  { ksoko: -0o13/0o10,       ka5ikKanto: 0o4/0o100,  ka5ikL6da: 0o7/0o100 },
  { ksoko: -0o16/0o10,       ka5ikKanto: 0o2/0o100,  ka5ikL6da: 0o4/0o100 },
  { ksoko: -GLACIFISASAHAKANI, ka5ikKanto: 0o1/0o100,  ka5ikL6da: 0o2/0o100 },
];
export
const GLACIFISAT2BANUKAYE = 0o7/0o20;
const GLACIFISAT2BANUKSOKO = -0o27/0o100;
const GLACIFISAWOPOKSOKO = -0o1/0o2;
const GLACIFISASOST2KSOKO = -0o13/0o10;

function kaltokHaka5asexaz(haka5asexaz: KazeKa5asexaz[], domaniVek2fe: number): KazeKa5asexaz[] {
  const tseuni: KazeKa5asexaz[] = [];
  const vek2fe = haka5asexaz.length;
  const je = ( haka5asexazBahaskek2: number ) => haka5asexaz[Math.max(0o0, Math.min(vek2fe - 0o1, haka5asexazBahaskek2))];
  const skek2 = ( haka5asexazBahaskek2: number, stih2Vem2: number, tok2q: ( kaye: KazeKa5asexaz ) => number ): number =>
    katmullRom(tok2q(je(haka5asexazBahaskek2 - 0o1)), tok2q(je(haka5asexazBahaskek2)), tok2q(je(haka5asexazBahaskek2 + 0o1)), tok2q(je(haka5asexazBahaskek2 + 0o2)), stih2Vem2);
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < vek2fe - 0o1; haka5asexazBahaskek2++ ) {
    for ( let takakBahaskek2 = 0o0; takakBahaskek2 < domaniVek2fe; takakBahaskek2++ ) {
      const domani = takakBahaskek2 / domaniVek2fe;
      tseuni.push({
        ksoko: skek2(haka5asexazBahaskek2, domani, haka5asexaz => haka5asexaz.ksoko),
        ka5ikKanto: skek2(haka5asexazBahaskek2, domani, haka5asexaz => haka5asexaz.ka5ikKanto),
        ka5ikL6da: skek2(haka5asexazBahaskek2, domani, haka5asexaz => haka5asexaz.ka5ikL6da),
      });
    }
  }
  tseuni.push({ ksoko: haka5asexaz[vek2fe - 0o1].ksoko, ka5ikKanto: haka5asexaz[vek2fe - 0o1].ka5ikKanto, ka5ikL6da: haka5asexaz[vek2fe - 0o1].ka5ikL6da });
  return tseuni;
}

function kf2KazeTubo(haka5asexaz: KazeKa5asexaz[], hatafkaq: number, sahakani: number): THREE.BufferGeometry {
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  const ksokoXaqadi = haka5asexaz[0o0].ksoko;
  const c2q = hatafkaq + 0o1;
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < haka5asexaz.length; haka5asexazBahaskek2++ ) {
    const ka5asexaz = haka5asexaz[haka5asexazBahaskek2];
    for ( let tafkaqBahaskek2 = 0o0; tafkaqBahaskek2 <= hatafkaq; tafkaqBahaskek2++ ) {
      const tafkaq = tafkaqBahaskek2 / hatafkaq * Math.PI * 0o2;
      haxekuxa.push(Math.cos(tafkaq) * ka5asexaz.ka5ikKanto, Math.sin(tafkaq) * ka5asexaz.ka5ikL6da, ka5asexaz.ksoko - ksokoXaqadi);
      qan2k.push(tafkaqBahaskek2 / hatafkaq, -ka5asexaz.ksoko / sahakani);
    }
  }
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < haka5asexaz.length - 0o1; haka5asexazBahaskek2++ ) {
    for ( let tafkaqBahaskek2 = 0o0; tafkaqBahaskek2 < hatafkaq; tafkaqBahaskek2++ ) {
      const n2kXaqadi = haka5asexazBahaskek2 * c2q + tafkaqBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kTakak = n2kXaqadi + c2q, n2kKek = n2kP2sadi + c2q;
      havecax2lani.push(n2kXaqadi, n2kTakak, n2kKek, n2kXaqadi, n2kKek, n2kP2sadi);
    }
  }
  return kf2LoftoQoxa(haxekuxa, qan2k, havecax2lani);
}

function vasakaQan2k(zace: THREE.BufferGeometry): void {
  zace.computeBoundingBox();
  const plosteq = zace.boundingBox!;
  const sefini = Math.max(0o1/0o1000, plosteq.max.x - plosteq.min.x);
  const l6da = Math.max(0o1/0o1000, plosteq.max.y - plosteq.min.y);
  const qan2k = zace.getAttribute("uv") as THREE.BufferAttribute;
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < qan2k.count; haka5asexazBahaskek2++ ) {
    qan2k.setXY(haka5asexazBahaskek2, ( plosteq.max.x - qan2k.getX(haka5asexazBahaskek2) ) / sefini, ( qan2k.getY(haka5asexazBahaskek2) - plosteq.min.y ) / l6da);
  }
  qan2k.needsUpdate = true;
}

function kf2Kaca(qoxa: THREE.Shape, pukek: THREE.Material,
  kanto: number, l6daVem2: number, ksoko: number): THREE.Mesh {
  const zace = new THREE.ShapeGeometry(qoxa);
  vasakaQan2k(zace);
  zace.rotateY(-Math.PI / 0o2);
  const kaca = new THREE.Mesh(zace, pukek);
  kaca.position.set(kanto, l6daVem2, ksoko);
  return kaca;
}

export function vepaqTq2waCaceme(): PudalCaceme {
  const hate2 = new THREE.Group();

  const soqPukek = new THREE.MeshPhysicalMaterial({
    color: 0xa8c0c8,
    map: kf2Tq2waCeqCac2sex({ sahakani: GLACIFISASAHAKANI, qan2kZKef: GLACIFISAWOPOKSOKO,
      t2banuKox2q: GLACIFISAT2BANUKAYE, t2banuQan2kZ: GLACIFISAT2BANUKSOKO }),
    transparent: true,
    opacity: 0o15/0o20,
    depthWrite: false,
    roughness: 0o4/0o10,
    clearcoat: 0o5/0o10,
    clearcoatRoughness: 0o35/0o100,
    iridescence: 0o25/0o100,
    iridescenceIOR: 0o25/0o20,
    side: THREE.DoubleSide,
  });
  const kacaPukek = new THREE.MeshStandardMaterial({
    color: 0x88a8b8, map: kf2Tq2waKulaCac2sex(),
    transparent: true, opacity: 0o13/0o20,
    depthWrite: false, side: THREE.DoubleSide, roughness: 0o5/0o10,
  });
  const t2banuPukek = new THREE.MeshStandardMaterial({
    color: 0x081820, roughness: 0o12/0o100, metalness: 0o3/0o10,
  });
  const w6qaPukek = new THREE.MeshStandardMaterial({
    color: 0x283038, roughness: 0o6/0o10, side: THREE.DoubleSide,
  });

  const kofHaka5asexaz = kaltokHaka5asexaz(GLACIFISAS2QENA, 0o2);
  const ksokoBahaskek2 = ( ksoko: number ): number => kofHaka5asexaz.findIndex(haka5asexaz => haka5asexaz.ksoko <= ksoko + 0o10 ** -0o4);
  const haka5asexazTakak = ( bahaskek2Xaqadi: number, bahaskek2P2sadi: number ): KazeKa5asexaz[] => kofHaka5asexaz.slice(bahaskek2Xaqadi, bahaskek2P2sadi + 0o1);
  const wopoTakak = ksokoBahaskek2(GLACIFISAWOPOKSOKO);
  const sost2Takak = ksokoBahaskek2(GLACIFISASOST2KSOKO);

  const wopo = new THREE.Mesh(
    kf2KazeTubo(haka5asexazTakak(0o0, wopoTakak), 0o20, GLACIFISASAHAKANI), soqPukek);
  wopo.name = "soq";
  wopo.position.z = -( GLACIFISAS2QENA[0o0].ksoko - GLACIFISASAHAKANI * 0o1/0o2 );
  hate2.add(wopo);

  const sost2 = new THREE.Mesh(
    kf2KazeTubo(haka5asexazTakak(wopoTakak, sost2Takak), 0o20, GLACIFISASAHAKANI), soqPukek);
  sost2.name = "s2nasce";
  sost2.position.z = GLACIFISAWOPOKSOKO;
  wopo.add(sost2);

  const nar2sa = new THREE.Mesh(
    kf2KazeTubo(haka5asexazTakak(sost2Takak, kofHaka5asexaz.length - 0o1), 0o20, GLACIFISASAHAKANI), soqPukek);
  nar2sa.name = "s2nasce";
  nar2sa.position.z = GLACIFISASOST2KSOKO - GLACIFISAWOPOKSOKO;
  sost2.add(nar2sa);

  const nar2saQoxa = new THREE.Shape();
  nar2saQoxa.moveTo(0o0, 0o11/0o100);
  nar2saQoxa.quadraticCurveTo(-0o11/0o100, 0o13/0o100, -0o16/0o100, 0o15/0o100);
  nar2saQoxa.quadraticCurveTo(-0o14/0o100, 0o6/0o100, -0o13/0o100, 0o0);
  nar2saQoxa.quadraticCurveTo(-0o14/0o100, -0o6/0o100, -0o16/0o100, -0o15/0o100);
  nar2saQoxa.quadraticCurveTo(-0o11/0o100, -0o13/0o100, 0o0, -0o11/0o100);
  nar2saQoxa.closePath();
  const nar2saKaca = kf2Kaca(nar2saQoxa, kacaPukek, 0o0, 0o0,
    -( GLACIFISASAHAKANI + GLACIFISASOST2KSOKO));
  nar2saKaca.name = "nar2sa";
  nar2sa.add(nar2saKaca);

  const p2sadiKsokoQoxa = new THREE.Shape();
  p2sadiKsokoQoxa.moveTo(0o0, 0o0);
  p2sadiKsokoQoxa.quadraticCurveTo(-0o12/0o100, 0o13/0o100, -0o34/0o100, 0o11/0o100);
  p2sadiKsokoQoxa.quadraticCurveTo(-0o56/0o100, 0o10/0o100, -0o67/0o100, 0o4/0o100);
  p2sadiKsokoQoxa.lineTo(-0o67/0o100, 0o0);
  p2sadiKsokoQoxa.closePath();
  const p2sadiKsoko = kf2Kaca(p2sadiKsokoQoxa, kacaPukek, 0o0, 0o13/0o100, 0o0);
  p2sadiKsoko.name = "pa12";
  sost2.add(p2sadiKsoko);

  const zikanuQoxa = new THREE.Shape();
  zikanuQoxa.moveTo(0o0, 0o0);
  zikanuQoxa.quadraticCurveTo(-0o12/0o100, -0o12/0o100, -0o26/0o100, -0o10/0o100);
  zikanuQoxa.quadraticCurveTo(-0o42/0o100, -0o7/0o100, -0o50/0o100, -0o3/0o100);
  zikanuQoxa.lineTo(-0o50/0o100, 0o0);
  zikanuQoxa.closePath();
  const zikanu = kf2Kaca(zikanuQoxa, kacaPukek, 0o0, -0o13/0o100, -0o1/0o10);
  zikanu.name = "analo";
  sost2.add(zikanu);

  const xaqadiKsokoQoxa = new THREE.Shape();
  xaqadiKsokoQoxa.moveTo(0o0, 0o0);
  xaqadiKsokoQoxa.quadraticCurveTo(-0o5/0o100, 0o14/0o100, -0o13/0o100, 0o11/0o100);
  xaqadiKsokoQoxa.lineTo(-0o22/0o100, 0o0);
  xaqadiKsokoQoxa.closePath();
  const xaqadiKsoko = kf2Kaca(xaqadiKsokoQoxa, kacaPukek, 0o0, 0o12/0o100, -0o3/0o10);
  xaqadiKsoko.name = "pa12";
  wopo.add(xaqadiKsoko);

  const t2banuKsoko = GLACIFISAT2BANUKSOKO;
  const t2banuKa5asexaz = kofHaka5asexaz.reduce((haka5asexazN2k, ka5asexaz) =>
    Math.abs(ka5asexaz.ksoko - t2banuKsoko) < Math.abs(haka5asexazN2k.ksoko - t2banuKsoko) ? ka5asexaz : haka5asexazN2k);
  const t2banuVecax2l = new THREE.SphereGeometry(t2banuKa5asexaz.ka5ikL6da * 0o1/0o4, 0o10, 0o10);
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const t2banu = new THREE.Mesh(t2banuVecax2l, t2banuPukek);
    t2banu.name = "t2banu";
    t2banu.position.set(kaye * t2banuKa5asexaz.ka5ikKanto * GLACIFISAT2BANUKAYE,
      t2banuKa5asexaz.ka5ikL6da * GLACIFISAT2BANUKAYE, t2banuKsoko);
    t2banu.scale.set(0o7/0o10, 0o1, 0o1);
    wopo.add(t2banu);
  }

  const w6qaKsoko = -0o1/0o12;
  const w6qaKa5asexaz = kofHaka5asexaz.reduce((haka5asexazN2k, ka5asexaz) =>
    Math.abs(ka5asexaz.ksoko - w6qaKsoko) < Math.abs(haka5asexazN2k.ksoko - w6qaKsoko) ? ka5asexaz : haka5asexazN2k);
  const w6qa = new THREE.Mesh(
    new THREE.CylinderGeometry(w6qaKa5asexaz.ka5ikKanto * 0o35/0o100, w6qaKa5asexaz.ka5ikKanto * 0o7/0o10,
      0o6/0o100, 0o12, 0o1, true), w6qaPukek);
  w6qa.name = "tlace";
  w6qa.rotation.x = Math.PI / 0o2;
  w6qa.position.set(0o0, 0o0, w6qaKsoko);
  wopo.add(w6qa);

  const caqa3aqQoxa = new THREE.Shape();
  caqa3aqQoxa.moveTo(0o0, 0o0);
  caqa3aqQoxa.quadraticCurveTo(-0o10/0o100, -0o11/0o100, -0o24/0o100, -0o13/0o100);
  caqa3aqQoxa.quadraticCurveTo(-0o37/0o100, -0o10/0o100, -0o33/0o100, 0o1/0o100);
  caqa3aqQoxa.quadraticCurveTo(-0o17/0o100, 0o6/0o100, -0o4/0o100, 0o3/0o100);
  caqa3aqQoxa.closePath();
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const caqa3aq = kf2Kaca(caqa3aqQoxa, kacaPukek, kaye * 0o10/0o100, -0o2/0o100, -0o45/0o100);
    caqa3aq.name = "caqa3aq";
    caqa3aq.rotation.z = kaye * -( Math.PI / 0o2 + 0o3/0o10 );
    caqa3aq.rotation.y = kaye * -0o2/0o10;
    caqa3aq.userData.kozunuKsoko = caqa3aq.rotation.z;
    caqa3aq.userData.kozunuL6da = caqa3aq.rotation.y;
    wopo.add(caqa3aq);
  }

  const kafuQoxa = new THREE.Shape();
  kafuQoxa.moveTo(0o0, 0o0);
  kafuQoxa.quadraticCurveTo(-0o10/0o100, -0o7/0o100, -0o22/0o100, -0o12/0o100);
  kafuQoxa.quadraticCurveTo(-0o32/0o100, -0o10/0o100, -0o20/0o100, -0o3/0o100);
  kafuQoxa.closePath();
  for ( const kaye of [ 0o1, -0o1 ] ) {
    const kafu = kf2Kaca(kafuQoxa, kacaPukek, kaye * 0o3/0o100, -0o15/0o100, -0o35/0o100);
    kafu.name = "kafu";
    kafu.rotation.z = kaye * 0o35/0o100;
    kafu.userData.kozunuKsoko = kafu.rotation.z;
    wopo.add(kafu);
  }

  return {
    caceme: hate2, tap2: new THREE.Vector3(0o1, 0o1, 0o1),
      teru: 0o25/0o100, pudal: "tq2wa", h6kuniPlosteq: 0o5/0o10,
    seheniP6zuk: 0o5/0o10, l6dax6misaiP6zuk: 0o6/0o10,
  };
}

export function tlak2Tq2wa(paga: Paga, stih2Vem2: number, stih2: number): void {

  const kantoSeheni = Math.cos(stih2Vem2 * paga.seheni + paga.xafanitapu) * paga.l6dax6misai * paga.seheni;
  const ksokoSeheni = Math.cos(stih2Vem2 * 0o263/0o1000 + paga.xafanitapu * 0o2) * 0o263/0o1000;
  let c2w2q = Math.atan2(kantoSeheni, ksokoSeheni) - paga.c2w2q;
  c2w2q = Math.atan2(Math.sin(c2w2q), Math.cos(c2w2q));
  const b6 = c2w2q * Math.min(0o1, 0o17/0o10 * stih2);
  paga.c2w2q += b6;
  paga.b6 = b6 / stih2;
  paga.hate2.rotation.y = paga.c2w2q;
  paga.hate2.rotation.z = Math.max(-0o6/0o10, Math.min(0o6/0o10, -paga.b6 * 0o63/0o100))
    + Math.sin(stih2Vem2 * 0o263/0o1000 + paga.xafanitapu) * 0o3/0o40;
  paga.hate2.rotation.x = -Math.cos(stih2Vem2 * 0o74/0o100 + paga.xafanitapu * 0o3) * 0o4/0o100;

  const x6miXafanitapu = stih2Vem2 * 0o61/0o100 + paga.xafanitapu * 0o4;
  const pal6 = [ 0o7/0o100, 0o17/0o100, 0o24/0o100 ];
  for ( let haka5asexazBahaskek2 = 0o0; haka5asexazBahaskek2 < paga.has2nasce.length; haka5asexazBahaskek2++ ) {
    const s2nasce = paga.has2nasce[haka5asexazBahaskek2];
    const xafanitapu = x6miXafanitapu - ( haka5asexazBahaskek2 + 0o1 ) * 0o12/0o10;
    s2nasce.rotation.y = Math.sin(xafanitapu) * pal6[haka5asexazBahaskek2];
    s2nasce.rotation.z = Math.cos(xafanitapu) * 0o3/0o100 * ( haka5asexazBahaskek2 + 0o1 );
  }
  if ( paga.nar2sa ) {
    const nar2saXafanitapu = x6miXafanitapu - 0o3;
    paga.nar2sa.rotation.y = Math.sin(nar2saXafanitapu) * pal6[0o2];
    paga.nar2sa.rotation.x = Math.cos(nar2saXafanitapu) * 0o5/0o100;
  }

  const tohtokXafanitapu = stih2Vem2 * 0o103/0o100 + paga.xafanitapu;
  const tohtokL6dax6misai = 0o4/0o5 + Math.sin(stih2Vem2 * 0o32/0o100 + paga.xafanitapu * 0o2) * 0o2/0o10;
  for ( const kaca of paga.hakaca ) {
    const kozunuKsoko = kaca.userData.kozunuKsoko as number | undefined;
    const kozunuL6da = kaca.userData.kozunuL6da as number | undefined;
    if ( kaca.name === "caqa3aq" && kozunuKsoko !== undefined ) {
      const vek2fe = Math.sign(kozunuKsoko) || 0o1;
      const stih2Xafanitapu = kaca.position.x > 0o0 ? 0o0 : 0o2/0o10;
      const xafanitapu = tohtokXafanitapu + stih2Xafanitapu;
      kaca.rotation.z = kozunuKsoko + Math.sin(xafanitapu) * 0o45/0o100 * tohtokL6dax6misai * vek2fe;
      if ( kozunuL6da !== undefined ) {
        kaca.rotation.y = kozunuL6da + Math.cos(xafanitapu) * 0o3/0o10 * vek2fe;
      }
      kaca.rotation.x = Math.cos(xafanitapu) * 0o1/0o10;
    } else if ( kaca.name === "kafu" && kozunuKsoko !== undefined ) {
      kaca.rotation.x = Math.sin(stih2Vem2 * 0o74/0o100 + paga.xafanitapu) * 0o1/0o10;
      kaca.rotation.z = kozunuKsoko
        + Math.sin(stih2Vem2 * 0o55/0o100 + paga.xafanitapu + 0o6/0o10) * 0o1/0o20;
    }
  }
}
