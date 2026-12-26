// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ɭl̀ɜ ı],ᴜ̭ɔ 🌳 ⧽≻

import * as THREE from "three";
import type { PudalCaceme } from "./pudal-hahunaq.js";
import { kf2JosceCac2sex, kf2JosceGepaCac2sex } from "../p6kpu/cac2sex/josce-ceq.js";

const WEH2 = {
  ceq: 0x987868,
  ceqHuna: 0x886858,
  ceqT6f: 0xa88878,
  gepa: 0xb0a898,
  gepaK2fe: 0xc0b8a8,
  gepaT6f: 0xd0c8b8,
  t2banu: 0x000000,
};

const K2FANUK2FE = 0o1750;
const K2FANUL6DA = 0o1540;
const K2FANUPAL6 = 0o100;
const B6QQOXA = new THREE.SphereGeometry(0o1, 0o20, 0o14);

const joscePukekVepabok = new Map<number, THREE.MeshStandardMaterial>();
function kf2JoscePukek(weh2: number): THREE.MeshStandardMaterial {
  let pukek = joscePukekVepabok.get(weh2);
  if ( !pukek ) {
    const gepa = weh2 === WEH2.gepa || weh2 === WEH2.gepaK2fe || weh2 === WEH2.gepaT6f;
    pukek = weh2 === WEH2.t2banu
      ? new THREE.MeshStandardMaterial({ color: weh2, roughness: 0o1, metalness: 0o0 })
      : new THREE.MeshStandardMaterial({
          color: 0xffffff, map: gepa ? kf2JosceGepaCac2sex(weh2) : kf2JosceCac2sex(weh2),
          roughness: 0o1, metalness: 0o0,
        });
    joscePukekVepabok.set(weh2, pukek);
  }
  return pukek;
}

const sakPukekVepabok = new Map<number, THREE.MeshBasicMaterial>();
function kf2SakPukek(weh2: number): THREE.MeshBasicMaterial {
  let pukek = sakPukekVepabok.get(weh2);
  if ( !pukek ) {
    pukek = new THREE.MeshBasicMaterial({ color: weh2, side: THREE.BackSide });
    sakPukekVepabok.set(weh2, pukek);
  }
  return pukek;
}

function kf2K2fanuN2k(kanto: number, l6da: number, ksoko: number = 0o0): THREE.Vector3 {
  return new THREE.Vector3(
    Math.round((kanto - K2FANUK2FE) / K2FANUPAL6 * 0o100) / 0o100,
    Math.round((K2FANUL6DA - l6da) / K2FANUPAL6 * 0o100) / 0o100,
    ksoko,
  );
}

function kf2K2fanuKa5ikoj(ka5ikoj: number[]): number[] {
  return ka5ikoj.map(ka5ik => Math.round(ka5ik / 0o100 * 0o100) / 0o100);
}

function kf2Ka5ikP6zukani(ka5ikoj: number[]): (p6zukani: number) => number {
  return (p6zukani: number): number => {
    const n2kVem2 = p6zukani * (ka5ikoj.length - 0o1);
    const saxe = Math.min(Math.floor(n2kVem2), ka5ikoj.length - 0o2);
    return ka5ikoj[saxe] + (ka5ikoj[saxe + 0o1] - ka5ikoj[saxe]) * (n2kVem2 - saxe);
  };
}

