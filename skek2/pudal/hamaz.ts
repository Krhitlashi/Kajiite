// ≺⧼ ŋᷠᴜƴ ʌ ֭ſɭᴜ ŋᷠᴜƴ 🧍 ⧽≻
import * as THREE from "three";
import { HATSAQHAXE } from "../hasoqte/hasoqte.js";
import type { Soqte, TsaqHaxe } from "../hasoqte/hasoqte.js";

export type { Soqte };
import { s2qenaKefoHakek } from "./hamaz/s2qena-kefo.js";
import { N2K1AQL6DA, n2k1aqPukek, n2k1aqWeh2, n2k1aqWeh2Saxe, n2k1aqWeh23akak,
  kf2N2k1aqS2qenaCeq, kf2N2k1aqSafCeq } from "./hamaz/1aq.js";
import { kf2CeqPukek, pat6Hapukek, ungaPukek, soqteHapukek } from "./hamaz/pukek.js";
import { HL6DAGAMO, C2H2N2KL6DA, C2H2YMALKMARO, LAZL6DA, TAFANITAMCESAIL6DA, KUKO1UL6DA, SASAY,
  MUSOTEKOZONUL6DA, MUSOTEL6DA } from "./hamaz/havecax2l.js";
import { T2BANUSUKF2QO, TU5EKANIT2BANUSAIK6H6SAHAK, TU5EKANIT2BANUSAIFATA,
  TU5EKANIT2BANUSAIK6H6H6TUNI, t2banuPukek } from "./hamaz/t2banu.js";
import { tu5ekanit2banusaiN2k } from "./hamaz/tez.js";

const N2K1AQVEK2FE = 0o20;

export interface S2xuruVem2 {
  sefi: number;
  jufu: number;
  sefiK6h6: number;
  jufuK6h6: number;
}

function kf2KofCa1ara(geometry: THREE.BufferGeometry, l6daKozonu: number, l6daKoto: number): void {
  const haxekuxa = geometry.attributes.position;
  const haxekuxaKozonu = new Float32Array(haxekuxa.array);
  const kof = new Float32Array(haxekuxa.count);
  for ( let haxekuxaBahaskek2 = 0o0; haxekuxaBahaskek2 < haxekuxa.count; haxekuxaBahaskek2++ ) {
    const vem2 = Math.max(0o0, Math.min(0o1, ( l6daKozonu - haxekuxaKozonu[haxekuxaBahaskek2 * 0o3 + 0o1] ) / ( l6daKozonu - l6daKoto )));
    kof[haxekuxaBahaskek2] = vem2 * vem2;
  }
  geometry.userData.haxekuxaKozonu = haxekuxaKozonu;
  geometry.userData.kof = kof;
}

function k2fS2xuruVem2(s2xuru: S2xuruVem2, sefiKoto: number, jufuKoto: number, stih2H6tuni: number,
  kofKozonu = 0o1/0o10): void {
  const stih2Kof = Math.min(0o104/0o1000, Math.max(0o104/0o10000, stih2H6tuni));
  s2xuru.sefiK6h6 += (( sefiKoto - s2xuru.sefi ) * 0o463/0o100 - s2xuru.sefiK6h6 * 0o32/0o10) * stih2Kof;
  s2xuru.jufuK6h6 += (( jufuKoto - s2xuru.jufu ) * 0o463/0o100 - s2xuru.jufuK6h6 * 0o32/0o10) * stih2Kof;
  s2xuru.sefi = Math.max(-kofKozonu, Math.min(kofKozonu, s2xuru.sefi + s2xuru.sefiK6h6 * stih2Kof));
  s2xuru.jufu = Math.max(-kofKozonu, Math.min(kofKozonu, s2xuru.jufu + s2xuru.jufuK6h6 * stih2Kof));
}

const TSAQSOQKOZONUCA1ARA: [ number, number, number ][] = [
  [ 0o72/0o200, 0o45/0o200, 0o37/0o200 ],
  [ 0o200/0o200, 0o35/0o200, 0o30/0o200 ],
  [ 0o240/0o200, 0o36/0o200, 0o31/0o200 ],
  [ 0o255/0o200, 0o32/0o200, 0o26/0o200 ],
  [ 0o264/0o200, 0o30/0o200, 0o24/0o200 ],
  [ 0o266/0o200, 0o23/0o200, 0o21/0o200 ],
  [ 0o300/0o200, 0o15/0o200, 0o14/0o200 ],
];
const TSAQSOQK = [ 0o0, 0o0 ];
function k2fTsaqSoqKof(l6da: number): void {
  const qaroxemaCa1ara = TSAQSOQKOZONUCA1ARA;
  let qaroxemaBahaskek2 = 0o0;
  while ( qaroxemaBahaskek2 + 0o2 < qaroxemaCa1ara.length && l6da > qaroxemaCa1ara[qaroxemaBahaskek2 + 0o1][0o0] ) qaroxemaBahaskek2++;
  const qaroxemaKozonu = qaroxemaCa1ara[qaroxemaBahaskek2], qaroxemaKoto = qaroxemaCa1ara[qaroxemaBahaskek2 + 0o1];
  const vem2 = Math.max(0o0, Math.min(0o1, ( l6da - qaroxemaKozonu[0o0] ) / ( qaroxemaKoto[0o0] - qaroxemaKozonu[0o0] )));
  TSAQSOQK[0o0] = qaroxemaKozonu[0o1] + ( qaroxemaKoto[0o1] - qaroxemaKozonu[0o1] ) * vem2 + 0o1/0o100;
  TSAQSOQK[0o1] = qaroxemaKozonu[0o2] + ( qaroxemaKoto[0o2] - qaroxemaKozonu[0o2] ) * vem2 + 0o1/0o100;
}

function k2fSoqteS2xuruPukek(geometry: THREE.BufferGeometry, vaxafa: S2xuruVem2,
  stih2: number, xafanitapu: number, k2ta: number, qun2Vem2: number,
  kulaVem2: number, kataVap6zukani: number,
  hanasceCta: number, hanascePta: number): void {
  const haxekuxaKozonu = geometry.userData.haxekuxaKozonu as Float32Array | undefined;
  const kof = geometry.userData.kof as Float32Array | undefined;
  if ( !haxekuxaKozonu || !kof ) return;
  const haxekuxa = geometry.attributes.position;
  const haxekuxaRaqa = haxekuxa.array as Float32Array;
  const soqS2m2 = Math.max(0o0, Math.sin(xafanitapu));
  const soqKozu = Math.max(0o0, -Math.sin(xafanitapu));
  const soqKula = Math.max(0o0, Math.min(0o1, kulaVem2));
  const soqKata = Math.max(0o0, Math.min(0o1, kataVap6zukani));
  const soqVaxafa = Math.max(soqKata, Math.min(0o1, qun2Vem2), soqKula);
  const soqHanasceK6h6 = hanascePta - hanasceCta;
  for ( let haxekuxaBahaskek2 = 0o0; haxekuxaBahaskek2 < kof.length; haxekuxaBahaskek2++ ) {
    const kofVem2Kek = kof[haxekuxaBahaskek2];
    const ca1ara3 = haxekuxaBahaskek2 * 0o3;
    const sefi = haxekuxaKozonu[ca1ara3], l6da = haxekuxaKozonu[ca1ara3 + 0o1], jufu = haxekuxaKozonu[ca1ara3 + 0o2];
    const tafkaqSoq = stih2 * 0o225/0o100 - l6da * 0o10;
    const kofVem2 = kofVem2Kek * ( 0o1 + 0o25/0o100 * Math.sin(tafkaqSoq + sefi * 0o10) );
    const h6tuniJufu = Math.hypot(sefi, jufu);
    const c2w2qSefi = h6tuniJufu > 0o1/0o1000 ? sefi / h6tuniJufu : 0o0;
    const c2w2qJufu = h6tuniJufu > 0o1/0o1000 ? jufu / h6tuniJufu : 0o0;
    const cab6kaSefi = -c2w2qJufu, cab6kaJufu = c2w2qSefi;
    const soqKof = kofVem2Kek;
    const soqPal6 = 0o1
      + ( 0o1 - 0o5/0o10 * soqKof ) * 0o4/0o1000 * Math.sin(stih2 * 0o61/0o100 + 0o3/0o10)
      + soqKof * soqVaxafa * ( 0o16/0o1000 + 0o42/0o1000 * soqKata
        + 0o56/0o1000 * qun2Vem2 * soqS2m2 + 0o24/0o1000 * qun2Vem2 * soqKozu
        + 0o45/0o1000 * soqKula + 0o32/0o1000 * Math.abs(soqHanasceK6h6) * soqKata
        + 0o12/0o1000 * Math.sin(tafkaqSoq + 0o2/0o10) );
    let sefiP2 = sefi * soqPal6;
    let jufuP2 = jufu * soqPal6;
    const soqS2sabo = soqKof * soqVaxafa * ( soqHanasceK6h6 * 0o40/0o1000
      + 0o14/0o1000 * Math.sin(xafanitapu) * ( 0o1/0o2 + 0o1/0o2 * k2ta ) * soqKata );
    sefiP2 += ( vaxafa.sefi * kofVem2 + cab6kaSefi * soqS2sabo
      + 0o6/0o1000 * Math.sin(tafkaqSoq) * kofVem2Kek ) * soqVaxafa;
    jufuP2 += ( vaxafa.jufu * kofVem2 + cab6kaJufu * soqS2sabo
      + 0o4/0o1000 * Math.cos(tafkaqSoq) * kofVem2Kek ) * soqVaxafa;
    const l6daP2 = l6da
      + 0o3/0o1000 * Math.cos(tafkaqSoq + jufu * 0o10) * kofVem2Kek * soqVaxafa
      + soqKof * soqVaxafa * ( 0o6/0o1000 * Math.sin(tafkaqSoq + sefi * 0o10)
        + 0o14/0o1000 * soqKata * Math.sin(xafanitapu * 0o2 + 0o4/0o10)
        + 0o22/0o1000 * qun2Vem2 * soqS2m2
        + 0o15/0o1000 * soqKula * Math.sin(stih2 * 0o17/0o10 - 0o14/0o10) );
    haxekuxaRaqa[ca1ara3] = sefiP2;
    haxekuxaRaqa[ca1ara3 + 0o1] = l6daP2;
    haxekuxaRaqa[ca1ara3 + 0o2] = jufuP2;
  }
  haxekuxa.needsUpdate = true;
}

