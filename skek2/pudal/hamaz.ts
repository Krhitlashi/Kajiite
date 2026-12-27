// ≺⧼ ŋᷠᴜƴ ʌ ֭ſɭᴜ ŋᷠᴜƴ 🧍 ⧽≻
import * as THREE from "three";
import { HATSAQHAXE } from "../hasoqte/hasoqte.js";
import type { Soqte, TsaqHaxe } from "../hasoqte/hasoqte.js";

export type { Soqte };
import { s2qenaKefoHakek } from "./hamaz/s2qena-kefo.js";
import { N2K1AQL6DA, n2k1aqPukek, n2k1aqWeh2, n2k1aqWeh2Saxe, n2k1aqWeh23akak,
  kf2N2k1aqS2qenaCeq, kf2N2k1aqSafCeq } from "./hamaz/1aq.js";
import { kf2CeqPukek, pat6Hapukek, ungaPukek, soqteHapukek } from "./hamaz/pukek.js";
import { HL6DAGAMO, KNECEL6DA, KNECESEFI, KUKO1UL6DA, LAZL6DA, NASCESEFI, SASAY, TAFANITAMCESAIL6DA, TAFKNECEL6DA,
  TIKPAT6JUFU, TIKPAT6L6DA, Z23UL6DA, ZAZL6DA } from "./hamaz/havecax2l.js";
import { T2BANUSUKF2QO, TU5EKANIT2BANUSAIK6H6H6TUNI, t2banuPukek } from "./hamaz/t2banu.js";
import { tu5ekanit2banusaiN2k } from "./hamaz/tez.js";
import { kf2SoqteCeq } from "./hamaz/soqte-s2xuru.js";
import type { S2xuruVem2 } from "./hamaz/soqte-s2xuru.js";
import { kataTahalaqaz, kf2TahalaqazS2k61o, xafanitapuH6tuni } from "./hamaz/tahalaqaz.js";
import type { TahalaqazS2k61o } from "./hamaz/tahalaqaz.js";

export { kataTahalaqaz, kataKaj2, kataH6tuni, xafanitapuH6tuni, VEJAQOH6TUNI, VEJAQOJUFU, VEJAQOPUKAZL6DA, vejaqoPukazH6tuni } from "./hamaz/tahalaqaz.js";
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

  soqCeqHate: THREE.Object3D;
  musoteHate: THREE.Object3D;
  wepoHate: THREE.Object3D;
  tsaqHate: THREE.Object3D;
  hanasce: [ THREE.Object3D, THREE.Object3D ];
  hatafanitamcesai: [ THREE.Object3D, THREE.Object3D ];
  hapat6te: [ THREE.Object3D, THREE.Object3D ];
  hatikpat6: [ THREE.Object3D, THREE.Object3D ];
  haknece: [ THREE.Object3D, THREE.Object3D ];
  tafanitamcesaiHateCa1ara: [ THREE.Object3D, THREE.Object3D ];
  hazaz: [ THREE.Object3D, THREE.Object3D ];
  tikTamc2k: TikTamc2k[][];
  han2k: THREE.Skeleton;

  wepo: THREE.Mesh;
  tez: THREE.Mesh;
  soqCeq: THREE.SkinnedMesh;
  c2h2: THREE.SkinnedMesh;
  p6sca: THREE.SkinnedMesh;
  soqCeqS2xuru: S2xuruVem2;
  tahalaqazS2k61o: TahalaqazS2k61o;

  soqHakek: THREE.Object3D[];
  hasoqte: THREE.Object3D[];
}

// ⟪ ֭ſɭᴜ }ʃɹƽ ʌ ŋᷠᴜƴ 🦴 ⟫

type Han2kHate = Pick<S2qena, "soqCeqHate" | "musoteHate" | "wepoHate" | "hanasce" | "hatafanitamcesai" | "hapat6te"
  | "hatikpat6" | "haknece" | "tafanitamcesaiHateCa1ara" | "hazaz" | "han2k">;

let han2kNebereq: THREE.Matrix4[] | null = null;

