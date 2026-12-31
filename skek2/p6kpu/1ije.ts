// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘꞇ ɭl̀ɔ 📃 ⧽≻

import * as THREE from "three";
import { ku1oSotlakak } from "./so3akak.js";
import { Q21OGLSL, Q21OWEH2GLSL, q21oUnihaqoxa } from "./q21o.js";
import { KUQAKA5IK, kf2KuqaGlsl, kuqaUnihaqoxa, tsekeKuqa } from "./kuqa-kozu.js";
import { CAK2P2KUFU3OHENI } from "../../kanta/tahaq/scena/cak2p2.js";

export { ku1oSotlakak, ku1oPufosakanSotlakak, qumuSotlakakC2c2k,
  kf2SotlakakC2c2kPukek, SO3AKAKTAJ2, SO3AKAKC2CAK, HUFWUK2TSIJE, so3akakGLSL,
  so3akakSrgbJS, "kf2SotlakakUnihaqoxan", "c2kSotlakakUnihaqoxan", "SO3AKAKKSAKAJ" } from "./so3akak.js";
export type { Hufwuk2Tsije, SotlakakKu1o, SotlakakEsxaq, SotlakakC2c2k, SotlakakUnihaqoxa }
  from "./so3akak.js";

// ⟨ ֭ſɭɹɔ˞ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
const H2STERU = -0o440;
const H2SL6DA = 0o4000;

