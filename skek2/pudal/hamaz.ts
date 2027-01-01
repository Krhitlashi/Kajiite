// ≺⧼ ŋᷠᴜƴ ʌ ֭ſɭᴜ ŋᷠᴜƴ 🧍 ⧽≻
import * as THREE from "three";
import { SOZAH2, HATAL2TEWEH2 } from "../hasoqte/hasoqte.js";
import type { Soqte, TsaqHaxe } from "../hasoqte/hasoqte.js";

export type { Soqte };
import { s2qenaKefoHakek } from "./hamaz/s2qena-kefo.js";
import { N2K1AQL6DA, n2k1aqPukek, n2k1aqWeh2, n2k1aqWeh2Saxe, n2k1aqWeh23akak, tsaqSakCa3aq, tsaqSohokPukek, tsaqWeh2Pukek, vefalHatsaqSak, tsaqSakSakP2sa, vefalTsaqCeq } from "./hamaz/1aq.js";
import type { TsaqSak } from "./hamaz/1aqsak.js";
import { HAM2FHUNAQ, kf2M2fCeq } from "./hamaz/m2f.js";
import type { M2fHunaq } from "./hamaz/m2f.js";
import { kf2TamasoqtesaiCeq } from "./hamaz/has2cel2.js";
import { hanw6qaPukek, kf2CeqPukek, m2fF2fPukek, pat6Hapukek, hatal2tePukek, tlep2Pukek, soqteHapukek } from "./hamaz/pukek.js";
import { SOQL6DANE3UNAKANI, LAZL6DA } from "./hamaz/havecax2l.js";
import { T2BANUSUKF2QO, t2banuPukek } from "./hamaz/t2banu.js";
import { SOQHUNAQSAK, kf2SoqHunaq, kf2SoqHunaqCeq, kf2WopoHunaqCeq } from "./hamaz/soqhunaq.js";
import type { SoqHunaq, SoqHunaqVem2 } from "./hamaz/soqhunaq.js";
import { TAMAL6DA, TAMAPAL6, vefalTamc2kN2k } from "./hamaz/tama.js";
import { kf2SoqteCeq } from "./hamaz/soqte-s2xuru.js";
import type { S2xuruVem2 } from "./hamaz/soqte-s2xuru.js";
import { kataTahalaqaz, kf2TahalaqazS2k61o, vefalNascePal6, xafanitapuH6kuni } from "./hamaz/tahalaqaz.js";
import { TAHALAQAZHUNAQSAK } from "./hamaz/tahalaqaz-hunaq.js";
import type { TahalaqazHunaq } from "./hamaz/tahalaqaz-hunaq.js";
import type { TahalaqazS2k61o } from "./hamaz/tahalaqaz.js";

export { kataTahalaqaz, kataKaj2, kataH6kuni, saxeGeq, vefalNascePal6, xafanitapuH6kuni, VEJAQOH6KUNI, VEJAQOJUFU, VEJAQOPUKAZL6DA, vejaqoPukazH6kuni } from "./hamaz/tahalaqaz.js";
export type { TahalaqazHaku1o } from "./hamaz/tahalaqaz.js";

const N2K1AQVEK2FE = 0o20;

export interface TikTamc2k {
  tamc2kKozu: THREE.Object3D;
  tamc2k1: THREE.Object3D;
  tamc2k2: THREE.Object3D;
}

export interface S2qena {
  hate: THREE.Group;
  catsaraSoqte: ( soqteHaxe: Soqte ) => void;
  catsaraTsaqHaxe: ( haxe: TsaqHaxe, hasak?: readonly TsaqSak[] | null ) => void;
  catsaraCeqWeh2: ( weh2: number ) => void;
  catsara1aqWeh2: ( weh2: number ) => void;
  catsaraM2f: ( hunaq: M2fHunaq | null, weh2?: number, tezSakWeh2?: number ) => void;
  catsara2banu: ( weh2: number | readonly [ number, number ], sefiK2fe?: number ) => void;
  catsaraSoqHunaq: ( hunaq: SoqHunaqVem2 | null ) => void;
  kap2: THREE.Vector3;
  natakatomasai: THREE.Vector3;
  kol2: number;
  seheni: number;

  l6da: number;
  kataK6h6: number;
  kataVap6zukani: number;

  kozuL6da: number;

  tu5ekanit2banusaiK6h6: number;
  hatu5ekanit2banusai: THREE.Mesh;
  tu5ekanit2banusaiSak: THREE.Mesh;

