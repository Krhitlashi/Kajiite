// ≺⧼ ſȷɹ ŋᷠɹ ʌ ſןw ſɟᴜ }ʃᴜ ☁️ ⧽≻

import * as THREE from "three";
import { PUKAZGLSL, type CanaUnihaqoxa } from "../../../skek2/p6kpu/1ije.js";
import { C2QTSIQ, S2K6H6PAL6, BASABOSEFINI } from "../../nala/s2k6h6.js";
import { kf2KuqaGlsl, kuqaCatahaqRaqa, kuqaKanta, kuqaUnihaqoxa, tsekeKuqa } from "../../../skek2/p6kpu/kuqa-kozu.js";
import { baz2Tona } from "../../k2fe/fkabe.js";

const F2M2L6DA = 0o10000;
const F2M2SAXE = 0o400, F2M2TERU = 0o20000;
const F2M2HUNANU = 0o2200, F2M2VEK2FE = 0o60;

export interface SexazF2m2 {
  cakamaha: THREE.Mesh;
  tlak2(): void;
}

export function kf2SexazF2m2( qena: THREE.Scene, unihaqoxa: CanaUnihaqoxa, plosteq: number ): SexazF2m2 {
  const uW2d2 = { value: 0o0 };
  const pukek = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
    uniforms: { uSost2: unihaqoxa.uSost2, uPsaz: unihaqoxa.uPsaz, uSunaWeh2: unihaqoxa.uSunaWeh2,
      uSunaC2w2q: unihaqoxa.uSunaC2w2q, uStih2: unihaqoxa.uStih2, uHunastaf: unihaqoxa.uHunastaf, uW2d2, uKuqaSost2: kuqaUnihaqoxa },
    vertexShader: `
      ${kf2KuqaGlsl()}
      varying vec2 vRaqa;
      varying vec2 vSost2;
      varying float vPlosteq;
      void main() {
        vec4 raqa = modelMatrix * vec4( position, 1.0 );
        vRaqa = raqa.xz;
        vSost2 = modelMatrix[ 3 ].xz;
        vPlosteq = ${tsekeKuqa() ? "kozuKuqaPlosteq()" : `${plosteq * 0o7 / 0o10}.0`};
        gl_Position = projectionMatrix * vec4( kozuKuqa( ( viewMatrix * raqa ).xyz ), 1.0 );
      }
    `,
    fragmentShader: `${PUKAZGLSL}
      uniform vec3 uSost2, uPsaz, uSunaWeh2, uSunaC2w2q;
      uniform float uStih2, uHunastaf, uW2d2;
      varying vec2 vRaqa;
      varying vec2 vSost2;
      varying float vPlosteq;
      float f2m2Sakxo( vec2 n2k, float vek2fe ) {
        vec3 vem2 = fract( mod( n2k, vec2( vek2fe, vek2fe * 2.0 ) ).xyx * ${0o63 / 0o1000} );
        vem2 += dot( vem2, vem2.yzx + ${0o41}.0 );
        return fract( ( vem2.x + vem2.y ) * vem2.z );
      }
      float f2m2Kek( vec2 raqa, float vek2fe ) {
        vec2 qan = raqa * ( vek2fe * ${0o1 / S2K6H6PAL6} ), cel2nu = floor( qan ), kek = qan - cel2nu;
        kek = kek * kek * ( 3.0 - 2.0 * kek );
        return mix( mix( f2m2Sakxo( cel2nu, vek2fe ), f2m2Sakxo( cel2nu + vec2( 1.0, 0.0 ), vek2fe ), kek.x ),
          mix( f2m2Sakxo( cel2nu + vec2( 0.0, 1.0 ), vek2fe ), f2m2Sakxo( cel2nu + 1.0, vek2fe ), kek.x ), kek.y );
      }
      float f2m2Vek2fe( vec2 raqa ) {
        return f2m2Kek( raqa, ${0o14}.0 ) * ${0o1 / 0o2} + f2m2Kek( raqa, ${0o33}.0 ) * ${0o5 / 0o20} + f2m2Kek( raqa, ${0o101}.0 ) * ${0o3 / 0o20};
      }
      // ⟨ ſȷɹ ŋᷠɹ ʌ ı],ɔ ſɭᴜȝ 📃 ⟩
      float f2m2Vem2( vec2 raqa ) {
        vec2 las = vec2( uStih2 * ${0o30}.0, 0.0 );
        return ( f2m2Vek2fe( raqa + las ) + f2m2Vek2fe( vec2( ${BASABOSEFINI}.0, ${C2QTSIQ[0o1] * 0o2}.0 ) - raqa + las ) ) * ${0o1 / 0o2} - ${0o43 / 0o100} - ( 1.0 - uW2d2 ) * ${0o1 / 0o4};
      }
      float f2m2Haga( float vem2 ) {
        float tasa = clamp( fwidth( vem2 ), ${0o1 / 0o1000}, ${0o1 / 0o20} );
        return smoothstep( -tasa, tasa, vem2 );
      }
      void main() {
        float h6kuni = distance( vRaqa, vSost2 );
        float plosteq = 1.0 - smoothstep( vPlosteq * ${0o3 / 0o4}, vPlosteq, h6kuni );
        vec2 sunaQun2 = uSunaC2w2q.xz / max( length( uSunaC2w2q.xz ), ${0o1 / 0o100} );
        float vem2 = f2m2Vem2( vRaqa );
        float teruVem2 = f2m2Vem2( vRaqa - sunaQun2 * ${0o300}.0 );
        float hunanuVem2 = f2m2Vem2( vRaqa + sunaQun2 * ${F2M2HUNANU}.0 );
        float saxe = f2m2Haga( vem2 ), sost2 = f2m2Haga( vem2 - ${0o1 / 0o40} ), teru = f2m2Haga( min( vem2, teruVem2 ) - ${0o1 / 0o20} );
        float hunanu = f2m2Haga( hunanuVem2 ) * ${0o1 / 0o10};
        vec3 sost2Weh2 = pukazSrgb( uSost2 );
        vec3 dciWeh2 = min( mix( pukazSrgb( uPsaz ), pukazSrgb( uSunaWeh2 ), ${0o3 / 0o10} ) + vec3( PUKAZTONA ), vec3( 1.0 ) );
        vec3 weh2 = mix( sost2Weh2 - vec3( PUKAZTONA ), mix( sost2Weh2, dciWeh2, ${0o3 / 0o10} ), sost2 );
        weh2 = pukazQox2n2k( mix( weh2, mix( sost2Weh2, dciWeh2, ${0o7 / 0o10} - uHunastaf * ${0o3 / 0o10} ), teru ) );
        float w2d2 = mix( hunanu, 1.0, saxe * mix( ${0o5 / 0o10}, ${0o7 / 0o10}, sost2 ) ) * smoothstep( 0.0, ${0o1 / 0o10}, uW2d2 ) * plosteq;
        if ( w2d2 < ${0o1 / 0o200} ) discard;
        gl_FragColor = vec4( mix( sost2Weh2 * ${0o1 / 0o4}, weh2, saxe ), w2d2 );
      }
    `,
  });
  const cakamaha = new THREE.Mesh(new THREE.PlaneGeometry(plosteq * 0o2, plosteq * 0o2, F2M2VEK2FE, F2M2VEK2FE).rotateX(-Math.PI / 0o2), pukek);
  cakamaha.frustumCulled = false;
  cakamaha.visible = false;
  cakamaha.renderOrder = 0o5;
  cakamaha.position.y = F2M2L6DA;
  cakamaha.onBeforeRender = ( k2fcakuk, kagani, catahaq ) => {
    kuqaCatahaqRaqa(catahaq, cakamaha.position);
    cakamaha.updateMatrixWorld();
  };
  qena.add(cakamaha);
  return {
    cakamaha,
    tlak2(): void {
      uW2d2.value = baz2Tona(F2M2L6DA + F2M2SAXE, F2M2L6DA + F2M2TERU, kuqaKanta.l6da);
      cakamaha.visible = uW2d2.value > 0o0;
    },
  };
}