export const PUKAZGLSL = `
const float PUKAZTONA = ${0o20 / 0o377};
const float PUKAZQOX2N2K = ${0o377 / 0o10};
vec3 pukazSrgb( vec3 weh2Kox2q ) {
  return mix( weh2Kox2q * ${0o147 / 0o10},
    ${0o104 / 0o100} * pow( weh2Kox2q, vec3( ${0o5 / 0o14} ) ) - ${0o7 / 0o200},
    step( vec3( ${0o1 / 0o400} ), weh2Kox2q ) );
}
vec3 pukazQox2n2k( vec3 weh2 ) {
  return floor( weh2 * PUKAZQOX2N2K + ${0o1 / 0o2} ) / PUKAZQOX2N2K;
}
vec3 pukazKozunu( vec3 weh2Kox2q ) { return pukazQox2n2k( pukazSrgb( weh2Kox2q ) ); }
float pukaz1ije( vec3 weh2 ) {
  return dot( weh2, vec3( ${0o155 / 0o1000}, ${0o556 / 0o1000}, ${0o45 / 0o1000} ) );
}
float pukazS212( float vem2 ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( vem2 ), ${0o1 / 0o20000} );
  #else
    float tasa = ${0o1 / 0o40};
  #endif
  return floor( vem2 ) + smoothstep(
    ${0o1 / 0o2} - tasa, ${0o1 / 0o2} + tasa, fract( vem2 ) );
}
float pukazVem21ije( vec3 kozunu, vec3 weh21ije ) {
  return clamp( ( pukaz1ije( pukazQox2n2k( kozunu ) ) - pukaz1ije( weh21ije ) )
    / PUKAZTONA, ${0o0}.0, ${0o4}.0 );
}
float pukazM2m2( float vem20, float vem21, float sahakani ) {
  float tasa = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * ( vem21 - vem20 ) / sahakani, ${0o0}.0, ${0o1}.0 );
  return mix( vem21, vem20, tasa ) - sahakani * tasa * ( ${0o1}.0 - tasa );
}
float pukazHaga( float vem2, float plosteq ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( vem2 ), ${0o1 / 0o20000} );
  #else
    float tasa = ${0o1 / 0o40};
  #endif
  return smoothstep( plosteq - tasa, plosteq + tasa, vem2 );
}
float pukazKuba( vec2 p, float cabole ) {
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
float pukazSost2H6kuni( vec3 b, float cabole ) {
  vec3 bs = clamp( b * ${0o3}.0, vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
  return clamp( pukazM2m2( pukazM2m2( bs.x, bs.y, cabole ), bs.z, cabole ),
    ${0o0}.0, ${0o1}.0 );
}
float pukazFkabe( float s ) {
  float x = clamp( s, ${0o0}.0, ${0o1}.0 );
  return mix( ${0o3 / 0o20}, ${0o3 / 0o10}, x * x );
}
vec2 pukazC2w2qKox2q( vec3 c2w2qCakamaha, vec3 p6kpu, vec3 vek2feU, vec3 vek2feV ) {
  vec3 phaka = c2w2qCakamaha - p6kpu * dot( c2w2qCakamaha, p6kpu );
  float sahakaniU = dot( vek2feU, vek2feU );
  float kox2qVakox2q = dot( vek2feU, vek2feV );
  float sahakaniV = dot( vek2feV, vek2feV );
  float kox2qK2fe = sahakaniU * sahakaniV - kox2qVakox2q * kox2qVakox2q;
  if ( kox2qK2fe <= ${0o10000}.0 ) return vec2( ${0o0}.0 );
  vec2 kox2qCakamaha = vec2(
    ( dot( phaka, vek2feU ) * sahakaniV - dot( phaka, vek2feV ) * kox2qVakox2q ) / kox2qK2fe,
    ( dot( phaka, vek2feV ) * sahakaniU - dot( phaka, vek2feU ) * kox2qVakox2q ) / kox2qK2fe );
  float kox2qSahakani = length( kox2qCakamaha );
  if ( kox2qSahakani <= ${0o1 / 0o1000000} ) return vec2( ${0o0}.0 );
  return kox2qCakamaha / kox2qSahakani * length( phaka );
}
float pukazWere( vec3 p6kpu, vec2 uv, vec3 raqa, vec3 teruC2w2q, vec3 tsije,
  vec3 bary, vec3 vek2fe ) {
  vec3 p6kpuN = normalize( p6kpu );
  vec3 tsijeN = normalize( tsije );
  vec3 teruKox2q = normalize( teruC2w2q );
  vec3 catahaqC2w2q = normalize( -raqa );

  // ɭʃɹ ʃᴜ ʌ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ }ʃꞇ ⟅
  float suna = clamp( ${0o1 / 0o2} - dot( p6kpuN, tsijeN ) * ${0o1 / 0o2},
    ${0o0}.0, ${0o1}.0 );
  float teruHaga = clamp( ${0o1 / 0o2} - dot( p6kpuN, teruKox2q ) * ${0o1 / 0o2},
    ${0o0}.0, ${0o1}.0 );
  float pukazVem2 = clamp( dot( p6kpuN, catahaqC2w2q ), ${0o0}.0, ${0o1}.0 );
  float pukazP6scaVem2 = ${0o1}.0 - pukazVem2;
  // ⟨ ɭʃᴜ ſןɹ j͑ʃᴜꞇ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
  float uvT6f = step( ${0o1 / 0o20000}, length( uv ) );
  pukazP6scaVem2 = mix( pukazP6scaVem2, ${0o3 / 0o10}, uvT6f );
  float hunanuteruTanek = pukazP6scaVem2 * pukazP6scaVem2 * ${0o5 / 0o2}
    + suna * ${0o5 / 0o10}
    + teruHaga * ${0o1 / 0o4};

  if ( uvT6f < ${0o1 / 0o2} ) return hunanuteruTanek;

  float h6kuni = length( raqa );
  vec2 uvKox2q = clamp( uv, vec2( ${0o0}.0 ), vec2( ${0o1}.0 ) );
  vec3 hunaqC2w2q = abs( dot( p6kpuN, teruKox2q ) ) < ${0o7 / 0o10}
    ? teruKox2q : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 sef1eluXaqadi = normalize( cross( hunaqC2w2q, p6kpuN ) );
  vec3 sef1eluK2fe = cross( p6kpuN, sef1eluXaqadi );
  vec2 tsije1ijeT = vec2( dot( tsijeN, sef1eluXaqadi ), dot( tsijeN, sef1eluK2fe ) );
  vec2 teruT = vec2( dot( teruKox2q, sef1eluXaqadi ), dot( teruKox2q, sef1eluK2fe ) );
  #if __VERSION__ >= 300
    if ( h6kuni < ${CAK2P2KUFU3OHENI ? 0o10000 : 0o20000}.0 ) {
      vec2 uvXekuxaSaxe = dFdx( uv );
      vec2 uvXekuxaK2fe = dFdy( uv );
      vec3 raqaXekuxaSaxe = dFdx( raqa );
      vec3 raqaXekuxaK2fe = dFdy( raqa );
      float kox2qK2fe = uvXekuxaSaxe.x * uvXekuxaK2fe.y - uvXekuxaK2fe.x * uvXekuxaSaxe.y;
      if ( abs( kox2qK2fe ) > ${0o1 / 0o10000} ) {
        vec3 vek2feU = ( raqaXekuxaSaxe * uvXekuxaK2fe.y - raqaXekuxaK2fe * uvXekuxaSaxe.y ) / kox2qK2fe;
        vec3 vek2feV = ( raqaXekuxaK2fe * uvXekuxaSaxe.x - raqaXekuxaSaxe * uvXekuxaK2fe.x ) / kox2qK2fe;
        tsije1ijeT = pukazC2w2qKox2q( tsijeN, p6kpuN, vek2feU, vek2feV );
        teruT = pukazC2w2qKox2q( teruKox2q, p6kpuN, vek2feU, vek2feV );
      }
    }
  #endif
  vec2 saxeC2w2q = teruT * ${0o2}.0 + tsije1ijeT * ${0o3 / 0o4};
  float saxeH6kuni = length( saxeC2w2q );
  vec2 saxeKox2q = saxeC2w2q / max( saxeH6kuni, ${0o1 / 0o10000} );
  float xaxaVem2 = min( saxeH6kuni * ${0o1 / 0o4}, ${0o5 / 0o20} );

  float wohaVem2;
  float xaxaPuf2Vem2 = ${0o1 / 0o2};
  float xaxaKozunuVem2 = ${0o3 / 0o10};
  float cef2Vem2Plosteq = ${0o1 / 0o4};
  if ( length( bary ) > ${0o1 / 0o20000} ) {
    vec3 cef2C2w2q = vec3( saxeKox2q.x, saxeKox2q.y, -saxeKox2q.x - saxeKox2q.y );
    float cef2H6kuniMaha = max( max( abs( cef2C2w2q.x ), abs( cef2C2w2q.y ) ), abs( cef2C2w2q.z ) );
    float cef2Pukaz = cef2Vem2Plosteq / ( ${0o3}.0 * max( cef2H6kuniMaha, ${0o1 / 0o100} ) );
    // ɭʃɹ ʃᴜ ʌ ɭʜᴜʞ ſɭᴜȝ ⟅
    // ſɟɹƽ ʌ ſᶘꞇȝ ⟅
    // ɭʃɹ ʃᴜ ʌ ſןw ſɭᴜƴ ⟅
    float cef2SaxeVem2 = ${0o0}.0;
    float cef2L2haVem2 = ${0o1}.0;
    float cef2SaxeXekuxa = pukazSost2H6kuni( bary, pukazFkabe( ${0o0}.0 ) );
    float cef2L2haXekuxa = pukazSost2H6kuni( bary - cef2C2w2q * min( xaxaVem2 * ( xaxaKozunuVem2 + xaxaPuf2Vem2 ), cef2Pukaz ),
      pukazFkabe( ${0o1}.0 ) ) - ${0o1}.0;
    for ( int cef2Kek = 0; cef2Kek < 8; cef2Kek++ ) {
      float sost2Vem2 = ${0o1 / 0o2} * ( cef2SaxeVem2 + cef2L2haVem2 );
      float cef2H6kuni = min( xaxaVem2 * sost2Vem2 * ( xaxaKozunuVem2 + xaxaPuf2Vem2 * sost2Vem2 ), cef2Pukaz * sost2Vem2 );
      float cef2Xekuxa = pukazSost2H6kuni( bary - cef2C2w2q * cef2H6kuni, pukazFkabe( sost2Vem2 ) ) - sost2Vem2;
      if ( cef2Xekuxa > ${0o0}.0 ) { cef2SaxeVem2 = sost2Vem2; cef2SaxeXekuxa = cef2Xekuxa; } else { cef2L2haVem2 = sost2Vem2; cef2L2haXekuxa = cef2Xekuxa; }
    }
    wohaVem2 = cef2SaxeVem2 + ( cef2L2haVem2 - cef2SaxeVem2 ) * cef2SaxeXekuxa / max( cef2SaxeXekuxa - cef2L2haXekuxa, ${0o1 / 0o20000} );
  } else {
    vec2 uvSost2 = uvKox2q - vec2( ${0o1 / 0o2} );
    float uvCef2Pukaz = cef2Vem2Plosteq / max( max( abs( saxeKox2q.x ), abs( saxeKox2q.y ) ), ${0o1 / 0o100} );
    float uvSaxeVem2 = ${0o0}.0;
    float uvL2haVem2 = ${0o1}.0;
    float uvSaxeXekuxa = pukazKuba( uvSost2, pukazFkabe( ${0o0}.0 ) );
    float uvL2haXekuxa = pukazKuba( uvSost2 - saxeKox2q * min( xaxaVem2 * ( xaxaKozunuVem2 + xaxaPuf2Vem2 ), uvCef2Pukaz ),
      pukazFkabe( ${0o1}.0 ) ) - ${0o1}.0;
    for ( int uvKek = 0; uvKek < 8; uvKek++ ) {
      float sost2Vem2 = ${0o1 / 0o2} * ( uvSaxeVem2 + uvL2haVem2 );
      float uvCef2H6kuni = min( xaxaVem2 * sost2Vem2 * ( xaxaKozunuVem2 + xaxaPuf2Vem2 * sost2Vem2 ), uvCef2Pukaz * sost2Vem2 );
      float cef2Xekuxa = pukazKuba( uvSost2 - saxeKox2q * uvCef2H6kuni, pukazFkabe( sost2Vem2 ) ) - sost2Vem2;
      if ( cef2Xekuxa > ${0o0}.0 ) { uvSaxeVem2 = sost2Vem2; uvSaxeXekuxa = cef2Xekuxa; } else { uvL2haVem2 = sost2Vem2; uvL2haXekuxa = cef2Xekuxa; }
    }
    wohaVem2 = uvSaxeVem2 + ( uvL2haVem2 - uvSaxeVem2 ) * uvSaxeXekuxa / max( uvSaxeXekuxa - uvL2haXekuxa, ${0o1 / 0o20000} );
  }
  wohaVem2 = clamp( wohaVem2, ${0o0}.0, ${0o1}.0 );
  // ſɟᴜ ɭʃw ſɭˬɔƽ ʌ ſɭᴜc̗ ɭʃɜ ⟅
  wohaVem2 = smoothstep( ${0o1 / 0o40}, ${0o1}.0, wohaVem2 );

  float wohaNeVem2 = ${0o1}.0 - wohaVem2;
  float wohaPuf2Vem2 = pow( wohaNeVem2, ${0o5 / 0o2} );
  float tanekVem2 = wohaPuf2Vem2 * ${0o15 / 0o4}
    + suna * ${0o1 / 0o4}
    + teruHaga * ${0o1 / 0o10}
    + pukazP6scaVem2 * ${0o1 / 0o10};

  if ( length( vek2fe ) > ${0o1 / 0o20000} ) {
    tanekVem2 = mix( tanekVem2, max( tanekVem2, hunanuteruTanek * ${0o3 / 0o4} ), ${0o1 / 0o4} );
  } else {
    float fkabe = pukazP6scaVem2 * ${0o3 / 0o4};
    tanekVem2 = mix( tanekVem2, max( tanekVem2, hunanuteruTanek * ${0o3 / 0o4} ), fkabe * ${0o1 / 0o4} );
  }
  return mix( hunanuteruTanek, tanekVem2, uvT6f );
}
float pukazMut6q( vec3 p6kpu, vec3 teruC2w2q, vec3 tsije, vec3 raqa, vec3 mut6q, float mut6qHunanu,
  vec3 sunaWeh2, vec3 canaWeh2, vec3 kozuWeh2, float hunastaf, float wereVem2 ) {
  vec3 p6kpuN = normalize( p6kpu );
  vec3 tsijeN = normalize( tsije );
  vec3 raqaN = normalize( raqa );
  vec3 teruKox2q = normalize( teruC2w2q );
  float normaTeru = clamp( dot( p6kpuN, teruKox2q ), ${0o0}.0, ${0o1}.0 );
  float hagaMut6q = ${0o1}.0 - normaTeru;
  float mut6qL6da = clamp( ( mut6q.y + ${0o44}.0 ) / ${0o6000}.0, ${0o0}.0, ${0o1}.0 );
  float hunanu = clamp( mut6qHunanu, ${0o0}.0, ${0o1}.0 );
  float sunaT6f = max( dot( p6kpuN, tsijeN ), ${0o0}.0 );
  float raqaT6f = max( dot( p6kpuN, raqaN ), ${0o0}.0 );
  float suna1ije = max( pukaz1ije( sunaWeh2 ), ${0o1 / 0o10000} );
  float cana1ije = max( pukaz1ije( canaWeh2 ), ${0o1 / 0o10000} );
  float kozu1ije = max( pukaz1ije( kozuWeh2 ), ${0o1 / 0o10000} );
  float canaKozu1ije = mix( kozu1ije, cana1ije, ${0o1 / 0o2} + ${0o1 / 0o2} * normaTeru );
  float sunaKef = clamp( ( dot( p6kpuN, tsijeN ) + ${0o1 / 0o4} ) / ${0o5 / 0o4}, ${0o0}.0, ${0o1}.0 );
  float vem21ije = clamp( ( suna1ije * ( sunaKef * ${0o3 / 0o4} + sunaT6f * ${0o1 / 0o4} )
    + canaKozu1ije * ( ${0o5 / 0o10} + ${0o3 / 0o10} * normaTeru ) )
    / ( suna1ije + max( cana1ije, kozu1ije ) ), ${0o0}.0, ${0o1}.0 );
  float vem2Mut6q = pukazS212( clamp( vem21ije + raqaT6f * ${0o1 / 0o20}, ${0o0}.0, ${0o1}.0 ) * ${0o6}.0 ) / ${0o6}.0;
  return max( wereVem2 * ${0o3 / 0o10}
    + ( ${0o1}.0 - vem2Mut6q ) * ${0o5 / 0o2}
    + hagaMut6q * ${0o3 / 0o10}
    + hunanu * ${0o3 / 0o2}
    - mut6qL6da * ${0o3 / 0o10}
    + hunastaf * ${0o3 / 0o4}, ${0o0}.0 );
}
vec3 pukazTsije( vec3 kozunuLin, vec3 p6kpu, vec3 teruC2w2q, vec3 raqaC2w2q, vec3 tsijeC2w2q,
  vec3 sunaWeh2, vec3 canaWeh2, vec3 kozuWeh2, float hunanuVem2, float dciVem2,
  float wereVem2, float ekstraHunanu, vec3 n2kTsijeWeh2, vec3 cah6k6Weh2 ) {
  vec3 p6kpuN = normalize( p6kpu );
  vec3 tsijeN = normalize( tsijeC2w2q );
  vec3 raqaN = normalize( raqaC2w2q );
  vec3 teruKox2q = normalize( teruC2w2q );
  float tsijeT6f = dot( p6kpuN, tsijeN );
  float sunaP2somani = clamp( tsijeT6f * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
  float sunaFkabe = pow( sunaP2somani, ${0o13 / 0o10} );
  float sunaLowak = pow( max( tsijeT6f, ${0o0}.0 ), ${0o11 / 0o10} );
  float sunaVem21ije = ( sunaFkabe * ${0o3 / 0o4} + sunaLowak * ${0o1 / 0o4} ) * hunanuVem2;
  float sunaFkabeVem2 = pow( ${0o1}.0 - abs( tsijeT6f ), ${0o2}.0 )
    * smoothstep( ${-0o1 / 0o2}, ${0o1 / 0o2}, tsijeT6f )
    * ( ${0o1 / 0o4} + ${0o3 / 0o4} * hunanuVem2 );
  float teruVem2 = clamp( dot( p6kpuN, teruKox2q ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
  vec3 canaKozuWeh2 = mix( kozuWeh2, canaWeh2, teruVem2 );
  vec3 sost2Sum = tsijeN + raqaN;
  vec3 sost2C2w2q = length( sost2Sum ) > ${0o1 / 0o1000} ? normalize( sost2Sum ) : teruKox2q;
  float dciT6f = smoothstep( ${0o13 / 0o20} + ( ${0o1}.0 - dciVem2 ) * ${0o3 / 0o20},
    ${0o7 / 0o10}, dot( p6kpuN, sost2C2w2q ) ) * dciVem2 * ( ${0o1 / 0o4} + ${0o3 / 0o4} * hunanuVem2 );
  vec3 tsijeWeh2 = sunaWeh2 * ( sunaVem21ije + sunaFkabeVem2 * ${0o1 / 0o4} )
    + canaKozuWeh2 * ${0o3 / 0o4}
    + n2kTsijeWeh2;
  float tsije1ije = max( pukaz1ije( tsijeWeh2 ), ${0o1 / 0o10000} );
  vec3 tsijeWeh2Vem2 = clamp( tsijeWeh2 / tsije1ije, vec3( ${0o3 / 0o4} ), vec3( ${0o5 / 0o4} ) );
  vec3 kozunuSrgb = pukazKozunu( kozunuLin );
  vec3 kozunuWeh2 = mix( kozunuSrgb, kozunuSrgb * tsijeWeh2Vem2, ${0o7 / 0o60} );
  float vem21ije = clamp( pukazSrgb( vec3( tsije1ije / ( tsije1ije + ${0o1 / 0o2} ) * ${0o3 / 0o2} ) ).r,
    ${0o0}.0, ${0o1}.0 );
  float tsijeHunanu = ( ${0o1}.0 - vem21ije ) * ${0o5}.0;
  float hunanuHatVem2 = clamp( tsijeHunanu + wereVem2 * ${0o3 / 0o4} + ekstraHunanu - dciT6f * ${0o3 / 0o2},
    ${-0o1}.0, ${0o7}.0 );
  vec3 weh2 = clamp( pukazQox2n2k( kozunuWeh2 ) - vec3( pukazS212( hunanuHatVem2 ) * PUKAZTONA ),
    vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
  weh2 = clamp( weh2 + pukazKozunu( cah6k6Weh2 ), vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
  return pukazQox2n2k( weh2 );
}
vec3 pukazWeh2( vec3 kozunuLin, float vem2 ) {
  return max( vec3( ${0o0}.0 ),
    pukazKozunu( kozunuLin ) - vec3( pukazS212( vem2 ) * PUKAZTONA ) );
}
// ⟨ ֭ſɭw }ʃᴜ ʌ ſןw ſɭᴜƴ 📃 ⟩
vec3 pukazWeh2Tanek( vec3 kozunuLin, float wereVem2, float hunanuVem2 ) {
  float tanekVem2 = min( wereVem2, ${0o3}.0 ) - ${0o1}.0;
  return clamp( pukazKozunu( kozunuLin )
    - vec3( pukazS212( clamp( tanekVem2 + hunanuVem2, ${-0o1}.0, ${0o4}.0 ) ) * PUKAZTONA ),
    vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
}
vec3 pukazWeh2Mut6q( vec3 kozunuLin, float vem2 ) {
  return clamp( pukazKozunu( kozunuLin )
    - vec3( pukazS212( vem2 ) * PUKAZTONA ),
    vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) );
}
`;