  soqCeqHate: THREE.Object3D;
  musoteHate: THREE.Object3D;
  wopoHate: THREE.Object3D;
  tsaqHate: THREE.Object3D;
  hanasce: [ THREE.Object3D, THREE.Object3D ];
  hatafanitamcesai: [ THREE.Object3D, THREE.Object3D ];
  hapat6te: [ THREE.Object3D, THREE.Object3D ];
  hatikpat6: [ THREE.Object3D, THREE.Object3D ];
  haknece: [ THREE.Object3D, THREE.Object3D ];
  tafanitamcesaiHateOxemani: [ THREE.Object3D, THREE.Object3D ];
  hazaz: [ THREE.Object3D, THREE.Object3D ];
  hatamaHate: [ THREE.Object3D, THREE.Object3D ];
  tikTamc2k: TikTamc2k[][];
  han2k: THREE.Skeleton;
  soqHunaq: SoqHunaq;

  wopo: THREE.Mesh;
  tez: THREE.Mesh;
  w6qa: THREE.Mesh;
  w6qaVesefi: number;
  m2f: THREE.Mesh;
  tezSak: THREE.Mesh;
  soqCeq: THREE.SkinnedMesh;
  c2h2: THREE.SkinnedMesh;
  p6sca: THREE.SkinnedMesh;
  soqCeqS2xuru: S2xuruVem2;
  tahalaqazS2k61o: TahalaqazS2k61o;
  tahalaqazHunaq: TahalaqazHunaq;
  kfez: THREE.Object3D | null;

  soqHakek: THREE.Object3D[];
  hasoqte: THREE.Object3D[];
}

// ⟪ ֭ſɭᴜ }ʃɹƽ ʌ ŋᷠᴜƴ 🦴 ⟫

type Han2kHate = Pick<S2qena, "soqCeqHate" | "musoteHate" | "wopoHate" | "hanasce" | "hatafanitamcesai" | "hapat6te"
  | "hatikpat6" | "haknece" | "tafanitamcesaiHateOxemani" | "hazaz" | "hatamaHate" | "tikTamc2k" | "han2k">;

let han2kNeberek: THREE.Matrix4[] | null = null;

