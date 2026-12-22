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



export const N2K1AQL6DA = 0o160/0o100;

const SOST2TAFKAQXAQADI = 0o24/0o20;
const SOST2TAFKAQKOTO = 0o21/0o10;
const SOST2SOZASOST2 = 0o20/0o100;
const SOST2SOZAK6H6 = 0o44/0o100;
const SOST2SOZAL6DA = 0o32/0o100;
const SOST2K6H6VEM2 = 0o7/0o100;
const SOST2CA3AQ = 0o1/0o10;
const SOST2KOFTERU = 0o6/0o1000;
const SOST2KOFMALTIK = 0o14/0o1000;

const PUF2SOST2 = 0o6/0o100;
function kf21aqSost2Vu( vepat6: number, tafkaqVem2: number, puf2 = false ): THREE.Vector3 {
    const tafkaqPuf2 = SOST2TAFKAQXAQADI
        + ( SOST2TAFKAQKOTO - SOST2TAFKAQXAQADI ) * ( 0o1 - Math.cos(tafkaqVem2) ) / 0o2
        + SOST2K6H6VEM2 * ( 0o1 - Math.cos(tafkaqVem2 * 0o5) ) * 0o1/0o2
        - SOST2SOZASOST2 * Math.sin(tafkaqVem2) * Math.sin(tafkaqVem2)
        + SOST2SOZAK6H6 * Math.sin(tafkaqVem2) * Math.sin(tafkaqVem2)
        + SOST2SOZAL6DA * ( 0o1 - Math.cos(tafkaqVem2) ) / 0o2;
    const tafkaq = vepat6 * tafkaqPuf2;

    const ne3unakani = ( SOST2KOFTERU
        + ( SOST2KOFMALTIK - SOST2KOFTERU ) * ( 0o1 - vepat6 ) * ( 0o1 - vepat6 ) )
        * ( 0o1 - SOST2CA3AQ * ( 0o1/0o4 + 0o3/0o4 * Math.sin(vepat6 * Math.PI) )
          * Math.cos(tafkaqVem2 * 0o13) )
        * ( 0o1 - 0o1/0o24 * Math.cos(tafkaqVem2 * 0o7 + ( 0o1 - vepat6 ) * 0o6) );
    const ka5ikH6w6 = H6W6KA5IK + ne3unakani * Math.sin(tafkaq);
    const l6da = H6W6L6DA + ka5ikH6w6 * Math.cos(tafkaq);
    const ka5ikHakek = ka5ikH6w6 * Math.sin(tafkaq);
    const n2k = new THREE.Vector3(Math.sin(tafkaqVem2) * ka5ikHakek, l6da, Math.cos(tafkaqVem2) * ka5ikHakek);
    if ( puf2 ) {
        const puf2Vem2 = Math.max(0o0, Math.cos(tafkaqVem2));
        n2k.z *= 0o1 - PUF2SOST2 * puf2Vem2 * puf2Vem2;
    }
    return n2k;
}

