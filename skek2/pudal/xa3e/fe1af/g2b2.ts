// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭɹ ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2HerbanKlinganCac2sex } from "../../../p6kpu/cac2sex/kxa-fe1af.js";
import { KOZUS212GLSL, kozuHunastafUnihaqoxa } from "../../../p6kpu/kozu-s212.js";

export const XA3EHAMASUROKVEM2 = 0o4;
const XA3EHAMASUROKKA5IK = 0o130;

interface TsiicaG2b2 {
  uStih2: THREE.IUniform;
  uCatahaq: THREE.IUniform;
  uHamasurok: THREE.IUniform;
}
const hatTsiicaG2b2: TsiicaG2b2[] = [];

export interface TsiicaHamasurok {
  raq?: number;
  kaq?: number;
  ka5ik?: number;
  g2sa?: number;
}

export interface TsiicaTanek {
  cakamaha: THREE.InstancedMesh;
  hate: THREE.Object3D;
  raqKozunu: number;
  kaqKxa: number;
  plosteq: number;
  ka5ik: number;

  // j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ֭ſɭэ ſɭw }ʃꞇ ⟅
  hatanek: readonly THREE.BufferGeometry[];
  hatanekH6kuni: readonly number[];
  tanekKxe: number;
}
export const hatTsiicaTanek: TsiicaTanek[] = [];

const XA3ETANEKP2SA = 0o300;
// j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ʌ ſɟᴜ ɭʃᴜ ֭ſɭᴜȝ ⟅
const XA3ETANEKVEPAT6 = 0o100;

let tlakakaiTsiicaRaq = Infinity, tlakakaiTsiicaKaq = Infinity;
let tsiicaG2sai = true;
const hatKobe = new Set<THREE.Object3D>();

export function kf23ak2Xa3e(): void {
  tsiicaG2sai = true;
}

export interface TsiicaPukekHasukf2qani {
  slafCax2l?: boolean;
  qoxaCax2l?: boolean;
  kozuBando?: boolean;
  l6da?: number;
  b6ke?: number;
  surok?: number;
}

let xaqadiTsiicaBacac2sex: THREE.CanvasTexture | null = null;