function kf2Han2k( hate: THREE.Group, hunaq: SoqHunaq ): Han2kHate {
  const { havecax2l: soq, tamaPal6 } = hunaq;
  const kf2Hate = ( kozunu: THREE.Object3D, sefi: number, l6da: number, jufu = 0o0 ): THREE.Group => {
    const n2k = new THREE.Group();
    n2k.position.set(sefi, l6da, jufu);
    n2k.rotation.order = "YXZ";
    kozunu.add(n2k);
    return n2k;
  };
  const kf2Hapu = ( kf2: ( c2w2q: number, kek: number ) => THREE.Group ): [ THREE.Group, THREE.Group ] => [ kf2(-0o1, 0o0), kf2(0o1, 0o1) ];
  const soqCeqHate = kf2Hate(hate, 0o0, soq.sasay);
  const musoteHate = kf2Hate(soqCeqHate, 0o0, soq.z23ul6da - soq.sasay);
  const wopoHate = kf2Hate(musoteHate, 0o0, soq.lazl6da - soq.z23ul6da);
  const haknece = kf2Hapu(c2w2q => kf2Hate(musoteHate, c2w2q * soq.knecesefi, soq.knecel6da - soq.z23ul6da));
  const tafanitamcesaiHateOxemani = kf2Hapu(( s2tona, kek ) => kf2Hate(haknece[kek], 0o0, soq.tafknecel6da));
  const hazaz = kf2Hapu(( s2tona, kek ) => kf2Hate(tafanitamcesaiHateOxemani[kek], 0o0, soq.zazl6da));
  const hanasce = kf2Hapu(c2w2q => kf2Hate(soqCeqHate, c2w2q * soq.nascesefi, 0o0));
  const hatafanitamcesai = kf2Hapu(( s2tona, kek ) => kf2Hate(hanasce[kek], 0o0, soq.tafnascel6da));
  const hapat6te = kf2Hapu(( s2tona, kek ) => kf2Hate(hatafanitamcesai[kek], 0o0, soq.kuko1ul6da));
  const hatikpat6 = kf2Hapu(( s2tona, kek ) => kf2Hate(hapat6te[kek], 0o0, soq.tikpat6l6da, soq.tikpat6jufu));

  // ⟨ ɭʃᴜ ŋᷠᴜ ʌ ֭ſɭᴜ ɭʃꞇƽ 📃 ⟩
  const hatamaHate = kf2Hapu(( c2w2q, kek ) => {
    const tamaHate = kf2Hate(hazaz[kek], 0o0, TAMAL6DA * tamaPal6), pal6 = TAMAPAL6 * tamaPal6;
    tamaHate.rotation.y = -c2w2q * Math.PI / 0o2;
    tamaHate.scale.set(c2w2q * pal6, pal6, pal6);
    return tamaHate;
  });
  const tikTamc2k = hatamaHate.map(tamaHate => vefalTamc2kN2k(hunaq).map(( [ kozunu, sost2, koto ] ): TikTamc2k => {
    const tamc2kKozu = kf2Hate(tamaHate, ...kozunu);
    const tamc2k1 = kf2Hate(tamc2kKozu, sost2[0o0] - kozunu[0o0], sost2[0o1] - kozunu[0o1], sost2[0o2] - kozunu[0o2]);
    const tamc2k2 = kf2Hate(tamc2k1, koto[0o0] - sost2[0o0], koto[0o1] - sost2[0o1], koto[0o2] - sost2[0o2]);
    return { tamc2kKozu, tamc2k1, tamc2k2 };
  }));
  const han2kOxemani: THREE.Object3D[] = [ hate, soqCeqHate, musoteHate, wopoHate, ...haknece, ...tafanitamcesaiHateOxemani, ...hazaz,
    ...hanasce, ...hatafanitamcesai, ...hapat6te, ...hatikpat6, ...tikTamc2k.flat().flatMap(tik => [ tik.tamc2kKozu, tik.tamc2k1, tik.tamc2k2 ]) ];
  let neberek = hunaq.ca3aq === "" ? han2kNeberek : null;
  if ( !neberek ) {
    hate.updateMatrixWorld(true);
    const hateNeberek = hate.matrixWorld.clone().invert();
    neberek = han2kOxemani.map(n2k => hateNeberek.clone().multiply(n2k.matrixWorld).invert());
    if ( hunaq.ca3aq === "" ) han2kNeberek = neberek;
  }
  wopoHate.scale.set(0o65/0o100, 0o72/0o100, 0o67/0o100).multiplyScalar(hunaq.wopoPal6);
  return { soqCeqHate, musoteHate, wopoHate, haknece, tafanitamcesaiHateOxemani, hazaz, hanasce, hatafanitamcesai, hapat6te, hatikpat6,
    hatamaHate, tikTamc2k, han2k: new THREE.Skeleton(han2kOxemani as THREE.Bone[], neberek) };
}

// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function vefalT2banuL6da( { hate, soqHunaq }: Pick<S2qena, "hate" | "soqHunaq"> ): number {
  return ( soqHunaq.havecax2l.lazl6da + 0o15 * soqHunaq.wopoPal6 ) * hate.scale.x;
}