function kf2Han2k( hate: THREE.Group ): Han2kHate {
  const kf2Hate = ( kozunu: THREE.Object3D, sefi: number, l6da: number, jufu = 0o0 ): THREE.Group => {
    const n2k = new THREE.Group();
    n2k.position.set(sefi, l6da, jufu);
    n2k.rotation.order = "YXZ";
    kozunu.add(n2k);
    return n2k;
  };
  const kf2Hapu = ( kf2: ( c2w2q: number, kek: number ) => THREE.Group ): [ THREE.Group, THREE.Group ] => [ kf2(-0o1, 0o0), kf2(0o1, 0o1) ];
  const soqCeqHate = kf2Hate(hate, 0o0, SASAY);
  const musoteHate = kf2Hate(soqCeqHate, 0o0, Z23UL6DA - SASAY);
  const wepoHate = kf2Hate(musoteHate, 0o0, LAZL6DA - Z23UL6DA);
  const haknece = kf2Hapu(c2w2q => kf2Hate(musoteHate, c2w2q * KNECESEFI, KNECEL6DA - Z23UL6DA));
  const tafanitamcesaiHateCa1ara = kf2Hapu(( s2tona, kek ) => kf2Hate(haknece[kek], 0o0, TAFKNECEL6DA));
  const hazaz = kf2Hapu(( s2tona, kek ) => kf2Hate(tafanitamcesaiHateCa1ara[kek], 0o0, ZAZL6DA));
  const hanasce = kf2Hapu(c2w2q => kf2Hate(soqCeqHate, c2w2q * NASCESEFI, 0o0));
  const hatafanitamcesai = kf2Hapu(( s2tona, kek ) => kf2Hate(hanasce[kek], 0o0, TAFANITAMCESAIL6DA));
  const hapat6te = kf2Hapu(( s2tona, kek ) => kf2Hate(hatafanitamcesai[kek], 0o0, KUKO1UL6DA));
  const hatikpat6 = kf2Hapu(( s2tona, kek ) => kf2Hate(hapat6te[kek], 0o0, TIKPAT6L6DA, TIKPAT6JUFU));
  const han2kCa1ara: THREE.Object3D[] = [ hate, soqCeqHate, musoteHate, wepoHate, ...haknece, ...tafanitamcesaiHateCa1ara, ...hazaz,
    ...hanasce, ...hatafanitamcesai, ...hapat6te, ...hatikpat6 ];
  if ( !han2kNebereq ) {
    hate.updateMatrixWorld(true);
    const hateNebereq = hate.matrixWorld.clone().invert();
    han2kNebereq = han2kCa1ara.map(n2k => hateNebereq.clone().multiply(n2k.matrixWorld).invert());
  }
  return { soqCeqHate, musoteHate, wepoHate, haknece, tafanitamcesaiHateCa1ara, hazaz, hanasce, hatafanitamcesai, hapat6te, hatikpat6,
    han2k: new THREE.Skeleton(han2kCa1ara as THREE.Bone[], han2kNebereq) };
}

