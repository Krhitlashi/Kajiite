// ≺⧼ ʃᴜ j͐ʃɹ ʌ ֭ſɭᴜ ֭ſɭw }ʃᴜȝ 🗺️ ⧽≻

import * as THREE from "three";
import { VepaqSpec } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import { Vop21asa } from "../../../skek2/qa12ke/1asa.js";
import { PagaKanta, TemekKanta } from "../../../skek2/pudal/hapaga.js";
import { M7xEro } from "../../../skek2/w2ta/m7x/hahunaq.js";
import type { Kas2kantaDitlakak } from "../../../skek2/qa12ke/hak6h6/hahunaq.js";
import type { K6liqPal6, Nek2resaiK6liq } from "../qox2n2k/hahunaq.js";
import { HxeuxfaKanta } from "../../../skek2/hapaq/hx0xfa/hahunaq.js";
import { S2tani } from "../../../skek2/qa12ke/b6tem2-kas2kanta.js";
import type { S2qena, Soqte } from "../../../skek2/pudal/hamaz.js";
import type { C2h2Kanta } from "../../../skek2/hapaq/hac2h2/hahunaq.js";
import type { Krasesxagxo } from "../../../skek2/hapaq/krasesxagxa-kosmosxipo.js";
import type { Tp2kaKanta } from "../../../skek2/pudal/tp2ka/tp2ka-nala.js";

export interface F2m2Kanta {
  n2k: THREE.Mesh;
  ce3eVop2: { value: number };
}

export interface UrbaKanta {
  vepaqPudal: VepaqSpec[];
  hasap2: { x: number; z: number; r: number }[];
  qakaj2Hasap2ni: { x: number; z: number; w: number; d: number; rot: number; y: number }[];
  knasukf2qdalai: THREE.Mesh[];
  vepaqHahate: THREE.Group[];
  kas2kantaHapx01o: THREE.Vector3[];
  haqotawaHamaxema: [ number, number ][];
  k6siVop2: Vop21asa | null;
  k6siNordOrienta: Vop21asa | null;
  s2xuru: Vop21asa | null;
  knat6keqanuTsasa: Vop21asa | null;
  hapaga: PagaKanta;
  tp2kaPaga: Tp2kaKanta;
  hatemek: TemekKanta;
  tsijeKanta: HxeuxfaKanta;
  f2m2Kanta: F2m2Kanta;
  hat6keqSak: S2tani[];
  tlexlefp2saiBero: M7xEro[];
  hanpco: S2qena[];
  c2h2Kanta: C2h2Kanta;
  xipo: Krasesxagxo | null;
  kas2kantaHavop2ni: Kas2kantaDitlakak[];
  kas2kantaP2somaniSefini: ( g: number ) => number;
  paqTsiike: ( raqa: number, kaq: number, surok: number ) => boolean;
  k6h6Tsiike: ( raqa: number, kaq: number, surok: number ) => boolean;
  MAH2KSABARAKAQA: [ number, number ][];
  SOQTEHAT: Soqte[];
}

export interface Knat6keqanuKuba {
  ksaka: string;
  ptaluPal6: number;
  k6liqPal6: K6liqPal6;
  ofsX: number;
  ofsZ: number;
  kekufxeso?: boolean;
  hahufwuk2?: boolean;
  tlunakHak6liq?: Nek2resaiK6liq[];
  hateru?: Record<string, string>;
}

export interface Knat6keqanuK6h6N2k {
  ksaka: string;
  sefini: number;
  n2k: [ number, number ][];
  c2kanuSefini?: number;
}

export interface Knat6keqanuTap2S2qena {
  x: number;
  z: number;
  jufu: number;
  s2sabo?: number;
}

export interface Neq2qObjekto {
  x: number;
  z: number;
  pudal: string;
  p6zukani?: number;
  s2sabo?: number;
  pagapudal?: number;
  cabole?: number;
  soqte?: number;
  tsaqHaxe?: number;
  xabePudal?: number;
  haxe?: string;
}
