// ≺⧼ ֭ſɭɹɔ˞ 🌫 ⧽≻

import * as THREE from "three";
import { baz2Tona } from "../../k2fe/fkabe.js";
import { PUKAZGLSL } from "../../../skek2/p6kpu/1ije.js";
import type { CanaUnihaqoxa } from "../../../skek2/p6kpu/1ije.js";
import { Q21OGLSL, q21oUnihaqoxa } from "../../../skek2/p6kpu/q21o.js";
import { S2K6H6GLSL, kozuHunastafUnihaqoxa } from "../../../skek2/p6kpu/kozu-s212.js";
import type { F2m2Kanta } from "./hahunaq.js";

const H2SVEPAT6NI = 0o600;
const H2STANEK = 0o6;
const H2SL6DA = 0o54;
const H2SKOBESAI = 0o14000;

export interface H2sHasukf2qani {
  l6da: ( raqa: number, kaq: number ) => number;
  tsasaVem2: ( raqa: number, kaq: number ) => number;
  pukazH6kuni: ( raqa: number, kaq: number ) => number;
  sost2: number;
  pal6: number;
}

const ce3eVop2 = { value: 0o0 };

// ⟨ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭɹɔ˞ 📃 ⟩
export function kf2H2sPukek(qena: THREE.Scene, kobesaiH6kuni: number): THREE.ShaderMaterial {
  const cana = qena.userData.canaajUnihaqoxa as CanaUnihaqoxa;
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true, side: THREE.DoubleSide,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uCe3eVop2: ce3eVop2, uKozuQ21o: q21oUnihaqoxa, uKozuS2k6h6: kozuHunastafUnihaqoxa.s2k6h6, uPsaz: cana.uPsaz, uSost2: cana.uSost2, uHunastaf: cana.uHunastaf, uSunaC2w2q: cana.uSunaC2w2q },
    vertexShader: `
      #include <fog_pars_vertex>
      attribute float aVem2;
      attribute float aTanek;
      varying vec3 vRaqa;
      varying float vVem2;
      varying float vTanek;
      void main() {
        vRaqa = position + vec3( 0.0, ${H2SL6DA}.0 * ( aTanek + ${0o1 / 0o2} ), 0.0 );
        vVem2 = aVem2;
        vTanek = aTanek;
        vec4 mvPosition = viewMatrix * vec4( vRaqa, 1.0 );
        gl_Position = projectionMatrix * vec4( kozuKuqa( mvPosition.xyz ), 1.0 );
        #include <fog_vertex>
      }
    `,
    fragmentShader: `${PUKAZGLSL}${Q21OGLSL}${S2K6H6GLSL}
      #include <fog_pars_fragment>
      uniform float uCe3eVop2;
      uniform float uHunastaf;
      uniform vec3 uPsaz;
      uniform vec3 uSost2;
      uniform vec3 uSunaC2w2q;
      varying vec3 vRaqa;
      varying float vVem2;
      varying float vTanek;
      // ⟨ ſ͔ɭɹ ʃɹ 📃 ⟩
      vec2 h2sWere( vec2 raqa ) {
        vec2 qan = raqa * ${0o1 / 0o2000} + vec2( uCe3eVop2 * ${0o1 / 0o200}, uCe3eVop2 * ${0o1 / 0o400} );
        vec2 slaf = vec2( q21oWere( qan * 2.0 + ${0o13}.0 ), q21oWere( qan * 2.0 + ${0o33}.0 ) ) - ${0o1 / 0o2};
        vec2 pal6 = vec2( ${0o5 / 0o10}, ${0o11 / 0o10} ), las = slaf * ${0o5 / 0o10} + vTanek * ${0o1 / 0o40};
        float were = q21oWere( qan * pal6 + las );
        // ⟨ ɭl̀w ſȷw ʌ ſɟᴜ }ʃᴜ 📃 ⟩
        float dciTsiike = were - q21oWere( ( qan + normalize( uSunaC2w2q.xz + ${0o1 / 0o1000} ) * ${0o3 / 0o20} ) * pal6 + las );
        return vec2( were * ${0o6 / 0o10} + q21oWere( qan * 3.0 - uCe3eVop2 * ${0o1 / 0o200} + slaf + vTanek * ${0o1 / 0o20} ) * ${0o2 / 0o10}, dciTsiike );
      }

      void main() {
        float h6kuni = distance( vRaqa, cameraPosition );
        float kobesai = smoothstep( ${0o300}.0, ${0o2400}.0, h6kuni ) * ( 1.0 - smoothstep( ${kobesaiH6kuni / 0o2}.0, ${kobesaiH6kuni}.0, h6kuni ) );
        if ( kobesai * vVem2 <= 0.0 ) discard;
        vec3 siraq = s2k6h6Siraq( vRaqa.xz );
        vec2 were = h2sWere( vRaqa.xz );
        if ( siraq.z > 0.0 ) were = mix( were, h2sWere( siraq.xy ), siraq.z );
        float x2ca = uKozuQ21o.x * ${0o3 / 0o20} + uHunastaf * ${0o1 / 0o20};
        float l6daVem2 = vTanek * ${0o1 / ( H2STANEK - 0o1 )};
        float maha = were.x - ( ${0o43 / 0o100} + l6daVem2 * l6daVem2 * ${0o15 / 0o100} - x2ca ) - ( 1.0 - vVem2 ) * ${0o1 / 0o2} - ( 1.0 - kobesai ) * ${0o1 / 0o4};
        // ⟨ ɭʃᴜ }ʃɔƽ ʌ ֭ſɭɹɔ˞ 📃 ⟩
        float w2d2 = ( pukazHaga( maha, 0.0 ) + pukazHaga( maha, ${0o1 / 0o20} ) + pukazHaga( maha, ${0o1 / 0o10} ) ) * ${0x14 / 0xff};
        if ( w2d2 <= ${0o1 / 0o200} ) discard;
        vec3 weh2 = pukazQox2n2k( mix( pukazSrgb( uSost2 ), pukazSrgb( uPsaz ), pukazS212( clamp( l6daVem2 * ${0o3}.0 + were.y * ${0o14}.0 + maha * ${0o4}.0 + ${0o1 / 0o2}, 0.0, ${0o4}.0 ) ) * ${0o1 / 0o4} ) );
        gl_FragColor = vec4( weh2, w2d2 * kobesai );
        #include <fog_fragment>
      }
    `,
  });
}

