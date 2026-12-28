// ≺⧼ ſᶘᴜȝ 🧵 ⧽≻
import * as THREE from "three";
import { kf2HaranCac2sex } from "../../p6kpu/cac2sex/1aq.js";
import { veb6qaiWeh2 } from "../../p6kpu/haweh2.js";
import { HATSAQSAK, TSAQF2F, TSAQSOHOK, TSAQWEH2KOTO, TSAQWEH2KOZUNU, kf2TsaqSakCeq } from "./1aqsak.js";
import type { TsaqSak, TsaqSakCeq } from "./1aqsak.js";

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

// ⟪ ᶅſɔ ֭ſɭɹ ʌ ſɭɔ˞ɹ ʃw 📃 ⟫

const KS2BUWOPOGLSL = `
attribute vec4 ks2buWeh2;
attribute vec3 ks2buN2k;
varying vec4 ks2buWeh2Koto;
varying vec3 ks2buN2kKoto;
`;
const KS2BUGLSL = `
varying vec4 ks2buWeh2Koto;
varying vec3 ks2buN2kKoto;
const mat3 KS2BUSAXE = mat3( 0.4122214708, 0.2119034982, 0.0883024619, 0.5363325363, 0.6806995451, 0.2817188376, 0.0514459929, 0.1073969566, 0.6299787005 );
const mat3 KS2BUKOTO = mat3( 4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147, 0.2309699292, -0.3413193965, 1.7076147010 );
vec3 ks2buKaq( vec3 vem2 ) { return pow( max( KS2BUSAXE * vem2, 0.0 ), vec3( 1.0 / 3.0 ) ); }
vec3 vefalKs2bu( vec3 weh2Kozunu ) {
  if ( ks2buWeh2Koto.a < 2.0 ) return weh2Kozunu;
  float vepat6 = ks2buN2kKoto.x - ks2buN2kKoto.z * ( 1.0 - ks2buN2kKoto.y * ks2buN2kKoto.y );
  float sefini = clamp( fwidth( vepat6 ), 0.0001, 1.0 ), kek = floor( vepat6 ), kanto = clamp( ( vepat6 - kek - 1.0 + sefini ) / sefini, 0.0, 1.0 );
  float vem2 = clamp( kek + 1.0 + kanto, 0.0, ks2buWeh2Koto.a - 1.0 ) / ( ks2buWeh2Koto.a - 1.0 );
  vec3 kox2q = mix( ks2buKaq( weh2Kozunu ), ks2buKaq( ks2buWeh2Koto.rgb ), vem2 );
  vec4 weh2 = sRGBTransferOETF( vec4( clamp( KS2BUKOTO * ( kox2q * kox2q * kox2q ), 0.0, 1.0 ), 1.0 ) );
  return sRGBTransferEOTF( vec4( floor( weh2.rgb * 255.0 / 8.0 + 0.5 ) * 8.0 / 255.0, 1.0 ) ).rgb;
}
`;

function k2fKs2buPukek( pukek: THREE.MeshToonMaterial ): THREE.MeshToonMaterial {
  pukek.onBeforeCompile = ( hakek ) => {
    hakek.vertexShader = KS2BUWOPOGLSL + hakek.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  ks2buWeh2Koto = ks2buWeh2;\n  ks2buN2kKoto = ks2buN2k;");
    hakek.fragmentShader = KS2BUGLSL + hakek.fragmentShader.replace("#include <color_fragment>", "diffuseColor *= vec4( vefalKs2bu( vColor.rgb ), vColor.a );");
  };
  pukek.customProgramCacheKey = () => "tsaqKs2bu";
  return pukek;
}

let tsaqWeh2PukekStoko: THREE.MeshToonMaterial | null = null;
export function tsaqWeh2Pukek(): THREE.MeshToonMaterial {
  tsaqWeh2PukekStoko ??= k2fKs2buPukek(new THREE.MeshToonMaterial({ vertexColors: true, map: kf2HaranCac2sex(), gradientMap: kf2N2k1aqVem2Tahaq(), side: THREE.DoubleSide }));
  return tsaqWeh2PukekStoko;
}

let tsaqSohokPukekStoko: THREE.MeshToonMaterial | null = null;
export function tsaqSohokPukek(): THREE.MeshToonMaterial {
  tsaqSohokPukekStoko ??= k2fKs2buPukek(new THREE.MeshToonMaterial({ vertexColors: true, map: kf2HaranCac2sex(), gradientMap: kf2N2k1aqVem2Tahaq(), side: THREE.DoubleSide, transparent: true }));
  return tsaqSohokPukekStoko;
}

export const N2K1AQL6DA = 0o160;

// ⟨ ſᶘᴜȝ ʌ ſɟɔȝ 📃 ⟩
const HATSAQCEQ = new Map<string, TsaqSakCeq>();

export const tsaqSakCa3aq = ( hasak: readonly TsaqSak[], weh2: number, tal2teHunaq: number ): string =>
  tal2teHunaq + ":" + hasak.map(sak => sak.join(",")).join(";") + ( hasak.some(sak => sak[TSAQWEH2KOZUNU] >= 0o0 || sak[TSAQWEH2KOTO] >= 0o0 || sak[TSAQSOHOK] > 0o0) ? "|" + weh2 : "" );

export function vefalHatsaqSak( ksaka: string ): readonly TsaqSak[] {
  return HATSAQSAK[ksaka] ?? HATSAQSAK.c2na1aq;
}

// ⟨ ſᶘᴜȝ ʌ ſ͔ɭꞇ ֭ſɭɹ 📃 ⟩
export const tsaqSakSakP2sa = ( hasak: readonly TsaqSak[] ): boolean => Object.values(HATSAQSAK).includes(hasak) && !hasak.some(sak => sak[TSAQF2F] > 0o0 && sak[TSAQSOHOK] > 0o0);

export function vefalTsaqCeq( hasak: readonly TsaqSak[], weh2: number, tal2teHunaq = 0o0 ): TsaqSakCeq {
  if ( !tsaqSakSakP2sa(hasak) ) return kf2TsaqSakCeq(hasak, weh2, tal2teHunaq);
  const ca3aq = tsaqSakCa3aq(hasak, weh2, tal2teHunaq), ceqStoko = HATSAQCEQ.get(ca3aq);
  if ( ceqStoko ) return ceqStoko;
  const ceq = kf2TsaqSakCeq(hasak, weh2, tal2teHunaq);
  HATSAQCEQ.set(ca3aq, ceq);
  return ceq;
}
