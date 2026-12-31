// ≺⧼ ſ͕ɭɹ ſᶘɜ ʌ ſɭɜ ſɭ,w 🌧 ⧽≻

import type * as THREE from "three";

// ⟨ ı],ɹ ſɟᴜ ʌ ı],ᴜ }ʃᴜ 📃 ⟩
export const q21oVem2 = { x: 0o0, y: 0o0, z: 0o0 };
export const q21oUnihaqoxa = { value: q21oVem2 };

// ⟨ ı],ᴜ }ʃᴜ ʌ ı],ɔ ſɭᴜȝ 📃 ⟩
export function kf2Q21oKobesai(hate: THREE.Object3D): void {
  hate.traverse(kek => {
    const pukek = ( kek as THREE.Mesh ).material;
    for ( const kekPukek of Array.isArray(pukek) ? pukek : pukek ? [ pukek ] : [] ) {
      if ( ( kekPukek as THREE.MeshStandardMaterial ).isMeshStandardMaterial ) kekPukek.defines = { ...kekPukek.defines, PUKAZQ21OKOBE: "" };
    }
  });
}

// ⟨ ᶅſɔ ֭ſɭɹ ʌ ı],ᴜ }ʃᴜ 📃 ⟩
export const XANAWEH2 = 0xe8f0f8;
const xanaKek = ( sovo: number ): number => ( ( XANAWEH2 >> sovo ) & 0xff ) / 0xff;

const X2CASEHENI = 0o1/0o40;
const HATASEHENI = 0o1/0o200;

// ⟨ ſ͕ɭɹ ſᶘɜ 📃 ⟩
export function tlak2Q21oVem2(x2ca: number, xana: number, stih2: number, c2h2: boolean): void {
  const deltaStih2 = Math.min(0o2, Math.max(0o0, stih2 - q21oVem2.z));
  q21oVem2.z = stih2;
  if ( c2h2 ) { kf2Q21oKobe(); return; }
  if ( kobesai ) { q21oVem2.x = kobesai.x2ca; q21oVem2.y = kobesai.xana; kobesai = null; }
  const tona = ( vem2: number, koto: number ): number =>
    vem2 + Math.max(-HATASEHENI * deltaStih2, Math.min(X2CASEHENI * deltaStih2, koto - vem2));
  q21oVem2.x = tona(q21oVem2.x, x2ca);
  q21oVem2.y = tona(q21oVem2.y, xana);
}

let kobesai: { x2ca: number; xana: number } | null = null;

function kf2Q21oKobe(): void {
  kobesai ??= { x2ca: q21oVem2.x, xana: q21oVem2.y };
  q21oVem2.x = q21oVem2.y = 0o0;
}

export const Q21OGLSL = `
uniform vec3 uKozuQ21o;
float q21oSakxo( vec2 qan ) {
  vec3 vem2 = fract( qan.xyx * ${0o63 / 0o1000} );
  vem2 += dot( vem2, vem2.yzx + ${0o41}.0 );
  return fract( ( vem2.x + vem2.y ) * vem2.z );
}
float q21oWere( vec2 qan ) {
  vec2 cel2nu = floor( qan ), kek = fract( qan );
  kek = kek * kek * ( ${0o3}.0 - ${0o2}.0 * kek );
  return mix( mix( q21oSakxo( cel2nu ), q21oSakxo( cel2nu + vec2( 1.0, 0.0 ) ), kek.x ),
    mix( q21oSakxo( cel2nu + vec2( 0.0, 1.0 ) ), q21oSakxo( cel2nu + vec2( 1.0 ) ), kek.x ), kek.y );
}
// ⟨ ʃɜ ſןɜ }ʃꞇ ʌ ֭ſɭᴜ ɭʃᴜ 📃 ⟩
float q21oBoponi( vec2 raqa ) {
  vec2 qan = raqa * ${0o1 / 0o40}, cel2nu = floor( qan );
  float tasa = max( length( fwidth( qan ) ), ${0o1 / 0o1000} );
  float stih2 = uKozuQ21o.z * ${0o3 / 0o4} + q21oSakxo( cel2nu ) * ${0o10}.0;
  vec2 sost2 = vec2( q21oSakxo( cel2nu + floor( stih2 ) * ${0o7}.0 ), q21oSakxo( cel2nu.yx + floor( stih2 ) * ${0o13}.0 ) ) * ${0o1 / 0o2} + ${0o1 / 0o4};
  float ka5ik = fract( stih2 ) * ${0o1 / 0o4}, h6kuni = abs( length( qan - cel2nu - sost2 ) - ka5ik );
  return ( 1.0 - smoothstep( ${0o1 / 0o100}, ${0o1 / 0o100} + tasa, h6kuni ) ) * ( 1.0 - fract( stih2 ) ) * ( 1.0 - smoothstep( ${0o1 / 0o20}, ${0o3 / 0o20}, tasa ) );
}
float q21oPukaz( float vem2 ) {
  float tasa = max( fwidth( vem2 ), ${0o1 / 0o2000} );
  return smoothstep( -tasa, tasa, vem2 );
}
`;

