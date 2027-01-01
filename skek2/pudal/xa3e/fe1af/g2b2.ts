// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭɹ ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2HerbanKlinganCac2sex } from "../../../p6kpu/cac2sex/kxa-fe1af.js";
import { KOZUS212GLSL, KOZUXALGLSL, kozuHunastafUnihaqoxa, KAGANIPAL6 } from "../../../p6kpu/kozu-s212.js";
import { skek2Unihaqoxa, SKEK2SAXE } from "../../../../kanta/nala/skek2-raqa.js";
import { kozuVasakaUnihaqoxa } from "../../../../kanta/nala/kozu-vasaka.js";

export const XA3EHAMASUROKVEM2 = 0o4;
const XA3EHAMASUROKKA5IK = 0o130;
const XA3ESKEK2KOZUNU = 0o4, XA3ESKEK2KOTO = 0o30, XA3ESKEK2KOBE = 0o200;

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

const XA3ETANEKP2SA = 0o200;
const XA3ETANEKSAXEP2SA = 0o140;
// ɭʃɜ ᶅſɜ ʌ ſȷɔ ſᶘᴜʞ ⟅
export const XA3ETOWOCAX2L = [ "tsiicaSefiniTowo", "tsiicaTsiikeTowo", "tsiicaSost2Towo", "tsiicaSost2SefiniTowo" ] as const;
export const XA3ETOWOPLOSTEQ = 0o100;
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
  towoH6kuni?: readonly number[];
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
  const kozuBando = hasukf2qani?.kozuBando === true, towoH6kuni = hasukf2qani?.towoH6kuni;
  if ( towoH6kuni ) pukek.defines = { ...pukek.defines, XA3ETOWO: "" };
  const kf2Towo = ( p6zukani: number ): string => `vec4( ${towoH6kuni!.map(h6kuni => ( h6kuni * p6zukani ).toFixed(0o1)).join(", ")} )`;
  pukek.customProgramCacheKey = () => `xa3e${kozuBando ? "-kozu" : ""}${hasukf2qani?.slafCax2l ? "-slaf" : ""}${hasukf2qani?.qoxaCax2l ? "-qoxa" : ""}${towoH6kuni ? "-towo" : ""}`;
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
      s2k2p2ni.uniforms.uKozuS2k6h6 = kozuHunastafUnihaqoxa.s2k6h6;
      s2k2p2ni.uniforms.uSkek2H6kuni = skek2Unihaqoxa.h6kuni;
      s2k2p2ni.uniforms.uSkek2Raqa = skek2Unihaqoxa.raqa;
      s2k2p2ni.uniforms.uKozuVasaka = kozuVasakaUnihaqoxa.cac2sex;
      s2k2p2ni.uniforms.uKozuVasakaQoxa = kozuVasakaUnihaqoxa.qoxa;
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
      ${towoH6kuni ? `attribute vec4 tsiicaSefiniTowo;
      attribute vec4 tsiicaTsiikeTowo;
      attribute vec4 tsiicaSost2Towo;
      attribute vec2 tsiicaSost2SefiniTowo;` : ""}
      ${kozuBando ? `uniform sampler2D uSkek2H6kuni;\nuniform vec4 uSkek2Raqa;\nuniform highp sampler2D uKozuVasaka;\nuniform mat3 uKozuVasakaQoxa;\nuniform vec4 uKozuS2k6h6;\nvarying vec3 vKozuRaqa;\nvarying float vKozuHunanu;\nvarying vec3 vTsiicaKaye;\n${KOZUXALGLSL}` : ""}`
    ).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      ${kozuBando ? `vec3 tsiicaKata = vec3( transformed.x, 0.0, transformed.z );
      ${towoH6kuni ? `tsiicaKata.xz -= tsiicaSefiniTowo.xy * ${XA3ETOWOPLOSTEQ}.0;` : ""}
      #ifdef USE_INSTANCING
        tsiicaKata = ( instanceMatrix * vec4( tsiicaKata, 1.0 ) ).xyz;
      #endif
      tsiicaKata = ( modelMatrix * vec4( tsiicaKata, 1.0 ) ).xyz;` : ""}
      ${towoH6kuni ? `{
        // ⟨ ɭʃɜ ᶅſɜ ʌ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
        vec4 towoVem2 = smoothstep( ${kf2Towo(0o5/0o10)}, ${kf2Towo(0o1)},
          vec4( distance( ( modelMatrix * instanceMatrix[ 3 ] ).xz, uTsiicaCatahaq ) ) );
        float towoKobe = tsiicaTsiikeTowo.w * ${XA3ETOWOPLOSTEQ}.0;
        float towoSefini = 1.0 + dot( towoVem2, vec4( ${0o1/0o10}, ${0o1/0o4}, ${0o5/0o10}, ${0o3/0o2} ) );
        towoSefini *= towoKobe < ${0o1/0o2} ? 1.0 - towoVem2.y : towoKobe < ${0o3/0o2} ? 1.0 - towoVem2.z : towoKobe < ${0o5/0o2} ? 1.0 - towoVem2.w : 1.0;
        vec2 towoKaye = tsiicaSefiniTowo.xy + tsiicaSefiniTowo.zw * towoVem2.x + tsiicaSost2SefiniTowo * towoVem2.y;
        vec3 towoRaqa = tsiicaTsiikeTowo.xyz * towoVem2.x + tsiicaSost2Towo.xyz * towoVem2.y;
        towoRaqa.xz += towoKaye * towoSefini - tsiicaSefiniTowo.xy;
        transformed += towoRaqa * ${XA3ETOWOPLOSTEQ}.0;
      }` : ""}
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
          ${kozuBando ? `// ⟨ ſȷᴜɔ˞ ꞁȷ̀ᴜꞇ 📃 ⟩
          float tsiicaXal = texture2D( uKozuXal, tsiicaKozunu.xz * ${0o1 / KAGANIPAL6} + ${0o1 / 0o2} ).z;
          if ( tsiicaXal < ${0o2000}.0 ) {
            vec2 tsiicaQan = tsiicaKata.xz * ${0o1 / 0o100};
            float tsiicaFas = kozuXal( tsiicaQan ).z * ${0o1 / 0o100} - ${0o1}.0 - kozuWere( tsiicaQan * ${0o1 / 0o30} + ${0o11}.0 ) * ${0o10}.0
              - ( kozuWere( tsiicaQan * ${0o1 / 0o7} ) - ${0o1 / 0o2} ) * ${0o3 / 0o2};
            transformed.y *= smoothstep( ${-0o1 / 0o4}, ${0o5 / 0o4}, tsiicaFas );
            transformed.y -= ( 1.0 - smoothstep( ${-0o1 / 0o2}, 0.0, tsiicaFas ) ) * ${XA3ESKEK2KOBE}.0;
          }
          // ⟨ ʃᴜ j͐ʃɹ j͑ʃᴜꞇ ʌ j͑ʃƽɔ ſɭɹ 📃 ⟩
          float tsiicaSkek2 = texture2D( uSkek2H6kuni, ( tsiicaKata.xz - uSkek2Raqa.xy ) * uSkek2Raqa.z ).r * uSkek2Raqa.w - ${SKEK2SAXE} * uSkek2Raqa.w;
          // ⟨ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
          if ( uKozuS2k6h6.z > 0.0 ) {
            vec2 tsiicaPukaz = uKozuS2k6h6.z * ${0o1 / 0o2} - abs( tsiicaKata.xz - uKozuS2k6h6.xy - uKozuS2k6h6.z * ${0o1 / 0o2} );
            tsiicaSkek2 = min( tsiicaSkek2, min( tsiicaPukaz.x, tsiicaPukaz.y ) + ${XA3ESKEK2KOTO}.0 );
          }
          transformed.y *= smoothstep( ${XA3ESKEK2KOZUNU}.0, ${XA3ESKEK2KOTO}.0, tsiicaSkek2 ) * tsiicaH6w6;
          transformed.y -= ( 1.0 - smoothstep( 0.0, ${0o1 / 0o4}, tsiicaH6w6 ) ) * ${XA3ESKEK2KOBE}.0;
          transformed.y -= ( 1.0 - smoothstep( ${-XA3ESKEK2KOZUNU}.0, ${XA3ESKEK2KOZUNU}.0, tsiicaSkek2 ) ) * ${XA3ESKEK2KOBE}.0;
          // ⟨ ſɭɜ ſɭ,w ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ 📃 ⟩
          vec2 tsiicaVasaka = texture2D( uKozuVasaka, ( uKozuVasakaQoxa * vec3( tsiicaKata.xz, 1.0 ) ).xy ).rg;
          transformed.y *= 1.0 - tsiicaVasaka.g;
          transformed.y -= step( ${0o3 / 0o4}, tsiicaVasaka.g ) * ${XA3ESKEK2KOBE}.0;` : ""}
          float tsiicaK6liq = clamp( transformed.y / uTsiicaL6da, 0.0, 1.0 );
          ${kozuBando ? `#ifdef USE_INSTANCING
            transformed.y += tsiicaVasaka.r / length( instanceMatrix[ 1 ].xyz );
          #endif` : ""}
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
        transformed *= ${kozuBando ? "sign( tsiicaH6w6 )" : "tsiicaH6w6"};
        ${kozuBando ? `vec4 kozuRaqa4 = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          kozuRaqa4 = instanceMatrix * kozuRaqa4;
        #endif
        vKozuRaqa = ( modelMatrix * kozuRaqa4 ).xyz;
        vKozuHunanu = 0.0;
        // ⟨ ɭʃᴜ j͐ʃ ʌ ſȷɔ ſᶘᴜʞ 📃 ⟩
        vTsiicaKaye = mat3( instanceMatrix ) * vec3( -tsiicaSefiniTowo.y, 0.0, tsiicaSefiniTowo.x ) * ( uv.x - ${0o1 / 0o2} );` : ""}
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
        varying vec3 vTsiicaKaye;
        float kKozuS212 = 0.0;
        ${KOZUS212GLSL}`
      ).replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        kKozuS212 = kozuS212( vKozuRaqa );`
      ).replace(
        "#include <normal_fragment_begin>",
        `#include <normal_fragment_begin>
        normal = normalize( mat3( viewMatrix ) * ( vec3( 0.0, 1.0, 0.0 ) + vTsiicaKaye / max( length( vTsiicaKaye ), ${0o1 / 0o1000000} ) ) );`
      );
    }
  };
  hatTsiicaG2b2.push({ uStih2, uCatahaq, uHamasurok });
  return pukek;
}

// ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ɭʃᴜ ֭ſɭᴜȝ 📃 ⟩
export function k2reiFe1afCatahaq(raq: number, kaq: number): void {
  for ( const g2b2 of hatTsiicaG2b2 ) ( g2b2.uCatahaq.value as THREE.Vector2 ).set(raq, kaq);
}

export function tlak2Fe1af(stih2: number, raq: number, kaq: number,
  hasurok?: readonly TsiicaHamasurok[], hasost2: readonly { raqa: number; kaq: number }[] = []): void {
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
    let h6kuniKcakca = raqH6kuni * raqH6kuni + kaqH6kuni * kaqH6kuni;
    for ( const sost2 of hasost2 ) h6kuniKcakca = Math.min(h6kuniKcakca, ( tanek.raqKozunu - sost2.raqa ) ** 0o2 + ( tanek.kaqKxa - sost2.kaq ) ** 0o2);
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
        + ( tanek.tanekKxe > kek ? XA3ETANEKSAXEP2SA : XA3ETANEKP2SA );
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
