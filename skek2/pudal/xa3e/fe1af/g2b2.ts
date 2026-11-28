// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭɹ ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2HerbanKlinganCac2sex } from "../../../p6kpu/cac2sex/kxa-fe1af.js";

export const XA3EHAMASUROKVEM2 = 0o4;
const XA3EHAMASUROKKA5IK = 0o13/0o10;

interface TsiicaG2b2 {
  uStih2: THREE.IUniform;
  uCatahaq: THREE.IUniform;
  uHamasurok: THREE.IUniform;
}
const hatTsiicaG2b2: TsiicaG2b2[] = [];

export interface TsiicaHamasurok {
  raq?: number;
  kaq?: number;
  x?: number;
  z?: number;
  ka5ik?: number;
  g2sa?: number;
}

export interface TsiicaTanek {
  cakamaha: THREE.InstancedMesh;
  raqKozunu: number;
  kaqKxa: number;
  plosteq: number;

  gekare: THREE.BufferGeometry;
  malhatsiike: THREE.BufferGeometry;

  maltsiikeH6kuni: number;
  ka5ik: number;
  maltsiike: boolean;
}
export const hatTsiicaTanek: TsiicaTanek[] = [];

const XA3EMALTSIIKEH6KUNI = 0o6;

let tlakakaiTsiicaRaq = Infinity, tlakakaiTsiicaKaq = Infinity;
let tsiicaG2sai = true;

export function kf23ak2Xa3e(): void {
  tsiicaG2sai = true;
}

export interface TsiicaPukekHasukf2qani {
  slafCax2l?: boolean;
  l6da?: number;
  b6ke?: number;
  surok?: number;
}

let xaqadiTsiicaBacac2sex: THREE.CanvasTexture | null = null;