export function vepaqS2qena(soqteHaxe: Soqte, tsaqCatlaq = "c2na1aq",
  l6da?: number): S2qena {
  const s2qenaHate = new THREE.Group();
  s2qenaHate.rotation.order = "YXZ";
  const han2kHate = kf2Han2k(s2qenaHate, SOQHUNAQSAK);
  const { wopoHate, han2k } = han2kHate;

  const l6daVap6zukani = l6da ?? ( 0o1 + ( Math.random() * 0o2 - 0o1 ) * SOQL6DANE3UNAKANI );
  s2qenaHate.scale.setScalar(l6daVap6zukani);
  const s2qenaHavecax2lani = s2qenaKefoHakek();
  const ceqPukek = kf2CeqPukek();

  const kf2Soqte = ( ceq: THREE.BufferGeometry, pukek: THREE.Material ): THREE.SkinnedMesh => {
    const soqte = new THREE.SkinnedMesh(ceq, pukek);
    soqte.bind(han2k, new THREE.Matrix4());
    // j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ŋᷠᴜƴ ⟅
    soqte.boundingSphere = new THREE.Sphere(new THREE.Vector3(0o0, 0o100, 0o0), 0o160);
    s2qenaHate.add(soqte);
    return soqte;
  };

  const soqCeq = kf2Soqte(s2qenaHavecax2lani.soq, ceqPukek);
  soqCeq.visible = false;
  const laz = kf2Soqte(s2qenaHavecax2lani.laz, ceqPukek);
  const wopo = new THREE.Mesh(s2qenaHavecax2lani.wopo, ceqPukek);
  const tez = new THREE.Mesh(s2qenaHavecax2lani.tez,
    t2banuPukek(T2BANUSUKF2QO[Math.floor(Math.random() * T2BANUSUKF2QO.length)]));

  n2k1aqWeh2.lerpColors(n2k1aqWeh2Saxe, n2k1aqWeh23akak,
    Math.floor(Math.random() * N2K1AQVEK2FE) / ( N2K1AQVEK2FE - 0o1 ));
  const tsaqPukek = n2k1aqPukek(n2k1aqWeh2.getHex());

  const tezSak = new THREE.Mesh(s2qenaHavecax2lani.tezSakOxemani, tsaqPukek);
  const w6qa = new THREE.Mesh(s2qenaHavecax2lani.w6qa, hanw6qaPukek());
  const m2f = new THREE.Mesh(new THREE.BufferGeometry(), [ tsaqPukek, m2fF2fPukek(n2k1aqWeh2.getHex(), 0o0) ]);
  m2f.visible = false;
  const hatu5ekanit2banusai = new THREE.Mesh(s2qenaHavecax2lani.hatu5ekanit2banusai, ceqPukek);
  const tu5ekanit2banusaiSak = new THREE.Mesh(s2qenaHavecax2lani.tu5ekanit2banusaiSak, tsaqPukek);
  for ( const wopoKek of [ wopo, tez, w6qa, tezSak, m2f, hatu5ekanit2banusai, tu5ekanit2banusaiSak ] ) wopoKek.position.y = -LAZL6DA;
  hatu5ekanit2banusai.visible = false;

  // ⟨ j͑ʃɜȝ ɭʃɔ 📃 ⟩
  const { c2h2Pukek, sozaPukek, nascetePukek, tamasoqtesaiPukek, c2h2TamasoqtesaiPukek } = soqteHapukek(soqteHaxe);
  const { pat6Pukek, tokhaxesaiPukek } = pat6Hapukek(soqteHaxe);
  const c2h2 = kf2Soqte(kf2SoqteCeq(s2qenaHavecax2lani.c2h2), c2h2Pukek);
  const p6sca = kf2Soqte(kf2SoqteCeq(s2qenaHavecax2lani.musote), sozaPukek);
  for ( const soza of [ c2h2, p6sca ] ) soza.geometry.userData.kof = true;
  const tamasoqtesai = kf2Soqte(s2qenaHavecax2lani.tamasoqtesai, tamasoqtesaiPukek);
  const c2h2Tamasoqtesai = kf2Soqte(s2qenaHavecax2lani.c2h2Tamasoqtesai, c2h2TamasoqtesaiPukek);
  const nascete = kf2Soqte(s2qenaHavecax2lani.nascete, nascetePukek);
  const pat6 = kf2Soqte(s2qenaHavecax2lani.pat6, pat6Pukek);
  const tokhaxesaiPat6 = kf2Soqte(s2qenaHavecax2lani.tokhaxesaiHakek, tokhaxesaiPukek);

  const tama = kf2Soqte(s2qenaHavecax2lani.tama, ceqPukek);
  const tlep2 = kf2Soqte(s2qenaHavecax2lani.tlep2, tlep2Pukek());

  // ⟨ ſᶘᴜȝ 📃 ⟩
  let hatsaqSak = vefalHatsaqSak(tsaqCatlaq), tsaqWeh2Kozunu = n2k1aqWeh2.getHex(), tsaqCa3aq: string | null = null, tal2teKozunu = 0o0, hatsaqCeq: THREE.BufferGeometry[] = [];
  const tsaq = new THREE.Mesh(new THREE.BufferGeometry(), tsaqPukek), tsaqWeh2 = new THREE.Mesh(new THREE.BufferGeometry(), tsaqWeh2Pukek()), tsaqSohok = new THREE.Mesh(new THREE.BufferGeometry(), tsaqSohokPukek());
  const tsaqHate = new THREE.Group();
  tsaqHate.position.set(0o0, N2K1AQL6DA - LAZL6DA, -0o6);
  for ( const cakamaha of [ tsaq, tsaqWeh2, tsaqSohok ] ) cakamaha.position.set(0o0, -N2K1AQL6DA, 0o6);
  tsaqHate.add(tsaq, tsaqWeh2, tsaqSohok);
  const k2fTsaq = (): void => {
    const ca3aq = tsaqSakCa3aq(hatsaqSak, tsaqWeh2Kozunu, tal2teKozunu);
    if ( ca3aq === tsaqCa3aq ) return;
    tsaqCa3aq = ca3aq;
    const hunaq = s2qena.soqHunaq, haceq = vefalTsaqCeq(hatsaqSak, tsaqWeh2Kozunu, tal2teKozunu), hatsaqSakSak = tsaqSakSakP2sa(hatsaqSak);
    for ( const ceq of hatsaqCeq ) ceq.dispose();
    hatsaqCeq = [];
    for ( const [ cakamaha, kozunuCeq ] of [ [ tsaq, haceq.tsaq ], [ tsaqWeh2, haceq.tsaqWeh2 ], [ tsaqSohok, haceq.tsaqSohok ] ] as const ) {
      cakamaha.visible = kozunuCeq !== null;
      if ( kozunuCeq === null ) continue;
      cakamaha.geometry = kf2WopoHunaqCeq(kozunuCeq, hunaq, true);
      if ( !hatsaqSakSak || cakamaha.geometry !== kozunuCeq ) hatsaqCeq.push(cakamaha.geometry);
      if ( !hatsaqSakSak && cakamaha.geometry !== kozunuCeq ) hatsaqCeq.push(kozunuCeq);
    }
  };
  // ⟨ ŋᷠɹʞ 📃 ⟩
  let m2fHunaq: M2fHunaq | null = null, m2fWeh2: number | null = null, tezSakWeh2: number | null = null;
  const k2fM2f = (): void => {
    m2f.geometry.dispose();
    const kozunuCeq = m2fHunaq ? kf2M2fCeq(m2fHunaq, s2qena.soqHunaq.tez) : null;
    m2f.visible = kozunuCeq !== null;
    m2f.geometry = kozunuCeq ? kf2WopoHunaqCeq(kozunuCeq, s2qena.soqHunaq, true) : new THREE.BufferGeometry();
    m2f.updateMorphTargets();
  };
  const k2fM2fWeh2 = (): void => {
    const weh2 = m2fWeh2 ?? tsaqWeh2Kozunu;
    m2f.material = [ n2k1aqPukek(weh2), m2fF2fPukek(weh2, m2fHunaq?.[HAM2FHUNAQ.length - 0o1] ?? 0o0) ];
    tezSak.material = n2k1aqPukek(tezSakWeh2 ?? tsaqWeh2Kozunu);
  };
  let hunaqHaceq: THREE.BufferGeometry[] = [ c2h2.geometry, p6sca.geometry ];
  wopoHate.add(wopo, tez, w6qa, tezSak, m2f, hatu5ekanit2banusai, tu5ekanit2banusaiSak, tsaqHate);

  // ⟨ ɭʃᴜ j͐ʃɹ ɭʃɔ 📃 ⟩
  const hatal2te = [ s2qenaHavecax2lani.ctamaTal2te, s2qenaHavecax2lani.ptamaTal2te ].map(ceq => new THREE.Mesh(ceq, hatal2tePukek(HATAL2TEWEH2[0o0].weh2Csara)));
  for ( const cakamaha of hatal2te ) cakamaha.position.y = -LAZL6DA;
  wopoHate.add(...hatal2te);

  // ⟨ ɭʃᴜ ŋᷠᴜ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟩
  let tamasoqtesaiHunaq: readonly number[] | null = null, tamasoqtesaiCeq: THREE.BufferGeometry[] = [];
  const k2fTamasoqtesai = (): void => {
    for ( const ceq of tamasoqtesaiCeq ) ceq.dispose();
    const hunaq = s2qena.soqHunaq, kozunuCeq = tamasoqtesaiHunaq ? kf2TamasoqtesaiCeq(tamasoqtesaiHunaq) : s2qenaHavecax2lani.tamasoqtesai;
    tamasoqtesai.geometry = kf2SoqHunaqCeq(kozunuCeq, hunaq);
    tamasoqtesaiCeq = [ kozunuCeq, tamasoqtesai.geometry ].filter(ceq => ceq !== s2qenaHavecax2lani.tamasoqtesai);
  };
  const catsaraSoqteHunaq = ( { sozaHunaq = 0o0, tamasoqtesaiHunaq: hunaq = null, tal2teHunaq = 0o0, tal2teWeh2 = HATAL2TEWEH2[0o0].weh2Csara }: Soqte ): void => {
    const h2 = sozaHunaq === SOZAH2;
    p6sca.visible = tamasoqtesai.visible = !h2;
    c2h2Tamasoqtesai.visible = h2;
    hatal2te.forEach(( cakamaha, kek ) => {
      cakamaha.visible = ( tal2teHunaq >> kek & 0o1 ) === 0o1;
      cakamaha.material = hatal2tePukek(tal2teWeh2);
    });
    tal2teKozunu = tal2teHunaq;
    k2fTsaq();
    if ( ( hunaq?.join() ?? "" ) === ( tamasoqtesaiHunaq?.join() ?? "" ) ) return;
    tamasoqtesaiHunaq = hunaq ? [ ...hunaq ] : null;
    k2fTamasoqtesai();
  };

  const soqHakek: THREE.Mesh[] = [ wopo, tez, w6qa, tezSak, m2f, hatu5ekanit2banusai, tu5ekanit2banusaiSak, soqCeq, laz,
    tama, tlep2, tsaq, tsaqWeh2, tsaqSohok ];
  const sozaHakek = [ p6sca, tamasoqtesai ], c2h2Hakek = [ c2h2, c2h2Tamasoqtesai ];
  const pat6Hakek = [ pat6, tokhaxesaiPat6 ];
  const hasoqte: THREE.Mesh[] = [ ...c2h2Hakek, ...sozaHakek, nascete, ...pat6Hakek, ...hatal2te ];
  for ( const cakamaha of soqHakek ) cakamaha.userData.pudal = "soq";
  for ( const cakamaha of hasoqte ) cakamaha.userData.pudal = "soqte";
  for ( const cakamaha of sozaHakek ) cakamaha.userData.soqteHunaq = "soza";
  for ( const cakamaha of c2h2Hakek ) cakamaha.userData.soqteHunaq = "c2h2";
  for ( const cakamaha of hatal2te ) cakamaha.userData.soqteHunaq = "tal2te";
  nascete.userData.soqteHunaq = "nascete";
  for ( const cakamaha of pat6Hakek ) cakamaha.userData.soqteHunaq = "pat6";
  for ( const cakamaha of [ ...soqHakek, ...hasoqte ] ) cakamaha.castShadow = true;
  for ( const cakamaha of [ laz, soqCeq, c2h2, tama, tlep2, w6qa, hatu5ekanit2banusai, tu5ekanit2banusaiSak ] ) cakamaha.castShadow = false;

  const s2qena: S2qena = {
    ...han2kHate,
    hate: s2qenaHate,
    l6da: l6daVap6zukani,
    kap2: new THREE.Vector3(),
    natakatomasai: new THREE.Vector3(),
    kol2: 0o0, seheni: 0o30,
    kataK6h6: Math.random() * Math.PI * 0o2,
    kataVap6zukani: 0o0,
    kozuL6da: Number.NaN,
    tu5ekanit2banusaiK6h6: -Math.random() * 0o14,
    hatu5ekanit2banusai,
    tu5ekanit2banusaiSak,
    tsaqHate,
    soqHunaq: SOQHUNAQSAK,
    wopo,
    tez,
    w6qa,
    w6qaVesefi: 0o0,
    m2f,
    tezSak,
    soqCeq,
    c2h2,
    p6sca,
    soqCeqS2xuru: { sefi: 0o0, jufu: 0o0, sefiK6h6: 0o0, jufuK6h6: 0o0 },
    tahalaqazS2k61o: kf2TahalaqazS2k61o(),
    tahalaqazHunaq: TAHALAQAZHUNAQSAK,
    kfez: null,
    soqHakek,
    hasoqte,
    catsaraSoqte(vem2: Soqte) {
      const soqteHapukekHakek = soqteHapukek(vem2);
      c2h2.material = soqteHapukekHakek.c2h2Pukek;
      c2h2Tamasoqtesai.material = soqteHapukekHakek.c2h2TamasoqtesaiPukek;
      p6sca.material = soqteHapukekHakek.sozaPukek;
      nascete.material = soqteHapukekHakek.nascetePukek;
      tamasoqtesai.material = soqteHapukekHakek.tamasoqtesaiPukek;
      const pat6HapukekHakek = pat6Hapukek(vem2);
      pat6.material = pat6HapukekHakek.pat6Pukek;
      tokhaxesaiPat6.material = pat6HapukekHakek.tokhaxesaiPukek;
      catsaraSoqteHunaq(vem2);
    },
    catsaraTsaqHaxe(haxe: TsaqHaxe, hasak: readonly TsaqSak[] | null = null) {
      hatsaqSak = hasak ?? vefalHatsaqSak(haxe.ksaka);
      k2fTsaq();
    },
    catsara1aqWeh2(weh2: number) {
      const vem2 = n2k1aqPukek(weh2);
      tsaqWeh2Kozunu = weh2;
      k2fTsaq();
      tsaq.material = vem2;
      tu5ekanit2banusaiSak.material = vem2;
      k2fM2fWeh2();
    },
    catsaraM2f( hunaq: M2fHunaq | null, weh2?: number, tezSakWeh2Kek?: number ) {
      const vasakaP2sa = ( hunaq?.join() ?? "" ) !== ( m2fHunaq?.join() ?? "" );
      m2fHunaq = hunaq ? [ ...hunaq ] : null;
      m2fWeh2 = weh2 ?? null;
      tezSakWeh2 = tezSakWeh2Kek ?? null;
      if ( vasakaP2sa ) k2fM2f();
      k2fM2fWeh2();
    },
    // ⟨ ſɟɔȝ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
    catsaraCeqWeh2(weh2: number) {
      const pukek = kf2CeqPukek(weh2);
      for ( const cakamaha of [ soqCeq, laz, wopo, hatu5ekanit2banusai, tama ] ) cakamaha.material = pukek;
      tlep2.material = tlep2Pukek(weh2);
      w6qa.material = hanw6qaPukek(weh2);
    },
    catsara2banu(weh2: number | readonly [ number, number ], sefiK2fe = 0o0) {
      tez.material = t2banuPukek(weh2, sefiK2fe);
    },
    // ⟨ j͑ʃɜȝ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
    catsaraSoqHunaq( vem2: SoqHunaqVem2 | null ) {
      const hunaq = kf2SoqHunaq(vem2);
      if ( hunaq.ca3aq === s2qena.soqHunaq.ca3aq ) return;
      s2qena.soqHunaq = hunaq;
      const hanhan2k = kf2Han2k(new THREE.Group(), hunaq), haceq = s2qenaKefoHakek(hunaq);
      const hafeHan2k = [ ...hanhan2k.han2k.bones, ...hanhan2k.hatamaHate ];
      [ ...han2k.bones, ...han2kHate.hatamaHate ].forEach(( n2k, kek ) => {
        if ( n2k === s2qenaHate ) return;
        n2k.position.copy(hafeHan2k[kek].position);
        n2k.scale.copy(hafeHan2k[kek].scale);
      });
      han2k.boneInverses = hanhan2k.han2k.boneInverses;
      s2qenaHate.scale.setScalar(l6daVap6zukani * hunaq.l6da);
      const hasoqCeq: [ THREE.Mesh, THREE.BufferGeometry ][] = [ [ soqCeq, haceq.soq ], [ laz, haceq.laz ], [ wopo, haceq.wopo ], [ tez, haceq.tez ], [ w6qa, haceq.w6qa ],
        [ tezSak, haceq.tezSakOxemani ], [ hatu5ekanit2banusai, haceq.hatu5ekanit2banusai ], [ tu5ekanit2banusaiSak, haceq.tu5ekanit2banusaiSak ],
        [ tama, haceq.tama ], [ tlep2, haceq.tlep2 ], [ c2h2Tamasoqtesai, haceq.c2h2Tamasoqtesai ], [ hatal2te[0o0], haceq.ctamaTal2te ], [ hatal2te[0o1], haceq.ptamaTal2te ], [ nascete, haceq.nascete ], [ pat6, haceq.pat6 ],
        [ tokhaxesaiPat6, haceq.tokhaxesaiHakek ], [ c2h2, kf2SoqteCeq(haceq.c2h2) ], [ p6sca, kf2SoqteCeq(haceq.musote) ] ];
      for ( const [ cakamaha, ceq ] of hasoqCeq ) cakamaha.geometry = ceq;
      for ( const soza of [ c2h2, p6sca ] ) soza.geometry.userData.kof = true;
      tsaqCa3aq = null;
      k2fTsaq();
      k2fTamasoqtesai();
      if ( m2fHunaq ) k2fM2f();
      for ( const ceq of hunaqHaceq ) ceq.dispose();
      hunaqHaceq = hunaq.ca3aq === "" ? [ c2h2.geometry, p6sca.geometry ]
        : [ ...Object.values(haceq), ...[ c2h2, p6sca ].map(cakamaha => cakamaha.geometry) ];
    },
  };
  catsaraSoqteHunaq(soqteHaxe);
  s2qenaHate.updateMatrixWorld = function( force?: boolean ): void {
    if ( this.userData.kol2 !== true ) THREE.Object3D.prototype.updateMatrixWorld.call(this, force);
  };
  return s2qena;
}