// ⟨ ı],ɹ ſɟᴜ ʌ ı],ᴜ }ʃᴜ 📃 ⟩
export const Q21OWEH2GLSL = `
#if defined( STANDARD ) && !defined( PUKAZQ21OKOBE )
  if ( uKozuQ21o.x + uKozuQ21o.y > ${0o0}.0 ) {
    vec3 kQ21oRaqa = vPukazPoz * mat3( viewMatrix ) + cameraPosition;
    float kQ21oTeru = dot( pukazC2w2q, pukazTeruKox2q ), kQ21oXal = ${0o1}.0;
    float kQ21oWere = q21oWere( kQ21oRaqa.xz * ${0o1 / 0o200} ) * ${0o5 / 0o10} + q21oWere( kQ21oRaqa.xz * ${0o1 / 0o30} ) * ${0o3 / 0o10};
    #ifdef PUKAZMUT6Q
      kQ21oXal = smoothstep( ${-0o1 / 0o4}, ${0o1 / 0o2}, kKozuXal );
    #endif
    vec3 kQ21oWeh2 = gl_FragColor.rgb;
    // ⟨ ı],ɹ ſɟᴜ 📃 ⟩
    float kX2ca = uKozuQ21o.x * smoothstep( ${-0o1 / 0o2}, ${0o3 / 0o4}, kQ21oTeru ) * kQ21oXal;
    kQ21oWeh2 -= PUKAZTONA * pukazS212( kX2ca * clamp( pukaz1ije( kQ21oWeh2 ) * ${0o10}.0, ${0o0}.0, ${0o3}.0 ) );
    #if defined( PUKAZMUT6Q ) && !defined( XA3ESLAFCAX2L )
      // ⟨ ſןw ı],w 📃 ⟩
      float kPuxu = q21oWere( kQ21oRaqa.xz * ${0o1 / 0o400} + ${0o23}.0 ) * ${0o6 / 0o10} + kQ21oWere * ${0o2 / 0o10}
        - mix( ${0o7 / 0o10}, ${0o4 / 0o10}, uKozuQ21o.x ) - ( ${0o1}.0 - smoothstep( ${0o73 / 0o100}, ${0o77 / 0o100}, kQ21oTeru ) );
      if ( kPuxu > ${-0o1 / 0o10} && kX2ca > ${0o0}.0 ) {
        float kPuxuFresnel = ${0o1}.0 - clamp( dot( pukazC2w2q, normalize( -vPukazPoz ) ), ${0o0}.0, ${0o1}.0 );
        vec3 kPuxuSost2 = max( kQ21oWeh2 - PUKAZTONA * ${0o2}.0, kQ21oWeh2 * ${0o1 / 0o2} );
        vec3 kPuxuWeh2 = mix( kPuxuSost2, fogColor, ${0o2 / 0o10} + ${0o4 / 0o10} * kPuxuFresnel );
        kPuxuWeh2 += vec3( q21oBoponi( kQ21oRaqa.xz ) * PUKAZTONA * ${0o2}.0 );
        kQ21oWeh2 = mix( kQ21oWeh2, kPuxuSost2, q21oPukaz( kPuxu + ${0o1 / 0o40} ) );
        kQ21oWeh2 = mix( kQ21oWeh2, kPuxuWeh2, q21oPukaz( kPuxu ) );
      }
    #endif
    // ⟨ ı],ᴜ }ʃᴜ 📃 ⟩
    #ifdef XA3ESLAFCAX2L
      float kXana = vPukazUv.y * ${0o5 / 0o10} + kQ21oWere * ${0o3 / 0o4} - mix( ${0o14 / 0o10}, ${0o5 / 0o10}, uKozuQ21o.y );
    #else
      float kXana = kQ21oTeru + kQ21oWere * ${0o3 / 0o4} - mix( ${0o16 / 0o10}, ${0o1}.0, uKozuQ21o.y );
    #endif
    kXana = min( kXana, ( uKozuQ21o.y * kQ21oXal - ${0o1 / 0o100} ) * ${0o4}.0 );
    if ( kXana > ${-0o1 / 0o10} ) {
      float kXana1ije = pukaz1ije( gl_FragColor.rgb ) / max( pukaz1ije( pukazSrgb( diffuseColor.rgb ) ), ${0o1 / 0o20} );
      kXana1ije = clamp( mix( ${0o1}.0, kXana1ije, ${0o6 / 0o10} ), ${0o3 / 0o10}, ${0o1}.0 );
      vec3 kXanaWeh2 = vec3( ${xanaKek(0o20)}, ${xanaKek(0o10)}, ${xanaKek(0o0)} ) - PUKAZTONA * pukazS212( ( ${0o1}.0 - kXana1ije ) * ${0o16}.0 );
      kQ21oWeh2 = mix( kQ21oWeh2, kXanaWeh2 - PUKAZTONA * ${0o3}.0, q21oPukaz( kXana ) );
      kQ21oWeh2 = mix( kQ21oWeh2, kXanaWeh2, q21oPukaz( kXana - ${0o1 / 0o10} ) );
    }
    gl_FragColor.rgb = pukazQox2n2k( clamp( kQ21oWeh2, vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ) );
  }
#endif
`;