export function kf2Xa3ePukek(plosteq = 0o100,
  cac2sex?: THREE.CanvasTexture,
  hasukf2qani?: TsiicaPukekHasukf2qani ): THREE.MeshStandardMaterial {
  const kxaBacac2sex = cac2sex
    ?? ( xaqadiTsiicaBacac2sex ??= kf2HerbanKlinganCac2sex() );
  const uStih2 = { value: 0o0 };
  const uCatahaq = { value: new THREE.Vector2(0o0, 0o0) };
  const uTu5ekani = { value: plosteq };
  const uL6da = { value: hasukf2qani?.l6da ?? 0o1 };
  const uB6ke = { value: hasukf2qani?.b6ke ?? 0o7/0o100 };
  const uSurok = { value: hasukf2qani?.surok ?? 0o6/0o10 };
  const uHamasurok = { value: Array.from({ length: XA3EHAMASUROKVEM2 },
    () => new THREE.Vector4(0o0, 0o0, 0o0, 0o0)) };
  const pukek = new THREE.MeshStandardMaterial({
    map: kxaBacac2sex, side: THREE.DoubleSide,
    vertexColors: true, roughness: 0o1,
  });
  if ( hasukf2qani?.slafCax2l ) pukek.defines = { ...pukek.defines, XA3ESLAFCAX2L: "" };
  pukek.onBeforeCompile = ( s2k2p2ni ) => {
    s2k2p2ni.uniforms.uTsiicaStih2 = uStih2;
    s2k2p2ni.uniforms.uTsiicaCatahaq = uCatahaq;
    s2k2p2ni.uniforms.uTsiicaTu5ekani = uTu5ekani;
    s2k2p2ni.uniforms.uTsiicaL6da = uL6da;
    s2k2p2ni.uniforms.uTsiicaB6ke = uB6ke;
    s2k2p2ni.uniforms.uTsiicaSurok = uSurok;
    s2k2p2ni.uniforms.uTsiicaHamasurok = uHamasurok;
    s2k2p2ni.vertexShader = s2k2p2ni.vertexShader.replace(
      "#include <common>",
      `#include <common>
      uniform float uTsiicaStih2;
      uniform float uTsiicaTu5ekani;
      uniform float uTsiicaL6da;
      uniform float uTsiicaB6ke;
      uniform float uTsiicaSurok;
      uniform vec2 uTsiicaCatahaq;
      uniform vec4 uTsiicaHamasurok[ ${XA3EHAMASUROKVEM2} ];
      #ifdef XA3ESLAFCAX2L
        attribute vec2 tsiicaSlafCax2l;
      #endif`
    ).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      {
        // ⟨ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ , ꞙɭɿ , ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ , ꞙɭɿ , ⟅ ꞙɭı ,
        //   ⟅ ꞙɭɔ , ꞙɭɿ , ꞙɭı , ꞙɭı , ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
        vec3 tsiicaN2k = transformed;
        #ifdef USE_INSTANCING
          tsiicaN2k = ( modelMatrix * ( instanceMatrix * vec4( transformed, 1.0 ) ) ).xyz;
        #endif
        // ⟨ ſȷɔ ſᶘᴜʞ , ꞙɭц , instanceMatrix , ꞙɭı , ⟅ ꞙɭı ,
        //   ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ , ꞙɭɿ , }ʃɹƽ ( ɔ , ɔ , ɔ , ı ) ⟅ 📃 ⟩
        vec3 tsiicaKozunu = tsiicaN2k;
        #ifdef USE_INSTANCING
          tsiicaKozunu = ( modelMatrix * instanceMatrix[ 3 ] ).xyz;
        #endif
        float tsiicaH6kuni = distance( tsiicaKozunu.xz, uTsiicaCatahaq );
        float tsiicaH6w6 = 1.0 - smoothstep( uTsiicaTu5ekani * 0.75, uTsiicaTu5ekani, tsiicaH6kuni );
        // ⟨ j͑ʃɜ j͐ʃɹ ꞙɭɔ , ꞙɭı , ꞙɭı , ꞙɭɔ , ⟅
        //   ſȷɔ ſᶘᴜʞ , tsiicaH6w6 , ꞙɭı , ꞙɭı , ꞙɭɿ , ⟅
        //   j͑ʃɹ ŋᷠɹ , j͑ʃᴜ ſןɹ , ſɭᴜ ſןᴜ , ꞙɭɔ , ⟅ 📃 ⟩
        if ( tsiicaH6w6 > 0.0 ) {
          #ifdef XA3ESLAFCAX2L
            transformed.y += dot( tsiicaSlafCax2l, transformed.xz );
          #endif
          float tsiicaK6liq = clamp( transformed.y / uTsiicaL6da, 0.0, 1.0 );
          float tsiicaXafanitapu = tsiicaN2k.x * 0.53125 + tsiicaN2k.z * 0.3125;
          float tsiicaX6mi = sin( uTsiicaStih2 * 1.703125 + tsiicaXafanitapu )
            + 0.5 * sin( uTsiicaStih2 * 3.09375 + tsiicaXafanitapu * 1.90625 );
          transformed.x += tsiicaX6mi * uTsiicaB6ke * tsiicaK6liq * tsiicaK6liq;
          transformed.z += tsiicaX6mi * uTsiicaB6ke * 0.6455 * tsiicaK6liq * tsiicaK6liq;
          #ifdef USE_INSTANCING
            vec3 pusxa3unak = vec3( 0.0 );
            for ( int hamasurokK2fe = 0; hamasurokK2fe < ${XA3EHAMASUROKVEM2}; hamasurokK2fe ++ ) {
              vec4 surok = uTsiicaHamasurok[ hamasurokK2fe ];
              if ( surok.w <= 0.0 ) continue;
              vec2 pusxaRaqKaq = tsiicaN2k.xz - surok.xy;
              float pusxaH6kuni = length( pusxaRaqKaq );
              if ( pusxaH6kuni >= surok.z ) continue;
              vec2 pusxaC2w2q = pusxaRaqKaq / max( pusxaH6kuni, 0.0001 );
              float pusxaS2karanu = 1.0 - pusxaH6kuni / surok.z;
              pusxaS2karanu *= pusxaS2karanu;
              float pusxaX6mi = 1.0 + 0.25 * sin( uTsiicaStih2 * 7.0 - pusxaH6kuni * 4.0 );
              pusxa3unak += vec3( pusxaC2w2q.x, -0.6, pusxaC2w2q.y )
                * ( surok.w * pusxaS2karanu * pusxaX6mi );
            }
            // ⟨ mat3 , ꞙɭɩ ɭʃɜᴜ̩ ɭʃɜƽ , ſɭᴜ ſןᴜ ,
            //   j͑ʃᴜ ſןɹ , ꞙɭɔ , ꞙɭı , j͑ʃᴜ ſɭᴜ , ⟅ ꞙɭı ꞙɭɔ
            //   , ꞙɭɔ , ꞙɭı , ⟅ 📃 ⟩
            if ( dot( pusxa3unak, pusxa3unak ) > 0.0 ) {
              mat3 pusxaRaqaQoxa = mat3( instanceMatrix );
              vec3 pusxaHafeRaqa = vec3( dot( pusxaRaqaQoxa[ 0 ], pusxa3unak ), dot( pusxaRaqaQoxa[ 1 ], pusxa3unak ),
                dot( pusxaRaqaQoxa[ 2 ], pusxa3unak ) )
              / vec3( dot( pusxaRaqaQoxa[ 0 ], pusxaRaqaQoxa[ 0 ] ), dot( pusxaRaqaQoxa[ 1 ], pusxaRaqaQoxa[ 1 ] ),
                dot( pusxaRaqaQoxa[ 2 ], pusxaRaqaQoxa[ 2 ] ) );
              transformed += pusxaHafeRaqa * ( uTsiicaSurok * tsiicaK6liq * tsiicaK6liq );
            }
          #endif
        }
        transformed *= tsiicaH6w6;
      }`
    );
  };
  hatTsiicaG2b2.push({ uStih2, uCatahaq, uHamasurok });
  return pukek;
}

export function tlak2Fe1af(stih2: number, raq: number, kaq: number,
  hasurok?: readonly TsiicaHamasurok[]): void {
  const vem2 = hasurok === undefined ? 0o0 : Math.min(hasurok.length, XA3EHAMASUROKVEM2);
  for ( let tom6K2fe = 0o0; tom6K2fe < hatTsiicaG2b2.length; tom6K2fe++ ) {
    const g2b2 = hatTsiicaG2b2[tom6K2fe];
    g2b2.uStih2.value = stih2;
    ( g2b2.uCatahaq.value as THREE.Vector2 ).set(raq, kaq);
    const ghacamutsa = g2b2.uHamasurok.value as THREE.Vector4[];
    for ( let hamasurokK2fe = 0o0; hamasurokK2fe < XA3EHAMASUROKVEM2; hamasurokK2fe++ ) {
      const gcamutsa = ghacamutsa[hamasurokK2fe];
      if ( hamasurokK2fe >= vem2 ) { gcamutsa.set(0o0, 0o0, 0o0, 0o0); continue; }
      const surok = hasurok![hamasurokK2fe];
      gcamutsa.set(surok.raq ?? surok.x ?? 0o0, surok.kaq ?? surok.z ?? 0o0,
        surok.ka5ik ?? XA3EHAMASUROKKA5IK, surok.g2sa ?? 0o1);
    }
  }

  if ( !tsiicaG2sai && raq === tlakakaiTsiicaRaq && kaq === tlakakaiTsiicaKaq ) return;
  tsiicaG2sai = false;
  tlakakaiTsiicaRaq = raq; tlakakaiTsiicaKaq = kaq;
  for ( let tom6K2fe = 0o0; tom6K2fe < hatTsiicaTanek.length; tom6K2fe++ ) {
    const tanek = hatTsiicaTanek[tom6K2fe];
    const raqH6kuni = tanek.raqKozunu - raq, kaqH6kuni = tanek.kaqKxa - kaq;
    const h6kuniKcakca = raqH6kuni * raqH6kuni + kaqH6kuni * kaqH6kuni;
    const plosteq = tanek.plosteq;
    tanek.cakamaha.visible = h6kuniKcakca <= plosteq * plosteq;
    if ( !tanek.cakamaha.visible ) continue;

    const maltsiikeH6kuni = tanek.maltsiikeH6kuni + tanek.ka5ik
      + ( tanek.maltsiike ? -XA3EMALTSIIKEH6KUNI : XA3EMALTSIIKEH6KUNI );
    const maltsiike = h6kuniKcakca > maltsiikeH6kuni * maltsiikeH6kuni;
    if ( maltsiike !== tanek.maltsiike ) {
      tanek.maltsiike = maltsiike;
      tanek.cakamaha.geometry = maltsiike ? tanek.malhatsiike : tanek.gekare;
    }
  }
}