export interface TikTamc2k {
  tamc2kKozu: THREE.Object3D;
  tamc2k1: THREE.Object3D;
  tamc2k2: THREE.Object3D;
}

export interface S2qena {
  hate: THREE.Group;
  catsaraSoqte: ( soqteHaxe: Soqte ) => void;
  catsaraTsaqHaxe: ( haxe: TsaqHaxe ) => void;
  catsara1aqWeh2: ( weh2: number ) => void;
  catsara2banu: ( weh2: number | readonly [ number, number ], sefiK2fe?: number ) => void;
  kap2: THREE.Vector3;
  natakatomasai: THREE.Vector3;
  kol2: number;
  seheni: number;

  l6da: number;
  kataK6h6: number;
  kataVap6zukani: number;

  kozuL6da: number;

  tu5ekanit2banusaiK6h6: number;
  hatu5ekanit2banusai: THREE.Object3D;
  tu5ekanit2banusaiSak: THREE.Object3D;
  hanasce: [ THREE.Object3D, THREE.Object3D ];
  haknece: [ THREE.Object3D, THREE.Object3D ];

  hatafanitamcesai: [ THREE.Object3D, THREE.Object3D ];
  tafanitamcesaiHateCa1ara: [ THREE.Object3D, THREE.Object3D ];

  musoteHate: THREE.Object3D;
  wepoHate: THREE.Object3D;

  soqCeqHate: THREE.Object3D;
  hapat6te: [ THREE.Object3D, THREE.Object3D ];
  tsaqHate: THREE.Object3D;
  tamasoqtesaiCtaHakek: THREE.Object3D[];

  c2h2Hate: THREE.Object3D;
  wepo: THREE.Mesh;
  tez: THREE.Mesh;
  soqCeq: THREE.Mesh;
  c2h2: THREE.Mesh;
  p6sca: THREE.Mesh;
  h6w6Saf: THREE.Mesh;
  h6w6SafS2xuru: S2xuruVem2;
  soqCeqS2xuru: S2xuruVem2;
  vaxafaKozunu: THREE.Vector3;

  soqHakek: THREE.Object3D[];
  hasoqte: THREE.Object3D[];
  tikTamc2k: TikTamc2k[][];
}

