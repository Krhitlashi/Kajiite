// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘꞇ ɭl̀ɔ 📃 ⧽≻

import * as THREE from "three";
import { ku1oSotlakak } from "./so3akak.js";
import { CAK2P2KUFU3OHENI } from "../../kanta/tahaq/scena/cak2p2.js";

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
float konturaRondo( vec2 p, float cabole ) {
  // ɭʃɹ ʃᴜ ʌ ſȷƽᴜ ʃɔ ʌ ſןw ſɭᴜƴ ⟅
  // ɭʃɹ ʃᴜ ʌ ſןw ſɭᴜƴ ⟅
  vec2 n = abs( p ) * ${0o2}.0;
  float m = max( n.x, n.y );
  float n2 = min( n.x, n.y );
  float k = clamp( cabole, ${0o1 / 0o10}, ${0o1 / 0o2} );
  float a = ${0o1}.0 - k;
  float s = m;
  if ( n2 > m * a && m > ${0o1 / 0o20000} ) {
    float c2 = ${0o2}.0 * a * a - k * k;
    float b = a * ( m + n2 );
    float disc = max( ${0o0}.0, b * b - c2 * ( m * m + n2 * n2 ) );
    s = ( b - sqrt( disc ) ) / c2;
  }
  return clamp( ${0o1}.0 - s, ${0o0}.0, ${0o1}.0 );
}
float konturaBaryEho( vec3 b, float cabole ) {
  vec3 bs = clamp( b * ${0o3}.0, vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
  return clamp( konturaSmin( konturaSmin( bs.x, bs.y, cabole ), bs.z, cabole ),
    ${0o0}.0, ${0o1}.0 );
}
float konturaKabo( float s ) {
  float x = clamp( s, ${0o0}.0, ${0o1}.0 );
  return mix( ${0o3 / 0o20}, ${0o3 / 0o10}, x * x );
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
  vec3 p6kpuN = normalize( p6kpu );
  vec3 tsijeN = normalize( tsije );
  vec3 supoN = normalize( supo );
  vec3 kameraC2w2q = normalize( -raqa );

  // ɭʃɹ ʃᴜ ʌ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ }ʃꞇ ⟅
  float sotsii = clamp( ${0o1 / 0o2} - dot( p6kpuN, tsijeN ) * ${0o1 / 0o2},
    ${0o0}.0, ${0o1}.0 );
  float supoKlin = clamp( ${0o1 / 0o2} - dot( p6kpuN, supoN ) * ${0o1 / 0o2},
    ${0o0}.0, ${0o1}.0 );
  float rimIn = clamp( dot( p6kpuN, kameraC2w2q ), ${0o0}.0, ${0o1}.0 );
  float solaManko = ${0o1}.0 - rimIn;
  float siluetoStako = solaManko * solaManko * ${0o5 / 0o2}
    + sotsii * ${0o5 / 0o10}
    + supoKlin * ${0o1 / 0o4};

  float uvT6f = step( ${0o1 / 0o20000}, length( uv ) );
  if ( uvT6f < ${0o1 / 0o2} ) return siluetoStako;

  float h6kuni = length( raqa );
  vec2 kUv = clamp( uv, vec2( ${0o0}.0 ), vec2( ${0o1}.0 ) );
  vec3 hunaqC2w2q = abs( dot( p6kpuN, supoN ) ) < ${0o7 / 0o10}
    ? supoN : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 tanU = normalize( cross( hunaqC2w2q, p6kpuN ) );
  vec3 tanV = cross( p6kpuN, tanU );
  vec2 lumT = vec2( dot( tsijeN, tanU ), dot( tsijeN, tanV ) );
  vec2 kameraKox2q = vec2( dot( kameraC2w2q, tanU ), dot( kameraC2w2q, tanV ) );
  vec2 supoT = vec2( dot( supoN, tanU ), dot( supoN, tanV ) );
  vec3 sost2Xekuxa = raqa;
  #if __VERSION__ >= 300
    if ( h6kuni < ${CAK2P2KUFU3OHENI ? 0o100 : 0o200}.0 ) {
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
        vec3 sost2Kam = normalize( -sost2Xekuxa );
        h6kuni = length( sost2Xekuxa );
        lumT = konturaUvoC2w2q( tsijeN, p6kpuN, vek2feU, vek2feV );
        kameraKox2q = konturaUvoC2w2q( sost2Kam, p6kpuN, vek2feU, vek2feV );
        supoT = konturaUvoC2w2q( supoN, p6kpuN, vek2feU, vek2feV );
      }
    }
  #endif
  float distT = clamp( ( h6kuni - ${0o5}.0 ) / ${0o44}.0, ${0o0}.0, ${0o1}.0 );
  vec2 tugC2w2q = kameraKox2q * ${0o4}.0 + lumT * ${0o5 / 0o10} + supoT * ${0o1 / 0o10};
  float tugH6kuni = length( tugC2w2q );
  vec2 tugNorm = tugC2w2q / max( tugH6kuni, ${0o1 / 0o10000} );
  float mov = min( tugH6kuni * ${0o1 / 0o4}, ${0o5 / 0o20} );

  float dEho;
  float kMovGain = ${0o1 / 0o2};
  float kMovBazo = ${0o3 / 0o10};
  float kPadLim = ${0o1 / 0o4};
  if ( length( bary ) > ${0o1 / 0o20000} ) {
    vec3 dB = vec3( tugNorm.x, tugNorm.y, -tugNorm.x - tugNorm.y );
    float dMaxComp = max( max( abs( dB.x ), abs( dB.y ) ), abs( dB.z ) );
    float limB = kPadLim / ( ${0o3}.0 * max( dMaxComp, ${0o1 / 0o100} ) );
    // ɭʃɹ ʃᴜ ʌ ɭʜᴜʞ ſɭᴜȝ ⟅
    // ſɟɹƽ ʌ ſᶘꞇȝ ⟅
    // ɭʃɹ ʃᴜ ʌ ſןw ſɭᴜƴ ⟅
    float loB = ${0o0}.0;
    float hiB = ${0o1}.0;
    float gLoB = konturaBaryEho( bary, konturaKabo( ${0o0}.0 ) );
    float gHiB = konturaBaryEho( bary - dB * min( mov * ( kMovBazo + kMovGain ), limB ),
      konturaKabo( ${0o1}.0 ) ) - ${0o1}.0;
    for ( int i = 0; i < 8; i++ ) {
      float mid = ${0o1 / 0o2} * ( loB + hiB );
      float LB = min( mov * mid * ( kMovBazo + kMovGain * mid ), limB * mid );
      float g = konturaBaryEho( bary - dB * LB, konturaKabo( mid ) ) - mid;
      if ( g > ${0o0}.0 ) { loB = mid; gLoB = g; } else { hiB = mid; gHiB = g; }
    }
    dEho = loB + ( hiB - loB ) * gLoB / max( gLoB - gHiB, ${0o1 / 0o20000} );
  } else {
    vec2 pUv = kUv - vec2( ${0o1 / 0o2} );
    float limU = kPadLim / max( max( abs( tugNorm.x ), abs( tugNorm.y ) ), ${0o1 / 0o100} );
    float loU = ${0o0}.0;
    float hiU = ${0o1}.0;
    float gLoU = konturaRondo( pUv, konturaKabo( ${0o0}.0 ) );
    float gHiU = konturaRondo( pUv - tugNorm * min( mov * ( kMovBazo + kMovGain ), limU ),
      konturaKabo( ${0o1}.0 ) ) - ${0o1}.0;
    for ( int i = 0; i < 8; i++ ) {
      float mid = ${0o1 / 0o2} * ( loU + hiU );
      float LU = min( mov * mid * ( kMovBazo + kMovGain * mid ), limU * mid );
      float g = konturaRondo( pUv - tugNorm * LU, konturaKabo( mid ) ) - mid;
      if ( g > ${0o0}.0 ) { loU = mid; gLoU = g; } else { hiU = mid; gHiU = g; }
    }
    dEho = loU + ( hiU - loU ) * gLoU / max( gLoU - gHiU, ${0o1 / 0o20000} );
  }
  dEho = clamp( dEho, ${0o0}.0, ${0o1}.0 );
  // ſɟᴜ ɭʃw ſɭˬɔƽ ʌ ſɭᴜc̗ ɭʃɜ ⟅
  dEho = smoothstep( ${0o1 / 0o40}, ${0o1}.0, dEho );

  float ehoH6kuni = ${0o1}.0 - dEho;
  float ehoSpaco = pow( ehoH6kuni, mix( ${0o3}.0, ${0o2}.0, distT ) );
  float stakoSpan = mix( ${0o3}.0, ${0o7 / 0o2}, distT );
  float stakoVem2 = ehoSpaco * stakoSpan
    + sotsii * ${0o1 / 0o4}
    + supoKlin * ${0o1 / 0o10}
    + ( ${0o1}.0 - rimIn ) * ${0o1 / 0o10};

  if ( length( vek2fe ) > ${0o1 / 0o20000} ) {
    stakoVem2 = mix( stakoVem2, max( stakoVem2, siluetoStako * ${0o3 / 0o4} ), ${0o1 / 0o4} );
  } else {
    float kurbo = clamp( ( ${0o1}.0 - rimIn ) * ${0o3 / 0o4}, ${0o0}.0, ${0o1}.0 );
    stakoVem2 = mix( stakoVem2, max( stakoVem2, siluetoStako * ${0o3 / 0o4} ), kurbo * ${0o1 / 0o4} );
  }
  return mix( siluetoStako, stakoVem2, uvT6f );
}
float konturaMut6q( vec3 p6kpu, vec3 supo, vec3 tsije, vec3 raqa, vec3 mut6q, float mut6qOmbro,
  vec3 sotsiiWeh2, vec3 canaWeh2, vec3 kozuWeh2, float hunastaf, float kampoVem2 ) {
  vec3 p6kpuN = normalize( p6kpu );
  vec3 tsijeN = normalize( tsije );
  vec3 raqaN = normalize( raqa );
  vec3 supoN = normalize( supo );
  float normaSupo = clamp( dot( p6kpuN, supoN ), ${0o0}.0, ${0o1}.0 );
  float hagaMut6q = ${0o1}.0 - normaSupo;
  float mut6qL6da = clamp( ( mut6q.y + ${0o44 / 0o100} ) / ${0o60}.0, ${0o0}.0, ${0o1}.0 );
  float ombro = clamp( mut6qOmbro, ${0o0}.0, ${0o1}.0 );
  float sotsiiT6f = max( dot( p6kpuN, tsijeN ), ${0o0}.0 );
  float raqaT6f = max( dot( p6kpuN, raqaN ), ${0o0}.0 );
  float sotsiiLumo = max( konturaLumo( sotsiiWeh2 ), ${0o1 / 0o10000} );
  float canaLumo = max( konturaLumo( canaWeh2 ), ${0o1 / 0o10000} );
  float kozuLumo = max( konturaLumo( kozuWeh2 ), ${0o1 / 0o10000} );
  float canaKozuLumo = mix( kozuLumo, canaLumo, ${0o1 / 0o2} + ${0o1 / 0o2} * normaSupo );
  float sotsiiKef = clamp( ( dot( p6kpuN, tsijeN ) + ${0o1 / 0o4} ) / ${0o5 / 0o4}, ${0o0}.0, ${0o1}.0 );
  float lumoVem2 = clamp( ( sotsiiLumo * ( sotsiiKef * ${0o3 / 0o4} + sotsiiT6f * ${0o1 / 0o4} )
    + canaKozuLumo * ( ${0o5 / 0o10} + ${0o3 / 0o10} * normaSupo ) )
    / ( sotsiiLumo + max( canaLumo, kozuLumo ) ), ${0o0}.0, ${0o1}.0 );
  float lumoTero = konturaBando( clamp( lumoVem2 + raqaT6f * ${0o1 / 0o20}, ${0o0}.0, ${0o1}.0 ) * ${0o6}.0 ) / ${0o6}.0;
  return max( kampoVem2 * ${0o3 / 0o10}
    + ( ${0o1}.0 - lumoTero ) * ${0o5 / 0o2}
    + hagaMut6q * ${0o3 / 0o10}
    + ombro * ${0o3 / 0o2}
    - mut6qL6da * ${0o3 / 0o10}
    + hunastaf * ${0o3 / 0o4}, ${0o0}.0 );
}
vec3 konturaTsije( vec3 kozunuLin, vec3 p6kpu, vec3 supo, vec3 raqaC2w2q, vec3 tsijeC2w2q,
  vec3 sotsiiWeh2, vec3 canaWeh2, vec3 kozuWeh2, float hunanuVem2, float spekVem2,
  float kampoVem2, float ekstraHunanu, vec3 n2kTsijeWeh2, vec3 cah6k6Weh2 ) {
  vec3 p6kpuN = normalize( p6kpu );
  vec3 tsijeN = normalize( tsijeC2w2q );
  vec3 raqaN = normalize( raqaC2w2q );
  vec3 supoN = normalize( supo );
  float tsijeT6f = dot( p6kpuN, tsijeN );
  float sotsiiHalf = clamp( tsijeT6f * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
  float sotsiiBend = pow( sotsiiHalf, ${0o13 / 0o10} );
  float sotsiiCore = pow( max( tsijeT6f, ${0o0}.0 ), ${0o11 / 0o10} );
  float sotsiiDif = ( sotsiiBend * ${0o3 / 0o4} + sotsiiCore * ${0o1 / 0o4} ) * hunanuVem2;
  float sotsiiKurb = pow( ${0o1}.0 - abs( tsijeT6f ), ${0o2}.0 )
    * smoothstep( ${-0o1 / 0o2}, ${0o1 / 0o2}, tsijeT6f )
    * ( ${0o1 / 0o4} + ${0o3 / 0o4} * hunanuVem2 );
  float supoVem2 = clamp( dot( p6kpuN, supoN ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
  vec3 canaKozuWeh2 = mix( kozuWeh2, canaWeh2, supoVem2 );
  vec3 sost2Sum = tsijeN + raqaN;
  vec3 sost2C2w2q = length( sost2Sum ) > ${0o1 / 0o1000} ? normalize( sost2Sum ) : supoN;
  float spekT6f = smoothstep( ${0o13 / 0o20} + ( ${0o1}.0 - spekVem2 ) * ${0o3 / 0o20},
    ${0o7 / 0o10}, dot( p6kpuN, sost2C2w2q ) ) * spekVem2 * ( ${0o1 / 0o4} + ${0o3 / 0o4} * hunanuVem2 );
  vec3 tsijeWeh2 = sotsiiWeh2 * ( sotsiiDif + sotsiiKurb * ${0o1 / 0o4} )
    + canaKozuWeh2 * ${0o3 / 0o4}
    + n2kTsijeWeh2;
  float tsijeLumo = max( konturaLumo( tsijeWeh2 ), ${0o1 / 0o10000} );
  vec3 tsijeKroma = clamp( tsijeWeh2 / tsijeLumo, vec3( ${0o3 / 0o4} ), vec3( ${0o5 / 0o4} ) );
  vec3 kozunuSrgb = konturaKozunu( kozunuLin );
  vec3 tintita = mix( kozunuSrgb, kozunuSrgb * tsijeKroma, ${0o7 / 0o60} );
  float lumoVem2 = clamp( konturaSrgb( vec3( tsijeLumo / ( tsijeLumo + ${0o1 / 0o2} ) * ${0o3 / 0o2} ) ).r,
    ${0o0}.0, ${0o1}.0 );
  float tsijeHunanu = ( ${0o1}.0 - lumoVem2 ) * ${0o5}.0;
  float hunanuSumo = clamp( tsijeHunanu + kampoVem2 * ${0o3 / 0o4} + ekstraHunanu - spekT6f * ${0o3 / 0o2},
    ${-0o1}.0, ${0o7}.0 );
  vec3 weh2 = clamp( konturaQox2n2k( tintita ) - vec3( konturaBando( hunanuSumo ) * KONTURATONA ),
    vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
  weh2 = clamp( weh2 + konturaKozunu( cah6k6Weh2 ), vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
  return konturaQox2n2k( weh2 );
}
vec3 konturaWeh2( vec3 kozunuLin, float vem2 ) {
  return max( vec3( ${0o0}.0 ),
    konturaKozunu( kozunuLin ) - vec3( konturaBando( vem2 ) * KONTURATONA ) );
}
vec3 konturaWeh2Mut6q( vec3 kozunuLin, float vem2 ) {
  return clamp( konturaKozunu( kozunuLin )
    - vec3( konturaBando( vem2 ) * KONTURATONA ),
    vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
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
float canaKapsulo( vec2 p, float duonLongo, float r ) {
  vec2 q = vec2( max( abs( p.x ) - duonLongo, ${0o0}.0 ), p.y );
  return length( q ) - r;
}
float canaMeniskoNebula( vec2 uv ) {
  vec2 p = vec2( uv.x * ${0o3 / 0o10}, uv.y * ${0o7 / 0o10} );
  float vico = floor( p.y );
  float stag = mod( vico, ${0o2}.0 ) * ${0o1 / 0o2};
  vec2 loka = vec2( fract( p.x + stag ) - ${0o1 / 0o2}, fract( p.y ) - ${0o1 / 0o2} );
  float rubando = canaKapsulo( loka, ${0o11 / 0o40}, ${0o3 / 0o20} );
  vec2 pontoUv = vec2( fract( p.x + ${0o1 / 0o4} ) - ${0o1 / 0o2}, fract( p.y + ${0o1 / 0o2} ) - ${0o1 / 0o2} );
  float ponto = canaKapsulo( pontoUv.yx, ${0o1 / 0o4}, ${0o3 / 0o40} );
  return konturaSmin( rubando, ponto, ${0o7 / 0o40} );
}
void main() {
  vec3 d = normalize( vDir );
  float qan2kY = clamp( d.y, ${-0o15 / 0o100}, ${0o1}.0 );
// ⟨ ꞙɭц j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 kozunu = mix( uBot, uMid, smoothstep( ${-0o1 / 0o100}, ${0o17 / 0o100}, qan2kY ) );
  kozunu = mix( kozunu, uTop, smoothstep( ${0o3 / 0o20}, ${0o27 / 0o40}, qan2kY ) );
// ⟨ ꞙɭэ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 sotsiiC2w2q = normalize( uSunDir );
  float sotsiiAntau = dot( d, sotsiiC2w2q );
  float horizontoGloo = pow( max( sotsiiAntau, ${0o0}.0 ), ${0o4}.0 )
    * ( ${0o1}.0 - smoothstep( ${0o0}.0, ${0o3 / 0o5}, max( d.y, ${0o0}.0 ) ) );
  kozunu = mix( kozunu, mix( uBot, uSunCol, ${0o3 / 0o5} ), horizontoGloo * ${0o3 / 0o10} );
  vec3 sotsiiHelpo = abs( sotsiiC2w2q.y ) < ${0o7 / 0o10}
    ? vec3( ${0o0}.0, ${0o1}.0, ${0o0}.0 ) : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 sotsiiX = normalize( cross( sotsiiHelpo, sotsiiC2w2q ) );
  vec3 sotsiiY = cross( sotsiiC2w2q, sotsiiX );
  vec2 sotsiiP = abs( vec2( dot( d, sotsiiX ), dot( d, sotsiiY ) )
    / max( sotsiiAntau, ${0o1 / 0o400} ) );
  float sotsiiStelo1 = sexiaQoxa( sotsiiP / ${0o1 / 0o12} ) * ${0o3 / 0o4};
  float sotsiiStelo2 = sexiaQoxa( sotsiiP / ${0o1 / 0o24} );
  float sotsiiHalo = sexiaQoxa( sotsiiP / ${0o1 / 0o4} ) * ${0o1 / 0o3};
  float sotsiiKampo = max( max( sotsiiHalo, sotsiiStelo1 ), sotsiiStelo2 ) * step( ${0o0}.0, sotsiiAntau );
  kozunu += uSunCol * sotsiiKampo * ${0o3 / 0o5};
// ⟨ ꞙɭɩ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 weh2 = konturaSrgb( max( vec3( ${0o0}.0 ), kozunu ) );
// ⟨ ꞙɭꞟ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  float sexiaNokto = smoothstep( ${0o3 / 0o10}, ${0o7 / 0o10}, uHunastaf );
  if ( sexiaNokto > ${0o0}.0 ) {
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
    float sexiaHorizonto = smoothstep( ${-0o1 / 0o40}, ${0o3 / 0o40}, d.y );
    float sexiaAlfo = sexiaMasko * sexiaNokto * sexiaHorizonto;
    vec3 sexiaKozunu = vec3( ${0o50 / 0o100}, ${0o60 / 0o100}, ${0o1}.0 );
    float sexiaHunanu = floor( sexiaSakxo( sexiaId + ${0o107}.0 ) * ${0o3}.0 );
    vec3 sexiaWeh2 = konturaWeh2( sexiaKozunu, sexiaHunanu );
    weh2 = mix( weh2, sexiaWeh2, sexiaAlfo );
  }
// ⟨ ſᶘɹ ſɭᴜ j͑ʃᴜꞇ ʌ ŋᷠᴜ ֭ſɭᴜ ⟅ 📃 ⟩
  if ( d.y > ${0o3 / 0o40} ) {
    vec2 nebUv = d.xz / ( d.y + ${0o7 / 0o20} ) * ${0o3 / 0o2};
    float nebDist = canaMeniskoNebula( nebUv );
    float nebHoriz = smoothstep( ${0o3 / 0o40}, ${0o3 / 0o10}, d.y )
      * ( ${0o1}.0 - smoothstep( ${0o7 / 0o10}, ${0o1}.0, d.y ) * ${0o1 / 0o2} );
    float nebEkst = ( ${0o1}.0 - smoothstep( ${-0o1 / 0o40}, ${0o1 / 0o40}, nebDist ) ) * nebHoriz;
    float nebInt = ( ${0o1}.0 - smoothstep( ${-0o1 / 0o10}, ${-0o1 / 0o20}, nebDist ) ) * nebHoriz;
    float nebOp = ${0o1 / 0o2} - uHunastaf * ${0o3 / 0o10};
    vec3 nebWeh2Ekst = konturaSrgb( mix( uMid, uBot, ${0o3 / 0o5} ) );
    vec3 nebWeh2Int = konturaSrgb( mix( uBot, uSunCol, ${0o1 / 0o4} ) );
    weh2 = mix( weh2, nebWeh2Ekst, nebEkst * nebOp );
    weh2 = mix( weh2, nebWeh2Int, nebInt * nebOp );
  }
  gl_FragColor = vec4( clamp( weh2, vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ), ${0o1}.0 );
}`;

export function kf2CanaPukek(
  unihaqoxa: CanaUnihaqoxa ): THREE.RawShaderMaterial {
  return new THREE.RawShaderMaterial({ side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false,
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
  k2rei(): void;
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

export function kf2QatsiikeCana( _qena: THREE.Scene, _k2fcakuk: THREE.WebGLRenderer,
  _ku1o: Partial< QatsiikeKu1o > = {} ): Qatsiike {
  return {
    tlak2(): void {},
    k2rei(): void {},
    get texture() { return null; },
    ge3ohn2(): void {},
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
// ⟨ ꞙɭэ j͑ʃᴜꞇ ʌ ſɭɹ ſןᴜ ⟅ 📃 ⟩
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
    const pukazPukekKobe = "!( ( defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON ) || defined( BASIC ) || defined( MATCAP ) ) && !defined( USE_SHEEN ) && !defined( USE_CLEARCOAT ) && !defined( USE_TRANSMISSION ) )";
    for ( const ksaka of [
      "lights_physical_fragment", "lights_phong_fragment",
      "lights_lambert_fragment", "lights_toon_fragment",
      "lights_fragment_begin", "lights_fragment_maps", "lights_fragment_end",
      "aomap_fragment", "emissivemap_fragment", "roughnessmap_fragment",
      "metalnessmap_fragment", "envmap_fragment", "tonemapping_fragment",
    ] as const ) {
      THREE.ShaderChunk[ ksaka ] = `#if ${pukazPukekKobe}\n${THREE.ShaderChunk[ ksaka ]}\n#endif`;
    }

    THREE.ShaderChunk.colorspace_fragment += `
      #if ( defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON ) || defined( BASIC ) || defined( MATCAP ) ) && !defined( USE_SHEEN ) && !defined( USE_CLEARCOAT ) && !defined( USE_TRANSMISSION )
        vec3 konturaSupo = normalize( viewMatrix[ 1 ].xyz );
        #if defined( BASIC ) || defined( MATCAP )
          vec3 konturaNormalo = normalize( cross( dFdx( vKonturaPoz ), dFdy( vKonturaPoz ) ) )
            * ( float( gl_FrontFacing ) * ${0o2}.0 - ${0o1}.0 );
          vec3 konturaLumo = normalize( vec3( ${0o1 / 0o2}, ${0o3 / 0o4}, ${0o1 / 0o4} ) );
          gl_FragColor.rgb = konturaWeh2( diffuseColor.rgb,
            konturaKampo( konturaNormalo, vKonturaUv, vKonturaPoz, konturaSupo,
              konturaLumo, vKonturaBary, vKonturaFlanko ) );
        #else
          #ifdef FLAT_SHADED
            vec3 konturaNormalo = normal;
          #else
            vec3 konturaNormalo = normalize( vNormal )
              * ( float( gl_FrontFacing ) * ${0o2}.0 - ${0o1}.0 );
          #endif
          vec3 konturaRaqa = normalize( -vKonturaPoz );
          vec3 kSotsiiWeh2 = vec3( ${0o3 / 0o4} );
          vec3 kCanaWeh2 = vec3( ${0o1 / 0o2} );
          vec3 kKozuWeh2 = vec3( ${0o1 / 0o4} );
          #if NUM_DIR_LIGHTS > 0
            vec3 konturaLumo = directionalLights[ 0 ].direction;
            kSotsiiWeh2 = directionalLights[ 0 ].color;
          #else
            vec3 konturaLumo = normalize( vec3( ${0o1 / 0o2}, ${0o3 / 0o4}, ${0o1 / 0o4} ) );
          #endif
          #if NUM_HEMI_LIGHTS > 0
            kCanaWeh2 = hemisphereLights[ 0 ].skyColor;
            kKozuWeh2 = hemisphereLights[ 0 ].groundColor;
          #endif
          kCanaWeh2 += ambientLightColor;
          kKozuWeh2 += ambientLightColor;
          float kHunanuVem2 = ${0o1}.0;
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            DirectionalLightShadow kDirShadow = directionalLightShadows[ 0 ];
            vec3 kShCoord = vDirectionalShadowCoord[ 0 ].xyz / max( vDirectionalShadowCoord[ 0 ].w, ${0o1 / 0o10000} );
            vec2 kShEdge = smoothstep( vec2( ${0o0}.0 ), vec2( ${0o1 / 0o5} ), kShCoord.xy )
              * smoothstep( vec2( ${0o0}.0 ), vec2( ${0o1 / 0o5} ), vec2( ${0o1}.0 ) - kShCoord.xy );
            float kShFade = kShEdge.x * kShEdge.y * step( ${0o0}.0, kShCoord.z ) * step( kShCoord.z, ${0o1}.0 );
            float kShRaw = receiveShadow ? getShadow(
              directionalShadowMap[ 0 ], kDirShadow.shadowMapSize,
              kDirShadow.shadowIntensity, kDirShadow.shadowBias,
              kDirShadow.shadowRadius, vDirectionalShadowCoord[ 0 ]
            ) : ${0o1}.0;
            float kShSoft = mix( ${0o11 / 0o20}, ${0o1}.0, kShRaw );
            kHunanuVem2 = mix( ${0o1}.0, kShSoft, kShFade );
          #endif
          vec3 kN2kTsije = vec3( ${0o0}.0 );
          #if NUM_POINT_LIGHTS > 0
            vec3 kPVec;
            float kPDist;
            float kPAtten;
            float kPDot;
            #pragma unroll_loop_start
            for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
              kPVec = pointLights[ i ].position - vKonturaPoz;
              kPDist = length( kPVec );
              kPAtten = getDistanceAttenuation( kPDist, pointLights[ i ].distance, pointLights[ i ].decay );
              kPDot = pow( clamp( dot( konturaNormalo, normalize( kPVec ) ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 ), ${0o5 / 0o4} );
              kN2kTsije += pointLights[ i ].color * kPAtten * kPDot;
            }
            #pragma unroll_loop_end
          #endif
          float kKampoVem2 = konturaKampo( konturaNormalo, vKonturaUv, vKonturaPoz,
            konturaSupo, konturaLumo, vKonturaBary, vKonturaFlanko );
          #ifdef KONTURAMUT6Q
            float kNormaSupo = clamp( dot( konturaNormalo, konturaSupo ), ${0o0}.0, ${0o1}.0 );
            float kHagaMut6q = ${0o1}.0 - kNormaSupo;
            float kSub1asa = clamp( -vKozunPoz.y / ${0o6}.0, ${0o0}.0, ${0o1}.0 );
            float kMut6qL6da = clamp( vKozunPoz.y / ${0o44}.0, ${0o0}.0, ${0o1}.0 );
            float kVidoJufu = clamp( length( vKonturaPoz ) / ${0o600}.0, ${0o0}.0, ${0o1}.0 );
            float kEkstraHunanu = kHagaMut6q * ${0o1 / 0o4}
              + clamp( vKozunOmbro, ${0o0}.0, ${0o1}.0 ) * ${0o3 / 0o2}
              + kSub1asa * ${0o3 / 0o2}
              - kMut6qL6da * ${0o1 / 0o2}
              - kVidoJufu * ${0o1 / 0o4}
              + kKozunBando
              + uKozunHunastaf * ${0o1 / 0o2};
            gl_FragColor.rgb = konturaTsije( diffuseColor.rgb, konturaNormalo, konturaSupo,
              konturaRaqa, konturaLumo, kSotsiiWeh2, kCanaWeh2, kKozuWeh2,
              kHunanuVem2, ${0o1 / 0o10}, kKampoVem2 * ${0o1 / 0o10}, kEkstraHunanu,
              kN2kTsije, totalEmissiveRadiance );
          #else
            float kSunDot = clamp( dot( konturaNormalo, konturaLumo ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
            float kSkyDot = clamp( dot( konturaNormalo, konturaSupo ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
            float kPovDot = clamp( dot( konturaNormalo, konturaRaqa ), ${0o0}.0, ${0o1}.0 );
            vec3 kSkyWeh2 = mix( kKozuWeh2, kCanaWeh2, kSkyDot );
            float kTsijeLumo = max( dot(
              kSotsiiWeh2 * ( ${0o1 / 0o4} + ${0o3 / 0o4} * kSunDot * kHunanuVem2 )
              + kSkyWeh2 * ${0o7 / 0o10}
              + kN2kTsije,
              vec3( ${0o155 / 0o1000}, ${0o556 / 0o1000}, ${0o45 / 0o1000} ) ), ${0o1 / 0o10000} );
            float kNoktoBias = ( ${0o1}.0 - clamp( kTsijeLumo * ${0o2}.0, ${0o0}.0, ${0o1}.0 ) ) * ${0o3 / 0o2};
            float kSkyPovBias = ( ${0o1}.0 - kSkyDot ) * ${0o1 / 0o10} - kPovDot * ${0o3 / 0o10};
            float kOmbroBias = ( ${0o1}.0 - kHunanuVem2 ) * ${0o1 / 0o2};
            vec3 kBazoWeh2 = konturaWeh2( diffuseColor.rgb, max( ${0o0}.0, kKampoVem2 + kNoktoBias + kSkyPovBias + kOmbroBias ) );
            gl_FragColor.rgb = konturaQox2n2k( clamp( kBazoWeh2 + konturaKozunu( totalEmissiveRadiance ), vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ) );
          #endif
        #endif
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
