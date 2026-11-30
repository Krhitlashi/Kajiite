// ≺⧼ ſᶘᴜȝ 🧵 ⧽≻
import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { kf2HaranCac2sex } from "../../p6kpu/cac2sex/1aq.js";
import { type TsaqHaxe } from "../../hasoqte/hasoqte.js";
import { veb6qaiWeh2 } from "../../p6kpu/haweh2.js";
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

export const n2k1aqWeh2Saxe = new THREE.Color(0x201810);
export const n2k1aqWeh23akak = new THREE.Color(0x402818);
export const n2k1aqWeh2 = new THREE.Color();

const N2K1AQHAPUKEK = new Map<number, THREE.MeshToonMaterial>();

let n2k1aqVem2Tahaq: THREE.DataTexture | null = null;
function kf2N2k1aqVem2Tahaq(): THREE.DataTexture {
  if ( !n2k1aqVem2Tahaq ) {
    n2k1aqVem2Tahaq = new THREE.DataTexture(new Uint8Array([
      0x40, 0x40, 0x40, 0xff, 0x80, 0x80, 0x80, 0xff,
      0xc0, 0xc0, 0xc0, 0xff, 0xf8, 0xf8, 0xf8, 0xff,
    ]), 0o4, 0o1, THREE.RGBAFormat);
    n2k1aqVem2Tahaq.minFilter = THREE.NearestFilter;
    n2k1aqVem2Tahaq.magFilter = THREE.NearestFilter;
    n2k1aqVem2Tahaq.needsUpdate = true;
  }
  return n2k1aqVem2Tahaq;
}

export function n2k1aqPukek(weh2: number): THREE.MeshToonMaterial {
  let pukek = N2K1AQHAPUKEK.get(weh2);
  if ( !pukek ) {
    pukek = new THREE.MeshToonMaterial({
      color: veb6qaiWeh2(weh2),
      map: kf2HaranCac2sex(),
      gradientMap: kf2N2k1aqVem2Tahaq(),
      side: THREE.DoubleSide,
    });
    N2K1AQHAPUKEK.set(weh2, pukek);
  }
  return pukek;
}

function kf21aqSak(n2kCa1ara: THREE.Vector3[], p6kpuKozonu: THREE.Vector3,
  sefini: number, kof: number): THREE.BufferGeometry {
  const k6h6 = new THREE.CatmullRomCurve3(n2kCa1ara);
  const hax2pa = 0o24, hacel2nu = 0o10;
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= hax2pa; hax2paBahaskek2++ ) {
    const vepat6 = hax2paBahaskek2 / hax2pa;
    const sost2 = k6h6.getPoint(vepat6), haga = k6h6.getTangent(vepat6).normalize();
    const p6kpu = p6kpuKozonu.clone().addScaledVector(haga, -p6kpuKozonu.dot(haga));
    if ( p6kpu.lengthSq() < 0o1/0o10000 ) p6kpu.set(0o0, 0o1, 0o0).addScaledVector(haga, -haga.y);
    if ( p6kpu.lengthSq() < 0o1/0o10000 ) p6kpu.set(0o1, 0o0, 0o0).addScaledVector(haga, -haga.x);
    p6kpu.normalize();
    const tapu = new THREE.Vector3().crossVectors(haga, p6kpu).normalize();
    const pal6Tip = 0o6/0o10;
    const pal6Sefi = vepat6 < pal6Tip ? 0o1
      : Math.sqrt( Math.max( 0o0,
        0o1 - Math.pow( ( vepat6 - pal6Tip ) / ( 0o1 - pal6Tip ), 0o2 ) ) );
    const pal6 = Math.min( 0o1, 0o3/0o4 + vepat6 * 0o2 ) * pal6Sefi;
    for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 <= hacel2nu; hacel2nuBahaskek2++ ) {
      const tafkaq = hacel2nuBahaskek2 / hacel2nu * Math.PI * 0o2;
      const n2k = sost2.clone().addScaledVector(tapu, Math.cos(tafkaq) * sefini * pal6)
        .addScaledVector(p6kpu, Math.sin(tafkaq) * kof * pal6);
      haxekuxa.push(n2k.x, n2k.y, n2k.z);
      qan2k.push(hacel2nuBahaskek2 / hacel2nu, vepat6);
    }
  }
  for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 < hax2pa; hax2paBahaskek2++ ) {
    for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 < hacel2nu; hacel2nuBahaskek2++ ) {
      const n2kXaqadi = hax2paBahaskek2 * ( hacel2nu + 0o1 ) + hacel2nuBahaskek2;
      const n2kP2sadi = n2kXaqadi + 0o1, n2kT2xadi = n2kXaqadi + hacel2nu + 0o1, n2kKoto = n2kT2xadi + 0o1;
      havecax2lani.push(n2kXaqadi, n2kT2xadi, n2kP2sadi, n2kP2sadi, n2kT2xadi, n2kKoto);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}