export function kataMah2ksaba(s2qena: S2qena, stih2H6kuni: number, stih2: number,
  kozuL6da: ( sefi: number, jufu: number ) => number,
  soza?: ( sefi: number, jufu: number ) => number, laqazi = true, s2xuru = true): void {
  const { hate } = s2qena;
  const vepaqL6da = ( sefi: number, jufu: number ): number => {
    const l6daKozunu = kozuL6da(sefi, jufu), l6daSoza = soza ? soza(sefi, jufu) : l6daKozunu;
    return Number.isFinite(l6daSoza) ? Math.max(l6daKozunu, l6daSoza) : l6daKozunu;
  };
  s2qena.kol2 -= stih2H6kuni;
  if ( s2qena.kol2 <= 0o0 ) {
    const tafkaq = Math.random() * Math.PI * 0o2, kataH6kuni = Math.random() * 0o400;
    const n2kSefi = s2qena.kap2.x + Math.sin(tafkaq) * kataH6kuni, n2kJufu = s2qena.kap2.z + Math.cos(tafkaq) * kataH6kuni;
    s2qena.natakatomasai.set(n2kSefi, vepaqL6da(n2kSefi, n2kJufu), n2kJufu);
    s2qena.kol2 = 0o63/0o10 + Math.random() * 0o104/0o10;
  }

  if ( Number.isNaN(s2qena.kozuL6da) ) s2qena.kozuL6da = hate.position.y;
  const sefiH6kuni = s2qena.natakatomasai.x - hate.position.x, jufuH6kuni = s2qena.natakatomasai.z - hate.position.z;
  const h6kuni = Math.hypot(sefiH6kuni, jufuH6kuni);
  const kataVem2 = h6kuni > 0o23;
  // ⟨ ſɭᴜ ɭʃᴜ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
  const c2w2qKoto = Math.atan2(sefiH6kuni, jufuH6kuni);
  const c2w2qH6kuni = Math.atan2(Math.sin(c2w2qKoto - hate.rotation.y), Math.cos(c2w2qKoto - hate.rotation.y));
  if ( kataVem2 ) hate.rotation.y += Math.max(-0o5/0o2 * stih2H6kuni, Math.min(0o5/0o2 * stih2H6kuni, c2w2qH6kuni * ( 0o1 - Math.exp(-stih2H6kuni * 0o4) )));
  const kataKoto = kataVem2 ? Math.max(0o0, Math.cos(c2w2qH6kuni)) : 0o0;
  s2qena.kataVap6zukani += ( kataKoto - s2qena.kataVap6zukani ) * Math.min(0o1, stih2H6kuni * 0o36/0o10);
  const vaxafa = s2qena.seheni * s2qena.kataVap6zukani;
  s2qena.kataK6h6 += xafanitapuH6kuni(vaxafa, stih2H6kuni, vefalNascePal6(s2qena));
  if ( s2qena.kataVap6zukani > 0o1/0o100 ) {
    hate.position.x += Math.sin(hate.rotation.y) * vaxafa * stih2H6kuni;
    hate.position.z += Math.cos(hate.rotation.y) * vaxafa * stih2H6kuni;
    const kozuL6daKoto = vepaqL6da(hate.position.x, hate.position.z);
    s2qena.kozuL6da += ( kozuL6daKoto - s2qena.kozuL6da ) * 0o15/0o100;
  }
  hate.position.y = s2qena.kozuL6da;
  // j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ɭʃᴜc̭ ſɟɔ ⟅
  hate.userData.kol2 = !laqazi;
  if ( !laqazi ) return;
  kataTahalaqaz(s2qena, { stih2H6kuni, stih2: stih2 + s2qena.kap2.x / 0o100, vaxafa, xafanitapu: s2qena.kataK6h6, s2xuru });
}