function kf2TsiiqQoxa(
  fkabe: THREE.CatmullRomCurve3,
  ka5ikVem2: (p6zukani: number) => number,
  n2kN2k: number,
  kayeN2k: number,
): THREE.TubeGeometry {
  const qoxa = new THREE.TubeGeometry(fkabe, n2kN2k, 0o1, kayeN2k);
  const haxekuxa = qoxa.getAttribute("position") as THREE.BufferAttribute;
  for ( let n2kK2fe = 0o0; n2kK2fe <= n2kN2k; n2kK2fe++ ) {
    const sost2 = fkabe.getPointAt(n2kK2fe / n2kN2k);
    const ka5ik = ka5ikVem2(n2kK2fe / n2kN2k);
    for ( let kayeK2fe = 0o0; kayeK2fe <= kayeN2k; kayeK2fe++ ) {
      const kefK2fe = n2kK2fe * (kayeN2k + 0o1) + kayeK2fe;
      haxekuxa.setXYZ(
        kefK2fe,
        sost2.x + (haxekuxa.getX(kefK2fe) - sost2.x) * ka5ik,
        sost2.y + (haxekuxa.getY(kefK2fe) - sost2.y) * ka5ik,
        sost2.z + (haxekuxa.getZ(kefK2fe) - sost2.z) * ka5ik,
      );
    }
  }
  const qan2k = qoxa.getAttribute("uv") as THREE.BufferAttribute;
  const sahakani = Math.max(0o1 / 0o1000, fkabe.getLength());
  const ka5ikP6zuk = Math.max(0o1 / 0o1000, ka5ikVem2(0o5 / 0o10));
  const tapuVek2fe = Math.max(0o1, Math.round(sahakani * 0o2 / 0o10));
  const cepuVek2fe = Math.max(0o1, Math.round(Math.PI * 0o2 * ka5ikP6zuk * 0o2 / 0o10));
  for ( let vecax2lani = 0o0; vecax2lani < qan2k.count; vecax2lani++ ) {
    qan2k.setXY(vecax2lani, qan2k.getX(vecax2lani) * tapuVek2fe, qan2k.getY(vecax2lani) * cepuVek2fe);
  }
  qan2k.needsUpdate = true;
  return qoxa;
}

function kf2B6q(
  hate2: THREE.Object3D,
  n2k: THREE.Vector3,
  ka5ikKanto: number,
  ka5ikL6da: number,
  ka5ikKsoko: number,
  weh2: number,
): THREE.Mesh {
  const cakamaha = new THREE.Mesh(B6QQOXA, kf2JoscePukek(weh2));
  cakamaha.position.copy(n2k);
  cakamaha.scale.set(ka5ikKanto, ka5ikL6da, ka5ikKsoko);
  hate2.add(cakamaha);
  return cakamaha;
}

function kf2Tamce(
  hate2: THREE.Object3D,
  n2koj: THREE.Vector3[],
  ka5ikoj: number[],
  weh2: number,
  sakWeh2?: number,
  kayeN2k: number = 0o14,
): THREE.CatmullRomCurve3 {
  const fkabe = new THREE.CatmullRomCurve3(n2koj);
  const ka5ik = kf2Ka5ikP6zukani(ka5ikoj);
  hate2.add(new THREE.Mesh(kf2TsiiqQoxa(fkabe, ka5ik, 0o30, kayeN2k), kf2JoscePukek(weh2)));
  if ( sakWeh2 !== undefined ) {
    hate2.add(new THREE.Mesh(kf2TsiiqQoxa(fkabe, p6zukani => ka5ik(p6zukani) * 0o11 / 0o10 + 0o4 / 0o100, 0o30, kayeN2k), kf2SakPukek(sakWeh2)));
  }
  for ( const p6zukani of [ 0o0, 0o1 ] ) {
    kf2B6q(hate2, fkabe.getPointAt(p6zukani), ka5ik(p6zukani), ka5ik(p6zukani), ka5ik(p6zukani), weh2);
  }
  return fkabe;
}

interface JosceNasceKanta {
  hate2: THREE.Group;
  xafanitapu: number;
  vek2fe: number;
}

interface JosceTezKanta {
  hate2: THREE.Group;
  xafanitapu: number;
}

interface JosceHunaqKanta {
  hate2: THREE.Group;
  kozunuN2k: THREE.Vector3;
  gepaHate2: THREE.Group;
  nasce: JosceNasceKanta[];
  tez: JosceTezKanta[];
}

const JOSCEHUNAQ = new WeakMap<THREE.Object3D, JosceHunaqKanta>();