export function vepaqS2qena(soqteHaxe: Soqte, tsaqCatlaq = "c2na1aq",
  l6da?: number): S2qena {
  const s2qenaHate = new THREE.Group();
  s2qenaHate.rotation.order = "YXZ";

  const l6daVap6zukani = l6da ?? ( 0o1 + ( Math.random() * 0o2 - 0o1 ) * HL6DAGAMO );
  s2qenaHate.scale.setScalar(l6daVap6zukani);
  const s2qenaHavecax2lani = s2qenaKefoHakek();
  const ceqPukek = kf2CeqPukek();
  const soqCeqCeq = s2qenaHavecax2lani.soq.clone();
  kf2KofCa1ara(soqCeqCeq, 0o212/0o200, 0o147/0o200);
  const soqCeq = new THREE.Mesh(soqCeqCeq, ceqPukek);
  const wepo = new THREE.Mesh(s2qenaHavecax2lani.wepo, ceqPukek);

  const tez = new THREE.Mesh(s2qenaHavecax2lani.tez,
    t2banuPukek(T2BANUSUKF2QO[Math.floor(Math.random() * T2BANUSUKF2QO.length)]));

  n2k1aqWeh2.lerpColors(n2k1aqWeh2Saxe, n2k1aqWeh23akak,
    Math.floor(Math.random() * N2K1AQVEK2FE) / ( N2K1AQVEK2FE - 0o1 ));
  const tsaqPukek = n2k1aqPukek(n2k1aqWeh2.getHex());

  const tezSak = new THREE.Mesh(s2qenaHavecax2lani.tezSakCa1ara, tsaqPukek);
  tezSak.position.y = -LAZL6DA;

  const hatu5ekanit2banusai = new THREE.Mesh(s2qenaHavecax2lani.hatu5ekanit2banusai, ceqPukek);
  hatu5ekanit2banusai.position.y = tu5ekanit2banusaiN2k();
  hatu5ekanit2banusai.visible = false;
  const tu5ekanit2banusaiSak = new THREE.Mesh(s2qenaHavecax2lani.tu5ekanit2banusaiSak, tsaqPukek);
  tu5ekanit2banusaiSak.position.y = -LAZL6DA;
  tu5ekanit2banusaiSak.visible = false;

  const { c2h2Pukek, sozaPukek, nascetePukek, tamasoqtesaiPukek } = soqteHapukek(soqteHaxe);
  const { pat6Pukek, tokhaxPukek } = pat6Hapukek(soqteHaxe);

  const c2h2Ceq = s2qenaHavecax2lani.c2h2.clone();
  kf2KofCa1ara(c2h2Ceq, 0o140/0o100, C2H2YMALKMARO);
  const c2h2 = new THREE.Mesh(c2h2Ceq, c2h2Pukek);
  c2h2.position.y = -C2H2N2KL6DA;
  const p6scaCeq = s2qenaHavecax2lani.musote.clone();
  kf2KofCa1ara(p6scaCeq, MUSOTEKOZONUL6DA + MUSOTEL6DA, MUSOTEKOZONUL6DA);
  const p6sca = new THREE.Mesh(p6scaCeq, sozaPukek);
  p6sca.position.y = -SASAY;

  const musoteHate = new THREE.Group();
  musoteHate.position.y = SASAY;
  const c2h2Hate = new THREE.Group();
  c2h2Hate.position.y = C2H2N2KL6DA - SASAY;
  c2h2Hate.add(c2h2);
  musoteHate.add(c2h2Hate, p6sca);

  const ktop2L6da = 0o167/0o200;
  const tafanitamcesaiH6tuni = -0o67/0o200;
  const nasceCta = new THREE.Group(); nasceCta.position.y = ktop2L6da;
  const nascePta = new THREE.Group(); nascePta.position.y = ktop2L6da;

  const nasceteCta = new THREE.Mesh(s2qenaHavecax2lani.nasceteTeru, nascetePukek); nasceteCta.position.set(-0o3/0o40, tafanitamcesaiH6tuni, 0o0);
  const nascetePta = new THREE.Mesh(s2qenaHavecax2lani.nasceteTeru, nascetePukek); nascetePta.position.set(0o3/0o40, tafanitamcesaiH6tuni, 0o0);

  const soqNasceCta = new THREE.Mesh(s2qenaHavecax2lani.nasceTeru, ceqPukek); soqNasceCta.position.set(-0o3/0o40, tafanitamcesaiH6tuni, 0o0);
  const soqNascePta = new THREE.Mesh(s2qenaHavecax2lani.nasceTeru, ceqPukek); soqNascePta.position.set(0o3/0o40, tafanitamcesaiH6tuni, 0o0);

  const tafanitamcesaiCta = new THREE.Group(); tafanitamcesaiCta.position.y = tafanitamcesaiH6tuni;
  const tafanitamcesaiPta = new THREE.Group(); tafanitamcesaiPta.position.y = tafanitamcesaiH6tuni;
  const nasceteKotoCta = new THREE.Mesh(s2qenaHavecax2lani.nasceteMaltik, nascetePukek);
  const nasceteKotoPta = new THREE.Mesh(s2qenaHavecax2lani.nasceteMaltik, nascetePukek);
  const nasceKotoCta = new THREE.Mesh(s2qenaHavecax2lani.nasceMaltik, ceqPukek);
  const nasceKotoPta = new THREE.Mesh(s2qenaHavecax2lani.nasceMaltik, ceqPukek);
  nasceteKotoCta.position.set(-0o3/0o40, 0o0, 0o0); nasceteKotoPta.position.set(0o3/0o40, 0o0, 0o0);
  nasceKotoCta.position.set(-0o3/0o40, 0o0, 0o0); nasceKotoPta.position.set(0o3/0o40, 0o0, 0o0);

  const soqPat6Cta = new THREE.Mesh(s2qenaHavecax2lani.soqPat6, ceqPukek);
  const soqPat6Pta = new THREE.Mesh(s2qenaHavecax2lani.soqPat6, ceqPukek);
  soqPat6Cta.position.set(-0o3/0o40, -KUKO1UL6DA, 0o0);
  soqPat6Pta.position.set(0o3/0o40, -KUKO1UL6DA, 0o0);

  const kuko1uCta = new THREE.Group(); kuko1uCta.position.y = KUKO1UL6DA;
  const kuko1uPta = new THREE.Group(); kuko1uPta.position.y = KUKO1UL6DA;
  const pat6Cta = new THREE.Mesh(s2qenaHavecax2lani.pat6, pat6Pukek);
  const pat6Pta = new THREE.Mesh(s2qenaHavecax2lani.pat6, pat6Pukek);
  const tokhaxPat6Cta = new THREE.Mesh(s2qenaHavecax2lani.tokhaxHakek, tokhaxPukek);
  const tokhaxPat6Pta = new THREE.Mesh(s2qenaHavecax2lani.tokhaxHakek, tokhaxPukek);
  pat6Cta.position.set(-0o3/0o40, -KUKO1UL6DA, 0o0);
  pat6Pta.position.set(0o3/0o40, -KUKO1UL6DA, 0o0);
  tokhaxPat6Cta.position.set(-0o3/0o40, -KUKO1UL6DA, 0o0);
  tokhaxPat6Pta.position.set(0o3/0o40, -KUKO1UL6DA, 0o0);
  kuko1uCta.add(pat6Cta, tokhaxPat6Cta, soqPat6Cta);
  kuko1uPta.add(pat6Pta, tokhaxPat6Pta, soqPat6Pta);
  tafanitamcesaiCta.add(nasceteKotoCta, nasceKotoCta, kuko1uCta);
  tafanitamcesaiPta.add(nasceteKotoPta, nasceKotoPta, kuko1uPta);
  nasceCta.add(nasceteCta, soqNasceCta, tafanitamcesaiCta);
  nascePta.add(nascetePta, soqNascePta, tafanitamcesaiPta);

  const kneceCta = new THREE.Group(); kneceCta.position.set(-0o70/0o400, 0o265/0o200, 0o0);
  const knecePta = new THREE.Group(); knecePta.position.set(0o70/0o400, 0o265/0o200, 0o0);
  const tamasoqtesaiCtaHakek: THREE.Mesh[] = [];
  const tamasoqtesaiHakek: THREE.Mesh[] = [];
  const hatama: THREE.Mesh[] = [];
  const tikSoqHakek: THREE.Mesh[] = [];
  const tikTamc2k: TikTamc2k[][] = [];
  const haknece: THREE.Mesh[] = [];
  const tafanitamcesaiHateCa1ara: THREE.Group[] = [];
  for ( const [ knece, c2w2q ] of [ [ kneceCta, -0o1 ], [ knecePta, 0o1 ] ] as [ THREE.Group, number ][] ) {
    const s2sabo = new THREE.Group();

    s2sabo.rotation.z = c2w2q * 0o27/0o1000;
    const tamasoqtesai = new THREE.Mesh(s2qenaHavecax2lani.tamasoqtesaiTeru, tamasoqtesaiPukek);
    const tamasoqtesaiKoto = new THREE.Mesh(s2qenaHavecax2lani.tamasoqtesaiMaltik, tamasoqtesaiPukek);
    const ceqKnece = new THREE.Mesh(s2qenaHavecax2lani.kneceTeru, ceqPukek);
    const ceqKneceKoto = new THREE.Mesh(s2qenaHavecax2lani.kneceMaltik, ceqPukek);
    const tama = new THREE.Mesh(s2qenaHavecax2lani.tama, ceqPukek);

    ceqKnece.scale.x = c2w2q;
    ceqKneceKoto.scale.x = c2w2q;
    ceqKnece.visible = false;
    ceqKneceKoto.visible = false;

    tama.scale.set(c2w2q * 0o11/0o10, 0o11/0o10, 0o11/0o10);

    tama.rotation.y = -c2w2q * Math.PI / 0o2;

    const tikHateCa1ara: TikTamc2k[] = [];
    for ( const tikCa3aq of s2qenaHavecax2lani.tikCa1ara ) {
      const tamc2kKozuHate = new THREE.Group();
      tamc2kKozuHate.position.set(tikCa3aq.kozuN2k[0o0], tikCa3aq.kozuN2k[0o1], tikCa3aq.kozuN2k[0o2]);
      const tamc2kKozuHakek = new THREE.Mesh(tikCa3aq.tamc2kKozu, ceqPukek);
      tamc2kKozuHate.add(tamc2kKozuHakek);
      const tamc2k1Hate = new THREE.Group();
      tamc2k1Hate.position.set(tikCa3aq.tamc2k1N2k[0o0], tikCa3aq.tamc2k1N2k[0o1], tikCa3aq.tamc2k1N2k[0o2]);
      const tamc2k1Hakek = new THREE.Mesh(tikCa3aq.tamc2k1, ceqPukek);
      tamc2k1Hate.add(tamc2k1Hakek);
      const tamc2k2Hate = new THREE.Group();
      tamc2k2Hate.position.set(tikCa3aq.tamc2k2N2k[0o0], tikCa3aq.tamc2k2N2k[0o1], tikCa3aq.tamc2k2N2k[0o2]);
      const tamc2k2Hakek = new THREE.Mesh(tikCa3aq.tamc2k2, ceqPukek);
      const cavaxaha = new THREE.Mesh(tikCa3aq.hacavaxaha, ungaPukek());
      tamc2k2Hate.add(tamc2k2Hakek, cavaxaha);
      tamc2k1Hate.add(tamc2k2Hate);
      tamc2kKozuHate.add(tamc2k1Hate);
      tama.add(tamc2kKozuHate);
      tikSoqHakek.push(tamc2kKozuHakek, tamc2k1Hakek, tamc2k2Hakek, cavaxaha);
      tikHateCa1ara.push({ tamc2kKozu: tamc2kKozuHate, tamc2k1: tamc2k1Hate, tamc2k2: tamc2k2Hate });
    }
    tikTamc2k.push(tikHateCa1ara);
    hatama.push(tama);
    haknece.push(ceqKnece, ceqKneceKoto);

    const tafanitamcesai = new THREE.Group();
    tafanitamcesai.position.y = TAFANITAMCESAIL6DA;
    tama.position.y = -0o36/0o64 - TAFANITAMCESAIL6DA;
    tafanitamcesai.add(ceqKneceKoto, tamasoqtesaiKoto, tama);
    tafanitamcesaiHateCa1ara.push(tafanitamcesai);
    s2sabo.add(ceqKnece, tamasoqtesai, tafanitamcesai);
    tamasoqtesaiCtaHakek.push(tamasoqtesai);
    tamasoqtesaiHakek.push(tamasoqtesai, tamasoqtesaiKoto);
    knece.add(s2sabo);
  }

  const tsaqHacakamaha = new Map<string, THREE.Mesh>();
  for ( const haxe of HATSAQHAXE ) tsaqHacakamaha.set(haxe.ksaka, new THREE.Mesh(kf2N2k1aqS2qenaCeq(haxe), tsaqPukek));
  const h6w6SafCeq = kf2N2k1aqSafCeq().clone();
  kf2KofCa1ara(h6w6SafCeq, 0o300/0o200, 0o35/0o100);
  const h6w6Saf = new THREE.Mesh(h6w6SafCeq, tsaqPukek);
  tsaqHacakamaha.set("safSaf", h6w6Saf);
  const tsaqCa3aq = tsaqHacakamaha.has(tsaqCatlaq) ? tsaqCatlaq : "c2na1aq";

  const wepoHate = new THREE.Group();
  wepoHate.scale.x = 0o11/0o12;
  wepoHate.position.y = LAZL6DA;
  wepo.position.y = -LAZL6DA;
  tez.position.y = -LAZL6DA;
  wepoHate.add(wepo, tez, tezSak, hatu5ekanit2banusai, tu5ekanit2banusaiSak);

  const tsaqHate = new THREE.Group();
  tsaqHate.scale.x = 0o1;
  tsaqHate.position.set(0o0, N2K1AQL6DA - LAZL6DA, -0o3/0o40);
  wepoHate.add(tsaqHate);
  for ( const [ ca3aq, cakamaha ] of tsaqHacakamaha ) {
    cakamaha.visible = tsaqCa3aq === "saf" ? ca3aq === "safSaf" : ca3aq === tsaqCa3aq;
    cakamaha.position.set(0o0, -N2K1AQL6DA, 0o3/0o40);
    tsaqHate.add(cakamaha);
  }

  const soqCeqHate = new THREE.Group();
  soqCeqHate.position.y = SASAY;
  musoteHate.position.y = 0o0;
  soqCeq.position.y = -SASAY;
  wepoHate.position.y = LAZL6DA - SASAY;
  musoteHate.add(soqCeq, wepoHate);
  kneceCta.position.y = 0o133/0o100 - SASAY;
  knecePta.position.y = 0o133/0o100 - SASAY;
  soqCeqHate.add(musoteHate, kneceCta, knecePta);

  const soqHakek: THREE.Mesh[] = [ wepo, tez, tezSak, hatu5ekanit2banusai, tu5ekanit2banusaiSak, soqCeq, soqNasceCta, soqNascePta,
    nasceKotoCta, nasceKotoPta, soqPat6Cta, soqPat6Pta, ...haknece, hatama[0o0], hatama[0o1], ...tikSoqHakek,
    ...tsaqHacakamaha.values() ];
  const sozaHakek = [ c2h2, p6sca, ...tamasoqtesaiHakek ];
  const nasceteHakek = [ nasceteCta, nascetePta, nasceteKotoCta, nasceteKotoPta ];
  const pat6Hakek = [ pat6Cta, pat6Pta, tokhaxPat6Cta, tokhaxPat6Pta ];
  const hasoqte: THREE.Mesh[] = [ ...sozaHakek, ...nasceteHakek, ...pat6Hakek ];
  for ( const cakamaha of soqHakek ) cakamaha.userData.pudal = "soq";
  for ( const cakamaha of hasoqte ) cakamaha.userData.pudal = "soqte";
  for ( const cakamaha of sozaHakek ) cakamaha.userData.soqteHunaq = "soza";
  for ( const cakamaha of nasceteHakek ) cakamaha.userData.soqteHunaq = "nascete";
  for ( const cakamaha of pat6Hakek ) cakamaha.userData.soqteHunaq = "pat6";

  s2qenaHate.add(soqCeqHate, nasceCta, nascePta);
  s2qenaHate.traverse(cakamaha => { if ( ( cakamaha as THREE.Mesh ).isMesh ) (cakamaha as THREE.Mesh).castShadow = true; });

  soqCeq.castShadow = false;
  soqNasceCta.castShadow = false;
  soqNascePta.castShadow = false;
  nasceKotoCta.castShadow = false;
  nasceKotoPta.castShadow = false;
  soqPat6Cta.castShadow = false;
  soqPat6Pta.castShadow = false;
  for ( const kneceHac2q of haknece ) kneceHac2q.castShadow = false;
  hatama[0o0].castShadow = false;
  hatama[0o1].castShadow = false;
  for ( const tikHakek of tikSoqHakek ) tikHakek.castShadow = false;

  const s2qena: S2qena = {
    hate: s2qenaHate,
    l6da: l6daVap6zukani,
    kap2: new THREE.Vector3(),
    natakatomasai: new THREE.Vector3(),
    kol2: 0o0, seheni: 0o3/0o10,
    kataK6h6: Math.random() * Math.PI * 0o2,
    kataVap6zukani: 0o0,
    kozuL6da: Number.NaN,
    tu5ekanit2banusaiK6h6: Math.random() * TU5EKANIT2BANUSAIK6H6H6TUNI,
    hatu5ekanit2banusai,
    tu5ekanit2banusaiSak,
    hanasce: [ nasceCta, nascePta ],
    haknece: [ kneceCta, knecePta ],
    hatafanitamcesai: [ tafanitamcesaiCta, tafanitamcesaiPta ],
    tafanitamcesaiHateCa1ara: [ tafanitamcesaiHateCa1ara[0o0], tafanitamcesaiHateCa1ara[0o1] ],
    musoteHate,
    wepoHate,
    soqCeqHate,
    hapat6te: [ kuko1uCta, kuko1uPta ],
    tsaqHate,
    tamasoqtesaiCtaHakek,
    c2h2Hate,
    wepo,
    tez,
    soqCeq,
    c2h2,
    p6sca,
    h6w6Saf,
    h6w6SafS2xuru: { sefi: 0o0, jufu: 0o0, sefiK6h6: 0o0, jufuK6h6: 0o0 },
    soqCeqS2xuru: { sefi: 0o0, jufu: 0o0, sefiK6h6: 0o0, jufuK6h6: 0o0 },
    vaxafaKozunu: new THREE.Vector3(Number.NaN, Number.NaN, Number.NaN),
    soqHakek,
    hasoqte,
    tikTamc2k,
    catsaraSoqte(vem2: Soqte) {
      const soqteHapukekHakek = soqteHapukek(vem2);
      c2h2.material = soqteHapukekHakek.c2h2Pukek;
      p6sca.material = soqteHapukekHakek.sozaPukek;
      nasceteCta.material = soqteHapukekHakek.nascetePukek;
      nascetePta.material = soqteHapukekHakek.nascetePukek;
      nasceteKotoCta.material = soqteHapukekHakek.nascetePukek;
      nasceteKotoPta.material = soqteHapukekHakek.nascetePukek;
      for ( const tamasoqtesai of tamasoqtesaiHakek ) tamasoqtesai.material = soqteHapukekHakek.tamasoqtesaiPukek;
      const pat6HapukekHakek = pat6Hapukek(vem2);
      pat6Cta.material = pat6HapukekHakek.pat6Pukek; pat6Pta.material = pat6HapukekHakek.pat6Pukek;
      tokhaxPat6Cta.material = pat6HapukekHakek.tokhaxPukek; tokhaxPat6Pta.material = pat6HapukekHakek.tokhaxPukek;
    },
    catsaraTsaqHaxe(haxe: TsaqHaxe) {
      const tsaqCa3aq = tsaqHacakamaha.has(haxe.ksaka) ? haxe.ksaka : "c2na1aq";
      for ( const [ ca3aq, cakamaha ] of tsaqHacakamaha )
        cakamaha.visible = tsaqCa3aq === "saf" ? ca3aq === "safSaf" : ca3aq === tsaqCa3aq;
    },
    catsara1aqWeh2(weh2: number) {
      const vem2 = n2k1aqPukek(weh2);
      for ( const cakamaha of tsaqHacakamaha.values() ) cakamaha.material = vem2;

      tezSak.material = vem2;
      tu5ekanit2banusaiSak.material = vem2;
    },
    catsara2banu(weh2: number | readonly [ number, number ], sefiK2fe = 0o0) {
      tez.material = t2banuPukek(weh2, sefiK2fe);
    },
  };
  s2qenaHate.updateMatrixWorld = function( force?: boolean ): void {
    if ( this.userData.kol2 !== true ) THREE.Object3D.prototype.updateMatrixWorld.call(this, force);
  };
  return s2qena;
}