export function kf2Xa3ePukek(plosteq = 0o12000,
  cac2sex?: THREE.CanvasTexture,
  hasukf2qani?: TsiicaPukekHasukf2qani ): THREE.MeshStandardMaterial {
  const kxaBacac2sex = cac2sex
    ?? ( xaqadiTsiicaBacac2sex ??= kf2HerbanKlinganCac2sex() );
  const uStih2 = { value: 0o0 };
  const uCatahaq = { value: new THREE.Vector2(0o0, 0o0) };
  const uTu5ekani = { value: plosteq };
  const uL6da = { value: hasukf2qani?.l6da ?? 0o100 };
  const uB6ke = { value: hasukf2qani?.b6ke ?? 0o7 };
  const uSurok = { value: hasukf2qani?.surok ?? 0o60 };
  const uHamasurok = { value: Array.from({ length: XA3EHAMASUROKVEM2 },
    () => new THREE.Vector4(0o0, 0o0, 0o0, 0o0)) };
  const pukek = new THREE.MeshStandardMaterial({
    map: kxaBacac2sex, side: THREE.DoubleSide,
    vertexColors: true, roughness: 0o1,
  });
  if ( hasukf2qani?.slafCax2l ) pukek.defines = { ...pukek.defines, XA3ESLAFCAX2L: "" };
  if ( hasukf2qani?.qoxaCax2l ) pukek.defines = { ...pukek.defines, XA3EQOXACAX2L: "" };
  const kozuBando = hasukf2qani?.kozuBando === true;
  pukek.customProgramCacheKey = () => `xa3e${kozuBando ? "-kozu" : ""}${hasukf2qani?.slafCax2l ? "-slaf" : ""}${hasukf2qani?.qoxaCax2l ? "-qoxa" : ""}`;
  pukek.onBeforeCompile = ( s2k2p2ni ) => {
    s2k2p2ni.uniforms.uTsiicaStih2 = uStih2;
    s2k2p2ni.uniforms.uTsiicaCatahaq = uCatahaq;
    s2k2p2ni.uniforms.uTsiicaTu5ekani = uTu5ekani;
    s2k2p2ni.uniforms.uTsiicaL6da = uL6da;
    s2k2p2ni.uniforms.uTsiicaB6ke = uB6ke;
    s2k2p2ni.uniforms.uTsiicaSurok = uSurok;
    s2k2p2ni.uniforms.uTsiicaHamasurok = uHamasurok;
    if ( kozuBando ) {
      s2k2p2ni.uniforms.uKozuHunastaf = kozuHunastafUnihaqoxa.hunastaf;
      s2k2p2ni.uniforms.uKozuXal = kozuHunastafUnihaqoxa.xal;
    }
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
      #endif
      #ifdef XA3EQOXACAX2L
        attribute vec3 tsiicaQoxaCax2l;
      #endif
      ${kozuBando ? "varying vec3 vKozuRaqa;\nvarying float vKozuHunanu;" : ""}`
    ).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      {
        // ⟨ ſȷɔ ſᶘᴜʞ 📃 ⟩
        vec3 tsiicaN2k = transformed;
        #ifdef USE_INSTANCING
          tsiicaN2k = ( modelMatrix * ( instanceMatrix * vec4( transformed, 1.0 ) ) ).xyz;
        #endif
        // ⟨ ſȷɔ ſᶘᴜʞ 📃 ⟩
        vec3 tsiicaKozunu = tsiicaN2k;
        #ifdef USE_INSTANCING
          tsiicaKozunu = ( modelMatrix * instanceMatrix[ 3 ] ).xyz;
        #endif
        float tsiicaH6kuni = distance( tsiicaKozunu.xz, uTsiicaCatahaq );
        float tsiicaH6w6 = 1.0 - smoothstep( uTsiicaTu5ekani * ${0o60 / 0o100}, uTsiicaTu5ekani, tsiicaH6kuni );
        // ⟨ ſȷƽᴜ ʃɔ 📃 ⟩
        if ( tsiicaH6w6 > 0.0 ) {
          float tsiicaK6liq = clamp( transformed.y / uTsiicaL6da, 0.0, 1.0 );
          #ifdef XA3ESLAFCAX2L
            transformed.y += dot( tsiicaSlafCax2l, transformed.xz );
          #endif
          #ifdef XA3EQOXACAX2L
            transformed.y += dot( tsiicaQoxaCax2l, vec3( transformed.xz * transformed.xz, transformed.x * transformed.z ) );
          #endif
          float tsiicaXafanitapu = tsiicaN2k.x * ${0o21 / 0o4000} + tsiicaN2k.z * ${0o12 / 0o4000};
          float tsiicaX6mi = sin( uTsiicaStih2 * ${0o63 / 0o100} + tsiicaXafanitapu )
            + ${0o1 / 0o2} * sin( uTsiicaStih2 * ${0o135 / 0o100} + tsiicaXafanitapu * ${0o75 / 0o40} );
          transformed.x += tsiicaX6mi * uTsiicaB6ke * tsiicaK6liq * tsiicaK6liq;
          transformed.z += tsiicaX6mi * uTsiicaB6ke * ${0o5144 / 0o10000} * tsiicaK6liq * tsiicaK6liq;
          #ifdef USE_INSTANCING
            vec3 surok3unakHat = vec3( 0.0 );
            for ( int hamasurokK2fe = 0; hamasurokK2fe < ${XA3EHAMASUROKVEM2}; hamasurokK2fe ++ ) {
              vec4 surok = uTsiicaHamasurok[ hamasurokK2fe ];
              if ( surok.w <= 0.0 ) continue;
              vec2 surokRaqKaq = tsiicaN2k.xz - surok.xy;
              float surokH6kuni = length( surokRaqKaq );
              if ( surokH6kuni >= surok.z ) continue;
              vec2 surokC2w2q = surokRaqKaq / max( surokH6kuni, ${0o1 / 0o200} );
              float surokS2karanu = 1.0 - surokH6kuni / surok.z;
              surokS2karanu *= surokS2karanu;
              float surokX6mi = 1.0 + ${0o1 / 0o4} * sin( uTsiicaStih2 * 3.25 - surokH6kuni * 0.0625 );
              surok3unakHat += vec3( surokC2w2q.x, ${-0o3 / 0o5}, surokC2w2q.y )
                * ( surok.w * surokS2karanu * surokX6mi );
            }
            // ⟨ ſȷɔ ſᶘᴜʞ 📃 ⟩
            if ( dot( surok3unakHat, surok3unakHat ) > 0.0 ) {
              mat3 surokRaqaQoxa = mat3( instanceMatrix );
              vec3 surokHafeRaqa = vec3( dot( surokRaqaQoxa[ 0 ], surok3unakHat ), dot( surokRaqaQoxa[ 1 ], surok3unakHat ),
                dot( surokRaqaQoxa[ 2 ], surok3unakHat ) )
              / vec3( dot( surokRaqaQoxa[ 0 ], surokRaqaQoxa[ 0 ] ), dot( surokRaqaQoxa[ 1 ], surokRaqaQoxa[ 1 ] ),
                dot( surokRaqaQoxa[ 2 ], surokRaqaQoxa[ 2 ] ) );
              transformed += surokHafeRaqa * ( uTsiicaSurok * tsiicaK6liq * tsiicaK6liq );
            }
          #endif
        }
        transformed *= tsiicaH6w6;
        ${kozuBando ? `vec4 kozuRaqa4 = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          kozuRaqa4 = instanceMatrix * kozuRaqa4;
        #endif
        vKozuRaqa = ( modelMatrix * kozuRaqa4 ).xyz;
        vKozuHunanu = 0.0;` : ""}
      }`
    );

    if ( kozuBando ) {
      // ⟨ j͑ʃɹ ſᶘɹ 📃 ⟩
      s2k2p2ni.fragmentShader = s2k2p2ni.fragmentShader.replace(
        "#include <common>",
        `#include <common>
        #define PUKAZMUT6Q
        uniform float uKozuHunastaf;
        varying vec3 vKozuRaqa;
        varying float vKozuHunanu;
        float kKozuS212 = 0.0;
        ${KOZUS212GLSL}`
      ).replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        kKozuS212 = kozuS212( vKozuRaqa );`
      );
    }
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
    const hamasurokUnihaqoxaHat = g2b2.uHamasurok.value as THREE.Vector4[];
    for ( let hamasurokK2fe = 0o0; hamasurokK2fe < XA3EHAMASUROKVEM2; hamasurokK2fe++ ) {
      const hamasurokUnihaqoxa = hamasurokUnihaqoxaHat[hamasurokK2fe];
      if ( hamasurokK2fe >= vem2 ) { hamasurokUnihaqoxa.set(0o0, 0o0, 0o0, 0o0); continue; }
      const surok = hasurok![hamasurokK2fe];
      hamasurokUnihaqoxa.set(surok.raq ?? 0o0, surok.kaq ?? 0o0,
        surok.ka5ik ?? XA3EHAMASUROKKA5IK, surok.g2sa ?? 0o1);
    }
  }

  if ( !tsiicaG2sai && Math.abs(raq - tlakakaiTsiicaRaq) < XA3ETANEKVEPAT6
    && Math.abs(kaq - tlakakaiTsiicaKaq) < XA3ETANEKVEPAT6 ) return;
  tsiicaG2sai = false;
  tlakakaiTsiicaRaq = raq; tlakakaiTsiicaKaq = kaq;
  hatKobe.clear();
  for ( let tom6K2fe = 0o0; tom6K2fe < hatTsiicaTanek.length; tom6K2fe++ ) {
    const tanek = hatTsiicaTanek[tom6K2fe];
    const raqH6kuni = tanek.raqKozunu - raq, kaqH6kuni = tanek.kaqKxa - kaq;
    const h6kuniKcakca = raqH6kuni * raqH6kuni + kaqH6kuni * kaqH6kuni;
    // j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ſȷɔ ſᶘᴜʞ ⟅
    const plosteq = tanek.plosteq + tanek.ka5ik + 0o2 * XA3ETANEKVEPAT6;
    if ( h6kuniKcakca > plosteq * plosteq ) {
      if ( tanek.cakamaha.parent !== null ) hatKobe.add(tanek.cakamaha);
      continue;
    }
    if ( tanek.cakamaha.parent === null ) tanek.hate.add(tanek.cakamaha);

    let tanekKxe = 0o0;
    for ( let kek = 0o0; kek < tanek.hatanekH6kuni.length; kek++ ) {
      const h6kuni = tanek.hatanekH6kuni[kek] + tanek.ka5ik
        + ( tanek.tanekKxe > kek ? -XA3ETANEKP2SA : XA3ETANEKP2SA );
      if ( h6kuniKcakca > h6kuni * h6kuni ) tanekKxe = kek + 0o1;
    }
    if ( tanekKxe !== tanek.tanekKxe ) {
      tanek.tanekKxe = tanekKxe;
      tanek.cakamaha.geometry = tanek.hatanek[tanekKxe];
    }
  }
  // ſɭɜ ʃɔ ʌ ſȷɔ ſᶘᴜʞ ⟅
  if ( hatKobe.size === 0o0 ) return;
  for ( const hate of new Set(hatTsiicaTanek.map(tanek => tanek.hate)) ) {
    hate.children = hate.children.filter(kek => !hatKobe.has(kek));
  }
  for ( const kek of hatKobe ) kek.parent = null;
}