export type CanaUnihaqoxa = {
  uTeru: THREE.IUniform< THREE.Color >;
  uSost2: THREE.IUniform< THREE.Color >;
  uPsaz: THREE.IUniform< THREE.Color >;
  uSunaWeh2: THREE.IUniform< THREE.Color >;
  uSunaC2w2q: THREE.IUniform< THREE.Vector3 >;
  uHunastaf: THREE.IUniform< number >;
  uStih2: THREE.IUniform< number >;
  uG2z: THREE.IUniform< number >;
  uSexaz: THREE.IUniform< number >;
  uSexazL6da: THREE.IUniform< number >;
  uSexazTeru: THREE.IUniform< THREE.Vector3 >;
  uSexazPsaz: THREE.IUniform< THREE.Color >;
};

export const CANAXAQADI0 = `precision highp float;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
in vec3 position;
out vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export const CANAKEK0 = `precision highp float;
${PUKAZGLSL}
in vec3 vDir;
out vec4 canaWeh2;
uniform vec3 uTeru,uSost2,uPsaz,uSunaWeh2,uSunaC2w2q,uSexazPsaz,uSexazTeru;
uniform float uHunastaf;
uniform float uStih2,uG2z,uSexaz,uSexazL6da;
float sexiSakxo( vec2 p ) {
  vec3 sakxoVem2 = fract( vec3( p.xyx ) * ${0o63 / 0o1000} );
  sakxoVem2 += dot( sakxoVem2, sakxoVem2.yzx + ${0o40 + 0o1 / 0o3} );
  return fract( ( sakxoVem2.x + sakxoVem2.y ) * sakxoVem2.z );
}
float sexiQoxa( vec2 p, float tasa ) {
  float ka5ik = length( p );
  float tafkaq = atan( p.y, p.x );
  float tafkaqKozunu = abs( mod( tafkaq + ${Math.PI / 0o4}, ${Math.PI / 0o2} ) - ${Math.PI / 0o4} );
  float ka5ikR = pow( pow( cos( tafkaqKozunu ), ${0o3 / 0o5} ) + pow( sin( tafkaqKozunu ), ${0o3 / 0o5} ), ${-0o5 / 0o3} );
  return ${0o1}.0 - smoothstep( max( ${0o0}.0, ka5ikR - tasa ), ka5ikR, ka5ik );
}
// ⟨ ſɟᴜ }ʃᴜ j͑ʃᴜꞇ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
vec3 canaKozunu( float vem2 ) {
  return vem2 < ${0o3 / 0o10}
    ? mix( pukazSrgb( uPsaz ), pukazSrgb( uSost2 ), vem2 * ${0o10 / 0o3} )
    : mix( pukazSrgb( uSost2 ), pukazSrgb( uTeru ), ( vem2 - ${0o3 / 0o10} ) * ${0o10 / 0o5} );
}
// ⟨ ſɟᴜ }ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ᶅſɔ ֭ſɭɹ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
vec3 canaS212Kek( float kek ) {
  vec3 kozunu = vec3( ${0o0}.0 );
  float tu5ekani = ${0o10}.0;
  for ( int weh2Kek = 0; weh2Kek < 8; weh2Kek++ ) {
    float vem2 = clamp( ( kek + float( weh2Kek ) * ${0o1 / 0o10} - ${0o7 / 0o20} ) * ${0o1 / 0o7}, ${0o0}.0, ${0o1}.0 );
    vec3 weh2 = canaKozunu( vem2 );
    vec3 weh2Qox2n2k = pukazQox2n2k( weh2 );
    vec3 h6kuni = weh2Qox2n2k - weh2;
    vec3 h6kuniKox2q = h6kuni - vec3( dot( h6kuni, vec3( ${0o1 / 0o3} ) ) );
    float kef = dot( h6kuniKox2q, h6kuniKox2q );
    if ( kef < tu5ekani ) { tu5ekani = kef; kozunu = weh2Qox2n2k; }
  }
  return kozunu;
}
// ⟨ ſɭᴜ j͑ʃɔ ı],ᴜƴ ʌ ᶅſɔ ֭ſɭɹ 🛰️ ⟩
vec3 canaSexazKek( float kek ) {
  vec3 teru = pukazSrgb( uTeru );
  vec3 kozunu = teru * vec3( ${0o26 / 0o100}, ${0o34 / 0o100}, ${0o54 / 0o100} );
  vec3 sexazWeh2 = vec3( ${0o10 / 0o377}, ${0o10 / 0o377}, ${0o30 / 0o377} );
  float vem2 = clamp( ( kek - ${0o7}.0 ) * ${0o1 / 0o7}, ${0o0}.0, ${0o1}.0 );
  return pukazQox2n2k( vem2 < ${0o1 / 0o2} ? mix( teru, kozunu, vem2 * ${0o2}.0 ) : mix( kozunu, sexazWeh2, vem2 * ${0o2}.0 - ${0o1}.0 ) );
}
float canaVem2( float l6da ) {
  float sexazL6da = uSexazL6da > ${0o0}.0
    ? sin( min( asin( clamp( l6da, ${-0o1}.0, ${0o1}.0 ) ) + uSexazL6da, ${Math.PI / 0o2} ) ) : l6da;
  return ( ${0o1}.0 - exp( -max( sexazL6da, ${0o0}.0 ) * ( ${0o1}.0 + uSexaz * ${0o13}.0 ) * ${0o5 / 0o2} ) ) * ${0o10}.0
    + ( ${0o1}.0 - exp( -max( sexazL6da, ${0o0}.0 ) * uSexaz * uSexaz * uSexaz * ${0o30}.0 ) ) * ${0o10}.0;
}
vec3 canaWeh2Kek( float kek ) {
  return kek < ${0o10}.0 ? canaS212Kek( kek ) : canaSexazKek( kek );
}
// ⟨ ſɟꞇ ʃɔ j͐ʃ ʌ ſɟᴜ }ʃᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
float canaKobe( float vem2, float l6da, float w2d2 ) {
  float raqaVem2 = canaVem2( l6da );
  return mix( vem2, floor( raqaVem2 ) + smoothstep( ${0o7 / 0o10}, ${0o1}.0, fract( raqaVem2 ) ) + ${0o1 / 0o2}, w2d2 );
}
vec3 canaS212Weh2( float vem2 ) {
  float tasa = clamp( fwidth( vem2 ), ${0o1 / 0o20000}, ${0o1 / 0o4} );
  float kek = floor( vem2 );
  float teruKek = uSexaz > ${0o0}.0 ? ${0o17}.0 : ${0o7}.0;
  return mix( canaWeh2Kek( min( kek, teruKek ) ), canaWeh2Kek( min( kek + ${0o1}.0, teruKek ) ),
    smoothstep( ${0o1}.0 - tasa * ${0o2}.0, ${0o1}.0, vem2 - kek ) );
}
// ⟨ ſɟꞇ ʃɔ j͐ʃ ʌ ſȷɹ ŋᷠɹ j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
float canaF2m2( vec2 raqa, float pal6, float ka5ik, float kobe ) {
  float vem2 = clamp( raqa.x / pal6, ${-0o1}.0, ${0o1}.0 );
  float p2somani = ka5ik * ( ${0o7 / 0o10} - vem2 * ${0o1 / 0o4} );
  return length( vec2( max( abs( raqa.x ) - pal6 + p2somani, ${0o0}.0 ),
    raqa.y - kobe * ( ${0o1 / 0o2} - vem2 * vem2 - vem2 * ${0o1 / 0o2} ) ) ) - p2somani;
}
// ⟨ ſןɹ j͑ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ſȷɹ ŋᷠɹ j͑ʃᴜꞇ ʌ ſɭɔƽ 📃 ⟩
float canaF2m2Kek( vec2 raqa, vec2 sakxo ) {
  float sakxoSaxe = sexiSakxo( sakxo + ${0o31}.0 );
  float sakxoK2fe = sexiSakxo( sakxo + ${0o43}.0 );
  vec2 qan = vec2( sexiSakxo( sakxo ) < ${0o1 / 0o2} ? -raqa.x : raqa.x, raqa.y );
  float raqaK2fe = ${0o3 / 0o10} - sakxoSaxe * ${0o3 / 0o4};
  float saxe = canaF2m2( qan + vec2( ${0o0}.0, ${0o1 / 0o10} ), ${0o13 / 0o20} + sakxoK2fe * ${0o1 / 0o4}, ${0o11 / 0o100}, ${0o3 / 0o40} );
  float k2fe = canaF2m2( vec2( raqaK2fe - qan.x, qan.y - ${0o17 / 0o100} ), ${0o1 / 0o4} + sakxoK2fe * ${0o5 / 0o20}, ${0o7 / 0o100}, ${0o1 / 0o20} );
  float qoma = length( vec2( qan.x - raqaK2fe * ${0o3 / 0o4}, max( abs( qan.y - ${0o5 / 0o100} ) - ${0o1 / 0o10}, ${0o0}.0 ) ) ) - ${0o3 / 0o40};
  return pukazM2m2( pukazM2m2( saxe, qoma, ${0o3 / 0o10} ), k2fe, ${0o3 / 0o10} ) + ${0o1 / 0o40};
}
// ⟨ ſןᴜȝ ʌ ʃɹ ɭ(ɹ 🌍 ⟩
vec3 canaSexazPsaz( float l6da, float tasa ) {
  float pal6 = clamp( uSexazL6da, ${0o1 / 0o1000}, ${0o1 / 0o10} );
  float vem2 = clamp( ${0o1}.0 + l6da / pal6, ${0o0}.0, ${0o1}.0 ) * ${0o4}.0;
  float vem2Tasa = clamp( tasa * ${0o4}.0 / pal6, ${0o1 / 0o1000}, ${0o1 / 0o4} );
  float kek = floor( vem2 ) + smoothstep( ${0o1}.0 - vem2Tasa * ${0o2}.0, ${0o1}.0, fract( vem2 ) );
  return mix( pukazSrgb( uSexazPsaz ), pukazSrgb( uPsaz ), kek * ${0o7 / 0o100} );
}
vec3 canaF2m2Weh2( vec3 weh2, vec3 canaPukek, vec3 h6kuni, float tasa, float w2d2 ) {
  vec3 hunanuWeh2 = pukazSrgb( uSost2 );
  vec3 dciWeh2 = min( mix( pukazSrgb( uPsaz ), pukazSrgb( uSunaWeh2 ), ${0o3 / 0o10} ) + vec3( PUKAZTONA * ${0o1 / 0o2} ), vec3( ${0o1}.0 ) );
  vec3 f2m2Vem2 = vec3( ${0o1}.0 ) - smoothstep( vec3( -tasa ), vec3( tasa ), h6kuni );
  vec3 f2m2Weh2 = mix( weh2, mix( canaPukek, dciWeh2, ${0o1 / 0o4} ), f2m2Vem2.x );
  f2m2Weh2 = mix( f2m2Weh2, pukazQox2n2k( mix( mix( canaPukek, hunanuWeh2, ${0o3 / 0o4} ), dciWeh2, ${0o3 / 0o10} ) ), f2m2Vem2.y );
  f2m2Weh2 = mix( f2m2Weh2, pukazQox2n2k( mix( hunanuWeh2, dciWeh2, ${0o7 / 0o10} - uHunastaf * ${0o3 / 0o10} ) ), f2m2Vem2.z );
  return mix( weh2, f2m2Weh2, w2d2 );
}
void main() {
  vec3 d = normalize( vDir );
  float tasa52 = max( length( fwidth( d ) ) * ${0o1 / 0o2}, ${0o1 / 0o20000} );
// ⟨ ꞙɭц j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 sunaC2w2q = normalize( uSunaC2w2q );
  float suna52 = dot( d, sunaC2w2q );
  float tafkaq52 = atan( d.z, d.x );
  float hagaL6da = ( cos( tafkaq52 * ${0o3}.0 + ${0o1}.0 ) * ${0o1 / 0o100}
    + cos( tafkaq52 * ${0o5}.0 ) * ${0o1 / 0o200} ) * ( ${0o1}.0 - abs( d.y ) ) * ( ${0o1}.0 - uSexaz );
  float teruL6da = dot( d, uSexazTeru );
  float l6da52 = asin( clamp( teruL6da, ${-0o1}.0, ${0o1}.0 ) );
  float canaS212Vem2 = canaVem2( teruL6da + hagaL6da );
  // ⟨ j͑ʃɜ ſᶘɹ j͑ʃᴜꞇ j͐ʃ ʌ ſɟᴜ }ʃᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
  vec3 sunaTeruC2w2q = abs( sunaC2w2q.y ) < ${0o7 / 0o10}
    ? vec3( ${0o0}.0, ${0o1}.0, ${0o0}.0 ) : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 sunaSef1elu = normalize( cross( sunaTeruC2w2q, sunaC2w2q ) );
  vec3 sunaSef1eluK2fe = cross( sunaC2w2q, sunaSef1elu );
  vec2 sunaRaqa = vec2( dot( d, sunaSef1elu ), dot( d, sunaSef1eluK2fe ) ) / max( suna52, ${0o1 / 0o10} );
  vec2 sunaKobe = pow( sunaRaqa * sunaRaqa + vec2( ${0o1 / 0o1000} ), vec2( ${0o3 / 0o10} ) );
  canaS212Vem2 = canaKobe( canaS212Vem2, sunaC2w2q.y, step( ${0o0}.0, suna52 )
    * ( ${0o1}.0 - smoothstep( ${0o3 / 0o20}, ${0o3 / 0o4}, pow( sunaKobe.x + sunaKobe.y, ${0o4 / 0o3} ) ) ) );
  // ⟨ ſןɹ j͑ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ſȷɹ ŋᷠɹ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
  float f2m2Stih2 = uStih2 * ${0o1 / 0o2000};
  float g2zHunastaf = smoothstep( ${0o22 / 0o100}, ${0o56 / 0o100}, uHunastaf ) * uG2z * ( ${0o1}.0 - uSexaz );
  vec3 f2m2H6kuni[ 3 ];
  vec2 f2m2Tasa[ 3 ];
  for ( int f2m2Sak = 0; f2m2Sak < 3; f2m2Sak++ ) {
    float f2m2Tsiike = float( f2m2Sak );
    float f2m2Vem2 = f2m2Sak == 0 ? ${0o22}.0 : f2m2Sak == 1 ? ${0o11}.0 : ${0o5}.0;
    float f2m2Pal6 = ${Math.PI} / f2m2Vem2;
    float f2m2Raqa = ( tafkaq52 + f2m2Stih2 * ( ${0o1 / 0o4} + f2m2Tsiike * ${0o1 / 0o4} ) ) * ${0o1 / ( 0o2 * Math.PI )} * f2m2Vem2 + f2m2Tsiike * ${0o3 / 0o10};
    vec2 f2m2K2fe = vec2( mod( floor( f2m2Raqa ), f2m2Vem2 ) + ${0o13}.0, f2m2Tsiike * ${0o31}.0 + ${0o5}.0 );
    float f2m2Sakxo = sexiSakxo( f2m2K2fe );
    float f2m2Psaz = ( f2m2Sak == 0 ? ${0o7 / 0o100} : f2m2Sak == 1 ? ${0o5 / 0o20} : ${0o6 / 0o10} )
      + sexiSakxo( f2m2K2fe + ${0o7}.0 ) * f2m2Pal6 * ${0o1 / 0o4};
    float f2m2P2somani = f2m2Pal6 * cos( f2m2Psaz ) * ( ${0o5 / 0o10} + f2m2Sakxo * ${0o1 / 0o4} );
    float f2m2Sost2 = ( fract( f2m2Raqa ) - ${0o1 / 0o2} ) * ${0o2}.0;
    float f2m2Tafkaq = tafkaq52 - f2m2Sost2 * f2m2Pal6;
    vec3 f2m2C2w2q = vec3( cos( f2m2Tafkaq ) * cos( f2m2Psaz ), sin( f2m2Psaz ), sin( f2m2Tafkaq ) * cos( f2m2Psaz ) );
    vec3 f2m2Sef1elu = vec3( -sin( f2m2Tafkaq ), ${0o0}.0, cos( f2m2Tafkaq ) );
    float f2m2Kox2q = max( dot( d, f2m2C2w2q ), ${0o1 / 0o10} );
    vec2 f2m2N2k = vec2( dot( d, f2m2Sef1elu ), dot( d, cross( f2m2Sef1elu, f2m2C2w2q ) ) ) / ( f2m2Kox2q * f2m2P2somani );
    float f2m2Laqazi = step( ${0o1 / 0o4}, sexiSakxo( f2m2K2fe + ${0o107}.0 ) )
      * smoothstep( ${0o1 / 0o2}, ${0o5 / 0o10}, acos( clamp( dot( f2m2C2w2q, sunaC2w2q ), ${-0o1}.0, ${0o1}.0 ) ) )
      * step( ${0o1 / 0o4}, dot( d, f2m2C2w2q ) )
      * ( f2m2Sak == 2 ? ${0o1}.0 - g2zHunastaf : ${0o1}.0 ) * ( ${0o1}.0 - uSexaz );
    float f2m2P6sca = canaF2m2Kek( f2m2N2k, f2m2K2fe );
    f2m2H6kuni[ f2m2Sak ] = vec3( f2m2P6sca - ${0o1 / 0o20}, f2m2P6sca,
      canaF2m2Kek( f2m2N2k - vec2( ${0o0}.0, ${0o1 / 0o40} ), f2m2K2fe ) + ${0o7 / 0o200} );
    f2m2Tasa[ f2m2Sak ] = vec2( tasa52 / f2m2P2somani, f2m2Laqazi );
    canaS212Vem2 = canaKobe( canaS212Vem2, f2m2C2w2q.y, f2m2Laqazi
      * ( ${0o1}.0 - smoothstep( ${0o0}.0, ${0o5 / 0o10}, f2m2H6kuni[ f2m2Sak ].x ) )
      * ( ${0o1}.0 - smoothstep( ${0o5 / 0o10}, ${0o1}.0, abs( f2m2Sost2 ) ) ) );
  }
  // ⟨ ſ͔ɭɹ ſɭ,ɹ j͑ʃᴜꞇ ʌ ſᶘꞇ ɭl̀ɔ 📃 ⟩
  vec4 g2zVem2[ 3 ];
  if ( g2zHunastaf > ${0o1 / 0o1000} ) {
    float g2zStih2 = uStih2 * ${0o132 / 0o10000};
    for ( int g2zSak = 0; g2zSak < 3; g2zSak++ ) {
      float g2zTsiike = float( g2zSak );
      float g2zSost2 = g2zSak == 0 ? ${-0o45 / 0o20} : g2zSak == 1 ? ${0o3 / 0o2} : ${-0o5 / 0o20};
      float g2zPal6 = g2zSak == 0 ? ${0o5 / 0o4} : g2zSak == 1 ? ${0o1}.0 : ${0o5 / 0o10};
      float g2zPsaz = g2zSak == 0 ? ${0o50 / 0o100} : g2zSak == 1 ? ${0o44 / 0o100} : ${0o53 / 0o100};
      float g2zRaqa = mod( tafkaq52 - g2zSost2 + ${Math.PI}, ${Math.PI * 0o2} ) - ${Math.PI};
      // ⟨ ſ͔ɭɹ ſɭ,ɹ j͑ʃᴜꞇ ʌ ı],ᴜȝ 📃 ⟩
      float g2zKobe = g2zRaqa + ( l6da52 - g2zPsaz ) * ( ${0o1 / 0o4} + ${0o1 / 0o4} * sin( g2zRaqa * ${0o2}.0 + g2zTsiike ) );
      float g2zVem2Raqa = g2zKobe / g2zPal6;
      float g2zK6h6 = g2zPsaz + ${0o1 / 0o10} * sin( g2zKobe * ${0o5 / 0o2} + g2zTsiike * ${0o2}.0 + g2zStih2 * ${0o1 / 0o4} )
        + ${0o3 / 0o100} * sin( g2zKobe * ${0o5}.0 - g2zStih2 * ${0o3 / 0o10} + g2zTsiike );
      float g2zFazo = g2zKobe * ${0o33}.0 + ${0o5 / 0o4} * sin( g2zKobe * ${0o7}.0 + g2zStih2 * ${0o1 / 0o2} + g2zTsiike );
      float g2zL6da = ${0o3 / 0o4} + ${0o1 / 0o4} * sin( g2zKobe * ${0o5}.0 - g2zStih2 * ${0o1 / 0o4} + g2zTsiike * ${0o3}.0 );
      float g2zTeruVem2 = smoothstep( ${-0o11 / 0o10}, ${0o11 / 0o10}, sin( g2zFazo ) ) * ( ${0o3 / 0o4} + ${0o1 / 0o4} * sin( g2zFazo * ${0o3 / 0o10} + g2zStih2 ) );
      float g2zSefini = l6da52 - g2zK6h6;
      // ⟨ ſ͔ɭɹ ſɭ,ɹ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
      vec4 g2zKek = vec4( ${0o1}.0, ${0o5 / 0o10}, ${0o3 / 0o10}, ${0o5 / 0o40} );
      vec4 g2zPal6Kek = vec4( g2zVem2Raqa ) / ( ${0o5 / 0o10} + ${0o3 / 0o10} * sqrt( g2zKek ) );
      vec4 g2zPukaz = sqrt( max( vec4( ${0o0}.0 ), vec4( ${0o1}.0 ) - g2zPal6Kek * g2zPal6Kek ) );
      vec4 g2zTeru = g2zPukaz * g2zKek * ( g2zSak == 2 ? ${0o1 / 0o4} : ${0o1 / 0o2} )
        * g2zL6da * ( ${0o3 / 0o4} + g2zTeruVem2 * ( vec4( ${0o3 / 0o10} ) + g2zKek * ${0o1 / 0o20} ) ) - vec4( ${0o1 / 0o200} );
      vec4 g2zSaxe = vec4( ${0o0}.0, ${0o1 / 0o100}, ${0o1 / 0o40}, ${0o3 / 0o100} ) - vec4( ${0o1 / 0o40} );
      g2zVem2[ g2zSak ] = min( vec4( g2zSefini ) - g2zSaxe, g2zTeru + g2zSaxe - vec4( g2zSefini ) )
        - ${0o1 / 0o4} * smoothstep( ${0o17 / 0o20}, ${0o5 / 0o4}, abs( g2zVem2Raqa ) );
      canaS212Vem2 = canaKobe( canaS212Vem2, sin( g2zPsaz + ${0o1 / 0o10} ), g2zHunastaf
        * smoothstep( ${-0o1 / 0o4}, ${0o0}.0, g2zSefini )
        * ( ${0o1}.0 - smoothstep( ${0o0}.0, ${0o1 / 0o2}, g2zSefini - g2zPukaz.x * g2zL6da * ${0o3 / 0o10} ) ) * ( ${0o1}.0 - smoothstep( ${0o7 / 0o10}, ${0o11 / 0o10}, abs( g2zVem2Raqa ) ) ) );
    }
  }
  float sexazL6da = l6da52 + uSexazL6da;
  float sexazPsaz = uSexazL6da > ${0o0}.0 ? ${0o1}.0 - smoothstep( -tasa52, tasa52, sexazL6da ) : ${0o0}.0;
  vec3 weh2 = canaS212Weh2( canaS212Vem2 );
  vec3 canaPukek = weh2;
// ⟨ ꞙɭэ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  if ( suna52 > ${0o3 / 0o4} ) {
    vec3 sunaSrgb = pukazSrgb( uSunaWeh2 );
    vec3 sunaCanaWeh2 = weh2;
    for ( int sunaKek = 0; sunaKek < 3; sunaKek++ ) {
      float sunaKa5ik = ${0o3 / 0o20} - float( sunaKek ) * ${0o3 / 0o100};
      float sunaW2d2 = sexiQoxa( sunaRaqa / sunaKa5ik, tasa52 * ${0o2}.0 / sunaKa5ik );
      weh2 = mix( weh2, mix( sunaCanaWeh2, sunaSrgb, exp2( float( sunaKek ) - ${0o2}.0 ) ), sunaW2d2 );
    }
  }