export function kataTahalaqaz(
  s2qena: Pick<S2qena, "hate" | "hanasce" | "haknece" | "hatafanitamcesai" | "tafanitamcesaiHateCa1ara"
    | "musoteHate" | "wepoHate" | "c2h2Hate"
    | "soqCeqHate" | "hapat6te" | "tsaqHate" | "tamasoqtesaiCtaHakek" | "tikTamc2k" | "hatu5ekanit2banusai" | "tu5ekanit2banusaiSak" | "tu5ekanit2banusaiK6h6"
    | "c2h2" | "p6sca" | "soqCeqS2xuru" | "vaxafaKozunu">,
  xafanitapu: number, kataVap6zukani: number, stih2H6tuni = 0o27/0o1000, kataK2ta = 0o0,
  kulaVem2 = 0o0, stih2 = 0o0, qun2Vem2 = 0o0, kulaTabeVem2 = 0o0,
  qun2S2m2Vem2 = -0o1, qun2KozuVem2 = -0o1, s2xuru = true
): void {

  s2qena.hanasce[0o0].scale.setScalar(0o1);
  s2qena.hanasce[0o1].scale.setScalar(0o1);
  const vepat6Vem2 = Math.sin(xafanitapu);
  const vepat6Fkabe = Math.sin(xafanitapu * 0o2);
  const vepat6Koto = Math.cos(xafanitapu * 0o2);
  const k2ta = kataK2ta;
  s2qena.wepoHate.position.y = LAZL6DA - SASAY;

  const nasceCab6ta = 0o16/0o40 * kataVap6zukani * vepat6Vem2 * ( 0o1 + 0o7/0o10 * k2ta );
  s2qena.hanasce[0o0].rotation.x = -nasceCab6ta;
  s2qena.hanasce[0o1].rotation.x = nasceCab6ta;
  s2qena.hanasce[0o0].rotation.z = 0o0;
  s2qena.hanasce[0o1].rotation.z = 0o0;

  const tafanitamcesaiFlak = ( tafkaq: number ) =>
    ( 0o1/0o20 + ( 0o12/0o20 + 0o12/0o40 * k2ta ) * Math.max(0o0, -Math.sin(tafkaq - 0o1)) ) * kataVap6zukani;
  s2qena.hatafanitamcesai[0o0].rotation.x = tafanitamcesaiFlak(xafanitapu);
  s2qena.hatafanitamcesai[0o1].rotation.x = tafanitamcesaiFlak(xafanitapu + Math.PI);

  const kuko1uK6h6 = ( tafkaq: number ) =>
    ( ( 0o11/0o40 + 0o10/0o40 * k2ta ) * Math.max(0o0, -Math.sin(tafkaq - 0o3/0o10))
      - ( 0o5/0o40 + 0o3/0o40 * k2ta ) * Math.max(0o0, Math.cos(tafkaq - 0o6/0o10))
      - 0o1/0o20 * k2ta ) * kataVap6zukani;
  s2qena.hapat6te[0o0].rotation.x = kuko1uK6h6(xafanitapu);
  s2qena.hapat6te[0o1].rotation.x = kuko1uK6h6(xafanitapu + Math.PI);

  s2qena.hate.position.y -= 0o1/0o30 * kataVap6zukani * ( 0o1 + 0o6/0o10 * k2ta ) * ( 0o1 - vepat6Koto ) * ( 0o1 - kulaVem2 );

  const kneceCab6ta = 0o11/0o40 * kataVap6zukani * vepat6Vem2 * ( 0o1 + 0o3/0o10 * k2ta );
  s2qena.haknece[0o0].rotation.x = kneceCab6ta;
  s2qena.haknece[0o1].rotation.x = -kneceCab6ta;
  s2qena.haknece[0o0].rotation.z = 0o0;
  s2qena.haknece[0o1].rotation.z = 0o0;

  const kneceTafanitamcesaiFlak = ( tafkaq: number ) => -( 0o10/0o40 + 0o4/0o40 * k2ta
    + ( 0o14/0o40 + 0o16/0o40 * k2ta ) * ( 0o1/0o2 - 0o1/0o2 * Math.sin(tafkaq) ) ) * kataVap6zukani;
  s2qena.tafanitamcesaiHateCa1ara[0o0].rotation.x = kneceTafanitamcesaiFlak(xafanitapu);
  s2qena.tafanitamcesaiHateCa1ara[0o1].rotation.x = kneceTafanitamcesaiFlak(xafanitapu + Math.PI);

  s2qena.soqCeqHate.rotation.y = -0o5/0o100 * kataVap6zukani * vepat6Vem2;
  s2qena.soqCeqHate.rotation.x = ( 0o7/0o100 + 0o12/0o100 * k2ta ) * kataVap6zukani - 0o1/0o100 * kataVap6zukani * vepat6Fkabe;
  s2qena.soqCeqHate.rotation.z = -0o4/0o100 * kataVap6zukani * vepat6Vem2;
  s2qena.soqCeqHate.position.x = 0o5/0o400 * kataVap6zukani * vepat6Vem2;

  s2qena.musoteHate.rotation.set(0o0, 0o0, 0o0);
  s2qena.tsaqHate.rotation.set(0o0, 0o0, 0o0);

  s2qena.c2h2Hate.rotation.set(0o0, 0o0, 0o0);

  const tamasoqtesaiTafkaq = 0o1/0o40 * ( 0o1 + 0o6/0o5 * k2ta ) * kataVap6zukani * Math.sin(xafanitapu - 0o5/0o10);
  s2qena.tamasoqtesaiCtaHakek[0o0].rotation.x = -tamasoqtesaiTafkaq;
  s2qena.tamasoqtesaiCtaHakek[0o1].rotation.x = tamasoqtesaiTafkaq;

  s2qena.wepoHate.rotation.x = -0o5/0o100 * s2qena.soqCeqHate.rotation.x
    + 0o1/0o100 * kataVap6zukani * Math.sin(xafanitapu * 0o2 + 0o2/0o10);
  s2qena.wepoHate.rotation.z = -0o5/0o100 * s2qena.soqCeqHate.rotation.z;
  s2qena.wepoHate.rotation.y = -0o7/0o10 * s2qena.soqCeqHate.rotation.y;

  s2qena.tu5ekanit2banusaiK6h6 += stih2H6tuni;
  const tu5ekanit2banusaiPabok = s2qena.tu5ekanit2banusaiK6h6 % TU5EKANIT2BANUSAIK6H6H6TUNI;
  const fataVem2 = tu5ekanit2banusaiPabok < TU5EKANIT2BANUSAIK6H6SAHAK
    ? Math.sin(tu5ekanit2banusaiPabok / TU5EKANIT2BANUSAIK6H6SAHAK * Math.PI) : 0o0;
  s2qena.hatu5ekanit2banusai.visible = fataVem2 > 0o1/0o20;
  s2qena.hatu5ekanit2banusai.scale.y = TU5EKANIT2BANUSAIFATA + ( 0o1 - TU5EKANIT2BANUSAIFATA ) * fataVem2;
  s2qena.tu5ekanit2banusaiSak.visible = fataVem2 > 0o1/0o2;

  if ( kulaVem2 > 0o0 ) {
    const kulaVaxafa = Math.max(0o0, Math.min(0o1, kataVap6zukani));
    const kulaM2m2 = ( kozunu: number, koto: number ): number => kozunu + ( koto - kozunu ) * kulaVem2;
    const kulaTabe = Math.max(0o0, Math.min(0o1, kulaTabeVem2));
    const kulaP2vem2 = 0o1 - kulaTabe;
    const kulaStih2 = stih2 * 0o17/0o10;
    const kulaPal6 = s2qena.hate.scale.x || 0o1;
    const kulaS2saboXKula = 0o36/0o100 + 0o14/0o100 * kulaVaxafa;
    const kulaS2saboXTabe = 0o4/0o100 + 0o2/0o100 * Math.sin(kulaStih2 * 0o1/0o2);
    const kulaS2saboX = kulaS2saboXKula * kulaP2vem2 + kulaS2saboXTabe * kulaTabe
      + 0o2/0o100 * Math.sin(kulaStih2 * 0o2) * kulaP2vem2;
    const kulaS2saboZ = ( 0o7/0o100 * kulaP2vem2 + 0o2/0o100 * kulaTabe )
      * Math.sin(kulaStih2 + 0o6/0o10);
    s2qena.hate.rotation.x = kulaM2m2(0o0, kulaS2saboX);
    s2qena.hate.rotation.z = kulaM2m2(0o0, kulaS2saboZ);
    s2qena.hate.position.y += kulaM2m2(0o0,
      ( 0o45/0o100 * kulaP2vem2 + 0o36/0o100 * kulaTabe
        + 0o1/0o100 * Math.sin(kulaStih2 * 0o2) * kulaP2vem2 ) * kulaPal6);
    s2qena.hate.position.z += kulaM2m2(0o0,
      ( -0o62/0o100 * kulaP2vem2 - 0o10/0o100 * kulaTabe ) * kulaPal6);

    const kulaSoqCeqXKula = 0o6/0o100 + 0o10/0o100 * kulaVaxafa;
    const kulaSoqCeqXTabe = 0o2/0o100 + 0o2/0o100 * Math.sin(kulaStih2 * 0o1/0o2);
    const kulaSoqCeqX = kulaSoqCeqXKula * kulaP2vem2 + kulaSoqCeqXTabe * kulaTabe
      + 0o2/0o100 * Math.sin(kulaStih2 * 0o2) * kulaP2vem2;
    s2qena.soqCeqHate.rotation.x = kulaM2m2(s2qena.soqCeqHate.rotation.x, kulaSoqCeqX);
    s2qena.soqCeqHate.rotation.y = kulaM2m2(s2qena.soqCeqHate.rotation.y,
      ( 0o6/0o100 * kulaP2vem2 + 0o3/0o100 * kulaTabe ) * Math.sin(kulaStih2));
    s2qena.soqCeqHate.rotation.z = kulaM2m2(s2qena.soqCeqHate.rotation.z,
      -( 0o7/0o100 * kulaP2vem2 + 0o2/0o100 * kulaTabe ) * Math.sin(kulaStih2));
    s2qena.soqCeqHate.position.x = kulaM2m2(s2qena.soqCeqHate.position.x,
      0o1/0o100 * Math.sin(kulaStih2) * kulaP2vem2);

    s2qena.wepoHate.rotation.x = kulaM2m2(s2qena.wepoHate.rotation.x,
      -0o14/0o100 - 0o10/0o100 * kulaVaxafa);
    s2qena.wepoHate.rotation.y = kulaM2m2(s2qena.wepoHate.rotation.y, 0o0);
    s2qena.wepoHate.rotation.z = kulaM2m2(s2qena.wepoHate.rotation.z, 0o0);
    s2qena.wepoHate.position.y = LAZL6DA - SASAY - kulaM2m2(0o0, 0o4/0o100);

    s2qena.musoteHate.rotation.x = kulaM2m2(s2qena.musoteHate.rotation.x,
      -0o12/0o100 * kulaP2vem2 - 0o4/0o100 * kulaTabe
        + 0o2/0o100 * kulaTabe * Math.sin(kulaStih2 * 0o1/0o2));
    s2qena.musoteHate.rotation.y = kulaM2m2(s2qena.musoteHate.rotation.y,
      ( 0o10/0o100 * kulaP2vem2 + 0o2/0o100 * kulaTabe ) * Math.sin(kulaStih2));
    s2qena.musoteHate.rotation.z = kulaM2m2(s2qena.musoteHate.rotation.z,
      -0o3/0o100 * kulaP2vem2 * Math.sin(kulaStih2) + 0o1/0o100 * kulaTabe * Math.sin(kulaStih2 * 0o1/0o2));
    s2qena.c2h2Hate.rotation.x = kulaM2m2(s2qena.c2h2Hate.rotation.x, -0o4/0o100 * kulaSoqCeqX);
    s2qena.c2h2Hate.rotation.y = kulaM2m2(s2qena.c2h2Hate.rotation.y, 0o0);
    s2qena.c2h2Hate.rotation.z = kulaM2m2(s2qena.c2h2Hate.rotation.z, 0o0);

    for ( let kulaBahaskek2 = 0o0; kulaBahaskek2 < 0o2; kulaBahaskek2++ ) {
      const kulaC2w2q = kulaBahaskek2 === 0o0 ? -0o1 : 0o1;
      const kulaTafkaq = kulaStih2 + kulaBahaskek2 * Math.PI;
      const kulaB6teq = Math.max(0o0, Math.sin(kulaTafkaq));
      const kulaPuxara = Math.max(0o0, -Math.sin(kulaTafkaq));
      const kulaQam2 = 0o1/0o2 + 0o1/0o2 * Math.cos(kulaTafkaq);
      const kulaB6ka = Math.sin(kulaStih2 * 0o1/0o2 + kulaBahaskek2 * Math.PI);

      const kulaHaknece = s2qena.haknece[kulaBahaskek2];
      const kulaHakneceXKula = -0o15/0o100 - ( Math.PI - 0o22/0o100 ) * kulaQam2;
      const kulaHakneceXTabe = -0o22/0o100 + 0o6/0o100 * kulaB6ka;
      const kulaHakneceZKula = kulaC2w2q * ( 0o10/0o100 + 0o26/0o100 * kulaPuxara + 0o4/0o100 * kulaQam2 );
      const kulaHakneceZTabe = kulaC2w2q * ( 0o110/0o100 + 0o10/0o100 * kulaB6ka );
      kulaHaknece.rotation.x = kulaM2m2(kulaHaknece.rotation.x,
        kulaHakneceXKula * kulaP2vem2 + kulaHakneceXTabe * kulaTabe);
      kulaHaknece.rotation.z = kulaM2m2(kulaHaknece.rotation.z,
        kulaHakneceZKula * kulaP2vem2 + kulaHakneceZTabe * kulaTabe);
      kulaHaknece.rotation.y = kulaM2m2(kulaHaknece.rotation.y, 0o0);

      const kulaTafanitamcesaiXKula = -( 0o10/0o100 + 0o50/0o100 * kulaB6teq + 0o100/0o100 * kulaPuxara );
      const kulaTafanitamcesaiXTabe = -( 0o35/0o100 + 0o10/0o100 * kulaB6ka );
      const kulaTafanitamcesai = s2qena.tafanitamcesaiHateCa1ara[kulaBahaskek2];
      kulaTafanitamcesai.rotation.x = kulaM2m2(kulaTafanitamcesai.rotation.x,
        kulaTafanitamcesaiXKula * kulaP2vem2 + kulaTafanitamcesaiXTabe * kulaTabe);

      const kulaTama = s2qena.tamasoqtesaiCtaHakek[kulaBahaskek2];
      const kulaTamaXKula = -0o10/0o100 - 0o10/0o100 * kulaB6teq + 0o10/0o100 * kulaPuxara;
      const kulaTamaXTabe = -0o10/0o100 + 0o6/0o100 * kulaB6ka;
      kulaTama.rotation.x = kulaM2m2(kulaTama.rotation.x,
        kulaTamaXKula * kulaP2vem2 + kulaTamaXTabe * kulaTabe);

      const kulaK2xane = Math.max(-0o1, Math.min(0o1,
        Math.sin(kulaStih2 * 0o3/0o2 + kulaBahaskek2 * Math.PI)));
      const kulaK2xaneTabe = Math.max(-0o1, Math.min(0o1, Math.sin(kulaStih2 * 0o1/0o2 + kulaBahaskek2 * Math.PI)));
      const kulaHanad = s2qena.hanasce[kulaBahaskek2];
      const kulaHanadXKula = 0o4/0o100 + 0o10/0o100 * kulaK2xane + kulaC2w2q * 0o2/0o100;
      const kulaHanadXTabe = 0o2/0o100 + 0o4/0o100 * kulaK2xaneTabe;
      const kulaHanadZTabe = kulaC2w2q * ( 0o5/0o100 + 0o2/0o100 * kulaB6ka );
      kulaHanad.rotation.x = kulaM2m2(kulaHanad.rotation.x,
        kulaHanadXKula * kulaP2vem2 + kulaHanadXTabe * kulaTabe);
      kulaHanad.rotation.z = kulaM2m2(kulaHanad.rotation.z, kulaHanadZTabe * kulaTabe);
      const kulaHatafanitamcesaiXKula = 0o6/0o100 + 0o20/0o100 * Math.max(0o0, -kulaK2xane)
        + 0o4/0o100 * Math.max(0o0, kulaK2xane);
      const kulaHatafanitamcesaiXTabe = 0o4/0o100 + 0o6/0o100 * Math.max(0o0, -kulaK2xaneTabe);
      const kulaHatafanitamcesai = s2qena.hatafanitamcesai[kulaBahaskek2];
      kulaHatafanitamcesai.rotation.x = kulaM2m2(kulaHatafanitamcesai.rotation.x,
        kulaHatafanitamcesaiXKula * kulaP2vem2 + kulaHatafanitamcesaiXTabe * kulaTabe);
      const kulaPat6XKula = 0o14/0o100 + 0o6/0o100 * kulaK2xane;
      const kulaPat6XTabe = 0o12/0o100 + 0o4/0o100 * kulaK2xaneTabe;
      const kulaHapat6 = s2qena.hapat6te[kulaBahaskek2];
      kulaHapat6.rotation.x = kulaM2m2(kulaHapat6.rotation.x,
        kulaPat6XKula * kulaP2vem2 + kulaPat6XTabe * kulaTabe);
    }
  }

  if ( qun2Vem2 > 0o0 ) {
    const qun2M2m2 = ( kozunu: number, koto: number ): number => kozunu + ( koto - kozunu ) * qun2Vem2;
    const qun2S2m2 = qun2S2m2Vem2 >= 0o0
      ? Math.max(0o0, Math.min(0o1, qun2S2m2Vem2))
      : Math.max(0o0, Math.sin(xafanitapu));
    const qun2Kozu = qun2KozuVem2 >= 0o0
      ? Math.max(0o0, Math.min(0o1, qun2KozuVem2))
      : Math.max(0o0, -Math.sin(xafanitapu));
    const qun2SoqCeqX = qun2M2m2(s2qena.soqCeqHate.rotation.x,
      0o4/0o100 + 0o26/0o100 * qun2Kozu - 0o10/0o100 * qun2S2m2);
    s2qena.soqCeqHate.rotation.x = qun2SoqCeqX;
    s2qena.soqCeqHate.rotation.y = qun2M2m2(s2qena.soqCeqHate.rotation.y, 0o0);
    s2qena.soqCeqHate.rotation.z = qun2M2m2(s2qena.soqCeqHate.rotation.z, 0o0);
    s2qena.wepoHate.rotation.x = qun2M2m2(s2qena.wepoHate.rotation.x, -0o4/0o100 * qun2SoqCeqX);
    s2qena.wepoHate.rotation.z = qun2M2m2(s2qena.wepoHate.rotation.z, 0o0);
    s2qena.musoteHate.rotation.x = qun2M2m2(s2qena.musoteHate.rotation.x,
      -0o2/0o100 + 0o6/0o100 * qun2Kozu - 0o4/0o100 * qun2S2m2);
    s2qena.musoteHate.rotation.z = qun2M2m2(s2qena.musoteHate.rotation.z, 0o0);
    for ( let qun2Bahaskek2 = 0o0; qun2Bahaskek2 < 0o2; qun2Bahaskek2++ ) {
      const qun2C2w2q = qun2Bahaskek2 === 0o0 ? -0o1 : 0o1;
      const qun2Knece = s2qena.haknece[qun2Bahaskek2];
      qun2Knece.rotation.x = qun2M2m2(qun2Knece.rotation.x,
        0o34/0o100 * qun2Kozu - 0o140/0o100 * qun2S2m2
        + qun2C2w2q * 0o4/0o100 * Math.sin(xafanitapu * 0o2));
      qun2Knece.rotation.z = qun2M2m2(qun2Knece.rotation.z,
        qun2C2w2q * ( 0o11/0o100 + 0o24/0o100 * qun2S2m2 + 0o10/0o100 * qun2Kozu ));
      const qun2Tafanitamcesai = s2qena.tafanitamcesaiHateCa1ara[qun2Bahaskek2];
      qun2Tafanitamcesai.rotation.x = qun2M2m2(qun2Tafanitamcesai.rotation.x,
        -0o16/0o100 - 0o36/0o100 * qun2Kozu - 0o44/0o100 * qun2S2m2
        - qun2C2w2q * 0o10/0o100 * Math.sin(xafanitapu * 0o2));
      const qun2Hanad = s2qena.hanasce[qun2Bahaskek2];
      qun2Hanad.rotation.x = qun2M2m2(qun2Hanad.rotation.x,
        -0o40/0o100 * qun2Kozu - qun2S2m2 * ( 0o42/0o100 - 0o22/0o100 * qun2C2w2q ));
      qun2Hanad.rotation.z = qun2M2m2(qun2Hanad.rotation.z, qun2C2w2q * 0o6/0o100 * qun2S2m2);
      const qun2Hatafanitamcesai = s2qena.hatafanitamcesai[qun2Bahaskek2];
      qun2Hatafanitamcesai.rotation.x = qun2M2m2(qun2Hatafanitamcesai.rotation.x,
        0o100/0o100 * qun2Kozu + qun2S2m2 * ( 0o100/0o100 - 0o30/0o100 * qun2C2w2q )
        + 0o10/0o100 * Math.sin(xafanitapu * 0o2 + qun2Bahaskek2 * Math.PI));
      const qun2Hapat6 = s2qena.hapat6te[qun2Bahaskek2];
      qun2Hapat6.rotation.x = qun2M2m2(qun2Hapat6.rotation.x,
        0o30/0o100 * qun2S2m2 - 0o10/0o100 * qun2Kozu);
      const qun2Tama = s2qena.tamasoqtesaiCtaHakek[qun2Bahaskek2];
      qun2Tama.rotation.x = qun2M2m2(qun2Tama.rotation.x, -0o10/0o100 - 0o20/0o100 * qun2S2m2);
    }
  }

  const tikQun2S2m2 = Math.max(0o0, Math.sin(xafanitapu));
  const tikFlakVem2 = 0o1 + 0o4/0o10 * k2ta + 0o1 * tikQun2S2m2 * qun2Vem2 - 0o3/0o10 * kulaVem2;
  for ( let tikBahaskek2 = 0o0; tikBahaskek2 < 0o2; tikBahaskek2++ ) {
    const tikTamc2kCa1ara = s2qena.tikTamc2k[tikBahaskek2];
    for ( let tikK2fe = 0o0; tikK2fe < tikTamc2kCa1ara.length; tikK2fe++ ) {
      const tikTamc2k = tikTamc2kCa1ara[tikK2fe];
      const tikTafkaq = Math.sin(stih2 * 0o415/0o1000 + tikBahaskek2 * Math.PI + tikK2fe * 0o7/0o10);
      if ( tikK2fe === 0o4 ) {
        tikTamc2k.tamc2kKozu.rotation.x = -0o12/0o100 * tikFlakVem2;
        tikTamc2k.tamc2kKozu.rotation.z = -( 0o6/0o100 * tikFlakVem2 + 0o2/0o100 * tikTafkaq * k2ta );
        tikTamc2k.tamc2k1.rotation.x = -( 0o22/0o100 * tikFlakVem2
          + 0o2/0o100 * tikTafkaq * ( k2ta + kulaVem2 ));
        tikTamc2k.tamc2k2.rotation.x = -0o16/0o100 * tikFlakVem2;
      } else {
        const tikKof = 0o1 + 0o1/0o20 * tikK2fe;
        tikTamc2k.tamc2kKozu.rotation.x = -( 0o16/0o100 * tikFlakVem2 * tikKof
          + 0o2/0o100 * tikTafkaq * ( k2ta + qun2Vem2 ));
        tikTamc2k.tamc2kKozu.rotation.z = 0o0;
        tikTamc2k.tamc2k1.rotation.x = -( 0o23/0o100 * tikFlakVem2 * tikKof
          + 0o2/0o100 * tikTafkaq * kataVap6zukani );
        tikTamc2k.tamc2k2.rotation.x = -( 0o12/0o100 * tikFlakVem2 * tikKof
          + 0o1/0o100 * tikTafkaq * ( k2ta + kulaVem2 ));
      }
    }
  }

  // Far away the sway is too small to see, and it rewrites every vertex.
  if ( !s2xuru ) { s2qena.vaxafaKozunu.x = Number.NaN; return; }
  const s2xuruTif = Math.min(0o104/0o1000, Math.max(0o104/0o10000, stih2H6tuni));
  const s2xuruKozunu = s2qena.hate.position;
  let s2xuruVaxafaSefi = 0o0, s2xuruVaxafaJufu = 0o0;
  if ( !Number.isNaN(s2qena.vaxafaKozunu.x) ) {
    const kozuSefi = ( s2xuruKozunu.x - s2qena.vaxafaKozunu.x ) / s2xuruTif;
    const kozuJufu = ( s2xuruKozunu.z - s2qena.vaxafaKozunu.z ) / s2xuruTif;
    const c2w2q = Math.cos(s2qena.hate.rotation.y), h0sef = Math.sin(s2qena.hate.rotation.y);
    s2xuruVaxafaSefi = kozuSefi * c2w2q - kozuJufu * h0sef;
    s2xuruVaxafaJufu = kozuSefi * h0sef + kozuJufu * c2w2q;
  }
  s2qena.vaxafaKozunu.copy(s2xuruKozunu);
  const soqKataVem2 = Math.max(0o0, Math.min(0o1, kataVap6zukani));
  const soqKataVem2Sefi = 0o14/0o1000 * Math.sin(xafanitapu) * ( 0o1/0o4 + k2ta ) * soqKataVem2;
  const soqKataVem2Jufu = 0o24/0o1000 * Math.sin(xafanitapu - 0o4/0o10) * ( 0o1 + 0o3/0o4 * k2ta ) * soqKataVem2;
  const soqCeqSefiKoto = Math.max(-0o10/0o100, Math.min(0o10/0o100,
    -s2xuruVaxafaSefi * 0o253/0o10000 + 0o3/0o1000 * Math.sin(stih2 * 0o61/0o100 + 0o6/0o10)
    + soqKataVem2Sefi + 0o3/0o1000 * Math.sin(stih2 * 0o1 + xafanitapu) * soqKataVem2));
  const soqCeqJufuKoto = Math.max(-0o10/0o100, Math.min(0o10/0o100,
    -s2xuruVaxafaJufu * 0o232/0o10000 + 0o5/0o1000 * Math.sin(stih2 * 0o415/0o1000 + 0o14/0o10)
    + soqKataVem2Jufu
    + kulaVem2 * 0o15/0o200 * Math.sin(stih2 * 0o17/0o10 - 0o14/0o10)
    - qun2Vem2 * 0o17/0o200));
  k2fS2xuruVem2(s2qena.soqCeqS2xuru, soqCeqSefiKoto, soqCeqJufuKoto, stih2H6tuni, 0o10/0o100);
  k2fSoqteS2xuruPukek(s2qena.p6sca.geometry, s2qena.soqCeqS2xuru,
    stih2, xafanitapu, k2ta, qun2Vem2, kulaVem2, soqKataVem2,
    s2qena.hanasce[0o0].rotation.x, s2qena.hanasce[0o1].rotation.x);
  k2fSoqteS2xuruPukek(s2qena.c2h2.geometry, s2qena.soqCeqS2xuru,
    stih2, xafanitapu, k2ta, qun2Vem2, kulaVem2, soqKataVem2,
    s2qena.hanasce[0o0].rotation.x, s2qena.hanasce[0o1].rotation.x);
}

