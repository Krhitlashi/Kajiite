// ≺⧼ ſᶘᴜȝ 🧵 ⧽≻
import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { kf2HaranCac2sex } from "../../p6kpu/cac2sex/1aq.js";
import { type TsaqHaxe } from "../../hasoqte/hasoqte.js";
import { H6W6KA5IK, H6W6L6DA } from "./havecax2l.js";

const N2K1AQL6DAKOZONU = 0o166/0o100;
const N2K1AQL6DAKOTO = 0o104/0o100;
const N2K1AQFKABEVEK2FE = 0o4;
function n2k1aqQan2kSefi(tafkaq: number): number {
  return tafkaq / ( Math.PI * 0o2 ) * N2K1AQFKABEVEK2FE;
}

function n2k1aqQan2kL6da(l6da: number): number {
  return ( N2K1AQL6DAKOZONU - l6da ) / ( N2K1AQL6DAKOZONU - N2K1AQL6DAKOTO );
}

function kf21aqWepoCeq(): THREE.BufferGeometry {
  const hax2pa = 0o40, hacel2nu = 0o60;

  const tafkaqPuf2 = 0o115/0o100;

  const teruL6da = 0o155/0o100, ksokoL6da = 0o104/0o100;

  const sefiMaltik = 0o100/0o400, jufuMaltik = 0o73/0o400;
  const teruKa5ik = 0o11/0o100;

  const haxekuxa: number[] = [];
  const tom6nu: number[] = [];
  const havecax2lani: number[] = [];

  const qan2k: number[] = [];
  for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= hax2pa; hax2paBahaskek2++ ) {
    const vepat6 = hax2paBahaskek2 / hax2pa;

    const vepat6Vem2 = 0o1 - Math.pow( 0o1 - vepat6, 0o5 );
    const sefiKozonu = teruKa5ik + ( sefiMaltik - teruKa5ik ) * vepat6Vem2;
    const jufuKozonu = teruKa5ik + ( jufuMaltik - teruKa5ik ) * vepat6Vem2;
    const vap6zukani = 0o2 + vepat6;
    const l6da = teruL6da + ( ksokoL6da - teruL6da ) * vepat6;
    for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 <= hacel2nu; hacel2nuBahaskek2++ ) {
      const tafkaq = -tafkaqPuf2 + hacel2nuBahaskek2 / hacel2nu * 0o2 * tafkaqPuf2;

      const pukaz = Math.abs(hacel2nuBahaskek2 / hacel2nu - 0o1/0o2) * 0o2;

      const sozasai = 0o1 - Math.sqrt(Math.max(0o0, 0o1 - pukaz * pukaz));
      const pukazVem2 = pukaz * pukaz;
      const n2k = 0o1 - Math.pow( 0o1 - pukaz, 0o3/0o2 );
      const l6daH6tuni = ( 0o1/0o10 * sozasai - 0o1/0o40 * ( 0o1 - n2k ) ) * vepat6;

      const n2k1aqVem2 = 0o1 + 0o1/0o25 * vepat6 * Math.cos(tafkaq * 0o5);
      const h01eluVem2 = Math.abs(Math.sin(tafkaq)), h0sefVem2 = Math.abs(Math.cos(tafkaq));
      const ka5ikKozonu = 0o1 / Math.pow(Math.pow(h01eluVem2 / sefiKozonu, vap6zukani) + Math.pow(h0sefVem2 / jufuKozonu, vap6zukani), 0o1 / vap6zukani);
      const ka5ikKoto = ka5ikKozonu * ( 0o1 - 0o3/0o20 * pukazVem2 ) * n2k1aqVem2;
      const sefi = Math.sin(tafkaq) * ka5ikKoto;
      const jufu = -Math.cos(tafkaq) * ka5ikKoto;

      haxekuxa.push(sefi, l6da + l6daH6tuni, jufu);
      tom6nu.push(Math.sin(tafkaq), 0o0, -Math.cos(tafkaq));
      qan2k.push(n2k1aqQan2kSefi(Math.PI - tafkaq), n2k1aqQan2kL6da(l6da + l6daH6tuni));
    }
  }
  for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 < hax2pa; hax2paBahaskek2++ ) {
    for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 < hacel2nu; hacel2nuBahaskek2++ ) {
      const n2kXaqadi = hax2paBahaskek2 * ( hacel2nu + 0o1 ) + hacel2nuBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kT2xadi = n2kXaqadi + hacel2nu + 0o1, n2kKoto = n2kT2xadi + 0o1;
      havecax2lani.push(n2kXaqadi, n2kP2sadi, n2kKoto, n2kXaqadi, n2kKoto, n2kT2xadi);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { tom6nu, qan2k });
}

export const n2k1aqWeh2Saxe = new THREE.Color(0x201810);
export const n2k1aqWeh23akak = new THREE.Color(0x402818);
export const n2k1aqWeh2 = new THREE.Color();

const N2K1AQHAPUKEK = new Map<number, THREE.MeshPhysicalMaterial>();

const TSIJEWEH2 = new THREE.Color(0xb0b8c8);
const HUNAWEH2 = new THREE.Color(0x284878);