function kf21aqSost2Ceq( puf2 = false ): THREE.BufferGeometry {
    const n2k1aqSefiVek2fe = 0o34, HACEL2NU = 0o60;
    const haxekuxa: number[] = [], tom6nu: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= n2k1aqSefiVek2fe; hax2paBahaskek2++ ) {
        const vepat6 = hax2paBahaskek2 / n2k1aqSefiVek2fe;
        for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 <= HACEL2NU; hacel2nuBahaskek2++ ) {
            const tafkaqVem2 = hacel2nuBahaskek2 / HACEL2NU * Math.PI * 0o2;
            const n2k = kf21aqSost2Vu(vepat6, tafkaqVem2, puf2);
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

const SAFK2SPAN = Math.PI;
const SAFK2HACEL2NU = 0o50;
const SAFK2HEMKOZONU = 0o24/0o200;

export function kf2N2k1aqSafCeq(): THREE.BufferGeometry {
    const kol2nu = SAFK2HACEL2NU + 0o1;
    const SAFK2VEK2FE = 0o44;
    const SAFK2WEPOV = 0o1/0o2;
    const SAFK21AQKOF = 0o12/0o1000;
    const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    const kf2KofN2k = ( n2k: THREE.Vector3, kof: number, hemSefiKof: number ): THREE.Vector3 => {
        const kozuX = n2k.x, kozuL6da = n2k.y - H6W6L6DA, kozuJufu = n2k.z;
        const h6tuni3 = Math.hypot(kozuX, kozuL6da, kozuJufu);
        const kofVem2 = h6tuni3 > 0o1/0o1000 ? kof / h6tuni3 : 0o0;
        return new THREE.Vector3(n2k.x * ( 0o1 + kofVem2 ), n2k.y + kozuL6da * kofVem2,
            n2k.z * ( 0o1 + kofVem2 ) - 0o14/0o1000 * hemSefiKof);
    };
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 <= SAFK2VEK2FE; hax2paBahaskek2++ ) {
        const vepat6 = hax2paBahaskek2 / SAFK2VEK2FE;
        for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 <= SAFK2HACEL2NU; hacel2nuBahaskek2++ ) {
            const vep2Vem2 = - 0o1 + 0o2 * hacel2nuBahaskek2 / SAFK2HACEL2NU;
            const tafkaqVem2 = Math.PI + vep2Vem2 * SAFK2SPAN;
            const hemSefi = Math.sin(tafkaqVem2) * SAFK2HEMKOZONU * ( 0o1 - 0o5/0o20 * vep2Vem2 * vep2Vem2 );
            const hemJufu = - 0o12/0o100 - 0o5/0o100 * Math.cos(vep2Vem2 * SAFK2SPAN)
                - 0o1/0o100 * Math.cos(vep2Vem2 * Math.PI * 0o2 + 0o3/0o10) * vep2Vem2 * vep2Vem2;
            const hemL6da = 0o40/0o100 + 0o7/0o100 * vep2Vem2 * vep2Vem2
                - 0o3/0o100 * Math.cos(vep2Vem2 * Math.PI * 0o3) * ( 0o1 - 0o4/0o10 * vep2Vem2 * vep2Vem2 )
                + 0o1/0o100 * Math.cos(vep2Vem2 * Math.PI * 0o5 + 0o4/0o10);
            const hemSefiKof = 0o1/0o2 - 0o1/0o2 * Math.cos(tafkaqVem2);
            const sakKof = hemSefiKof;
            const sakVepat6 = 0o4/0o5 + 0o1/0o5 * hemSefiKof;
            const vepat6Kof = Math.max(0o0, Math.min(0o1, ( hemSefiKof - 0o1/0o4 ) / ( 0o1/0o2 - 0o1/0o4 )));
            const vepat6Vem2 = vepat6Kof * vepat6Kof * ( 0o3 - 0o2 * vepat6Kof );
            const vepKof = Math.min(0o1, vepat6 / SAFK2WEPOV);
            const hemKofL6da = Math.min(0o1, vepKof * 0o2);
            const sost2N2k = kf2KofN2k(kf21aqSost2Vu(vepKof * sakVepat6, tafkaqVem2, false), SAFK21AQKOF * hemKofL6da * sakKof, hemSefiKof * hemKofL6da);
            sost2N2k.z -= 0o60/0o1000 * Math.pow(vepKof, 0o4) * hemSefiKof;
            let sefi = sost2N2k.x, l6da = sost2N2k.y, jufu = sost2N2k.z;
            if ( vepat6 > SAFK2WEPOV ) {
                const koskVem2 = kf2KofN2k(kf21aqSost2Vu(sakVepat6, tafkaqVem2, false), SAFK21AQKOF * sakKof, hemSefiKof);
                koskVem2.z -= 0o60/0o1000 * hemSefiKof;
                const hax2paVem2 = ( vepat6 - SAFK2WEPOV ) / ( 0o1 - SAFK2WEPOV ) * vepat6Vem2;
                const tafkaqPuf2 = Math.sin(vep2Vem2 * Math.PI * 0o3 + vepat6 * 0o2 + 0o5/0o10);
                const hax2paPuf2 = hax2paVem2 * hax2paVem2;
                const hax2paKof = Math.cos(vep2Vem2 * 0o2);
                const hax2paZ = hax2paVem2;
                sefi = koskVem2.x + ( hemSefi - koskVem2.x ) * hax2paVem2
                    + 0o4/0o1000 * tafkaqPuf2 * hax2paVem2 * vep2Vem2
                    + 0o11/0o1000 * hax2paVem2 * Math.sin(hax2paVem2 * Math.PI * 0o2) * hax2paKof;
                jufu = koskVem2.z + ( hemJufu - koskVem2.z ) * hax2paZ
                    - 0o10/0o1000 * ( 0o1/0o2 + 0o1/0o2 * tafkaqPuf2 ) * hax2paVem2
                    + 0o1/0o200 * Math.sin(vep2Vem2 * Math.PI * 0o5) * hax2paPuf2
                    + 0o10/0o1000 * hax2paVem2 * Math.sin(hax2paVem2 * Math.PI * 0o2 + 0o5/0o10) * ( 0o1 + 0o1/0o2 * hax2paKof );
                l6da = koskVem2.y + ( hemL6da - koskVem2.y ) * hax2paVem2
                    + 0o1/0o100 * Math.cos(vep2Vem2 * Math.PI * 0o5) * hax2paPuf2;
            }
            haxekuxa.push(sefi, l6da, jufu);
            qan2k.push(n2k1aqQan2kSefi(tafkaqVem2), n2k1aqQan2kL6da(l6da));
        }
    }
    for ( let hax2paBahaskek2 = 0o0; hax2paBahaskek2 < SAFK2VEK2FE; hax2paBahaskek2++ ) {
        for ( let hacel2nuBahaskek2 = 0o0; hacel2nuBahaskek2 < kol2nu - 0o1; hacel2nuBahaskek2++ ) {
            const n2kXaqadi = hax2paBahaskek2 * kol2nu + hacel2nuBahaskek2, n2kP2sadi = n2kXaqadi + 0o1;
            const n2kT2xadi = n2kXaqadi + kol2nu, n2kKoto = n2kT2xadi + 0o1;
            havecax2lani.push(n2kXaqadi, n2kT2xadi, n2kP2sadi, n2kP2sadi, n2kT2xadi, n2kKoto);
        }
    }
    return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

const n2k1aqHavecax2lani = new Map<string, THREE.BufferGeometry>();
export function kf2N2k1aqS2qenaCeq(haxe: TsaqHaxe): THREE.BufferGeometry {
  const ceqStoko = n2k1aqHavecax2lani.get(haxe.ksaka);
  if ( ceqStoko ) return ceqStoko;
  const hakek: THREE.BufferGeometry[] = [];

    const puf2 = haxe.ksaka !== "saf";
    hakek.push(kf21aqSost2Ceq(puf2));
  const hazace = vakox2qKefoHakek(hakek);
  n2k1aqHavecax2lani.set(haxe.ksaka, hazace);
  return hazace;
}
