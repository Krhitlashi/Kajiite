// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɜ ı],ᴜ ʌ ſɭɔ ſȷɜⅎᴎ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { kf2Pat6Hakek } from "./pat6-soqte.js";
import { kf2L6kCeq, kf2Cac2sexQan2k } from "./haqoxa.js";
import { kf2SoqCeq, kf2SoqNasce, kf2SoqKnece, kf2SoqTama, kf2SoqPat6, kf2Nascete } from "./soq.js";
import type { SoqTikCa3aq } from "./soq.js";
import { T2BANUL6DA, T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI, T2BANUSEFINI } from "./t2banu.js";
import { LAZL6DA, TAFANITAMCESAIL6DA } from "./havecax2l.js";
import { kf2SoqteLazaHakek, kf2H6w6MusoteCeq, kf2C2h2Ceq } from "./has2cel2.js";
import { kf2T2banu, kf2Tu5ekanit2banusai, kf2Tu5ekanit2banusaiSak, kf2Nazanu, kf2Wepo3ac2wuc2sai, kf2Lukfenu, kf2TezSakCa1ara, kf2W6qa } from "./tez.js";

let s2qenaHavecax2lani: {
  wepo: THREE.BufferGeometry;
  tez: THREE.BufferGeometry;
  t2banu: THREE.BufferGeometry;
  tezSakCa1ara: THREE.BufferGeometry;
  hatu5ekanit2banusai: THREE.BufferGeometry;
  tu5ekanit2banusaiSak: THREE.BufferGeometry;
  soq: THREE.BufferGeometry;

  nasceTeru: THREE.BufferGeometry;
  nasceMaltik: THREE.BufferGeometry;
  soqPat6: THREE.BufferGeometry;
  kneceTeru: THREE.BufferGeometry;
  kneceMaltik: THREE.BufferGeometry;
  tama: THREE.BufferGeometry;
  tikCa1ara: SoqTikCa3aq[];
  c2h2: THREE.BufferGeometry;
  musote: THREE.BufferGeometry;
  nasceteTeru: THREE.BufferGeometry;
  nasceteMaltik: THREE.BufferGeometry;
  pat6: THREE.BufferGeometry;
  tokhaxHakek: THREE.BufferGeometry;
  tamasoqtesaiTeru: THREE.BufferGeometry;
  tamasoqtesaiMaltik: THREE.BufferGeometry;
} | null = null;

export function s2qenaKefoHakek(): NonNullable<typeof s2qenaHavecax2lani> {
  if ( s2qenaHavecax2lani ) return s2qenaHavecax2lani;

  const wepo3ac2wuc2sai = kf2Wepo3ac2wuc2sai();

  const laz = new THREE.CylinderGeometry(0o44/0o1000, 0o60/0o1000, 0o140/0o1000, 0o14, 0o1);
  laz.translate(0o0, LAZL6DA, 0o0);
  const wepoHakek: THREE.BufferGeometry[] = [ wepo3ac2wuc2sai, laz ];

  for ( const c2w2q of [ -0o1, 0o1 ] ) wepoHakek.push(kf2Lukfenu(c2w2q));

  wepoHakek.push(kf2Nazanu());
  const wepo = vakox2qKefoHakek(wepoHakek);

  const hat3acet2banusai: THREE.BufferGeometry[] = [
    kf2T2banu(-0o1, T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI, T2BANUSEFINI, T2BANUL6DA, -0o1/0o10),
    kf2T2banu(0o1, T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI, T2BANUSEFINI, T2BANUL6DA, 0o1/0o10),
  ];

  const tez = vakox2qKefoHakek([ ...hat3acet2banusai, kf2W6qa() ]);

  const tezSakCa1ara = kf2TezSakCa1ara();

  const { pat6, tokhaxHakek } = kf2Pat6Hakek();

  const nasce = kf2SoqNasce();
  const knece = kf2SoqKnece();
  const nascete = kf2Nascete();

  const hatama = kf2SoqTama();

  const TAMASOQTESAIKA5IK = 0o11/0o200;

  const TAMASOQTESAIKA5IKKOTO = 0o50/0o1000;
  const TAFANITAMCESAIL6DAKOZONU = TAFANITAMCESAIL6DA;

  const TAMAKA5IKKOTO = 0o1/0o4;
  const TAMASOQTESAIKOZONU = TAFANITAMCESAIL6DAKOZONU - TAMAKA5IKKOTO;
  const TAFANITAMCESAIVEM2 = TAFANITAMCESAIL6DAKOZONU / TAMASOQTESAIKOZONU;

  const TAFANITAMCESAIKA5IK = TAMASOQTESAIKA5IK + ( TAMASOQTESAIKA5IKKOTO - TAMASOQTESAIKA5IK ) * 0o1/0o4;
  const tamasoqtesaiTeru = kf2Cac2sexQan2k(kf2SoqteLazaHakek(TAMASOQTESAIKA5IK, TAFANITAMCESAIKA5IK, 0o0,
    TAFANITAMCESAIL6DAKOZONU, 0o60, 0o4, 0o0, 0o0, true), 0o0, TAFANITAMCESAIVEM2);

  const jufuH6tuni = 0o3/0o200;
  const tamasoqtesaiMaltik = kf2SoqteLazaHakek(TAFANITAMCESAIKA5IK, TAMASOQTESAIKA5IKKOTO, TAFANITAMCESAIL6DAKOZONU,
    TAMASOQTESAIKOZONU, 0o60, 0o4, jufuH6tuni, 0o10/0o1000, false);
  kf2Cac2sexQan2k(tamasoqtesaiMaltik, TAFANITAMCESAIVEM2, 0o1);
  tamasoqtesaiMaltik.translate(0o0, -TAFANITAMCESAIL6DAKOZONU, 0o0);

  const tamasoqtesaiTafanitamcesai = kf2L6kCeq([ 0o0, 0o0, -0o3/0o1000 ], TAFANITAMCESAIKA5IK, 0o7/0o10);
  s2qenaHavecax2lani = {

    wepo,
    tez,
    t2banu: vakox2qKefoHakek(hat3acet2banusai),
    tezSakCa1ara,
    hatu5ekanit2banusai: kf2Tu5ekanit2banusai(),
    tu5ekanit2banusaiSak: kf2Tu5ekanit2banusaiSak(),
    soq: kf2SoqCeq(),
    nasceTeru: nasce.teru,
    nasceMaltik: nasce.ksoto,
    soqPat6: kf2SoqPat6(),
    kneceTeru: knece.teru,
    kneceMaltik: knece.ksoto,
    tama: hatama.tama,
    tikCa1ara: hatama.tikCa1ara,
    c2h2: kf2C2h2Ceq(),

    musote: kf2H6w6MusoteCeq(),
    nasceteTeru: nascete.teru,
    nasceteMaltik: nascete.ksoto,
    pat6,
    tokhaxHakek: tokhaxHakek,

    tamasoqtesaiTeru,
    tamasoqtesaiMaltik: vakox2qKefoHakek([ tamasoqtesaiMaltik, tamasoqtesaiTafanitamcesai ]),
  };
  return s2qenaHavecax2lani;
}