/* ֭ſɭɹɔ˞ ʌ ſɭɜ ſɭ,w
@returns ֭ſɭɹɔ˞ */
export function kf2H2sKanta(qena: THREE.Scene, hasukf2qani: H2sHasukf2qani): F2m2Kanta {
  const { l6da, tsasaVem2, pukazH6kuni, sost2, pal6 } = hasukf2qani;
  const vek2fe = Math.round(pal6 / H2SVEPAT6NI), k6ne = vek2fe + 0o1;
  const hal6da = new Float32Array(k6ne * k6ne), havem2 = new Float32Array(k6ne * k6ne);
  const tikRaqa = ( kek: number ): [ number, number ] => [
    sost2 + ( ( kek % k6ne ) / vek2fe - 0o1/0o2 ) * pal6, sost2 + ( Math.floor(kek / k6ne) / vek2fe - 0o1/0o2 ) * pal6 ];
  for ( let kek = 0o0; kek < hal6da.length; kek++ ) {
    const [ raqa, kaq ] = tikRaqa(kek);
    const tsasa = tsasaVem2(raqa, kaq);
    hal6da[kek] = Math.max(l6da(raqa, kaq), tsasa);
    // ⟨ j͐ʃɜ ɭʃᴜ 📃 ⟩
    havem2[kek] = ( 0o1 - baz2Tona(0o200, 0o1200, hal6da[kek] - tsasa) * 0o5/0o10 ) * baz2Tona(0o0, 0o4000, -pukazH6kuni(raqa, kaq));
  }
  for ( const siraq of [ 0o1, k6ne ] ) {
    const cutaVop2 = hal6da.slice();
    for ( let kek = siraq; kek < hal6da.length - siraq; kek++ ) {
      const m2m2 = ( cutaVop2[kek - siraq] + cutaVop2[kek] * 0o2 + cutaVop2[kek + siraq] ) / 0o4;
      hal6da[kek] = Math.max(m2m2, cutaVop2[kek]);
    }
  }
  const haxekuxa = new Float32Array(hal6da.length * 0o3), havecax2lani: number[] = [];
  for ( let kek = 0o0; kek < hal6da.length; kek++ ) {
    const [ raqa, kaq ] = tikRaqa(kek);
    haxekuxa.set([ raqa, hal6da[kek], kaq ], kek * 0o3);
    if ( kek % k6ne === vek2fe || kek >= hal6da.length - k6ne ) continue;
    if ( Math.max(havem2[kek], havem2[kek + 0o1], havem2[kek + k6ne], havem2[kek + k6ne + 0o1]) <= 0o0 ) continue;
    havecax2lani.push(kek, kek + k6ne, kek + 0o1, kek + 0o1, kek + k6ne, kek + k6ne + 0o1);
  }
  const zace = new THREE.InstancedBufferGeometry();
  zace.setAttribute("position", new THREE.BufferAttribute(haxekuxa, 0o3));
  zace.setAttribute("aVem2", new THREE.BufferAttribute(havem2, 0o1));
  zace.setAttribute("aTanek", new THREE.InstancedBufferAttribute(Float32Array.from({ length: H2STANEK }, ( _, tanek ) => tanek), 0o1));
  zace.setIndex(havecax2lani);
  zace.instanceCount = H2STANEK;

  const pukek = kf2H2sPukek(qena, H2SKOBESAI);
  const cakamaha = new THREE.Mesh(zace, pukek);
  cakamaha.frustumCulled = false;
  cakamaha.renderOrder = 0o2;
  qena.add(cakamaha);
  return { n2k: cakamaha, ce3eVop2 };
}