export function vepaqJosceCaceme(s2hac2: boolean = false): PudalCaceme {
  const hate2 = new THREE.Group();

  // ⟨ j͑ʃɜȝ 📃 ⟩
  kf2Tamce(
    hate2,
    [
      kf2K2fanuN2k(0o1224, 0o1234), kf2K2fanuN2k(0o1370, 0o1212), kf2K2fanuN2k(0o1604, 0o1210), kf2K2fanuN2k(0o2032, 0o1210),
      kf2K2fanuN2k(0o2234, 0o1166), kf2K2fanuN2k(0o2424, 0o1104), kf2K2fanuN2k(0o2570, 0o776), kf2K2fanuN2k(0o2715, 0o634),
    ],
    kf2K2fanuKa5ikoj([ 0o50, 0o70, 0o74, 0o74, 0o70, 0o60, 0o40, 0o12 ]),
    WEH2.ceq, WEH2.ceqHuna, 0o24,
  );
  for ( const kayeVem2 of [ -0o1, 0o1 ] ) {
    kf2Tamce(
      hate2,
      [
        kf2K2fanuN2k(0o1320, 0o1230, kayeVem2 * 0o6 / 0o10), kf2K2fanuN2k(0o1604, 0o1220, kayeVem2 * 0o7 / 0o10),
        kf2K2fanuN2k(0o2200, 0o1200, kayeVem2 * 0o6 / 0o10), kf2K2fanuN2k(0o2550, 0o1030, kayeVem2 * 0o3 / 0o10),
      ],
      kf2K2fanuKa5ikoj([ 0o6, 0o22, 0o20, 0o4 ]), WEH2.ceqT6f,
    );
  }

  // ⟨ ſ͔ɭɔ ſןᴜ 📃 ⟩
  const pa12Hate2 = new THREE.Group();
  pa12Hate2.scale.z = 0o13 / 0o10;
  hate2.add(pa12Hate2);
  const tlamii = kf2Tamce(
    pa12Hate2,
    [
      kf2K2fanuN2k(0o1150, 0o1260), kf2K2fanuN2k(0o1270, 0o1160), kf2K2fanuN2k(0o1450, 0o1070), kf2K2fanuN2k(0o1614, 0o1044),
      kf2K2fanuN2k(0o2032, 0o1046), kf2K2fanuN2k(0o2263, 0o1027), kf2K2fanuN2k(0o2450, 0o771), kf2K2fanuN2k(0o2604, 0o714),
    ],
    kf2K2fanuKa5ikoj([ 0o6, 0o34, 0o54, 0o62, 0o62, 0o50, 0o34, 0o4 ]), WEH2.gepa,
  );
  const ka5iktlamii = kf2Ka5ikP6zukani(kf2K2fanuKa5ikoj([ 0o6, 0o34, 0o54, 0o62, 0o62, 0o50, 0o34, 0o4 ]));
  const gepaVek2fe = 0o10;
  const gepaTanek = tlamii.getLength() / gepaVek2fe;
  const gepaWeh2koj = [ WEH2.gepaK2fe, WEH2.gepaT6f ];
  for ( let tanekK2fe = 0o0; tanekK2fe < gepaVek2fe; tanekK2fe++ ) {
    const p6zukani = ( tanekK2fe + 0o1/0o2 ) / gepaVek2fe;
    const n2k = tlamii.getPointAt(p6zukani);
    const c2w2q = tlamii.getTangentAt(p6zukani);
    const ka5ik = ka5iktlamii(p6zukani);
    const b6q = kf2B6q(
      pa12Hate2, n2k,
      gepaTanek * 0o6/0o10,
      ka5ik * 0o11/0o10, ka5ik * 0o11/0o10,
      gepaWeh2koj[tanekK2fe % gepaWeh2koj.length],
    );
    b6q.rotation.z = Math.atan2(c2w2q.y, c2w2q.x);
  }
  const gepaKozunu = kf2K2fanuN2k(0o1740, 0o1060);
  for ( const kek of pa12Hate2.children ) kek.position.sub(gepaKozunu);
  pa12Hate2.position.copy(gepaKozunu);

  // ⟨ }ʃᴜ j͑ʃᴜ̭ɔ 📃 ⟩
  const nasceKoj: [ number, number ][] = [
    [ 0o1630, 0o1 ], [ 0o2022, 0o1 ], [ 0o2227, 0o1 ],
    [ 0o1510, -0o1 ], [ 0o1731, -0o1 ], [ 0o2114, -0o1 ],
  ];
  const nasceKanta: JosceNasceKanta[] = [];
  for ( const [ kanto, kayeVem2 ] of nasceKoj ) {
    const wopo = kf2K2fanuN2k(kanto + 0o12, 0o1230, kayeVem2 * 0o6 / 0o10);
    const nasceN2koj: THREE.Vector3[] = s2hac2
      ? [
          wopo.clone(),
          new THREE.Vector3(wopo.x, 0o23 / 0o10, kayeVem2 * 0o13 / 0o10),
          new THREE.Vector3(wopo.x - 0o2 / 0o10, 0o10 / 0o10, kayeVem2 * 0o13 / 0o10),
          new THREE.Vector3(wopo.x - 0o5 / 0o10, -0o1 / 0o10, kayeVem2 * 0o4 / 0o10),
        ]
      : [
          wopo.clone(),
          kf2K2fanuN2k(kanto, 0o1340, kayeVem2 * 0o11 / 0o10),
          kf2K2fanuN2k(kanto - 0o14, 0o1420, kayeVem2 * 0o12 / 0o10),
          kf2K2fanuN2k(kanto - 0o44, 0o1511, kayeVem2 * 0o12 / 0o10),
        ];
    const nasceHate2 = new THREE.Group();
    nasceHate2.position.copy(wopo);
    hate2.add(nasceHate2);
    kf2Tamce(nasceHate2, nasceN2koj.map(n2k => n2k.clone().sub(wopo)),
      kf2K2fanuKa5ikoj([ 0o44, 0o33, 0o26, 0o24 ]), kayeVem2 > 0o0 ? WEH2.ceq : WEH2.ceqHuna, WEH2.ceqHuna);
    if ( kayeVem2 > 0o0 ) {
      const nascePa12oj: [ number, number ][] = [ [ WEH2.gepa, 0o1 ], [ WEH2.gepaT6f, 0o4 / 0o10 ] ];
      for ( let n2kK2fe = 0o0; n2kK2fe < nascePa12oj.length; n2kK2fe++ ) {
        const [ weh2, pal6Vem2 ] = nascePa12oj[n2kK2fe];
        kf2Tamce(
          nasceHate2,
          [
            new THREE.Vector3(0o0, 0o0, 0o4 / 0o10 + n2kK2fe / 0o10),
            nasceN2koj[0o1].clone().sub(wopo).add(new THREE.Vector3(0o0, s2hac2 ? 0o0 : 0o3 / 0o10, 0o3 / 0o10 + n2kK2fe / 0o10)),
          ],
          [ pal6Vem2 * 0o4 / 0o10, pal6Vem2 * 0o1 / 0o10 ], weh2,
        );
      }
    }
    nasceKanta.push({
      hate2: nasceHate2,
      xafanitapu: ( nasceKanta.length % 0o2 ) * Math.PI,
      vek2fe: kayeVem2 > 0o0 ? 0o1 : -0o1,
    });
  }

  // ⟨ j͐ʃᴜ ſןɔȝ 📃 ⟩
  const kf2TezLapeq = (xaqadi: THREE.Vector3, tezN2koj: THREE.Vector3[], ka5ikoj: number[]): THREE.Group => {
    const lapeqHate2 = new THREE.Group();
    lapeqHate2.position.copy(xaqadi);
    hate2.add(lapeqHate2);
    kf2Tamce(lapeqHate2, [ xaqadi, ...tezN2koj ].map(n2k => n2k.clone().sub(xaqadi)), kf2K2fanuKa5ikoj(ka5ikoj), WEH2.ceq, WEH2.ceqHuna);
    return lapeqHate2;
  };

  const tezKanta: JosceTezKanta[] = [];

  // ⟨ j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ ʌ j͐ʃᴜ ſןɔȝ 📃 ⟩
  const xaqadiTez = kf2K2fanuN2k(0o1270, 0o1227);
  const sost2Tez = kf2K2fanuN2k(0o1046, 0o1455);
  const tezP2sadiHate2 = kf2TezLapeq(
    xaqadiTez,
    [ kf2K2fanuN2k(0o1154, 0o1306), kf2K2fanuN2k(0o1077, 0o1402), sost2Tez ],
    [ 0o34, 0o30, 0o24, 0o22 ],
  );
  tezKanta.push({ hate2: tezP2sadiHate2, xafanitapu: 0o0 });
  const nazanoj: [ number, number, number ][] = [
    [ 0o1014, 0o1435, 0o5 / 0o10 ],
    [ 0o1026, 0o1475, 0o4 / 0o10 ],
  ];
  for ( const kayeVem2 of [ -0o1, 0o1 ] ) {
    for ( const [ kanto, l6da, ksoko ] of nazanoj ) {
      const tezN2k = kf2K2fanuN2k(kanto, l6da, kayeVem2 * ksoko);
      kf2Tamce(
        tezP2sadiHate2,
        [ sost2Tez.clone().sub(xaqadiTez), sost2Tez.clone().lerp(tezN2k, 0o5 / 0o10).sub(xaqadiTez), tezN2k.clone().sub(xaqadiTez) ],
        kf2K2fanuKa5ikoj([ 0o16, 0o10, 0o7 ]), WEH2.ceqT6f, WEH2.ceqHuna, 0o10,
      );
    }
  }

  // ⟨ ſןɔ˞ᴜƴ ꞁȷ̀ᴜꞇ ʌ j͐ʃᴜ ſןɔȝ 📃 ⟩
  const tezS2loHate2 = kf2TezLapeq(
    kf2K2fanuN2k(0o1330, 0o1270),
    [ kf2K2fanuN2k(0o1274, 0o1340), kf2K2fanuN2k(0o1243, 0o1403) ],
    [ 0o34, 0o26, 0o22 ],
  );
  tezKanta.push({ hate2: tezS2loHate2, xafanitapu: 0o11 / 0o10 });
  const caxema = kf2B6q(tezS2loHate2, kf2K2fanuN2k(0o1235, 0o1411).sub(kf2K2fanuN2k(0o1330, 0o1270)), 0o5 / 0o10, 0o2 / 0o10, 0o5 / 0o10, WEH2.ceqT6f);
  caxema.rotation.z = 0o5 / 0o10;

  // ⟨ ſןɔ ſ͕ɭɔ }ʃꞇ ʌ ꞁȷ̀ɹ j͐ʃᴜ ſןɔȝ ʌ ſɭᴜ ſ͕ȷɔ ⟅ 📃 ⟩
  for ( const kayeVem2 of [ -0o1, 0o1 ] ) {
    const tez3axaHate2 = kf2TezLapeq(
      kf2K2fanuN2k(0o1320, 0o1234, kayeVem2 * 0o5 / 0o10),
      [
        kf2K2fanuN2k(0o1402, 0o1310, kayeVem2 * 0o12 / 0o10),
        kf2K2fanuN2k(0o1375, 0o1415, kayeVem2 * 0o13 / 0o10),
        kf2K2fanuN2k(0o1356, 0o1511, kayeVem2 * 0o12 / 0o10),
      ],
      [ 0o40, 0o34, 0o24, 0o22 ],
    );
    tezKanta.push({ hate2: tez3axaHate2, xafanitapu: kayeVem2 > 0o0 ? 0o4 / 0o10 : 0o14 / 0o10 });
  }

  // ⟨ ɭʃɹ ʃᴜ }ʃw 📃 ⟩
  for ( const kayeVem2 of [ -0o1, 0o1 ] ) {
    kf2B6q(hate2, kf2K2fanuN2k(0o1376, 0o1272, kayeVem2 * 0o15 / 0o10), 0o11 / 0o100, 0o13 / 0o100, 0o11 / 0o100, WEH2.t2banu);
  }

  const kozunuN2k = kf2K2fanuN2k(0o2060, 0o1150);
  for ( const kek of hate2.children ) kek.position.sub(kozunuN2k);
  hate2.position.copy(kozunuN2k);
  const caceme = new THREE.Group();
  caceme.add(hate2);
  JOSCEHUNAQ.set(caceme, {
    hate2, kozunuN2k, gepaHate2: pa12Hate2,
    nasce: nasceKanta, tez: tezKanta,
  });
  return { caceme, tap2: new THREE.Vector3(0o1 / 0o20, 0o1 / 0o20, 0o1 / 0o20), teru: 0o1 / 0o10, pudal: "josce" };
}

