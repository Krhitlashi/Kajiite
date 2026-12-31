// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɹ ſᶘɜ ʌ ʃᴜ j͑ʃƽɔ ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { PUKAZGLSL } from "../../../skek2/p6kpu/1ije.js";
import { KAGANIPAL6, kozuHunastafUnihaqoxa } from "../../../skek2/p6kpu/kozu-s212.js";
import { XANAWEH2 } from "../../../skek2/p6kpu/q21o.js";
import { veb6qaiW2d2 } from "../../../skek2/p6kpu/haweh2.js";

interface Baskek2Hunaq {
  vem2: number;
  weh2: number;
  hunanuKek: number;
  seheni: number;
  g2b2: number;
  sefini: number;
  l6da: number;
  basabo: number;
  w2d2: number;
  qoxa: string;
}

const tseliGlsl = ( tseli: number ): string => tseli.toFixed(0o10);

export const tsasaL6daUnihaqoxa = { value: 0o0 };

const BASKEK2PAL6 = 0o4000;
const BASKEK2L6DA = 0o3000;

// ⟪ ſ͕ɭɹ ſᶘɜ 📃 ⟫
function kf2Baskek2(qena: THREE.Scene, hunaq: Baskek2Hunaq): THREE.Mesh {
  const zace = new THREE.InstancedBufferGeometry();
  zace.setAttribute("position", new THREE.Float32BufferAttribute([ -0o1, -0o1, 0o0, 0o1, -0o1, 0o0, 0o1, 0o1, 0o0, -0o1, 0o1, 0o0 ], 0o3));
  zace.setIndex([ 0o0, 0o1, 0o2, 0o0, 0o2, 0o3 ]);
  zace.setAttribute("aRaqa", new THREE.InstancedBufferAttribute(
    Float32Array.from({ length: hunaq.vem2 * 0o4 }, () => Math.random()), 0o4));
  zace.instanceCount = hunaq.vem2;
  const pukek = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
    uniforms: {
      uStih2: { value: 0o0 },
      uTsasaL6da: tsasaL6daUnihaqoxa,
      uKozuXal: kozuHunastafUnihaqoxa.xal,
      uKozuTsasa: kozuHunastafUnihaqoxa.tsasa,
      uWeh2: { value: new THREE.Color(hunaq.weh2) },
      uW2d2: { value: veb6qaiW2d2(hunaq.w2d2) },
    },
    vertexShader: `
      uniform float uStih2;
      uniform float uTsasaL6da;
      uniform sampler2D uKozuXal;
      uniform sampler2D uKozuTsasa;
      attribute vec4 aRaqa;
      varying vec2 vQan2k;
      varying float vW2d2;
      varying float vHatk2ni;
      void main() {
        vec3 pal6 = vec3( ${BASKEK2PAL6}.0, ${BASKEK2L6DA}.0, ${BASKEK2PAL6}.0 );
        float seheni = ${hunaq.seheni}.0 * ( ${0o3 / 0o4} + aRaqa.w * ${0o1 / 0o2} );
        vec3 las = vec3( ${hunaq.g2b2}.0, -seheni, ${tseliGlsl(hunaq.g2b2 / 0o2)} );
        vec3 raqa = aRaqa.xyz * pal6 + las * uStih2;
        ${hunaq.basabo > 0o0 ? `raqa.xz += vec2( sin( uStih2 * ${0o3 / 0o4} + aRaqa.w * ${0o60}.0 ), cos( uStih2 * ${0o5 / 0o10} + aRaqa.x * ${0o60}.0 ) ) * ${0o30}.0;` : ""}
        raqa = mod( raqa - cameraPosition, pal6 ) - pal6 * ${0o1 / 0o2};
        float h6kuni = length( raqa );
        // ⟨ ſ͔ɭɹ ʃɹ 📃 ⟩
        vec3 vidoC2w2q = raqa / max( h6kuni, 1.0 );
        vec3 sozaC2w2q = ${hunaq.basabo > 0o0 ? "vec3( viewMatrix[ 0 ].y, viewMatrix[ 1 ].y, viewMatrix[ 2 ].y )" : "normalize( las )"};
        vec3 tsiikeC2w2q = normalize( cross( sozaC2w2q, vidoC2w2q ) );
        ${hunaq.basabo > 0o0 ? "sozaC2w2q = normalize( cross( vidoC2w2q, tsiikeC2w2q ) );" : ""}
        float tafkaq = ${tseliGlsl(hunaq.basabo)} * uStih2 * ( aRaqa.w - ${0o1 / 0o2} ) + aRaqa.y * ${0o6}.0 * ${hunaq.basabo > 0o0 ? 1 : 0}.0;
        vec2 qan = mat2( cos( tafkaq ), sin( tafkaq ), -sin( tafkaq ), cos( tafkaq ) ) * position.xy;
        float p6zukani = ${0o3 / 0o4} + aRaqa.w * ${0o1 / 0o2};
        float sefini = max( ${tseliGlsl(hunaq.sefini)} * p6zukani, h6kuni * ${0o1 / 0o1400} );
        raqa += tsiikeC2w2q * ( qan.x * sefini ) + sozaC2w2q * ( qan.y * max( ${tseliGlsl(hunaq.l6da)} * p6zukani, sefini ) );
        vQan2k = position.xy;
        vHatk2ni = aRaqa.w;
        vW2d2 = smoothstep( ${0o60}.0, ${0o200}.0, h6kuni ) * ( 1.0 - smoothstep( ${BASKEK2PAL6 / 0o4}.0, ${BASKEK2PAL6 / 0o2}.0, h6kuni ) );
        vec2 qanKozu = ( raqa.xz + cameraPosition.xz ) * ${0o1 / KAGANIPAL6} + ${0o1 / 0o2};
        float l6daTsasa = texture2D( uKozuXal, qanKozu ).z < 0.0 ? max( uTsasaL6da, texture2D( uKozuTsasa, qanKozu ).x ) : uTsasaL6da;
        vW2d2 *= step( l6daTsasa, raqa.y + cameraPosition.y );
        gl_Position = projectionMatrix * viewMatrix * vec4( raqa + cameraPosition, 1.0 );
      }
    `,
    fragmentShader: `${PUKAZGLSL}
      uniform vec3 uWeh2;
      uniform float uW2d2;
      varying vec2 vQan2k;
      varying float vW2d2;
      varying float vHatk2ni;
      void main() {
        float h6kuni = 0.0, sost2H6kuni = 0.0;
        ${hunaq.qoxa}
        float w2d2 = pukazHaga( h6kuni, 0.0 );
        if ( w2d2 < ${0o1 / 0o100} ) discard;
        vec3 weh2 = pukazKozunu( uWeh2 ) - PUKAZTONA * pukazS212( clamp( ${0o1 / 0o2} - sost2H6kuni * ${hunaq.hunanuKek * 0o3}.0, 0.0, ${hunaq.hunanuKek}.0 ) );
        gl_FragColor = vec4( weh2, w2d2 * vW2d2 * uW2d2 );
      }
    `,
  });
  const cakamaha = new THREE.Mesh(zace, pukek);
  cakamaha.frustumCulled = false;
  cakamaha.visible = false;
  cakamaha.renderOrder = 0o4;
  qena.add(cakamaha);
  return cakamaha;
}