export const N2K1AQL6DA = 0o155/0o100;

const SOST2TAFKAQXAQADI = 0o26/0o20;
const SOST2TAFKAQKOTO = 0o21/0o10;
const SOST2SOZASOST2 = 0o20/0o100;
const SOST2SOZAK6H6 = 0o44/0o100;
const SOST2SOZAL6DA = 0o32/0o100;
const SOST2K6H6VEM2 = 0o7/0o100;
const SOST2CA3AQ = 0o1/0o10;
const SOST2KOFTERU = 0o6/0o1000;
const SOST2KOFMALTIK = 0o14/0o1000;

function kf21aqSost2Vu( vepat6: number, tafkaqVem2: number ): THREE.Vector3 {
    const tafkaqPuf2 = SOST2TAFKAQXAQADI
        + ( SOST2TAFKAQKOTO - SOST2TAFKAQXAQADI ) * ( 0o1 - Math.cos(tafkaqVem2) ) / 0o2
        + SOST2K6H6VEM2 * ( 0o1 - Math.cos(tafkaqVem2 * 0o5) ) * 0o1/0o2
        - SOST2SOZASOST2 * Math.sin(tafkaqVem2) * Math.sin(tafkaqVem2)
        + SOST2SOZAK6H6 * Math.sin(tafkaqVem2) * Math.sin(tafkaqVem2)
        + SOST2SOZAL6DA * ( 0o1 - Math.cos(tafkaqVem2) ) / 0o2;
    const tafkaq = vepat6 * tafkaqPuf2;

    const ne3unakani = ( SOST2KOFTERU
        + ( SOST2KOFMALTIK - SOST2KOFTERU ) * ( 0o1 - vepat6 ) * ( 0o1 - vepat6 ) )
        * ( 0o1 - SOST2CA3AQ * Math.cos(tafkaqVem2 * 0o11) );
    const ka5ikH6w6 = H6W6KA5IK + ne3unakani * Math.sin(tafkaq);
    const l6da = H6W6L6DA + ka5ikH6w6 * Math.cos(tafkaq);
    const ka5ikHakek = ka5ikH6w6 * Math.sin(tafkaq);
    return new THREE.Vector3(Math.sin(tafkaqVem2) * ka5ikHakek, l6da, Math.cos(tafkaqVem2) * ka5ikHakek);
}

function kf21aqSost2Ceq(): THREE.BufferGeometry {
    const n2k1aqSefiVek2fe = 0o30, HACEL2NU = 0o40;
    const haxekuxa: number[] = [], tom6nu: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= n2k1aqSefiVek2fe; hax2paBahaskek2++ ) {
        const vepat6 = hax2paBahaskek2 / n2k1aqSefiVek2fe;
        for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 <= HACEL2NU; hacel2nuBahaskek2++ ) {
            const tafkaqVem2 = hacel2nuBahaskek2 / HACEL2NU * Math.PI * 0o2;
            const n2k = kf21aqSost2Vu(vepat6, tafkaqVem2);
            haxekuxa.push(n2k.x, n2k.y, n2k.z);
            const haxekuxa2 = n2k.clone().setY(n2k.y - H6W6L6DA).normalize();
            tom6nu.push(haxekuxa2.x, haxekuxa2.y, haxekuxa2.z);
            qan2k.push(n2k1aqQan2kSefi(tafkaqVem2), n2k1aqQan2kL6da(n2k.y));
        }
    }
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 < n2k1aqSefiVek2fe; hax2paBahaskek2++ ) {
        for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 < HACEL2NU; hacel2nuBahaskek2++ ) {
            const n2kXaqadi = hax2paBahaskek2 * ( HACEL2NU + 0o1 ) + hacel2nuBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
            const n2kT2xadi = n2kXaqadi + HACEL2NU + 0o1, n2kKoto = n2kT2xadi + 0o1;
            havecax2lani.push(n2kXaqadi, n2kKoto, n2kP2sadi, n2kXaqadi, n2kT2xadi, n2kKoto);
        }
    }
    return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k, tom6nu });
}

