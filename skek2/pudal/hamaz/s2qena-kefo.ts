// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɜ ı],ᴜ ʌ ſɭɔ ſȷɜⅎᴎ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { kf2Pat6Hakek } from "./pat6-soqte.js";
import { kf2Laz, kf2SoqCeq, kf2SoqTama } from "./soq.js";
import type { SoqTikCa3aq } from "./soq.js";
import { T2BANUL6DA, T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI, T2BANUSEFINI } from "./t2banu.js";
import { kf2C2h2Ceq, kf2H6w6MusoteCeq, kf2Nascete, kf2TamasoqtesaiCeq } from "./has2cel2.js";
import { kf2T2banu, kf2Tu5ekanit2banusai, kf2Tu5ekanit2banusaiSak, kf2Nazanu, kf2Wepo3ac2wuc2sai, kf2Lukfenu, kf2TezSakCa1ara, kf2W6qa } from "./tez.js";

let s2qenaHavecax2lani: {
  wepo: THREE.BufferGeometry;
  tez: THREE.BufferGeometry;
  t2banu: THREE.BufferGeometry;
  tezSakCa1ara: THREE.BufferGeometry;
  hatu5ekanit2banusai: THREE.BufferGeometry;
  tu5ekanit2banusaiSak: THREE.BufferGeometry;
  laz: THREE.BufferGeometry;
  soq: THREE.BufferGeometry;
  tama: THREE.BufferGeometry;
  tikCa1ara: SoqTikCa3aq[];
  c2h2: THREE.BufferGeometry;
  musote: THREE.BufferGeometry;
  nascete: THREE.BufferGeometry;
  pat6: THREE.BufferGeometry;
  tokhaxHakek: THREE.BufferGeometry;
  tamasoqtesai: THREE.BufferGeometry;
} | null = null;

export function s2qenaKefoHakek(): NonNullable<typeof s2qenaHavecax2lani> {
  if ( s2qenaHavecax2lani ) return s2qenaHavecax2lani;

  const wepo3ac2wuc2sai = kf2Wepo3ac2wuc2sai();

  const wepoHakek: THREE.BufferGeometry[] = [ wepo3ac2wuc2sai ];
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

  const hatama = kf2SoqTama();
  s2qenaHavecax2lani = {

    wepo,
    tez,
    t2banu: vakox2qKefoHakek(hat3acet2banusai),
    tezSakCa1ara,
    hatu5ekanit2banusai: kf2Tu5ekanit2banusai(),
    tu5ekanit2banusaiSak: kf2Tu5ekanit2banusaiSak(),
    laz: kf2Laz(),
    soq: kf2SoqCeq(),
    tama: hatama.tama,
    tikCa1ara: hatama.tikCa1ara,
    c2h2: kf2C2h2Ceq(),
    musote: kf2H6w6MusoteCeq(),
    nascete: kf2Nascete(),
    pat6,
    tokhaxHakek,
    tamasoqtesai: kf2TamasoqtesaiCeq(),
  };
  return s2qenaHavecax2lani;
}