export function vepaqS2qena(soqteHaxe: Soqte, tsaqCatlaq = "c2na1aq",
  l6da?: number): S2qena {
  const s2qenaHate = new THREE.Group();
  s2qenaHate.rotation.order = "YXZ";
  const han2kHate = kf2Han2k(s2qenaHate);
  const { wepoHate, hazaz, han2k } = han2kHate;

  const l6daVap6zukani = l6da ?? ( 0o1 + ( Math.random() * 0o2 - 0o1 ) * HL6DAGAMO );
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
  const wepo = new THREE.Mesh(s2qenaHavecax2lani.wepo, ceqPukek);
  const tez = new THREE.Mesh(s2qenaHavecax2lani.tez,
    t2banuPukek(T2BANUSUKF2QO[Math.floor(Math.random() * T2BANUSUKF2QO.length)]));

  n2k1aqWeh2.lerpColors(n2k1aqWeh2Saxe, n2k1aqWeh23akak,
    Math.floor(Math.random() * N2K1AQVEK2FE) / ( N2K1AQVEK2FE - 0o1 ));
  const tsaqPukek = n2k1aqPukek(n2k1aqWeh2.getHex());

  const tezSak = new THREE.Mesh(s2qenaHavecax2lani.tezSakCa1ara, tsaqPukek);
  const hatu5ekanit2banusai = new THREE.Mesh(s2qenaHavecax2lani.hatu5ekanit2banusai, ceqPukek);
  const tu5ekanit2banusaiSak = new THREE.Mesh(s2qenaHavecax2lani.tu5ekanit2banusaiSak, tsaqPukek);
  for ( const wepoKek of [ wepo, tez, tezSak, tu5ekanit2banusaiSak ] ) wepoKek.position.y = -LAZL6DA;
  hatu5ekanit2banusai.position.y = tu5ekanit2banusaiN2k();
  hatu5ekanit2banusai.visible = false;
  tu5ekanit2banusaiSak.visible = false;

  // ⟨ j͑ʃɜȝ ɭʃɔ 📃 ⟩
  const { c2h2Pukek, sozaPukek, nascetePukek, tamasoqtesaiPukek } = soqteHapukek(soqteHaxe);
  const { pat6Pukek, tokhaxPukek } = pat6Hapukek(soqteHaxe);
  const c2h2 = kf2Soqte(kf2SoqteCeq(s2qenaHavecax2lani.c2h2), c2h2Pukek);
  const p6sca = kf2Soqte(kf2SoqteCeq(s2qenaHavecax2lani.musote), sozaPukek);
  for ( const soza of [ c2h2, p6sca ] ) soza.geometry.userData.kof = true;
  const tamasoqtesai = kf2Soqte(s2qenaHavecax2lani.tamasoqtesai, tamasoqtesaiPukek);
  const nascete = kf2Soqte(s2qenaHavecax2lani.nascete, nascetePukek);
  const pat6 = kf2Soqte(s2qenaHavecax2lani.pat6, pat6Pukek);
  const tokhaxPat6 = kf2Soqte(s2qenaHavecax2lani.tokhaxHakek, tokhaxPukek);

  // ⟨ ֭ſɭᴜ ɭʃᴜ ŋᷠᴜ 📃 ⟩
  const hatama: THREE.Mesh[] = [], tikSoqHakek: THREE.Mesh[] = [], tikTamc2k: TikTamc2k[][] = [];
  hazaz.forEach(( zaz, zazKek ) => {
    const c2w2q = zazKek === 0o0 ? -0o1 : 0o1;
    const tama = new THREE.Mesh(s2qenaHavecax2lani.tama, ceqPukek);
    tama.scale.set(c2w2q * 0o74/0o100, 0o74/0o100, 0o74/0o100);
    tama.rotation.y = -c2w2q * Math.PI / 0o2;
    tama.position.y = -0o5/0o2;
    const tikHateCa1ara: TikTamc2k[] = [];
    for ( const tikCa3aq of s2qenaHavecax2lani.tikCa1ara ) {
      const kf2Tik = ( kozunu: THREE.Object3D, n2k: readonly [ number, number, number ], ...hakek: [ THREE.BufferGeometry, THREE.Material ][] ): THREE.Group => {
        const tikHate = new THREE.Group();
        tikHate.position.set(...n2k);
        for ( const [ ceq, pukek ] of hakek ) {
          const tik = new THREE.Mesh(ceq, pukek);
          tikHate.add(tik);
          tikSoqHakek.push(tik);
        }
        kozunu.add(tikHate);
        return tikHate;
      };
      const tamc2kKozu = kf2Tik(tama, tikCa3aq.kozuN2k, [ tikCa3aq.tamc2kKozu, ceqPukek ]);
      const tamc2k1 = kf2Tik(tamc2kKozu, tikCa3aq.tamc2k1N2k, [ tikCa3aq.tamc2k1, ceqPukek ]);
      const tamc2k2 = kf2Tik(tamc2k1, tikCa3aq.tamc2k2N2k, [ tikCa3aq.tamc2k2, ceqPukek ], [ tikCa3aq.hacavaxaha, ungaPukek() ]);
      tikHateCa1ara.push({ tamc2kKozu, tamc2k1, tamc2k2 });
    }
    tikTamc2k.push(tikHateCa1ara);
    hatama.push(tama);
    zaz.add(tama);
  });

  // ⟨ ɭʃɔƴ ʌ ֭ſɭᴜ ſᶘᴜȝ 📃 ⟩
  const tsaqHacakamaha = new Map<string, THREE.Mesh>();
  for ( const haxe of HATSAQHAXE ) tsaqHacakamaha.set(haxe.ksaka, new THREE.Mesh(kf2N2k1aqS2qenaCeq(haxe), tsaqPukek));
  tsaqHacakamaha.set("safSaf", new THREE.Mesh(kf2N2k1aqSafCeq(), tsaqPukek));
  const tsaqCa3aq = tsaqHacakamaha.has(tsaqCatlaq) ? tsaqCatlaq : "c2na1aq";
  wepoHate.scale.set(0o65/0o100, 0o72/0o100, 0o67/0o100);
  wepoHate.add(wepo, tez, tezSak, hatu5ekanit2banusai, tu5ekanit2banusaiSak);
  const tsaqHate = new THREE.Group();
  tsaqHate.position.set(0o0, N2K1AQL6DA - LAZL6DA, -0o6);
  wepoHate.add(tsaqHate);
  for ( const [ ca3aq, cakamaha ] of tsaqHacakamaha ) {
    cakamaha.visible = tsaqCa3aq === "saf" ? ca3aq === "safSaf" : ca3aq === tsaqCa3aq;
    cakamaha.position.set(0o0, -N2K1AQL6DA, 0o6);
    tsaqHate.add(cakamaha);
  }

  const soqHakek: THREE.Mesh[] = [ wepo, tez, tezSak, hatu5ekanit2banusai, tu5ekanit2banusaiSak, soqCeq, laz,
    ...hatama, ...tikSoqHakek, ...tsaqHacakamaha.values() ];
  const sozaHakek = [ c2h2, p6sca, tamasoqtesai ];
  const pat6Hakek = [ pat6, tokhaxPat6 ];
  const hasoqte: THREE.Mesh[] = [ ...sozaHakek, nascete, ...pat6Hakek ];
  for ( const cakamaha of soqHakek ) cakamaha.userData.pudal = "soq";
  for ( const cakamaha of hasoqte ) cakamaha.userData.pudal = "soqte";
  for ( const cakamaha of sozaHakek ) cakamaha.userData.soqteHunaq = "soza";
  nascete.userData.soqteHunaq = "nascete";
  for ( const cakamaha of pat6Hakek ) cakamaha.userData.soqteHunaq = "pat6";
  for ( const cakamaha of [ ...soqHakek, ...hasoqte ] ) cakamaha.castShadow = true;
  for ( const cakamaha of [ laz, soqCeq, c2h2, ...hatama, ...tikSoqHakek ] ) cakamaha.castShadow = false;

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
    tu5ekanit2banusaiK6h6: Math.random() * TU5EKANIT2BANUSAIK6H6H6TUNI,
    hatu5ekanit2banusai,
    tu5ekanit2banusaiSak,
    tsaqHate,
    tikTamc2k,
    wepo,
    tez,
    soqCeq,
    c2h2,
    p6sca,
    soqCeqS2xuru: { sefi: 0o0, jufu: 0o0, sefiK6h6: 0o0, jufuK6h6: 0o0 },
    tahalaqazS2k61o: kf2TahalaqazS2k61o(),
    soqHakek,
    hasoqte,
    catsaraSoqte(vem2: Soqte) {
      const soqteHapukekHakek = soqteHapukek(vem2);
      c2h2.material = soqteHapukekHakek.c2h2Pukek;
      p6sca.material = soqteHapukekHakek.sozaPukek;
      nascete.material = soqteHapukekHakek.nascetePukek;
      tamasoqtesai.material = soqteHapukekHakek.tamasoqtesaiPukek;
      const pat6HapukekHakek = pat6Hapukek(vem2);
      pat6.material = pat6HapukekHakek.pat6Pukek;
      tokhaxPat6.material = pat6HapukekHakek.tokhaxPukek;
    },
    catsaraTsaqHaxe(haxe: TsaqHaxe) {
      const haxeCa3aq = tsaqHacakamaha.has(haxe.ksaka) ? haxe.ksaka : "c2na1aq";
      for ( const [ ca3aq, cakamaha ] of tsaqHacakamaha )
        cakamaha.visible = haxeCa3aq === "saf" ? ca3aq === "safSaf" : ca3aq === haxeCa3aq;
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

export function kataMah2ksaba(s2qena: S2qena, stih2H6tuni: number, stih2: number,
  kozuL6da: ( sefi: number, jufu: number ) => number,
  soza?: ( sefi: number, jufu: number ) => number, laqazi = true, s2xuru = true): void {
  const { hate } = s2qena;
  const vepaqL6da = ( sefi: number, jufu: number ): number => {
    const l6daKozunu = kozuL6da(sefi, jufu), l6daSoza = soza ? soza(sefi, jufu) : l6daKozunu;
    return Number.isFinite(l6daSoza) ? Math.max(l6daKozunu, l6daSoza) : l6daKozunu;
  };
  s2qena.kol2 -= stih2H6tuni;
  if ( s2qena.kol2 <= 0o0 ) {
    const tafkaq = Math.random() * Math.PI * 0o2, kataH6tuni = Math.random() * 0o400;
    const n2kSefi = s2qena.kap2.x + Math.sin(tafkaq) * kataH6tuni, n2kJufu = s2qena.kap2.z + Math.cos(tafkaq) * kataH6tuni;
    s2qena.natakatomasai.set(n2kSefi, vepaqL6da(n2kSefi, n2kJufu), n2kJufu);
    s2qena.kol2 = 0o63/0o10 + Math.random() * 0o104/0o10;
  }

  if ( Number.isNaN(s2qena.kozuL6da) ) s2qena.kozuL6da = hate.position.y;
  const sefiH6tuni = s2qena.natakatomasai.x - hate.position.x, jufuH6tuni = s2qena.natakatomasai.z - hate.position.z;
  const h6tuni = Math.hypot(sefiH6tuni, jufuH6tuni);
  const kataVem2 = h6tuni > 0o23;
  // ⟨ ſɭᴜ ɭʃᴜ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
  const c2w2qKoto = Math.atan2(sefiH6tuni, jufuH6tuni);
  const c2w2qH6tuni = Math.atan2(Math.sin(c2w2qKoto - hate.rotation.y), Math.cos(c2w2qKoto - hate.rotation.y));
  if ( kataVem2 ) hate.rotation.y += Math.max(-0o5/0o2 * stih2H6tuni, Math.min(0o5/0o2 * stih2H6tuni, c2w2qH6tuni * ( 0o1 - Math.exp(-stih2H6tuni * 0o4) )));
  const kataKoto = kataVem2 ? Math.max(0o0, Math.cos(c2w2qH6tuni)) : 0o0;
  s2qena.kataVap6zukani += ( kataKoto - s2qena.kataVap6zukani ) * Math.min(0o1, stih2H6tuni * 0o36/0o10);
  const vaxafa = s2qena.seheni * s2qena.kataVap6zukani;
  s2qena.kataK6h6 += xafanitapuH6tuni(vaxafa / hate.scale.x, stih2H6tuni);
  if ( s2qena.kataVap6zukani > 0o1/0o100 ) {
    hate.position.x += Math.sin(hate.rotation.y) * vaxafa * stih2H6tuni;
    hate.position.z += Math.cos(hate.rotation.y) * vaxafa * stih2H6tuni;
    const kozuL6daKoto = vepaqL6da(hate.position.x, hate.position.z);
    s2qena.kozuL6da += ( kozuL6daKoto - s2qena.kozuL6da ) * 0o15/0o100;
  }
  hate.position.y = s2qena.kozuL6da;
  // j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ɭʃᴜc̭ ſɟɔ ⟅
  hate.userData.kol2 = !laqazi;
  if ( !laqazi ) return;
  kataTahalaqaz(s2qena, { stih2H6tuni, stih2: stih2 + s2qena.kap2.x / 0o100, vaxafa: vaxafa / hate.scale.x, xafanitapu: s2qena.kataK6h6, s2xuru });
}