const SAFK2TERUV = 0o62/0o100;
const SAFK2COLXO = 0o4, SAFK2COLKOTO = 0o34;
const SAFK2VU = 0o16;
const SAFK2HEMSEFI = 0o71/0o400, SAFK2HEMJUFU = 0o63/0o400;
const SAFK2HEML6DA = 0o1, SAFK2HEMKOZONU = 0o30/0o100;

function kf21aqSafCeq(): THREE.BufferGeometry {
    const HACEL2NU = 0o40;
    const kol2nu = SAFK2COLKOTO - SAFK2COLXO + 0o1;
    const haxekuxa: number[] = [], tom6nu: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= SAFK2VU; hax2paBahaskek2++ ) {
        const vepat6 = hax2paBahaskek2 / SAFK2VU;
        const ves2 = vepat6 * vepat6 * ( 0o3 - 0o2 * vepat6 );
        const ves3 = vepat6 * vepat6 * vepat6;
        for ( let hacel2nuBahaskek2 = SAFK2COLXO; hacel2nuBahaskek2 <= SAFK2COLKOTO; hacel2nuBahaskek2++ ) {
            const tafkaqVem2 = hacel2nuBahaskek2 / HACEL2NU * Math.PI * 0o2;
            const teruN2k = kf21aqSost2Vu(SAFK2TERUV, tafkaqVem2);
            const kotoSefi = Math.sin(tafkaqVem2) * SAFK2HEMSEFI;
            const kotoJufu = Math.cos(tafkaqVem2) * SAFK2HEMJUFU;
            const kotoL6da = SAFK2HEML6DA
                + SAFK2HEMKOZONU * Math.pow( ( 0o1 + Math.cos(tafkaqVem2) ) / 0o2, 0o2 );
            const sefi = teruN2k.x + ( kotoSefi - teruN2k.x ) * ves3;
            const jufu = teruN2k.z + ( kotoJufu - teruN2k.z ) * ves3;
            const l6da = teruN2k.y + ( kotoL6da - teruN2k.y ) * ves2;
            haxekuxa.push(sefi, l6da, jufu);
            const tafkN2k = new THREE.Vector3(Math.cos(tafkaqVem2), 0o0, -Math.sin(tafkaqVem2));
            const ka5ikN2k = new THREE.Vector3(kotoSefi - teruN2k.x, kotoL6da - teruN2k.y,
                kotoJufu - teruN2k.z);
            const n2k = new THREE.Vector3().crossVectors(tafkN2k, ka5ikN2k).normalize();
            if ( n2k.x * sefi + n2k.z * jufu < 0o0 ) n2k.negate();
            tom6nu.push(n2k.x, n2k.y, n2k.z);
            qan2k.push(n2k1aqQan2kSefi(tafkaqVem2), n2k1aqQan2kL6da(l6da));
        }
    }
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 < SAFK2VU; hax2paBahaskek2++ ) {
        for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 < kol2nu - 0o1; hacel2nuBahaskek2++ ) {
            const n2kXaqadi = hax2paBahaskek2 * kol2nu + hacel2nuBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
            const n2kT2xadi = n2kXaqadi + kol2nu, n2kKoto = n2kT2xadi + 0o1;
            havecax2lani.push(n2kXaqadi, n2kT2xadi, n2kP2sadi, n2kP2sadi, n2kT2xadi, n2kKoto);
        }
    }
    return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k, tom6nu });
}

const n2k1aqHavecax2lani = new Map<string, THREE.BufferGeometry>();
export function kf2N2k1aqS2qenaCeq(haxe: TsaqHaxe): THREE.BufferGeometry {
  const ceqStoko = n2k1aqHavecax2lani.get(haxe.ksaka);
  if ( ceqStoko ) return ceqStoko;
  const hakek: THREE.BufferGeometry[] = [];

    hakek.push(kf21aqSost2Ceq());
    if ( haxe.ksaka === "saf" ) hakek.push(kf21aqSafCeq());
  const hazace = vakox2qKefoHakek(hakek);
  n2k1aqHavecax2lani.set(haxe.ksaka, hazace);
  return hazace;
}
