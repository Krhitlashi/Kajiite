// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘꞇ ɭl̀ɔ 📃 ⧽≻

import * as THREE from "three";
import { ku1oSotlakak } from "./so3akak.js";

export { ku1oSotlakak, ku1oPufosakanSotlakak, qumuSotlakakC2c2k,
  kf2SotlakakC2c2kPukek, SO3AKAKTAJ2, SO3AKAKC2CAK, HUFWUK2TSIJE, so3akakGLSL,
  so3akakSrgbJS, "kf2SotlakakUnihaqoxan", "c2kSotlakakUnihaqoxan", "SO3AKAKKSAKAJ" } from "./so3akak.js";
export type { Hufwuk2Tsije, SotlakakKu1o, SotlakakEsxaq, SotlakakC2c2k, SotlakakUnihaqoxa }
  from "./so3akak.js";

export const KONTURAGLSL = `
const float KONTURATONA = ${0o20 / 0o377};
const float KONTURAQOX2N2K = ${0o377 / 0o10};
vec3 konturaSrgb( vec3 weh2Kox2q ) {
  return mix( weh2Kox2q * ${0o147 / 0o10},
    ${0o104 / 0o100} * pow( weh2Kox2q, vec3( ${0o5 / 0o14} ) ) - ${0o7 / 0o200},
    step( vec3( ${0o1 / 0o400} ), weh2Kox2q ) );
}
vec3 konturaQox2n2k( vec3 weh2 ) {
  return floor( weh2 * KONTURAQOX2N2K + ${0o1 / 0o2} ) / KONTURAQOX2N2K;
}
vec3 konturaKozunu( vec3 weh2Kox2q ) { return konturaQox2n2k( konturaSrgb( weh2Kox2q ) ); }
float konturaLumo( vec3 weh2 ) {
  return dot( weh2, vec3( ${0o155 / 0o1000}, ${0o556 / 0o1000}, ${0o45 / 0o1000} ) );
}
float konturaBando( float vem2 ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( vem2 ), ${0o1 / 0o20000} );
  #else
    float tasa = ${0o1 / 0o40};
  #endif
  return floor( vem2 ) + smoothstep(
    ${0o1 / 0o2} - tasa, ${0o1 / 0o2} + tasa, fract( vem2 ) );
}
float konturaVem2DeLumo( vec3 kozunu, vec3 lumita ) {
  return clamp( ( konturaLumo( konturaQox2n2k( kozunu ) ) - konturaLumo( lumita ) )
    / KONTURATONA, ${0o0}.0, ${0o4}.0 );
}
float konturaSmin( float vem20, float vem21, float sahakani ) {
  float tasa = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * ( vem21 - vem20 ) / sahakani, ${0o0}.0, ${0o1}.0 );
  return mix( vem21, vem20, tasa ) - sahakani * tasa * ( ${0o1}.0 - tasa );
}
float konturaTransiro( float vem2, float plosteq ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( vem2 ), ${0o1 / 0o20000} );
  #else
    float tasa = ${0o1 / 0o40};
  #endif
  return smoothstep( plosteq - tasa, plosteq + tasa, vem2 );
}
float konturaEnmeto( vec2 uv, float cabole ) {
  vec2 qan2k = abs( uv - vec2( ${0o1 / 0o2} ) ) - vec2( ${0o1 / 0o2} - cabole );
  float dKvar = length( max( qan2k, vec2( ${0o0}.0 ) ) )
    + min( max( qan2k.x, qan2k.y ), ${0o0}.0 ) - cabole;
  return clamp( -dKvar * ${0o2}.0, ${0o0}.0, ${0o1}.0 );
}
vec2 konturaUvoC2w2q( vec3 c2w2qCakamaha, vec3 p6kpu, vec3 vek2feU, vec3 vek2feV ) {
  vec3 phaka = c2w2qCakamaha - p6kpu * dot( c2w2qCakamaha, p6kpu );
  float sahakaniU = dot( vek2feU, vek2feU );
  float kox2qVakox2q = dot( vek2feU, vek2feV );
  float sahakaniV = dot( vek2feV, vek2feV );
  float kox2qK2fe = sahakaniU * sahakaniV - kox2qVakox2q * kox2qVakox2q;
  if ( kox2qK2fe <= ${0o1 / 0o10000} ) return vec2( ${0o0}.0 );
  vec2 kox2qCakamaha = vec2(
    ( dot( phaka, vek2feU ) * sahakaniV - dot( phaka, vek2feV ) * kox2qVakox2q ) / kox2qK2fe,
    ( dot( phaka, vek2feV ) * sahakaniU - dot( phaka, vek2feU ) * kox2qVakox2q ) / kox2qK2fe );
  float kox2qSahakani = length( kox2qCakamaha );
  if ( kox2qSahakani <= ${0o1 / 0o10000} ) return vec2( ${0o0}.0 );
  return kox2qCakamaha / kox2qSahakani * length( phaka );
}
float konturaKampo( vec3 p6kpu, vec2 uv, vec3 raqa, vec3 supo, vec3 tsije,
  vec3 bary, vec3 vek2fe ) {
  float sotsii = clamp( ${0o1 / 0o2} - dot( p6kpu, tsije ) * ${0o1 / 0o2},
    ${0o0}.0, ${0o1}.0 );
// ⟨ ſɭᴜ ſןᴜ , ſɭɜ ſɭᴜ , 📃 ⟩
  float uvT6f = step( ${0o1 / 0o20000}, length( uv ) );
// ⟨ ſɭᴜ ſןᴜ , ꞙɭı , 📃 ⟩
  if ( uvT6f < ${0o1 / 0o2} ) return sotsii * ${0o1 / 0o2};
  vec2 kUv = clamp( uv, vec2( ${0o0}.0 ), vec2( ${0o1}.0 ) );
// ⟨ ſɭᴜ ſןᴜ , ꞙɭɿ , 📃 ⟩
  vec3 hunaqC2w2q = abs( dot( p6kpu, supo ) ) < ${0o7 / 0o10}
    ? supo : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 tanU = normalize( cross( hunaqC2w2q, p6kpu ) );
  vec3 tanV = cross( p6kpu, tanU );
  vec2 lumT = vec2( dot( tsije, tanU ), dot( tsije, tanV ) );
  vec3 kameraC2w2q = normalize( -raqa );
  vec2 kameraKox2q = vec2( dot( kameraC2w2q, tanU ), dot( kameraC2w2q, tanV ) );
  vec3 sost2Xekuxa = raqa;
  float h6kuni = length( raqa );
  #if __VERSION__ >= 300
    vec2 uvoX = dFdx( uv );
    vec2 uvoY = dFdy( uv );
    vec3 xekuxaX = dFdx( raqa );
    vec3 xekuxaY = dFdy( raqa );
    float kox2qK2fe = uvoX.x * uvoY.y - uvoY.x * uvoX.y;
    if ( abs( kox2qK2fe ) > ${0o1 / 0o10000} ) {
      vec3 vek2feU = ( xekuxaX * uvoY.y - xekuxaY * uvoX.y ) / kox2qK2fe;
      vec3 vek2feV = ( xekuxaY * uvoX.x - xekuxaX * uvoY.x ) / kox2qK2fe;
      sost2Xekuxa = raqa + vek2feU * ( ${0o1 / 0o2} - uv.x )
        + vek2feV * ( ${0o1 / 0o2} - uv.y );
      kameraC2w2q = normalize( -sost2Xekuxa );
      h6kuni = length( sost2Xekuxa );
      lumT = konturaUvoC2w2q( tsije, p6kpu, vek2feU, vek2feV );
      kameraKox2q = konturaUvoC2w2q( kameraC2w2q, p6kpu, vek2feU, vek2feV );
    }
  #endif
  float zomp6zuk = clamp( h6kuni / ${0o30}.0, ${0o7 / 0o10}, ${0o11 / 0o10} );
  float tugp6zuk = clamp( h6kuni / ${0o30}.0, ${0o7 / 0o10}, ${0o5 / 0o4} );
// ⟨ ſɭᴜ ſןᴜ , ꞙɭц , 📃 ⟩
  float ka5ik1 = ${0o3 / 0o20} * zomp6zuk;
  float plosteq1 = ${0o1 / 0o10} * zomp6zuk;
  float plosteq2 = ${0o5 / 0o20} * zomp6zuk;
  float plosteq3 = ${0o1 / 0o2} * zomp6zuk;
// ⟨ ſɭᴜ ſןᴜ , ꞙɭэ , 📃 ⟩
  float ka5ik2 = min( ka5ik1 + ( plosteq2 - plosteq1 ) * ${0o1 / 0o2},
    ${0o1 / 0o2 - 0o1 / 0o100} );
  float ka5ik3 = min( ka5ik1 + ( plosteq3 - plosteq1 ) * ${0o1 / 0o2},
    ${0o1 / 0o2 - 0o1 / 0o100} );
  vec2 tugC2w2q = lumT + kameraKox2q * ${0o3 / 0o2};
  float tugH6kuni = length( tugC2w2q );
  vec2 c2w2qCakamaha = tugC2w2q / max( tugH6kuni, ${0o1 / 0o10000} );
  float mov = min( tugH6kuni * ${0o1 / 0o4}, ${0o1 / 0o20} ) * tugp6zuk;
  float en1 = konturaEnmeto( kUv - tugC2w2q * mov * ${0o1 / 0o4}, ka5ik1 );
  float en2 = konturaEnmeto( kUv - tugC2w2q * mov * ${0o1}.0, ka5ik2 );
  float en3 = konturaEnmeto( kUv - tugC2w2q * mov * ${0o7 / 0o4}, ka5ik3 );
  float vem2 = ${0o3}.0
    - konturaTransiro( en1, plosteq1 )
    - konturaTransiro( en2, plosteq2 )
    - konturaTransiro( en3, plosteq3 )
    + sotsii * ${0o1 / 0o4};
// ⟨ ſɭᴜ ſןᴜ , ꞙɭɩ , 📃 ⟩
  if ( length( bary ) > ${0o1 / 0o20000} ) {
    vec2 ofseto = ( lumT + kameraKox2q * ${0o3 / 0o2} ) * ${0o1 / 0o4};
    vec3 cb = vec3( ${0o1 / 0o3} )
      + vec3( ofseto.x, ofseto.y, -ofseto.x - ofseto.y ) * ${0o3 / 0o5};
    vec3 sost2OfsetoT = cb - vec3( ${0o1 / 0o3} );
    float sost2H6kuniT = length( sost2OfsetoT );
    vec3 c2w2qT = sost2OfsetoT / max( sost2H6kuniT, ${0o1 / 0o10000} );
    float movoT = min( sost2H6kuniT * ${0o1 / 0o2}, ${0o1 / 0o24} ) * zomp6zuk;
    vec3 bary1 = bary - c2w2qT * movoT * ${0o1 / 0o2};
    vec3 bary2 = bary - c2w2qT * movoT * ${0o5 / 0o4};
    vec3 bary3 = bary - c2w2qT * movoT * ${0o2}.0;
    float enT1 = clamp( konturaSmin( konturaSmin( bary1.x, bary1.y, ${0o1 / 0o10} ),
      bary1.z, ${0o1 / 0o10} ) * ${0o3}.0, ${0o0}.0, ${0o1}.0 );
    float enT2 = clamp( konturaSmin( konturaSmin( bary2.x, bary2.y, ${0o1 / 0o10} ),
      bary2.z, ${0o1 / 0o10} ) * ${0o3}.0, ${0o0}.0, ${0o1}.0 );
    float enT3 = clamp( konturaSmin( konturaSmin( bary3.x, bary3.y, ${0o1 / 0o10} ),
      bary3.z, ${0o1 / 0o10} ) * ${0o3}.0, ${0o0}.0, ${0o1}.0 );
    vem2 = ${0o3}.0
      - konturaTransiro( enT1, ${0o1 / 0o10} * zomp6zuk )
      - konturaTransiro( enT2, ${0o5 / 0o20} * zomp6zuk )
      - konturaTransiro( enT3, ${0o1 / 0o2} * zomp6zuk )
      + sotsii * ${0o1 / 0o4};
  } else if ( length( vek2fe ) > ${0o1 / 0o20000} ) {
// ⟨ ſɭᴜ ſןᴜ , ꞙɭꞟ , 📃 ⟩
    float lit = clamp( dot( vek2fe, tsije ) * ${0o1 / 0o2} + ${0o1 / 0o2},
      ${0o0}.0, ${0o1}.0 );
    vem2 = mix( sotsii * ${0o1 / 0o2}, vem2,
      smoothstep( ${0o2 / 0o5}, ${0o7 / 0o10}, lit ) );
  }
  return mix( sotsii * ${0o1 / 0o2}, vem2, uvT6f );
}
vec3 konturaWeh2( vec3 kozunuLin, float vem2 ) {
  return max( vec3( ${0o0}.0 ),
    konturaKozunu( kozunuLin ) - vec3( konturaBando( vem2 ) * KONTURATONA ) );
}
`;