// ⟨ ꞙɭɩ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
// ⟨ ꞙɭꞟ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  float sexiHunastaf = max( smoothstep( ${0o3 / 0o10}, ${0o7 / 0o10}, uHunastaf ), smoothstep( ${0o1 / 0o4}, ${0o6 / 0o10}, uSexaz ) );
  if ( sexiHunastaf > ${0o0}.0 ) {
    vec3 sexiAbs = abs( d );
    vec2 sexiUv;
    float sexiCel2nu;
    if ( sexiAbs.y >= sexiAbs.x && sexiAbs.y >= sexiAbs.z ) {
      sexiUv = d.xz / sexiAbs.y;
      sexiCel2nu = d.y > ${0o0}.0 ? ${0o0}.0 : ${0o1}.0;
    } else if ( sexiAbs.x >= sexiAbs.z ) {
      sexiUv = d.yz / sexiAbs.x;
      sexiCel2nu = d.x > ${0o0}.0 ? ${0o2}.0 : ${0o3}.0;
    } else {
      sexiUv = d.xy / sexiAbs.z;
      sexiCel2nu = d.z > ${0o0}.0 ? ${0o4}.0 : ${0o5}.0;
    }
    vec2 sexiQox2n2k = sexiUv * ${0o20}.0;
    vec2 sexiK2fe = floor( sexiQox2n2k ) + vec2( sexiCel2nu * ${0o21}.0, sexiCel2nu * ${0o37}.0 );
    vec2 sexiRaqa = fract( sexiQox2n2k ) - ${0o1 / 0o2};
    vec2 sexiKozunu = ( vec2( sexiSakxo( sexiK2fe + ${0o21}.0 ),
      sexiSakxo( sexiK2fe + ${0o43}.0 ) ) - ${0o1 / 0o2} ) * ${0o1 / 0o2};
    float sexiKa5ik = ${0o1 / 0o20} + sexiSakxo( sexiK2fe + ${0o65}.0 ) * ${0o1 / 0o20};
    float sexiLaqazi = step( ${0o17 / 0o20} - uSexaz * ${0o3 / 0o20}, sexiSakxo( sexiK2fe ) );
    float sexiW2d2 = sexiQoxa( ( sexiRaqa - sexiKozunu ) / sexiKa5ik, ${0o1 / 0o10} ) * sexiLaqazi;
    float sexiTeru = mix( smoothstep( ${-0o1 / 0o40}, ${0o3 / 0o40}, d.y ), smoothstep( ${0o13}.0, ${0o16}.0, canaS212Vem2 ), uSexaz );
    float sexiL2haVem2 = sexiW2d2 * sexiHunastaf * sexiTeru;
    float sexiHunanu = floor( sexiSakxo( sexiK2fe + ${0o107}.0 ) * ${0o3}.0 );
    vec3 sexiWeh2 = pukazWeh2( vec3( ${0o50 / 0o100}, ${0o60 / 0o100}, ${0o1}.0 ), sexiHunanu );
    weh2 = mix( weh2, sexiWeh2, sexiL2haVem2 );
  }