export function kf2Q21oBaskek2(qena: THREE.Scene): { hata: THREE.Mesh; xana: THREE.Mesh; katak: THREE.Mesh } {
  // ⟨ ֭ſɭᴜ ɭʃᴜ 📃 ⟩
  const hata = kf2Baskek2(qena, {
    vem2: 0o6000, weh2: 0xd8e8f0, hunanuKek: 0o5, seheni: 0o500, g2b2: 0o40,
    sefini: 0o7/0o4, l6da: 0o26, basabo: 0o0, w2d2: 0o5/0o10,
    // ⟨ ı],ɔ ſɭᴜȝ ʌ ֭ſɭᴜ ɭʃᴜ 📃 ⟩
    qoxa: `float pal6 = ( vQan2k.y + 1.0 ) * ${0o1 / 0o2};
        float sefini = mix( ${0o1 / 0o10}, 1.0, pal6 * pal6 ) * sqrt( clamp( ( 1.0 - pal6 ) * ${0o10}.0, 0.0, 1.0 ) );
        h6kuni = sefini - abs( vQan2k.x );
        sost2H6kuni = pukazM2m2( sefini * ${0o5 / 0o10} - abs( vQan2k.x + ${0o1 / 0o10} ), ( pal6 - ${0o3 / 0o10} ) * ${0o3 / 0o2}, ${0o3 / 0o10} );`,
  });
  // ⟨ ı],ᴜ }ʃᴜ 📃 ⟩
  const xana = kf2Baskek2(qena, {
    vem2: 0o4000, weh2: XANAWEH2, hunanuKek: 0o4, seheni: 0o60, g2b2: 0o14,
    sefini: 0o7, l6da: 0o7, basabo: 0o1, w2d2: 0o7/0o10,
    qoxa: `float ka5ik = length( vQan2k );
        float tafkaq = abs( mod( atan( vQan2k.y, vQan2k.x ), ${Math.PI / 0o3} ) - ${Math.PI / 0o6} );
        vec2 kek = ka5ik * vec2( cos( tafkaq ), sin( tafkaq ) );
        float qoxaP2sa = mix( ${0o3 / 0o4}, ${0o7 / 0o10}, step( ${0o1 / 0o2}, vHatk2ni ) );
        float xana3a = pukazM2m2( ${0o1 / 0o11} - kek.y, qoxaP2sa - kek.x, ${0o1 / 0o10} );
        float xanaSlaf = pukazM2m2( ${0o1 / 0o13} - abs( kek.x - ${0o1 / 0o2} - kek.y * ${0o5 / 0o10} ), ${0o11 / 0o40} - kek.y, ${0o1 / 0o14} );
        float xanaSost2 = mix( ${0o1 / 0o4}, ${0o3 / 0o10}, vHatk2ni ) - kek.x;
        h6kuni = -pukazM2m2( pukazM2m2( -xana3a, -xanaSlaf, ${0o1 / 0o40} ), -xanaSost2, ${0o1 / 0o40} );
        sost2H6kuni = pukazM2m2( h6kuni - ${0o1 / 0o30}, ${0o7 / 0o10} - length( vQan2k - vec2( ${-0o1 / 0o4}, ${0o1 / 0o4} ) ), ${0o1 / 0o4} );`,
  });
  // ⟨ ſɭᴜ ɭʃᴜƽ 📃 ⟩
  const katak = kf2Baskek2(qena, {
    vem2: 0o2000, weh2: XANAWEH2, hunanuKek: 0o5, seheni: 0o1000, g2b2: 0o20,
    sefini: 0o5, l6da: 0o6, basabo: 0o4, w2d2: 0o7/0o10,
    qoxa: `vec2 kek = sqrt( vQan2k * vQan2k + ${0o1 / 0o20} );
        h6kuni = pukazM2m2( ${0o7 / 0o10} - kek.x, ${0o7 / 0o10} - kek.x * ${0o1 / 0o2} - kek.y * ${0o7 / 0o10}, ${0o1 / 0o4} );
        sost2H6kuni = pukazM2m2( h6kuni - ${0o1 / 0o10}, ${0o5 / 0o10} - length( vQan2k - vec2( ${-0o1 / 0o4}, ${0o1 / 0o4} ) ), ${0o3 / 0o10} );`,
  });
  return { hata, xana, katak };
}