export type CanaUnihaqoxa = {
  uTop: THREE.IUniform< THREE.Color >;
  uMid: THREE.IUniform< THREE.Color >;
  uBot: THREE.IUniform< THREE.Color >;
  uSunCol: THREE.IUniform< THREE.Color >;
  uSunDir: THREE.IUniform< THREE.Vector3 >;
  uHunastaf: THREE.IUniform< number >;
};

export const CANAVERTEKS0 = `precision highp float;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
attribute vec3 position;
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export const CANAFRAGMENTO = `precision highp float;
${KONTURAGLSL}
varying vec3 vDir;
uniform vec3 uTop,uMid,uBot,uSunCol,uSunDir;
uniform float uHunastaf;
float sexiaSakxo( vec2 p ) {
  vec3 haz = fract( vec3( p.xyx ) * ${0o63 / 0o1000} );
  haz += dot( haz, haz.yzx + ${0o40 + 0o1 / 0o3} );
  return fract( ( haz.x + haz.y ) * haz.z );
}
float sexiaQoxa( vec2 p ) {
  float ka5ik = length( p );
  float tafkaq = atan( p.y, p.x );
  float tafkaqKozunu = abs( mod( tafkaq + ${Math.PI / 0o4}, ${Math.PI / 0o2} ) - ${Math.PI / 0o4} );
  float ka5ikR = pow( pow( cos( tafkaqKozunu ), ${0o3 / 0o5} ) + pow( sin( tafkaqKozunu ), ${0o3 / 0o5} ), ${-0o5 / 0o3} );
  return ${0o1}.0 - smoothstep( max( ${0o0}.0, ka5ikR - ${0o1 / 0o10} ), ka5ikR, ka5ik );
}
void main() {
  vec3 d = normalize( vDir );
  float qan2kY = clamp( d.y, ${-0o15 / 0o100}, ${0o1}.0 );
// ⟨ ſᶘɹ ſɭᴜ , ꞙɭц , 📃 ⟩
  float hb = konturaBando( qan2kY * ${0o20}.0 ) / ${0o20}.0;
  vec3 kozunu = mix( uBot, uMid, smoothstep( ${-0o1 / 0o100}, ${0o17 / 0o100}, hb ) );
  kozunu = mix( kozunu, uTop, smoothstep( ${0o3 / 0o20}, ${0o27 / 0o40}, hb ) );
// ⟨ ſᶘɹ ſɭᴜ , ꞙɭэ , 📃 ⟩
  vec3 sotsiiC2w2q = normalize( uSunDir );
  vec3 sotsiiHelpo = abs( sotsiiC2w2q.y ) < ${0o7 / 0o10}
    ? vec3( ${0o0}.0, ${0o1}.0, ${0o0}.0 ) : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 sotsiiX = normalize( cross( sotsiiHelpo, sotsiiC2w2q ) );
  vec3 sotsiiY = cross( sotsiiC2w2q, sotsiiX );
  float sotsiiAntau = dot( d, sotsiiC2w2q );
  vec2 sotsiiP = abs( vec2( dot( d, sotsiiX ), dot( d, sotsiiY ) )
    / max( sotsiiAntau, ${0o1 / 0o400} ) );
  float sotsiiH = ( ${0o1}.0 - smoothstep( ${0o1 / 0o400}, ${0o1 / 0o200}, sotsiiP.y ) )
    * ( ${0o1}.0 - smoothstep( ${0o1 / 0o20}, ${0o3 / 0o20}, sotsiiP.x ) );
  float sotsiiV = ( ${0o1}.0 - smoothstep( ${0o1 / 0o400}, ${0o1 / 0o200}, sotsiiP.x ) )
    * ( ${0o1}.0 - smoothstep( ${0o1 / 0o20}, ${0o3 / 0o20}, sotsiiP.y ) );
  float sotsiiFalo = ${0o1}.0 - smoothstep( ${0o1 / 0o100}, ${0o3 / 0o20}, max( sotsiiP.x, sotsiiP.y ) );
  float sotsiiHalo = pow( max( sotsiiAntau, ${0o0}.0 ), ${0o200}.0 ) * ${0o1 / 0o2};
  float sotsiiKampo = max( sotsiiHalo, max( sotsiiH, sotsiiV ) * sotsiiFalo ) * step( ${0o0}.0, sotsiiAntau );
  float sotsiiWeh2Cakamaha = konturaBando( sotsiiKampo * ${0o4}.0 ) / ${0o4}.0;
  kozunu += uSunCol * sotsiiWeh2Cakamaha * ${0o1 / 0o2};
// ⟨ ſᶘɹ ſɭᴜ , ꞙɭɩ , 📃 ⟩
  float vem2 = ( ${0o1}.0 - smoothstep( ${0o0}.0, ${0o27 / 0o40}, hb ) ) * ${0o3}.0;
  vec3 weh2 = konturaWeh2( kozunu, vem2 );
// ⟨ ſᶘɹ ſɭᴜ , ꞙɭꞟ , 📃 ⟩
  vec3 sexiaAbs = abs( d );
  vec2 sexiaUv;
  float sexiaCeq;
  if ( sexiaAbs.y >= sexiaAbs.x && sexiaAbs.y >= sexiaAbs.z ) {
    sexiaUv = d.xz / sexiaAbs.y;
    sexiaCeq = d.y > ${0o0}.0 ? ${0o0}.0 : ${0o1}.0;
  } else if ( sexiaAbs.x >= sexiaAbs.z ) {
    sexiaUv = d.yz / sexiaAbs.x;
    sexiaCeq = d.x > ${0o0}.0 ? ${0o2}.0 : ${0o3}.0;
  } else {
    sexiaUv = d.xy / sexiaAbs.z;
    sexiaCeq = d.z > ${0o0}.0 ? ${0o4}.0 : ${0o5}.0;
  }
  vec2 sexiaQox2n2k = sexiaUv * ${0o20}.0;
  vec2 sexiaId = floor( sexiaQox2n2k ) + vec2( sexiaCeq * ${0o21}.0, sexiaCeq * ${0o37}.0 );
  vec2 sexiaLoka = fract( sexiaQox2n2k ) - ${0o1 / 0o2};
  vec2 sexiaOfseto = ( vec2( sexiaSakxo( sexiaId + ${0o21}.0 ),
    sexiaSakxo( sexiaId + ${0o43}.0 ) ) - ${0o1 / 0o2} ) * ${0o1 / 0o2};
  float sexiaGpukaz = ${0o1 / 0o20} + sexiaSakxo( sexiaId + ${0o65}.0 ) * ${0o1 / 0o20};
  float sexiaSukf2qo = step( ${0o17 / 0o20}, sexiaSakxo( sexiaId ) );
  float sexiaMasko = sexiaQoxa( ( sexiaLoka - sexiaOfseto ) / sexiaGpukaz ) * sexiaSukf2qo;
  float sexiaNokto = smoothstep( ${0o3 / 0o10}, ${0o7 / 0o10}, uHunastaf );
  float sexiaHorizonto = smoothstep( ${-0o1 / 0o40}, ${0o3 / 0o40}, d.y );
  float sexiaAlfo = sexiaMasko * sexiaNokto * sexiaHorizonto;
  vec3 sexiaKozunu = vec3( ${0o50 / 0o100}, ${0o60 / 0o100}, ${0o1}.0 );
  float sexiaHunanu = floor( sexiaSakxo( sexiaId + ${0o107}.0 ) * ${0o3}.0 );
  vec3 sexiaWeh2 = konturaWeh2( sexiaKozunu, sexiaHunanu );
  weh2 = konturaQox2n2k( mix( weh2, sexiaWeh2, sexiaAlfo ) );
  gl_FragColor = vec4( weh2, ${0o1}.0 );
}`;

export function kf2CanaPukek(
  unihaqoxa: CanaUnihaqoxa ): THREE.RawShaderMaterial {
  return new THREE.RawShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: unihaqoxa, vertexShader: CANAVERTEKS0, fragmentShader: CANAFRAGMENTO });
}

export const QATSIIKEVEM2 = 0o1;

const QATSIIKEPLOSTEQ = 0o1 / 0o40;

export interface QatsiikeKu1o {
  teru: THREE.ColorRepresentation;
  sost2: THREE.ColorRepresentation;
  psaz: THREE.ColorRepresentation;
  sotsiiWeh2: THREE.ColorRepresentation;
  sotsiiC2w2q: THREE.Vector3;
  hunastaf: number;
  vem2: number;
}

export interface Qatsiike {
  tlak2( ku1o: Partial< QatsiikeKu1o > ): void;
  texture: THREE.Texture | null;
  ge3ohn2(): void;
}

const TAJ2QATSIIKE: QatsiikeKu1o = {
  teru: 0x78a8c0, sost2: 0xb8d0d8, psaz: 0xe0e8e8,
  sotsiiWeh2: 0xf8f0d8,
  sotsiiC2w2q: new THREE.Vector3( 0o4/0o10, 0o63/0o100, 0o23/0o100 ),
  hunastaf: 0o0,
  vem2: QATSIIKEVEM2,
};

function c2w2qHaweh2( weh20: THREE.Color, weh21: THREE.Color ): boolean {
  return Math.abs( weh20.r - weh21.r ) > QATSIIKEPLOSTEQ
    || Math.abs( weh20.g - weh21.g ) > QATSIIKEPLOSTEQ
    || Math.abs( weh20.b - weh21.b ) > QATSIIKEPLOSTEQ;
}

export function kf2QatsiikeCana( qena: THREE.Scene, k2fcakuk: THREE.WebGLRenderer,
  ku1o: Partial< QatsiikeKu1o > = {} ): Qatsiike {
  const unihaqoxa: CanaUnihaqoxa = {
    uTop: { value: new THREE.Color( TAJ2QATSIIKE.teru ) },
    uMid: { value: new THREE.Color( TAJ2QATSIIKE.sost2 ) },
    uBot: { value: new THREE.Color( TAJ2QATSIIKE.psaz ) },
    uSunCol: { value: new THREE.Color( TAJ2QATSIIKE.sotsiiWeh2 ) },
    uSunDir: { value: TAJ2QATSIIKE.sotsiiC2w2q.clone() },
    uHunastaf: { value: TAJ2QATSIIKE.hunastaf },
  };

  const peqeniKagani = new THREE.Scene();
  peqeniKagani.add( new THREE.Mesh( new THREE.SphereGeometry( 0o100, 0o20, 0o10 ),
    kf2CanaPukek( unihaqoxa ) ) );
  const p2t6zoKf2 = new THREE.PMREMGenerator( k2fcakuk );
  let natakatomasai: THREE.WebGLRenderTarget | null = null;
  let teruWeh2 = new THREE.Color( TAJ2QATSIIKE.teru );
  let sost2Weh2Cakamaha = new THREE.Color( TAJ2QATSIIKE.sost2 );
  let psazWeh2Cakamaha = new THREE.Color( TAJ2QATSIIKE.psaz );
  let sotsiiWeh2Cakamaha = new THREE.Color( TAJ2QATSIIKE.sotsiiWeh2 );
  let hunastaf = TAJ2QATSIIKE.hunastaf;
  let vem2 = TAJ2QATSIIKE.vem2;

  function kf2Cana(): void {
    if ( natakatomasai ) natakatomasai.dispose();

    natakatomasai = p2t6zoKf2.fromScene( peqeniKagani, 0o0, 0o1/0o100, 0o400 );
    qena.environment = natakatomasai.texture;
    qena.environmentIntensity = vem2;
  }

  function kf2CanaC2c2k( c2c2k: Partial< QatsiikeKu1o > ): void {
    const c2c2kTeruWeh2 = new THREE.Color( c2c2k.teru ?? teruWeh2 );
    const sost2Weh2 = new THREE.Color( c2c2k.sost2 ?? sost2Weh2Cakamaha );
    const qan2k1 = new THREE.Color( c2c2k.psaz ?? psazWeh2Cakamaha );
    const sotsiiWeh2 = new THREE.Color( c2c2k.sotsiiWeh2 ?? sotsiiWeh2Cakamaha );
    const c2c2kHunastaf = c2c2k.hunastaf ?? hunastaf;
    const c2w2qCakamaha = c2w2qHaweh2( teruWeh2, c2c2kTeruWeh2 ) || c2w2qHaweh2( sost2Weh2Cakamaha, sost2Weh2 )
      || c2w2qHaweh2( psazWeh2Cakamaha, qan2k1 ) || c2w2qHaweh2( sotsiiWeh2Cakamaha, sotsiiWeh2 )
      || Math.abs( c2c2kHunastaf - hunastaf ) > QATSIIKEPLOSTEQ;
    teruWeh2.copy( c2c2kTeruWeh2 ); sost2Weh2Cakamaha.copy( sost2Weh2 ); psazWeh2Cakamaha.copy( qan2k1 ); sotsiiWeh2Cakamaha.copy( sotsiiWeh2 );
    if ( c2c2k.sotsiiC2w2q ) unihaqoxa.uSunDir.value.copy( c2c2k.sotsiiC2w2q );
    hunastaf = c2c2kHunastaf;
    unihaqoxa.uHunastaf.value = hunastaf;
    vem2 = c2c2k.vem2 ?? vem2;
    if ( !c2w2qCakamaha && natakatomasai ) { qena.environmentIntensity = vem2; return; }
    unihaqoxa.uTop.value.copy( c2c2kTeruWeh2 );
    unihaqoxa.uMid.value.copy( sost2Weh2 );
    unihaqoxa.uBot.value.copy( qan2k1 );
    unihaqoxa.uSunCol.value.copy( sotsiiWeh2 );
    kf2Cana();
  }

  kf2CanaC2c2k( ku1o );

  return {
    tlak2: kf2CanaC2c2k,
    get texture() { return natakatomasai ? natakatomasai.texture : null; },
    ge3ohn2(): void {
      if ( natakatomasai ) natakatomasai.dispose();
      natakatomasai = null;
      p2t6zoKf2.dispose();
    },
  };
}

export interface K2fcakukC2c2k {
  antialias?: boolean;
  hahunanu?: boolean;
  ombraHunaq?: THREE.ShadowMapType;
  eksxekuxa?: number;
  pikslaRacio?: number;
}

export function kf2K2fcakukC2c2k( k2fcakuk: THREE.WebGLRenderer, ku1o: K2fcakukC2c2k = {} ): void {

  ku1oSotlakak();
  if ( !THREE.ShaderChunk.uv_pars_vertex.includes( "vKonturaUv" ) ) {

    THREE.ShaderChunk.uv_pars_vertex += `
      varying vec2 vKonturaUv;
      varying vec3 vKonturaPoz;
      #ifndef USE_UV1
        attribute vec2 uv1;
      #endif
      attribute float aKonturaK6liq;
      attribute vec4 aKonturaEkstra;
      varying vec3 vKonturaBary;
      varying vec3 vKonturaFlanko;
    `;
    THREE.ShaderChunk.uv_vertex += `
      vKonturaUv = uv;