// ⟨ ſ͔ɭɹƴ 📃 ⟩
  if ( g2zHunastaf > ${0o1 / 0o1000} ) {
    for ( int g2zSak = 0; g2zSak < 3; g2zSak++ ) {
      vec4 g2zTasa = clamp( fwidth( g2zVem2[ g2zSak ] ), ${0o1 / 0o20000}, ${0o1 / 0o40} );
      vec4 g2zHaga = smoothstep( -g2zTasa, g2zTasa, g2zVem2[ g2zSak ] ) * g2zHunastaf * ( g2zSak == 0 ? ${0o1}.0 : ${0o3 / 0o4} );
      weh2 = mix( weh2, vec3( ${0o130 / 0o377}, ${0o110 / 0o377}, ${0o250 / 0o377} ), g2zHaga.x * ${0o3 / 0o10} );
      weh2 = mix( weh2, vec3( ${0o60 / 0o377}, ${0o170 / 0o377}, ${0o250 / 0o377} ), g2zHaga.y * ${0o1 / 0o2} );
      weh2 = mix( weh2, vec3( ${0o60 / 0o377}, ${0o270 / 0o377}, ${0o230 / 0o377} ), g2zHaga.z * ${0o5 / 0o10} );
      weh2 = mix( weh2, vec3( ${0o240 / 0o377}, ${0o350 / 0o377}, ${0o170 / 0o377} ), g2zHaga.w * ${0o3 / 0o4} );
    }
  }