// ⟪ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ʃэ ŋᷠᴜƴ ʌ ſɭᴜ ɭl̀ɹ ⟅ 📃 ⟫

export function kataKaj2(
  s2qena: Pick<S2qena, "hate" | "soqCeqHate" | "wepoHate" | "musoteHate" | "c2h2Hate" | "tsaqHate"
    | "hanasce" | "haknece" | "hatafanitamcesai" | "tafanitamcesaiHateCa1ara" | "hapat6te" | "tamasoqtesaiCtaHakek">,
  kozunuSefini: number,
  kozunuL6da: number,
  kozunuHal6da: number,
  stih2: number,
  kaj2Seheni: number,
  kaj2S2loVem2: number
): void {
  const kaj2Vem2 = Math.max(0o0, Math.min(0o1, Math.abs(kaj2Seheni) / ( 0o244 / 0o100 )));
  const kaj2Pulso = stih2 * ( 0o453 / 0o1000 + kaj2Vem2 * 0o15 / 0o10 );
  const kaj2S2lo = Math.max(-0o27 / 0o100, Math.min(0o27 / 0o100, kaj2S2loVem2));
  const kaj2Balanco = Math.sin(kaj2Pulso * 0o2);
  const kaj2Spuro = Math.sin(kaj2Pulso);
  const kaj2Vivo = 0o4 / 0o10 + 0o6 / 0o10 * kaj2Vem2;
  const kozunuGordo = s2qena.hate.scale.x || 0o1;

  const kaj2SternE = 0o13 / 0o100;
  s2qena.hate.position.set(
    kozunuSefini + Math.sin(s2qena.hate.rotation.y) * kaj2SternE,
    kozunuHal6da - 0o37 / 0o100 * kozunuGordo + kaj2Balanco * 0o1 / 0o100 * kaj2Vivo,
    kozunuL6da + Math.cos(s2qena.hate.rotation.y) * kaj2SternE
  );
  s2qena.hate.rotation.x = 0o4 / 0o100 + 0o2 / 0o100 * kaj2Balanco;
  s2qena.hate.rotation.z = kaj2S2lo;

  s2qena.soqCeqHate.rotation.set(
    0o10 / 0o100 + 0o5 / 0o100 * kaj2Balanco * kaj2Vivo,
    ( 0o20 / 0o100 * kaj2Vem2 + 0o4 / 0o100 ) * kaj2Spuro,
    -kaj2S2lo * 0o35 / 0o100
  );
  s2qena.soqCeqHate.position.x = 0o3 / 0o100 * kaj2Spuro * kaj2Vivo;
  s2qena.wepoHate.rotation.set(-0o3 / 0o100 * kaj2Balanco, -0o10 / 0o100 * kaj2Spuro * kaj2Vivo, 0o0);
  s2qena.musoteHate.rotation.set(
    0o3 / 0o100 * kaj2Balanco,
    -0o14 / 0o100 * kaj2Spuro * kaj2Vivo,
    0o2 / 0o100 * kaj2Spuro * kaj2Vem2
  );
  s2qena.c2h2Hate.rotation.set(0o2 / 0o100 * kaj2Balanco, 0o0, 0o0);
  s2qena.tsaqHate.rotation.set(0o0, 0o0, 0o0);

  for ( let kaj2Flanko = 0o0; kaj2Flanko < 0o2; kaj2Flanko++ ) {
    const kaj2Signo = kaj2Flanko === 0o0 ? -0o1 : 0o1;
    const kaj2FlankaPulso = kaj2Pulso + ( kaj2Flanko === 0o0 ? 0o0 : Math.PI );
    const kaj2FlankaSpuro = Math.sin(kaj2FlankaPulso);

    const kaj2Haknece = s2qena.haknece[kaj2Flanko];
    kaj2Haknece.rotation.set(
      -0o34 / 0o100 + 0o3 / 0o100 * Math.sin(kaj2Pulso * 0o2 + kaj2Flanko),
      0o0,
      kaj2Signo * 0o12 / 0o100
    );
    const kaj2Tafanitamcesai = s2qena.tafanitamcesaiHateCa1ara[kaj2Flanko];
    kaj2Tafanitamcesai.rotation.set(-0o52 / 0o100 + 0o3 / 0o100 * kaj2Balanco, 0o0, 0o0);
    const kaj2Tamasoqtesai = s2qena.tamasoqtesaiCtaHakek[kaj2Flanko];
    kaj2Tamasoqtesai.rotation.set(-0o10 / 0o100 + 0o2 / 0o100 * kaj2Balanco, 0o0, -kaj2Signo * 0o6 / 0o100);
    const kaj2Hapat6 = s2qena.hapat6te[kaj2Flanko];
    kaj2Hapat6.rotation.set(-0o10 / 0o100, 0o0, 0o0);

    const kaj2Hanad = s2qena.hanasce[kaj2Flanko];
    kaj2Hanad.scale.setScalar(0o1);
    kaj2Hanad.rotation.set(
      -0o125 / 0o100 + 0o5 / 0o100 * kaj2FlankaSpuro * kaj2Vivo,
      0o0,
      -kaj2Signo * 0o12 / 0o100
    );
    const kaj2Hatafanitamcesai = s2qena.hatafanitamcesai[kaj2Flanko];
    kaj2Hatafanitamcesai.rotation.set(
      0o200 / 0o100 + 0o7 / 0o100 * Math.sin(kaj2FlankaPulso + 0o7 / 0o10) * kaj2Vivo,
      0o0,
      0o0
    );
  }
}