export function tlak2Josce(cakamaha: THREE.Object3D, stih2Vem2: number, k2fe: number): void {
  const kanta = JOSCEHUNAQ.get(cakamaha);
  if ( !kanta ) return;
  const { hate2, kozunuN2k, gepaHate2, nasce, tez } = kanta;
  const stih2 = stih2Vem2;
  if ( k2fe === 0o0 ) {
    hate2.position.copy(kozunuN2k);
    hate2.position.y += Math.sin(stih2 * 0o66 / 0o100) * 0o1 / 0o50;
    hate2.rotation.set(Math.sin(stih2 * 0o415 / 0o1000 + 0o4 / 0o10) * 0o1 / 0o200,
      0o0, Math.sin(stih2 * 0o51 / 0o100) * 0o1 / 0o100);
    gepaHate2.rotation.set(0o0, 0o0, Math.sin(stih2 * 0o51 / 0o100 + 0o6 / 0o10) * 0o1 / 0o100);
    for ( let vecax2lani = 0o0; vecax2lani < tez.length; vecax2lani++ ) {
      const tezKek = tez[vecax2lani];
      const xafanitapu = stih2 * 0o11 / 0o10 + vecax2lani * 0o7 / 0o10;
      tezKek.hate2.rotation.set(
        Math.sin(xafanitapu * 0o11 / 0o10 + 0o5 / 0o10) * 0o5 / 0o100,
        Math.cos(xafanitapu * 0o10 / 0o10) * 0o7 / 0o100,
        Math.sin(xafanitapu) * 0o12 / 0o100,
      );
    }
    for ( let vecax2lani = 0o0; vecax2lani < nasce.length; vecax2lani++ ) {
      const nasceKek = nasce[vecax2lani];
      const xafanitapu = stih2 * 0o66 / 0o100 + nasceKek.xafanitapu;
      nasceKek.hate2.rotation.set(
        -nasceKek.vek2fe * Math.max(0o0, Math.sin(xafanitapu)) * 0o1 / 0o50,
        0o0, Math.sin(xafanitapu) * 0o1 / 0o50,
      );
    }
    return;
  }
  const phK2fe = 0o263 / 0o100;
  hate2.position.copy(kozunuN2k);
  hate2.position.y += Math.sin(stih2 * phK2fe * 0o2) * 0o3 / 0o100;
  hate2.rotation.set(Math.sin(stih2 * phK2fe * 0o2 + 0o5 / 0o10) * 0o1 / 0o100,
    0o0, Math.sin(stih2 * phK2fe) * 0o2 / 0o100);
  gepaHate2.rotation.set(0o0, 0o0, Math.sin(stih2 * phK2fe + 0o10 / 0o10) * 0o3 / 0o100);
  for ( let vecax2lani = 0o0; vecax2lani < tez.length; vecax2lani++ ) {
    const tezKek = tez[vecax2lani];
    const xafanitapu = stih2 * ( phK2fe * 0o7 / 0o10 ) + vecax2lani * 0o7 / 0o10;
    tezKek.hate2.rotation.set(
      Math.sin(xafanitapu * 0o11 / 0o10 + 0o5 / 0o10) * 0o6 / 0o100,
      Math.cos(xafanitapu * 0o10 / 0o10) * 0o12 / 0o100,
      Math.sin(xafanitapu) * 0o16 / 0o100,
    );
  }
  for ( let vecax2lani = 0o0; vecax2lani < nasce.length; vecax2lani++ ) {
    const nasceKek = nasce[vecax2lani];
    const xafanitapu = stih2 * phK2fe + nasceKek.xafanitapu;
    nasceKek.hate2.rotation.set(
      -nasceKek.vek2fe * Math.max(0o0, Math.cos(xafanitapu)) * 0o1 / 0o10,
      0o0, Math.sin(xafanitapu) * 0o2 / 0o10,
    );
  }
}

export function k2reiJosceTahalaqazK2fe(cakamaha: THREE.Object3D): void {
  const kanta = JOSCEHUNAQ.get(cakamaha);
  if ( !kanta ) return;
  const { hate2, kozunuN2k, gepaHate2, nasce, tez } = kanta;
  hate2.position.copy(kozunuN2k);
  hate2.rotation.set(0o0, 0o0, 0o0);
  gepaHate2.rotation.set(0o0, 0o0, 0o0);
  for ( const nasceKek of nasce ) nasceKek.hate2.rotation.set(0o0, 0o0, 0o0);
  for ( const tezKek of tez ) tezKek.hate2.rotation.set(0o0, 0o0, 0o0);
}