// ⟨ ſɭэ ſɭw , ꞙɭэ , 📃 ⟩
      if ( aKonturaK6liq < -0.5 ) {
        vKonturaUv = uv1;
      } else if ( aKonturaK6liq > 0.0 ) {
        vKonturaUv.y = ( uv.y - aKonturaK6liq ) / max( 1.0 - aKonturaK6liq, 0.000030517578125 );
      }
      #ifdef USE_INSTANCING
        vKonturaPoz = ( modelViewMatrix * instanceMatrix * vec4( position, 1.0 ) ).xyz;
      #else
        vKonturaPoz = ( modelViewMatrix * vec4( position, 1.0 ) ).xyz;
      #endif
      vKonturaBary = aKonturaEkstra.w > 0.5 ? vec3( 0.0 ) : aKonturaEkstra.xyz;
      #ifdef USE_INSTANCING
        vKonturaFlanko = aKonturaEkstra.w > 0.5 ? normalize( mat3( modelViewMatrix ) * mat3( instanceMatrix ) * aKonturaEkstra.xyz ) : vec3( 0.0 );
      #else
        vKonturaFlanko = aKonturaEkstra.w > 0.5 ? normalize( mat3( modelViewMatrix ) * aKonturaEkstra.xyz ) : vec3( 0.0 );
      #endif
    `;
    THREE.ShaderChunk.uv_pars_fragment += "\nvarying vec2 vKonturaUv;\nvarying vec3 vKonturaPoz;\nvarying vec3 vKonturaBary;\nvarying vec3 vKonturaFlanko;\n";
  }
  if ( !THREE.ShaderChunk.color_pars_fragment.includes( "konturaKampo" ) ) {

    THREE.ShaderChunk.color_pars_fragment = KONTURAGLSL + THREE.ShaderChunk.color_pars_fragment;
  }
  if ( !THREE.ShaderChunk.colorspace_fragment.includes( "konturaKampo" ) ) {

    THREE.ShaderChunk.colorspace_fragment += `
      #if defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON ) || defined( BASIC ) || defined( MATCAP )
        #if defined( BASIC ) || defined( MATCAP )
          vec3 konturaNormalo = normalize( cross( dFdx( vKonturaPoz ), dFdy( vKonturaPoz ) ) )
            * ( float( gl_FrontFacing ) * ${0o2}.0 - ${0o1}.0 );
        #else
          #ifdef FLAT_SHADED
            vec3 konturaNormalo = normal;
          #else
            vec3 konturaNormalo = normalize( vNormal )
              * ( float( gl_FrontFacing ) * ${0o2}.0 - ${0o1}.0 );
          #endif
        #endif
        vec3 konturaSupo = normalize( viewMatrix[ 1 ].xyz );
        #if !defined( BASIC ) && !defined( MATCAP ) && NUM_DIR_LIGHTS > 0
          vec3 konturaLumo = directionalLights[ 0 ].direction;
        #else
          vec3 konturaLumo = normalize( vec3( ${0o1 / 0o2}, ${0o3 / 0o4}, ${0o1 / 0o4} ) );
        #endif
        gl_FragColor.rgb = konturaWeh2( diffuseColor.rgb,
          konturaKampo( konturaNormalo, vKonturaUv, vKonturaPoz, konturaSupo,
            konturaLumo, vKonturaBary, vKonturaFlanko ) );
      #endif
    `;
  }
  k2fcakuk.outputColorSpace = THREE.SRGBColorSpace;
  k2fcakuk.toneMapping = THREE.ACESFilmicToneMapping;
  k2fcakuk.toneMappingExposure = ku1o.eksxekuxa ?? 0o1;
  if ( ku1o.hahunanu ) {
    k2fcakuk.shadowMap.enabled = true;
    k2fcakuk.shadowMap.type = ku1o.ombraHunaq ?? THREE.PCFShadowMap;
  }
  if ( ku1o.pikslaRacio !== undefined ) k2fcakuk.setPixelRatio( ku1o.pikslaRacio );
}

export interface GelesTsijeKu1o {
  canaWeh2?: THREE.ColorRepresentation;
  kozuWeh2?: THREE.ColorRepresentation;
  canaVem2?: number;
  sotsiiWeh2?: THREE.ColorRepresentation;
  sotsiiVem2?: number;
  sotsiiHaxekuxa?: [ number, number, number ];
  hahunanu?: boolean;
  ombraBal2?: number;
  ombraP2somani?: number;
  ombraTsiike?: number;
  ombraMaltsiike?: number;
  ombraBiaso?: number;
  ombraNormalBiaso?: number;
  vetem2Weh2?: THREE.ColorRepresentation;
  vetem2Vem2?: number;
}

export interface GelesTsijeCakamaha {
  hemiTsije: THREE.HemisphereLight;
  sotsiiWeh2Cakamaha: THREE.DirectionalLight;
  vetem2Tsije: THREE.AmbientLight | null;
}

const TAJ2GELETSIJE = {
  canaWeh2: 0xc8e0e8,
  kozuWeh2: 0x485848,
  canaVem2: 0o63 / 0o100,
  sotsiiWeh2: 0xf8f0d8,
  sotsiiVem2: 0o45 / 0o40,
  sotsiiHaxekuxa: [ 0o110, 0o160, 0o40 ] as [ number, number, number ],
};

export function kf2GelesᶅijeCakamaha( qena: THREE.Scene,
  ku1o: GelesTsijeKu1o = {} ): GelesTsijeCakamaha {
  const hemiTsije = new THREE.HemisphereLight(
    ku1o.canaWeh2 ?? TAJ2GELETSIJE.canaWeh2,
    ku1o.kozuWeh2 ?? TAJ2GELETSIJE.kozuWeh2,
    ku1o.canaVem2 ?? TAJ2GELETSIJE.canaVem2
  );
  qena.add( hemiTsije );

  const sotsiiWeh2Cakamaha = new THREE.DirectionalLight(
    ku1o.sotsiiWeh2 ?? TAJ2GELETSIJE.sotsiiWeh2,
    ku1o.sotsiiVem2 ?? TAJ2GELETSIJE.sotsiiVem2
  );
  const raqa = ku1o.sotsiiHaxekuxa ?? TAJ2GELETSIJE.sotsiiHaxekuxa;
  sotsiiWeh2Cakamaha.position.set( raqa[ 0o0 ], raqa[ 0o1 ], raqa[ 0o2 ] );
  if ( ku1o.hahunanu ) {
    const bal2 = ku1o.ombraBal2 ?? 0o2000;
    const p2somani = ku1o.ombraP2somani ?? 0o100;
    sotsiiWeh2Cakamaha.castShadow = true;
    sotsiiWeh2Cakamaha.shadow.mapSize.set( bal2, bal2 );
    sotsiiWeh2Cakamaha.shadow.camera.left = -p2somani;
    sotsiiWeh2Cakamaha.shadow.camera.right = p2somani;
    sotsiiWeh2Cakamaha.shadow.camera.top = p2somani;
    sotsiiWeh2Cakamaha.shadow.camera.bottom = -p2somani;
    sotsiiWeh2Cakamaha.shadow.camera.near = ku1o.ombraTsiike ?? 0o20;
    sotsiiWeh2Cakamaha.shadow.camera.far = ku1o.ombraMaltsiike ?? 0o520;
    sotsiiWeh2Cakamaha.shadow.bias = ku1o.ombraBiaso ?? -0o1 / ( 0o2 * bal2 );
    sotsiiWeh2Cakamaha.shadow.normalBias = ku1o.ombraNormalBiaso
      ?? Math.max( 0o4 / 0o10, ( 0o200 / bal2 ) * 0o22 / 0o10 );
    sotsiiWeh2Cakamaha.shadow.camera.updateProjectionMatrix();
  }
  qena.add( sotsiiWeh2Cakamaha, sotsiiWeh2Cakamaha.target );

  let vetem2Tsije: THREE.AmbientLight | null = null;
  if ( ku1o.vetem2Vem2 !== undefined ) {
    vetem2Tsije = new THREE.AmbientLight( ku1o.vetem2Weh2 ?? 0x404848,
      ku1o.vetem2Vem2 );
    qena.add( vetem2Tsije );
  }
  return { hemiTsije, sotsiiWeh2Cakamaha, vetem2Tsije };
}

export { kf2CanaPukek as "kf2CananPukekn", kf2QatsiikeCana as "catsaraQatsiiken",
  kf2K2fcakukC2c2k as "catsaraTonan", kf2GelesᶅijeCakamaha as "kf2GelesTsijen" };