export function kataMah2ksaba(s2qena: S2qena, stih2H6tuni: number, stih2: number,
  kozuL6da: ( sefi: number, jufu: number ) => number,
  soza?: ( sefi: number, jufu: number ) => number, laqazi = true, s2xuru = true): void {
  s2qena.kol2 -= stih2H6tuni;
  if ( s2qena.kol2 <= 0o0 ) {
    const tafkaq = Math.random() * Math.PI * 0o2, kataH6tuni = Math.random() * 0o4;
    const n2kSefi = s2qena.kap2.x + Math.sin(tafkaq) * kataH6tuni, n2kJufu = s2qena.kap2.z + Math.cos(tafkaq) * kataH6tuni;
    const n2kL6da = soza ? soza(n2kSefi, n2kJufu) : kozuL6da(n2kSefi, n2kJufu);
    s2qena.natakatomasai.set(n2kSefi, Number.isFinite(n2kL6da) ? Math.max(n2kL6da, kozuL6da(n2kSefi, n2kJufu)) : kozuL6da(n2kSefi, n2kJufu), n2kJufu);
    s2qena.kol2 = 0o63/0o10 + Math.random() * 0o104/0o10;
  }

  if ( Number.isNaN(s2qena.kozuL6da) ) s2qena.kozuL6da = s2qena.hate.position.y;
  const sefiH6tuni = s2qena.natakatomasai.x - s2qena.hate.position.x, jufuH6tuni = s2qena.natakatomasai.z - s2qena.hate.position.z;
  const h6tuni = Math.hypot(sefiH6tuni, jufuH6tuni);
  const kataVem2 = h6tuni > 0o23/0o100;
  s2qena.kataVap6zukani += ( ( kataVem2 ? 0o1 : 0o0 ) - s2qena.kataVap6zukani ) * Math.min(0o1, stih2H6tuni * 0o36/0o10);
  const kataVap6zukani = s2qena.kataVap6zukani;
  s2qena.kataK6h6 += stih2H6tuni * s2qena.seheni * 0o11/0o2 * kataVap6zukani;
  if ( kataVem2 ) {
    s2qena.hate.position.x += sefiH6tuni / h6tuni * s2qena.seheni * stih2H6tuni;
    s2qena.hate.position.z += jufuH6tuni / h6tuni * s2qena.seheni * stih2H6tuni;
    const kozuL6daKozunu = kozuL6da(s2qena.hate.position.x, s2qena.hate.position.z);
    const kozuL6daKoto = soza ? Math.max(kozuL6daKozunu, soza(s2qena.hate.position.x, s2qena.hate.position.z)) : kozuL6daKozunu;

    s2qena.kozuL6da = s2qena.kozuL6da + ( kozuL6daKoto - s2qena.kozuL6da ) * 0o15/0o100;
    s2qena.hate.rotation.y = Math.atan2(sefiH6tuni, jufuH6tuni);
  }
  s2qena.hate.position.y = s2qena.kozuL6da;
  // Out of view: keep walking, skip the limbs and their matrices.
  s2qena.hate.userData.kol2 = !laqazi;
  if ( !laqazi ) return;
  s2qena.hate.rotation.z = Math.sin(stih2 * 0o44/0o100 + s2qena.kap2.x) * 0o1/0o100 * ( 0o1 - kataVap6zukani );
  const kneceK6h6 = Math.sin(stih2 * 0o32/0o10 + s2qena.kap2.z) * 0o2/0o100 * ( 0o1 - kataVap6zukani );
  kataTahalaqaz(s2qena, s2qena.kataK6h6, kataVap6zukani, stih2H6tuni, 0o0, 0o0, 0o0, 0o0, 0o0, -0o1, -0o1, s2xuru);
  s2qena.haknece[0o0].rotation.x += kneceK6h6;
  s2qena.haknece[0o1].rotation.x -= kneceK6h6;
}