// ⟨ ſᶘɹ ſɭᴜ j͑ʃᴜꞇ ʌ ŋᷠᴜ ֭ſɭᴜ ⟅ 📃 ⟩
  for ( int f2m2Sak = 0; f2m2Sak < 3; f2m2Sak++ )
    weh2 = canaF2m2Weh2( weh2, canaPukek, f2m2H6kuni[ f2m2Sak ], f2m2Tasa[ f2m2Sak ].x, f2m2Tasa[ f2m2Sak ].y );
  weh2 = pukazQox2n2k( clamp( weh2, vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ) );
  canaWeh2 = vec4( mix( weh2, canaSexazPsaz( sexazL6da, tasa52 ), sexazPsaz ), ${0o1}.0 );
}`;

export function kf2CanaPukek(
  unihaqoxa: CanaUnihaqoxa ): THREE.RawShaderMaterial {
  return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false,
    uniforms: unihaqoxa, vertexShader: CANAXAQADI0, fragmentShader: CANAKEK0 });
}

export const QATSIIKEVEM2 = 0o1;

const QATSIIKEPLOSTEQ = 0o1 / 0o40;

export interface QatsiikeKu1o {
  teru: THREE.ColorRepresentation;
  sost2: THREE.ColorRepresentation;
  psaz: THREE.ColorRepresentation;
  sunaWeh2: THREE.ColorRepresentation;
  sunaC2w2q: THREE.Vector3;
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
  sunaWeh2: 0xf8f0d8,
  sunaC2w2q: new THREE.Vector3( 0o4/0o10, 0o63/0o100, 0o23/0o100 ),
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
  pukazPiksla?: boolean;
  hahunanu?: boolean;
  hunanuHunaq?: THREE.ShadowMapType;
  sunaPuf2Vem2?: number;
  pikslaVem2?: number;
  h2sPlosteq?: number;
}

export function kf2K2fcakukC2c2k( k2fcakuk: THREE.WebGLRenderer, ku1o: K2fcakukC2c2k = {} ): void {

  ku1oSotlakak();
  if ( !THREE.ShaderChunk.uv_pars_vertex.includes( "vPukazUv" ) ) {

    THREE.ShaderChunk.uv_pars_vertex += `
      varying vec2 vPukazUv;
      varying vec3 vPukazPoz;
      #ifdef XA3ETOWO
        #define uv1 vec2( 0.0 )
        #define aPukazK6liq 0.0
        #define aPukazPuf2 vec4( 0.0 )
      #else
        #ifndef USE_UV1
          attribute vec2 uv1;
        #endif
        attribute float aPukazK6liq;
        attribute vec4 aPukazPuf2;
      #endif
      varying vec3 vPukazBary;
      varying vec3 vPukazFlanko;
    `;
    THREE.ShaderChunk.uv_vertex += `
      vPukazUv = uv;