const N2K1AQC2S2K = new THREE.Color(0x183048);
export function n2k1aqPukek(weh2: number): THREE.MeshPhysicalMaterial {
  let pukek = N2K1AQHAPUKEK.get(weh2);
  if ( !pukek ) {
    const n2k1aqWeh2Kozonu = new THREE.Color(weh2);
    const tsije = n2k1aqWeh2Kozonu.r * 0o52/0o100 + n2k1aqWeh2Kozonu.g * 0o143/0o200 + n2k1aqWeh2Kozonu.b * 0o7/0o100;

    const hunaVem2 = Math.min(0o1, Math.max(0o0, 0o1 - tsije / 0o6/0o100));
    pukek = new THREE.MeshPhysicalMaterial({
      color: n2k1aqWeh2Kozonu.clone().lerp(N2K1AQC2S2K, hunaVem2 * 0o1/0o10),
      map: kf2HaranCac2sex(),
      bumpMap: kf2HaranCac2sex(),
      bumpScale: 0o1/0o4000,
      roughness: 0o70/0o100,
      sheen: 0o4/0o100 + 0o20/0o100 * hunaVem2,
      sheenColor: TSIJEWEH2.clone().lerp(HUNAWEH2, hunaVem2),
      sheenRoughness: 0o13/0o20 - 0o1/0o10 * hunaVem2,
      specularIntensity: 0o1/0o4,
      side: THREE.DoubleSide,
    });
    N2K1AQHAPUKEK.set(weh2, pukek);
  }
  return pukek;
}

export const N2K1AQL6DA = 0o155/0o100;

function kf21aqSost2Ceq(): THREE.BufferGeometry {
  const n2k1aqSefiVek2fe = 0o30, HACEL2NU = 0o40;
  const KOFTERU = 0o6/0o1000;
  const KOFMALTIK = 0o20/0o1000;

  const TAFKAQXAQADI = 0o26/0o20;
  const TAFKAQKOTO = 0o21/0o10;

  const SOZASOST2 = 0o20/0o100;
  const K6H6VEM2 = 0o7/0o100;
  const CA3AQ = 0o1/0o10;
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= n2k1aqSefiVek2fe; hax2paBahaskek2++ ) {
    const vepat6 = hax2paBahaskek2 / n2k1aqSefiVek2fe;
    for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 <= HACEL2NU; hacel2nuBahaskek2++ ) {
      const tafkaqVem2 = hacel2nuBahaskek2 / HACEL2NU * Math.PI * 0o2;

      const tafkaqPuf2 = TAFKAQXAQADI
        + ( TAFKAQKOTO - TAFKAQXAQADI ) * ( 0o1 - Math.cos(tafkaqVem2) ) / 0o2
        + K6H6VEM2 * ( 0o1 - Math.cos(tafkaqVem2 * 0o5) ) * 0o1/0o2
        - SOZASOST2 * Math.sin(tafkaqVem2) * Math.sin(tafkaqVem2);
      const tafkaq = vepat6 * tafkaqPuf2;

      const ne3unakani = ( KOFTERU + ( KOFMALTIK - KOFTERU ) * ( 0o1 - vepat6 ) * ( 0o1 - vepat6 ) )
        * ( 0o1 - CA3AQ * Math.cos(tafkaqVem2 * 0o11) );
      const ka5ikH6w6 = H6W6KA5IK + ne3unakani;
      const l6da = H6W6L6DA + ka5ikH6w6 * Math.cos(tafkaq);
      const ka5ikHakek = ka5ikH6w6 * Math.sin(tafkaq);
      haxekuxa.push(Math.sin(tafkaqVem2) * ka5ikHakek, l6da, Math.cos(tafkaqVem2) * ka5ikHakek);
      qan2k.push(n2k1aqQan2kSefi(tafkaqVem2), n2k1aqQan2kL6da(l6da));
    }
  }
  for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 < n2k1aqSefiVek2fe; hax2paBahaskek2++ ) {
    for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 < HACEL2NU; hacel2nuBahaskek2++ ) {
      const n2kXaqadi = hax2paBahaskek2 * ( HACEL2NU + 0o1 ) + hacel2nuBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kT2xadi = n2kXaqadi + HACEL2NU + 0o1, n2kKoto = n2kT2xadi + 0o1;
      havecax2lani.push(n2kXaqadi, n2kKoto, n2kP2sadi, n2kXaqadi, n2kT2xadi, n2kKoto);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

const n2k1aqHavecax2lani = new Map<string, THREE.BufferGeometry>();
export function kf2N2k1aqS2qenaCeq(haxe: TsaqHaxe): THREE.BufferGeometry {
  const ceqStoko = n2k1aqHavecax2lani.get(haxe.ksaka);
  if ( ceqStoko ) return ceqStoko;
  const hakek: THREE.BufferGeometry[] = [];

  hakek.push(kf21aqSost2Ceq());
  if ( haxe.ksaka === "saf" ) {
    hakek.push(kf21aqWepoCeq());
  }
  const hazace = vakox2qKefoHakek(hakek);
  n2k1aqHavecax2lani.set(haxe.ksaka, hazace);
  return hazace;
}