// ⟨ ꞙɭэ j͑ʃᴜꞇ ʌ ſɭɹ ſןᴜ ⟅ 📃 ⟩
      if ( aPukazK6liq < -0.5 ) {
        vPukazUv = uv1;
      } else if ( aPukazK6liq > 0.0 ) {
        vPukazUv.y = ( uv.y - aPukazK6liq ) / max( 1.0 - aPukazK6liq, 0.000030517578125 );
      }
      #ifdef USE_INSTANCING
        vPukazPoz = ( modelViewMatrix * instanceMatrix * vec4( position, 1.0 ) ).xyz;
      #else
        vPukazPoz = ( modelViewMatrix * vec4( position, 1.0 ) ).xyz;
      #endif
      vPukazBary = aPukazPuf2.w > 0.5 ? vec3( 0.0 ) : aPukazPuf2.xyz;
      #ifdef USE_INSTANCING
        vPukazFlanko = aPukazPuf2.w > 0.5 ? normalize( mat3( modelViewMatrix ) * mat3( instanceMatrix ) * aPukazPuf2.xyz ) : vec3( 0.0 );
      #else
        vPukazFlanko = aPukazPuf2.w > 0.5 ? normalize( mat3( modelViewMatrix ) * aPukazPuf2.xyz ) : vec3( 0.0 );
      #endif
    `;
    THREE.ShaderChunk.uv_pars_fragment += "\nvarying vec2 vPukazUv;\nvarying vec3 vPukazPoz;\nvarying vec3 vPukazBary;\nvarying vec3 vPukazFlanko;\n";
  }
  if ( !THREE.ShaderChunk.fog_vertex.includes( "h2sL6da" ) ) {
    THREE.ShaderChunk.fog_pars_vertex += `
      #if defined( USE_FOG )
        ${kf2KuqaGlsl()}
      #endif
    `;
    if ( tsekeKuqa() ) {
      const kuqaRaqa = ( glsl: string ): string => glsl.replace("gl_Position = projectionMatrix * mvPosition;", `
        #if defined( USE_FOG )
          gl_Position = projectionMatrix * vec4( kozuKuqa( mvPosition.xyz ), 1.0 );
        #else
          gl_Position = projectionMatrix * mvPosition;
        #endif
      `);
      THREE.ShaderChunk.project_vertex = kuqaRaqa(THREE.ShaderChunk.project_vertex);
      THREE.ShaderLib.sprite.vertexShader = kuqaRaqa(THREE.ShaderLib.sprite.vertexShader);
      for ( const uniforms of [ THREE.UniformsLib.fog, ...Object.values(THREE.ShaderLib).map(pukek => pukek.uniforms) ] )
        ( uniforms as Record<string, THREE.IUniform> ).uKuqaSost2 = kuqaUnihaqoxa;
    }
    // ⟨ ֭ſɭɹɔ˞ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
    THREE.ShaderChunk.fog_vertex += `
      #if defined( USE_FOG ) && defined( FOG_EXP2 )
        vec2 h2sL6da = vec2( cameraPosition.y ) + vec2( 0.0, dot( mvPosition.xyz, viewMatrix[ 1 ].xyz ) );
        float h2sL6daXaqa = h2sL6da.y;
        ${tsekeKuqa() ? `if ( !isOrthographic ) {
          vFogDepth = kozuKuqaH2s( kozuKuqa( mvPosition.xyz ) );
          h2sL6da.x = length( uKuqaSost2 - viewMatrix[ 1 ].xyz * ${KUQAKA5IK}.0 ) - ${KUQAKA5IK}.0;
        }` : ""}
        h2sL6da = clamp( ( h2sL6da - vec2( ${H2STERU}.0 ) ) * ${0o1 / H2SL6DA}, ${-0o1 / 0o2}, ${0o10}.0 );
        float h2sH6kuni = h2sL6da.y - h2sL6da.x;
        h2sH6kuni = abs( h2sH6kuni ) < ${0o1 / 0o100} ? ${0o1 / 0o100} : h2sH6kuni;
        vFogDepth *= ${0o5 / 0o10} + ${0o5 / 0o10} * exp( -h2sL6da.x ) * ( 1.0 - exp( -h2sH6kuni ) ) / h2sH6kuni;
        ${ku1o.h2sPlosteq && tsekeKuqa() ? `if ( !isOrthographic ) {
          float h2sPlosteq = max( ${ku1o.h2sPlosteq}.0, kozuKuqaPlosteq() );
          vFogDepth *= 1.0 + ${0o4}.0 * ( 1.0 - smoothstep( ${ku1o.h2sPlosteq / 0o4}.0, ${ku1o.h2sPlosteq}.0, kozuKuqaPlosteq() ) ) * smoothstep( h2sPlosteq * ${0o6 / 0o10}, h2sPlosteq, kozuKuqaH6kuni( kozuKuqa( mvPosition.xyz ) ) )
            * ( 1.0 - smoothstep( ${0o10000}.0, ${0o20000}.0, h2sL6daXaqa ) );
        }` : ""}
      #endif
    `;
  }
  if ( !THREE.ShaderChunk.color_pars_fragment.includes( "pukazWere" ) ) {

    THREE.ShaderChunk.color_pars_fragment = `${PUKAZGLSL}\n#ifdef STANDARD\n${Q21OGLSL}\n#endif\n${THREE.ShaderChunk.color_pars_fragment}`;
    // ⟨ ſ͕ɭɹ ſᶘɜ 📃 ⟩
    ( THREE.ShaderLib.physical.uniforms as Record<string, THREE.IUniform> ).uKozuQ21o = q21oUnihaqoxa;
  }
  if ( !THREE.ShaderChunk.colorspace_fragment.includes( "pukazWere" ) ) {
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
        vec3 pukazTeruKox2q = normalize( viewMatrix[ 1 ].xyz );
        #if defined( BASIC ) || defined( MATCAP )
          vec3 pukazC2w2q = normalize( cross( dFdx( vPukazPoz ), dFdy( vPukazPoz ) ) )
            * ( float( gl_FrontFacing ) * ${0o2}.0 - ${0o1}.0 );
          vec3 pukaz1ijeC2w2q = normalize( vec3( ${0o1 / 0o2}, ${0o3 / 0o4}, ${0o1 / 0o4} ) );
          gl_FragColor.rgb = pukazWeh2( diffuseColor.rgb,
            pukazWere( pukazC2w2q, vPukazUv, vPukazPoz, pukazTeruKox2q,
              pukaz1ijeC2w2q, vPukazBary, vPukazFlanko ) );
        #else
          #ifdef FLAT_SHADED
            vec3 pukazC2w2q = normal;
          #else
            vec3 pukazC2w2q = normalize( vNormal )
              * ( float( gl_FrontFacing ) * ${0o2}.0 - ${0o1}.0 );
          #endif
          vec3 pukazCatahaqKox2q = normalize( -vPukazPoz );
          vec3 kSotsiiWeh2 = vec3( ${0o3 / 0o4} );
          vec3 kCanaWeh2 = vec3( ${0o1 / 0o2} );
          vec3 kKozuWeh2 = vec3( ${0o1 / 0o4} );
          #if NUM_DIR_LIGHTS > 0
            vec3 pukaz1ijeC2w2q = directionalLights[ 0 ].direction;
            kSotsiiWeh2 = directionalLights[ 0 ].color;
          #else
            vec3 pukaz1ijeC2w2q = normalize( vec3( ${0o1 / 0o2}, ${0o3 / 0o4}, ${0o1 / 0o4} ) );
          #endif
          #if NUM_HEMI_LIGHTS > 0
            kCanaWeh2 = hemisphereLights[ 0 ].skyColor;
            kKozuWeh2 = hemisphereLights[ 0 ].groundColor;
          #endif
          kCanaWeh2 += ambientLightColor;
          kKozuWeh2 += ambientLightColor;
          float kHunanuVem2 = ${0o1}.0;
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            DirectionalLightShadow kHunanu1asa = directionalLightShadows[ 0 ];
            vec3 kHunanuC2w2q = vDirectionalShadowCoord[ 0 ].xyz / max( vDirectionalShadowCoord[ 0 ].w, ${0o1 / 0o10000} );
            vec2 kHunanuPukaz = smoothstep( vec2( ${0o0}.0 ), vec2( ${0o1 / 0o5} ), kHunanuC2w2q.xy )
              * smoothstep( vec2( ${0o0}.0 ), vec2( ${0o1 / 0o5} ), vec2( ${0o1}.0 ) - kHunanuC2w2q.xy );
            float kHunanuW2d2 = kHunanuPukaz.x * kHunanuPukaz.y * step( ${0o0}.0, kHunanuC2w2q.z ) * step( kHunanuC2w2q.z, ${0o1}.0 );
            float kHunanuSaxeVem2 = receiveShadow ? getShadow(
              directionalShadowMap[ 0 ], kHunanu1asa.shadowMapSize,
              kHunanu1asa.shadowIntensity, kHunanu1asa.shadowBias,
              kHunanu1asa.shadowRadius, vDirectionalShadowCoord[ 0 ]
            ) : ${0o1}.0;
            float kHunanuSost2Vem2 = mix( ${0o11 / 0o20}, ${0o1}.0, kHunanuSaxeVem2 );
            kHunanuVem2 = mix( ${0o1}.0, kHunanuSost2Vem2, kHunanuW2d2 );
          #endif
          vec3 kN2kTsije = vec3( ${0o0}.0 );
          #if NUM_POINT_LIGHTS > 0
            vec3 kN2kC2w2q;
            float kN2kH6kuni;
            float kN2kW2d2;
            float kN2kT6f;
            #pragma unroll_loop_start
            for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
              kN2kC2w2q = pointLights[ i ].position - vPukazPoz;
              kN2kH6kuni = length( kN2kC2w2q );
              kN2kW2d2 = getDistanceAttenuation( kN2kH6kuni * ${0o1 / 0o100}, pointLights[ i ].distance * ${0o1 / 0o100}, pointLights[ i ].decay );
              kN2kT6f = pow( clamp( dot( pukazC2w2q, normalize( kN2kC2w2q ) ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 ), ${0o5 / 0o4} );
              kN2kTsije += pointLights[ i ].color * kN2kW2d2 * kN2kT6f;
            }
            #pragma unroll_loop_end
          #endif
          #ifdef XA3ESLAFCAX2L
            // ſɭɹʞ ʌ ſȷɔ ſᶘᴜʞ ⟅
            float kWereP6sca = ${0o1}.0 - clamp( dot( pukazC2w2q, pukazCatahaqKox2q ), ${0o0}.0, ${0o1}.0 );
            float kWereVem2 = kWereP6sca * kWereP6sca * ${0o5 / 0o2}
              + clamp( ${0o1 / 0o2} - dot( pukazC2w2q, pukaz1ijeC2w2q ) * ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 ) * ${0o5 / 0o10};
          #else
          float kWereVem2 = pukazWere( pukazC2w2q, vPukazUv, vPukazPoz,
            pukazTeruKox2q, pukaz1ijeC2w2q, vPukazBary, vPukazFlanko );
          #endif
          #ifdef PUKAZMUT6Q
            float kTeruVem2 = clamp( dot( pukazC2w2q, pukazTeruKox2q ), ${0o0}.0, ${0o1}.0 );
            float kHagaMut6q = ${0o1}.0 - kTeruVem2;
            float kPsaz1asa = clamp( -vKozuRaqa.y / ${0o600}.0, ${0o0}.0, ${0o1}.0 );
            float kMut6qL6da = clamp( vKozuRaqa.y / ${0o4400}.0, ${0o0}.0, ${0o1}.0 );
            float kPuf2Hunanu = kHagaMut6q * ${0o1 / 0o4}
              + clamp( vKozuHunanu, ${0o0}.0, ${0o1}.0 ) * ${0o5 / 0o10}
              + kPsaz1asa * ${0o3 / 0o2}
              - kMut6qL6da * ${0o1 / 0o2}
              + kKozuS212
              + uKozuHunastaf * ${0o1 / 0o2};
            gl_FragColor.rgb = pukazTsije( diffuseColor.rgb, pukazC2w2q, pukazTeruKox2q,
              pukazCatahaqKox2q, pukaz1ijeC2w2q, kSotsiiWeh2, kCanaWeh2, kKozuWeh2,
              // ⟨ ſɭɜ ſɭ,w j͑ʃᴜꞇ j͐ʃ ʌ ᶅſɔ ֭ſɭɹ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
              kHunanuVem2, ${0o0}.0, ( ${0o1}.0 - dot( pukazC2w2q, pukaz1ijeC2w2q ) ) * ${0o1 / 0o20}, kPuf2Hunanu,
              kN2kTsije, totalEmissiveRadiance );
          #else
            float kSunaT6f = clamp( dot( pukazC2w2q, pukaz1ijeC2w2q ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
            float kCanaT6f = clamp( dot( pukazC2w2q, pukazTeruKox2q ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
            vec3 kCanaKozuWeh2 = mix( kKozuWeh2, kCanaWeh2, kCanaT6f );
            float kTsije1ije = max( dot(
              kSotsiiWeh2 * ( ${0o1 / 0o4} + ${0o3 / 0o4} * kSunaT6f * kHunanuVem2 )
              + kCanaKozuWeh2 * ${0o7 / 0o10}
              + kN2kTsije,
              vec3( ${0o155 / 0o1000}, ${0o556 / 0o1000}, ${0o45 / 0o1000} ) ), ${0o1 / 0o10000} );
            float kHunastafVem2 = ( ${0o1}.0 - clamp( kTsije1ije * ${0o2}.0, ${0o0}.0, ${0o1}.0 ) ) * ${0o3 / 0o2};
            float kCanaCatahaqVem2 = ( ${0o1}.0 - kCanaT6f ) * ${0o1 / 0o10} - ${0o1 / 0o4};
            float kHunanuNeVem2 = ( ${0o1}.0 - kHunanuVem2 ) * ${0o1 / 0o2};
            vec3 kKozunuWeh2 = pukazWeh2Tanek( diffuseColor.rgb, kWereVem2,
              kHunastafVem2 + kCanaCatahaqVem2 + kHunanuNeVem2 );
            #ifdef USE_AOMAP
              // ⟨ ֭ſɭw }ʃᴜ ʌ ſןw ſɭᴜƴ 📃 ⟩
              kKozunuWeh2 -= vec3( pukazS212( texture2D( aoMap, vAoMapUv ).r * ${0o377 / 0o40} - ${0o4}.0 ) * PUKAZTONA );
            #endif
            gl_FragColor.rgb = pukazQox2n2k( clamp( kKozunuWeh2 + pukazKozunu( totalEmissiveRadiance ), vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ) );
          #endif
          ${Q21OWEH2GLSL}
        #endif
      #endif
    `;
  }
  k2fcakuk.outputColorSpace = THREE.SRGBColorSpace;
  k2fcakuk.toneMapping = THREE.ACESFilmicToneMapping;
  k2fcakuk.toneMappingExposure = ku1o.sunaPuf2Vem2 ?? 0o1;
  if ( ku1o.hahunanu ) {
    k2fcakuk.shadowMap.enabled = true;
    k2fcakuk.shadowMap.type = ku1o.hunanuHunaq ?? THREE.PCFShadowMap;
  }
  if ( ku1o.pikslaVem2 !== undefined ) k2fcakuk.setPixelRatio( ku1o.pikslaVem2 );
}

export interface GelesTsijeKu1o {
  canaWeh2?: THREE.ColorRepresentation;
  kozuWeh2?: THREE.ColorRepresentation;
  canaVem2?: number;
  sunaWeh2?: THREE.ColorRepresentation;
  sunaVem2?: number;
  sunaHaxekuxa?: [ number, number, number ];
  hahunanu?: boolean;
  hunanuBal2?: number;
  hunanuP2somani?: number;
  hunanuTsiike?: number;
  hunanuMaltsiike?: number;
  hunanuVem2?: number;
  hunanuKox2qVem2?: number;
  vetem2Weh2?: THREE.ColorRepresentation;
  vetem2Vem2?: number;
}

export interface GelesTsijeCakamaha {
  hemiTsije: THREE.HemisphereLight;
  sunaWeh2Cakamaha: THREE.DirectionalLight;
  vetem2Tsije: THREE.AmbientLight | null;
}

const TAJ2GELETSIJE = {
  canaWeh2: 0xc8e0e8,
  kozuWeh2: 0x485848,
  canaVem2: 0o63 / 0o100,
  sunaWeh2: 0xf8f0d8,
  sunaVem2: 0o45 / 0o40,
  sunaHaxekuxa: [ 0o11000, 0o16000, 0o4000 ] as [ number, number, number ],
};

export function kf2GelesᶅijeCakamaha( qena: THREE.Scene,
  ku1o: GelesTsijeKu1o = {} ): GelesTsijeCakamaha {
  const hemiTsije = new THREE.HemisphereLight(
    ku1o.canaWeh2 ?? TAJ2GELETSIJE.canaWeh2,
    ku1o.kozuWeh2 ?? TAJ2GELETSIJE.kozuWeh2,
    ku1o.canaVem2 ?? TAJ2GELETSIJE.canaVem2
  );
  qena.add( hemiTsije );

  const sunaWeh2Cakamaha = new THREE.DirectionalLight(
    ku1o.sunaWeh2 ?? TAJ2GELETSIJE.sunaWeh2,
    ku1o.sunaVem2 ?? TAJ2GELETSIJE.sunaVem2
  );
  const raqa = ku1o.sunaHaxekuxa ?? TAJ2GELETSIJE.sunaHaxekuxa;
  sunaWeh2Cakamaha.position.set( raqa[ 0o0 ], raqa[ 0o1 ], raqa[ 0o2 ] );
  if ( ku1o.hahunanu ) {
    const bal2 = ku1o.hunanuBal2 ?? 0o2000;
    const p2somani = ku1o.hunanuP2somani ?? 0o10000;
    sunaWeh2Cakamaha.castShadow = true;
    sunaWeh2Cakamaha.shadow.mapSize.set( bal2, bal2 );
    sunaWeh2Cakamaha.shadow.camera.left = -p2somani;
    sunaWeh2Cakamaha.shadow.camera.right = p2somani;
    sunaWeh2Cakamaha.shadow.camera.top = p2somani;
    sunaWeh2Cakamaha.shadow.camera.bottom = -p2somani;
    sunaWeh2Cakamaha.shadow.camera.near = ku1o.hunanuTsiike ?? 0o2000;
    sunaWeh2Cakamaha.shadow.camera.far = ku1o.hunanuMaltsiike ?? 0o52000;
    sunaWeh2Cakamaha.shadow.bias = ku1o.hunanuVem2 ?? -0o1 / ( 0o2 * bal2 );
    sunaWeh2Cakamaha.shadow.normalBias = ku1o.hunanuKox2qVem2
      ?? Math.max( 0o40, ( 0o20000 / bal2 ) * 0o22 / 0o10 );
    sunaWeh2Cakamaha.shadow.camera.updateProjectionMatrix();
  }
  qena.add( sunaWeh2Cakamaha, sunaWeh2Cakamaha.target );

  let vetem2Tsije: THREE.AmbientLight | null = null;
  if ( ku1o.vetem2Vem2 !== undefined ) {
    vetem2Tsije = new THREE.AmbientLight( ku1o.vetem2Weh2 ?? 0x404848,
      ku1o.vetem2Vem2 );
    qena.add( vetem2Tsije );
  }
  return { hemiTsije, sunaWeh2Cakamaha, vetem2Tsije };
}
