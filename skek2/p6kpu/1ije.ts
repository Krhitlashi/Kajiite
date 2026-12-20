// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘꞇ ɭl̀ɔ 📃 ⧽≻

import * as THREE from "three";
import { ku1oSotlakak } from "./so3akak.js";
import { CAK2P2KUFU3OHENI } from "../../kanta/tahaq/scena/cak2p2.js";

export { ku1oSotlakak, ku1oPufosakanSotlakak, qumuSotlakakC2c2k,
  kf2SotlakakC2c2kPukek, SO3AKAKTAJ2, SO3AKAKC2CAK, HUFWUK2TSIJE, so3akakGLSL,
  so3akakSrgbJS, "kf2SotlakakUnihaqoxan", "c2kSotlakakUnihaqoxan", "SO3AKAKKSAKAJ" } from "./so3akak.js";
export type { Hufwuk2Tsije, SotlakakKu1o, SotlakakEsxaq, SotlakakC2c2k, SotlakakUnihaqoxa }
  from "./so3akak.js";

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
  if ( kox2qK2fe <= ${0o1 / 0o10000} ) return vec2( ${0o0}.0 );
  vec2 kox2qCakamaha = vec2(
    ( dot( phaka, vek2feU ) * sahakaniV - dot( phaka, vek2feV ) * kox2qVakox2q ) / kox2qK2fe,
    ( dot( phaka, vek2feV ) * sahakaniU - dot( phaka, vek2feU ) * kox2qVakox2q ) / kox2qK2fe );
  float kox2qSahakani = length( kox2qCakamaha );
  if ( kox2qSahakani <= ${0o1 / 0o10000} ) return vec2( ${0o0}.0 );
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
  float hunanuteruTanek = pukazP6scaVem2 * pukazP6scaVem2 * ${0o5 / 0o2}
    + suna * ${0o5 / 0o10}
    + teruHaga * ${0o1 / 0o4};

  float uvT6f = step( ${0o1 / 0o20000}, length( uv ) );
  if ( uvT6f < ${0o1 / 0o2} ) return hunanuteruTanek;

  float h6kuni = length( raqa );
  vec2 uvKox2q = clamp( uv, vec2( ${0o0}.0 ), vec2( ${0o1}.0 ) );
  vec3 hunaqC2w2q = abs( dot( p6kpuN, teruKox2q ) ) < ${0o7 / 0o10}
    ? teruKox2q : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 sef1eluXaqadi = normalize( cross( hunaqC2w2q, p6kpuN ) );
  vec3 sef1eluK2fe = cross( p6kpuN, sef1eluXaqadi );
  vec2 tsije1ijeT = vec2( dot( tsijeN, sef1eluXaqadi ), dot( tsijeN, sef1eluK2fe ) );
  vec2 catahaqKox2q = vec2( dot( catahaqC2w2q, sef1eluXaqadi ), dot( catahaqC2w2q, sef1eluK2fe ) );
  vec2 teruT = vec2( dot( teruKox2q, sef1eluXaqadi ), dot( teruKox2q, sef1eluK2fe ) );
  vec3 sost2Xekuxa = raqa;
  #if __VERSION__ >= 300
    if ( h6kuni < ${CAK2P2KUFU3OHENI ? 0o100 : 0o200}.0 ) {
      vec2 uvXekuxaSaxe = dFdx( uv );
      vec2 uvXekuxaK2fe = dFdy( uv );
      vec3 raqaXekuxaSaxe = dFdx( raqa );
      vec3 raqaXekuxaK2fe = dFdy( raqa );
      float kox2qK2fe = uvXekuxaSaxe.x * uvXekuxaK2fe.y - uvXekuxaK2fe.x * uvXekuxaSaxe.y;
      if ( abs( kox2qK2fe ) > ${0o1 / 0o10000} ) {
        vec3 vek2feU = ( raqaXekuxaSaxe * uvXekuxaK2fe.y - raqaXekuxaK2fe * uvXekuxaSaxe.y ) / kox2qK2fe;
        vec3 vek2feV = ( raqaXekuxaK2fe * uvXekuxaSaxe.x - raqaXekuxaSaxe * uvXekuxaK2fe.x ) / kox2qK2fe;
        sost2Xekuxa = raqa + vek2feU * ( ${0o1 / 0o2} - uv.x )
          + vek2feV * ( ${0o1 / 0o2} - uv.y );
        vec3 sost2Catahaq = normalize( -sost2Xekuxa );
        h6kuni = length( sost2Xekuxa );
        tsije1ijeT = pukazC2w2qKox2q( tsijeN, p6kpuN, vek2feU, vek2feV );
        catahaqKox2q = pukazC2w2qKox2q( sost2Catahaq, p6kpuN, vek2feU, vek2feV );
        teruT = pukazC2w2qKox2q( teruKox2q, p6kpuN, vek2feU, vek2feV );
      }
    }
  #endif
  float h6kuniVem2 = clamp( ( h6kuni - ${0o5}.0 ) / ${0o44}.0, ${0o0}.0, ${0o1}.0 );
  vec2 saxeC2w2q = catahaqKox2q * ${0o4}.0 + tsije1ijeT * ${0o5 / 0o10} + teruT * ${0o1 / 0o10};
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
  float wohaPuf2Vem2 = pow( wohaNeVem2, mix( ${0o3}.0, ${0o2}.0, h6kuniVem2 ) );
  float tanekP2somani = mix( ${0o3}.0, ${0o7 / 0o2}, h6kuniVem2 );
  float tanekVem2 = wohaPuf2Vem2 * tanekP2somani
    + suna * ${0o1 / 0o4}
    + teruHaga * ${0o1 / 0o10}
    + ( ${0o1}.0 - pukazVem2 ) * ${0o1 / 0o10};

  if ( length( vek2fe ) > ${0o1 / 0o20000} ) {
    tanekVem2 = mix( tanekVem2, max( tanekVem2, hunanuteruTanek * ${0o3 / 0o4} ), ${0o1 / 0o4} );
  } else {
    float fkabe = clamp( ( ${0o1}.0 - pukazVem2 ) * ${0o3 / 0o4}, ${0o0}.0, ${0o1}.0 );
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
  float mut6qL6da = clamp( ( mut6q.y + ${0o44 / 0o100} ) / ${0o60}.0, ${0o0}.0, ${0o1}.0 );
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
};

export const CANAXAQADI0 = `precision highp float;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
attribute vec3 position;
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export const CANAKEK0 = `precision highp float;
${PUKAZGLSL}
varying vec3 vDir;
uniform vec3 uTeru,uSost2,uPsaz,uSunaWeh2,uSunaC2w2q;
uniform float uHunastaf;
uniform float uStih2,uG2z;
float sexiSakxo( vec2 p ) {
  vec3 sakxoVem2 = fract( vec3( p.xyx ) * ${0o63 / 0o1000} );
  sakxoVem2 += dot( haz, sakxoVem2.yzx + ${0o40 + 0o1 / 0o3} );
  return fract( ( sakxoVem2.x + sakxoVem2.y ) * sakxoVem2.z );
}
float sexiQoxa( vec2 p ) {
  float ka5ik = length( p );
  float tafkaq = atan( p.y, p.x );
  float tafkaqKozunu = abs( mod( tafkaq + ${Math.PI / 0o4}, ${Math.PI / 0o2} ) - ${Math.PI / 0o4} );
  float ka5ikR = pow( pow( cos( tafkaqKozunu ), ${0o3 / 0o5} ) + pow( sin( tafkaqKozunu ), ${0o3 / 0o5} ), ${-0o5 / 0o3} );
  return ${0o1}.0 - smoothstep( max( ${0o0}.0, ka5ikR - ${0o1 / 0o10} ), ka5ikR, ka5ik );
}
float canaKuba( vec2 qan, float p2somani, float ka5ik ) {
  vec2 qanKozunu = vec2( max( abs( qan.x ) - p2somani, ${0o0}.0 ), qan.y );
  return length( qanKozunu ) - ka5ik;
}
float canaF2m2( vec2 uv ) {
  vec2 qanRaqa = vec2( uv.x * ${0o3 / 0o10}, uv.y * ${0o7 / 0o10} );
  float sak = floor( qanRaqa.y );
  float p2somaniVem2 = mod( sak, ${0o2}.0 ) * ${0o1 / 0o2};
  vec2 raqa = vec2( fract( qanRaqa.x + p2somaniVem2 ) - ${0o1 / 0o2}, fract( qanRaqa.y ) - ${0o1 / 0o2} );
  float s212 = canaKuba( raqa, ${0o11 / 0o40}, ${0o3 / 0o20} );
  vec2 n2kUv = vec2( fract( qanRaqa.x + ${0o1 / 0o4} ) - ${0o1 / 0o2}, fract( qanRaqa.y + ${0o1 / 0o2} ) - ${0o1 / 0o2} );
  float n2k = canaKuba( n2kUv.yx, ${0o1 / 0o4}, ${0o3 / 0o40} );
  return pukazM2m2( s212, n2k, ${0o7 / 0o40} );
}
float canaG2zPukaz( float h6kuni ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( h6kuni ), ${0o1 / 0o20000} );
  #else
    float tasa = ${0o1 / 0o1000};
  #endif
  return smoothstep( -tasa, tasa, h6kuni );
}
float canaG2zW2d2( float vem2 ) {
  return floor( clamp( vem2, ${0o0}.0, ${0o1}.0 ) * ${0o40}.0 + ${0o1 / 0o2} ) / ${0o40}.0;
}
float canaG2zN2k( vec2 qan ) {
  float sak = floor( qan.y );
  vec2 raqa = vec2( fract( qan.x + mod( sak, ${0o2}.0 ) * ${0o1 / 0o2} ) - ${0o1 / 0o2},
    fract( qan.y ) - ${0o1 / 0o2} );
  return canaG2zPukaz( ${0o1 / 0o4} - length( raqa ) );
}
float canaG2zS212( float kek, float plosteq, float n2k ) {
  return max( canaG2zPukaz( kek - plosteq ),
    n2k * canaG2zPukaz( ${0o3 / 0o40} - abs( kek - plosteq ) ) );
}
void main() {
  vec3 d = normalize( vDir );
  float qan2kY = clamp( d.y, ${-0o15 / 0o100}, ${0o1}.0 );
// ⟨ ꞙɭц j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 kozunu = mix( uPsaz, uSost2, smoothstep( ${-0o1 / 0o100}, ${0o17 / 0o100}, qan2kY ) );
  kozunu = mix( kozunu, uTeru, smoothstep( ${0o3 / 0o20}, ${0o27 / 0o40}, qan2kY ) );
// ⟨ ꞙɭэ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 sunaC2w2q = normalize( uSunaC2w2q );
  float suna52 = dot( d, sunaC2w2q );
  float teruDci = pow( max( suna52, ${0o0}.0 ), ${0o4}.0 )
    * ( ${0o1}.0 - smoothstep( ${0o0}.0, ${0o3 / 0o5}, max( d.y, ${0o0}.0 ) ) );
  kozunu = mix( kozunu, mix( uPsaz, uSunaWeh2, ${0o3 / 0o5} ), teruDci * ${0o3 / 0o10} );
  vec3 sunaTeruC2w2q = abs( sunaC2w2q.y ) < ${0o7 / 0o10}
    ? vec3( ${0o0}.0, ${0o1}.0, ${0o0}.0 ) : vec3( ${0o1}.0, ${0o0}.0, ${0o0}.0 );
  vec3 sunaSef1elu = normalize( cross( sunaTeruC2w2q, sunaC2w2q ) );
  vec3 sunaSef1eluK2fe = cross( sunaC2w2q, sunaSef1elu );
  vec2 sunaRaqa = abs( vec2( dot( d, sunaSef1elu ), dot( d, sunaSef1eluK2fe ) )
    / max( suna52, ${0o1 / 0o400} ) );
  float sunaSexi1 = sexiQoxa( sunaRaqa / ${0o1 / 0o12} ) * ${0o3 / 0o4};
  float sunaSexi2 = sexiQoxa( sunaRaqa / ${0o1 / 0o24} );
  float sunaDci = sexiQoxa( sunaRaqa / ${0o1 / 0o4} ) * ${0o1 / 0o3};
  float sunaWere = max( max( sunaDci, sunaSexi1 ), sunaSexi2 ) * step( ${0o0}.0, suna52 );
  kozunu += uSunaWeh2 * sunaWere * ${0o3 / 0o5};
// ⟨ ꞙɭɩ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  vec3 weh2 = pukazSrgb( max( vec3( ${0o0}.0 ), kozunu ) );
  vec3 g2zCanaWeh2 = weh2;
// ⟨ ꞙɭꞟ j͑ʃᴜꞇ ʌ ſᶘɹ ſɭᴜ ⟅ 📃 ⟩
  float sexiHunastaf = smoothstep( ${0o3 / 0o10}, ${0o7 / 0o10}, uHunastaf );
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
    float sexiLaqazi = step( ${0o17 / 0o20}, sexiSakxo( sexiK2fe ) );
    float sexiW2d2 = sexiQoxa( ( sexiRaqa - sexiKozunu ) / sexiKa5ik ) * sexiLaqazi;
    float sexiTeru = smoothstep( ${-0o1 / 0o40}, ${0o3 / 0o40}, d.y );
    float sexiL2haVem2 = sexiW2d2 * sexiHunastaf * sexiTeru;
    vec3 sexiKozunu = vec3( ${0o50 / 0o100}, ${0o60 / 0o100}, ${0o1}.0 );
    float sexiHunanu = floor( sexiSakxo( sexiK2fe + ${0o107}.0 ) * ${0o3}.0 );
    vec3 sexiWeh2 = pukazWeh2( sexiKozunu, sexiHunanu );
    weh2 = mix( weh2, sexiWeh2, sexiL2haVem2 );
  }
// ⟨ ſᶘɹ ſɭᴜ j͑ʃᴜꞇ ʌ ŋᷠᴜ ֭ſɭᴜ ⟅ 📃 ⟩
  if ( d.y > ${0o3 / 0o40} ) {
    vec2 f2m2Uv = d.xz / ( d.y + ${0o7 / 0o20} ) * ${0o3 / 0o2};
    float f2m2H6kuni = canaF2m2( f2m2Uv );
    float f2m2TeruVem2 = smoothstep( ${0o3 / 0o40}, ${0o3 / 0o10}, d.y )
      * ( ${0o1}.0 - smoothstep( ${0o7 / 0o10}, ${0o1}.0, d.y ) * ${0o1 / 0o2} );
    float f2m2P6sca = ( ${0o1}.0 - smoothstep( ${-0o1 / 0o40}, ${0o1 / 0o40}, f2m2H6kuni ) ) * f2m2TeruVem2;
    float f2m2C2h2 = ( ${0o1}.0 - smoothstep( ${-0o1 / 0o10}, ${-0o1 / 0o20}, f2m2H6kuni ) ) * f2m2TeruVem2;
    float f2m2W2d2 = ${0o1 / 0o2} - uHunastaf * ${0o3 / 0o10};
    vec3 f2m2Weh2P6sca = pukazSrgb( mix( uSost2, uPsaz, ${0o3 / 0o5} ) );
    vec3 f2m2Weh2C2h2 = pukazSrgb( mix( uPsaz, uSunaWeh2, ${0o1 / 0o4} ) );
    weh2 = mix( weh2, f2m2Weh2P6sca, f2m2P6sca * f2m2W2d2 );
    weh2 = mix( weh2, f2m2Weh2C2h2, f2m2C2h2 * f2m2W2d2 );
  }
// ⟨ ſ͔ɭɹƴ 📃 ⟩
  float g2zHunastaf = smoothstep( ${0o22 / 0o100}, ${0o56 / 0o100}, uHunastaf ) * uG2z;
  if ( g2zHunastaf > ${0o1 / 0o1000} ) {
    float g2zStih2 = uStih2 * ${0o3 / 0o100};
    vec3 g2zKanto = normalize( vec3( ${0o3 / 0o10}, ${0o6 / 0o10}, ${0o1 / 0o4} ) );
    vec3 g2zSef1elu = normalize( cross( g2zKanto, vec3( ${0o0}.0, ${0o0}.0, ${0o1}.0 ) ) );
    vec3 g2zSef1eluRaqa = cross( g2zKanto, g2zSef1elu );
    float g2zRaqa = atan( dot( d, g2zSef1eluRaqa ), dot( d, g2zSef1elu ) );
    float g2zL6da = dot( d, g2zKanto );
    float g2zWere = smoothstep( ${0o1 / 0o100}, ${0o10 / 0o100}, d.y )
      * ( ${0o1}.0 - smoothstep( ${0o54 / 0o100}, ${0o1}.0, d.y ) ) * g2zHunastaf
      * ( ${0o1}.0 - smoothstep( ${0o52 / 0o20}, ${0o70 / 0o20}, abs( g2zRaqa ) ) );

    float g2zTeruHaga = g2zRaqa
      + ${0o1 / 0o10} * sin( g2zL6da * ${0o4}.0 + g2zStih2 * ${0o7 / 0o10} + ${0o3 / 0o10} )
      + ${0o1 / 0o20} * sin( g2zL6da * ${0o7}.0 - g2zStih2 * ${0o6 / 0o10} + ${0o13 / 0o10} );
    float g2zTeruPsaz = ${-0o30 / 0o100}
      + ${0o3 / 0o100} * cos( g2zRaqa * ${0o17 / 0o10} + g2zStih2 * ${0o1 / 0o2} + ${0o3 / 0o10} )
      + ${0o2 / 0o100} * cos( g2zRaqa * ${0o43 / 0o10} - g2zStih2 * ${0o6 / 0o10} + ${0o11 / 0o10} )
      + ${0o1 / 0o100} * cos( g2zRaqa * ${0o77 / 0o10} + g2zStih2 * ${0o7 / 0o10} );
    float g2zTeruL6da = max( ${0o3 / 0o100},
      ${0o10 / 0o100}
      + ${0o4 / 0o100} * cos( g2zRaqa * ${0o13 / 0o10} - g2zStih2 * ${0o1 / 0o4} + ${0o5 / 0o10} )
      + ${0o2 / 0o100} * cos( g2zRaqa * ${0o31 / 0o10} + g2zStih2 * ${0o6 / 0o10} ) );
    float g2zTeruXaqVem2 = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zTeruHaga * ${0o15}.0 + g2zStih2 * ${0o1 / 0o4} + ${0o3 / 0o10} )
      + ${0o3 / 0o10} * cos( g2zTeruHaga * ${0o31}.0 - g2zStih2 * ${0o7 / 0o10} + ${0o13 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zTeruHaga * ${0o53}.0 + g2zStih2 * ${0o13 / 0o20} + ${0o27 / 0o20} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zTeruXaqVem2 = pow( g2zTeruXaqVem2, ${0o4}.0 );
    float g2zTeruTeru = g2zTeruL6da
      * ( ${0o5 / 0o10} + ${0o3 / 0o10} * cos( g2zRaqa * ${0o23 / 0o10} + g2zStih2 * ${0o3 / 0o10} )
        + ${0o1 / 0o10} * cos( g2zRaqa * ${0o57 / 0o10} - g2zStih2 * ${0o5 / 0o10} ) )
      + g2zTeruL6da * ${0o7 / 0o10} * g2zTeruXaqVem2;
    float g2zTeruCepu = g2zL6da - g2zTeruPsaz;
    float g2zTeruKek = clamp( g2zTeruCepu / max( g2zTeruTeru, ${0o1 / 0o1000} ),
      ${0o0}.0, ${0o1}.0 );
    vec3 g2zTeruWeh2 = vec3( ${0o16 / 0o100}, ${0o30 / 0o100}, ${0o54 / 0o100} );
    g2zTeruWeh2 = mix( g2zTeruWeh2,
      vec3( ${0o22 / 0o100}, ${0o34 / 0o100}, ${0o60 / 0o100} ),
      canaG2zPukaz( g2zTeruKek - ${0o10 / 0o100} ) );
    g2zTeruWeh2 = mix( g2zTeruWeh2,
      vec3( ${0o26 / 0o100}, ${0o40 / 0o100}, ${0o64 / 0o100} ),
      canaG2zPukaz( g2zTeruKek - ${0o30 / 0o100} ) );
    g2zTeruWeh2 = mix( g2zTeruWeh2,
      vec3( ${0o34 / 0o100}, ${0o42 / 0o100}, ${0o56 / 0o100} ),
      canaG2zPukaz( g2zTeruKek - ${0o50 / 0o100} ) );
    g2zTeruWeh2 = mix( g2zTeruWeh2,
      vec3( ${0o40 / 0o100}, ${0o46 / 0o100}, ${0o62 / 0o100} ),
      canaG2zPukaz( g2zTeruKek - ${0o70 / 0o100} ) );
    vec3 g2zTeruPukaz = vec3( ${0o22 / 0o100}, ${0o36 / 0o100}, ${0o60 / 0o100} );
    float g2zTeruDci = g2zTeruL6da * ${0o1 / 0o10};
    weh2 = mix( weh2, pukazWeh2( g2zTeruPukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zTeruCepu + g2zTeruDci, g2zTeruTeru - g2zTeruCepu + g2zTeruDci ) )
      * canaG2zW2d2( ${0o1 / 0o40} ) * g2zWere );
    g2zTeruDci = g2zTeruL6da * ${0o1 / 0o20};
    weh2 = mix( weh2, pukazWeh2( g2zTeruPukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zTeruCepu + g2zTeruDci, g2zTeruTeru - g2zTeruCepu + g2zTeruDci ) )
      * canaG2zW2d2( ${0o2 / 0o40} ) * g2zWere );
    weh2 = mix( weh2, pukazWeh2( g2zTeruWeh2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zTeruCepu, g2zTeruTeru - g2zTeruCepu ) )
      * canaG2zW2d2( ${0o10 / 0o40} ) * g2zWere );

    float g2zSost2Haga = g2zRaqa
      + ${0o1 / 0o10} * sin( g2zL6da * ${0o3}.0 - g2zStih2 * ${0o6 / 0o10} + ${0o7 / 0o10} )
      + ${0o1 / 0o20} * sin( g2zL6da * ${0o6}.0 + g2zStih2 * ${0o11 / 0o20} + ${0o15 / 0o10} );
    float g2zSost2Psaz = ${0o42 / 0o100}
      + ${0o3 / 0o100} * cos( g2zRaqa * ${0o13 / 0o10} + g2zStih2 * ${0o6 / 0o10} + ${0o6 / 0o10} )
      + ${0o2 / 0o100} * cos( g2zRaqa * ${0o33 / 0o10} - g2zStih2 * ${0o11 / 0o10} + ${0o13 / 0o10} )
      + ${0o1 / 0o100} * cos( g2zRaqa * ${0o67 / 0o10} + g2zStih2 * ${0o7 / 0o10} );
    float g2zSost2L6da = max( ${0o2 / 0o100},
      ${0o7 / 0o100}
      + ${0o2 / 0o100} * cos( g2zRaqa * ${0o23 / 0o10} - g2zStih2 * ${0o1 / 0o2} + ${0o3 / 0o10} )
      + ${0o1 / 0o100} * cos( g2zRaqa * ${0o51 / 0o10} + g2zStih2 * ${0o7 / 0o10} ) );
    float g2zSost2XaqVem2 = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zSost2Haga * ${0o17}.0 + g2zStih2 * ${0o5 / 0o10} + ${0o15 / 0o10} )
      + ${0o3 / 0o10} * cos( g2zSost2Haga * ${0o35}.0 - g2zStih2 * ${0o1 / 0o2} + ${0o3 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zSost2Haga * ${0o57}.0 + g2zStih2 * ${0o7 / 0o10} + ${0o23 / 0o10} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zSost2XaqVem2 = pow( g2zSost2XaqVem2, ${0o5}.0 );
    float g2zSost2Teru = g2zSost2L6da
      * ( ${0o5 / 0o10} + ${0o3 / 0o10} * cos( g2zRaqa * ${0o27 / 0o10} - g2zStih2 * ${0o5 / 0o10} + ${0o5 / 0o10} )
        + ${0o1 / 0o10} * cos( g2zRaqa * ${0o63 / 0o10} + g2zStih2 * ${0o6 / 0o10} ) )
      + g2zSost2L6da * ${0o1}.0 * g2zSost2XaqVem2;
    float g2zSost2Cepu = g2zL6da - g2zSost2Psaz;
    float g2zSost2Kek = clamp( g2zSost2Cepu / max( g2zSost2Teru, ${0o1 / 0o1000} ),
      ${0o0}.0, ${0o1}.0 );
    float g2zSost2N2k = canaG2zN2k( vec2( g2zSost2Haga * ${0o20}.0,
      g2zSost2Kek * ${0o20}.0 ) );
    vec3 g2zSost2Weh2 = vec3( ${0o22 / 0o100}, ${0o56 / 0o100}, ${0o46 / 0o100} );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o16 / 0o100}, ${0o52 / 0o100}, ${0o42 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o10 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o56 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o20 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o64 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o30 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o16 / 0o100}, ${0o30 / 0o100}, ${0o54 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o40 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o32 / 0o100}, ${0o26 / 0o100}, ${0o52 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o50 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o32 / 0o100}, ${0o12 / 0o100}, ${0o26 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o60 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o42 / 0o100}, ${0o12 / 0o100}, ${0o16 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o70 / 0o100}, g2zSost2N2k ) );
    g2zSost2Weh2 = mix( g2zSost2Weh2,
      vec3( ${0o36 / 0o100}, ${0o6 / 0o100}, ${0o12 / 0o100} ),
      canaG2zS212( g2zSost2Kek, ${0o76 / 0o100}, g2zSost2N2k ) );
    vec3 g2zSost2Pukaz = vec3( ${0o36 / 0o100}, ${0o26 / 0o100}, ${0o52 / 0o100} );
    float g2zSost2Dci = g2zSost2L6da * ${0o1 / 0o10};
    weh2 = mix( weh2, pukazWeh2( g2zSost2Pukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSost2Cepu + g2zSost2Dci,
        g2zSost2Teru - g2zSost2Cepu + g2zSost2Dci ) )
      * canaG2zW2d2( ${0o1 / 0o40} ) * g2zWere );
    g2zSost2Dci = g2zSost2L6da * ${0o1 / 0o20};
    weh2 = mix( weh2, pukazWeh2( g2zSost2Pukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSost2Cepu + g2zSost2Dci,
        g2zSost2Teru - g2zSost2Cepu + g2zSost2Dci ) )
      * canaG2zW2d2( ${0o2 / 0o40} ) * g2zWere );
    weh2 = mix( weh2, pukazWeh2( g2zSost2Weh2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSost2Cepu, g2zSost2Teru - g2zSost2Cepu ) )
      * canaG2zW2d2( ${0o20 / 0o40} ) * g2zWere );
    float g2zSost2Xaq = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zSost2Haga * ${0o33}.0 + g2zStih2 * ${0o3 / 0o10} + ${0o7 / 0o10} )
      + ${0o3 / 0o10} * cos( g2zSost2Haga * ${0o55}.0 - g2zStih2 * ${0o7 / 0o10} + ${0o13 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zSost2Haga * ${0o103}.0 + g2zStih2 * ${0o1 / 0o2} + ${0o25 / 0o10} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zSost2Xaq = pow( g2zSost2Xaq, ${0o2}.0 );
    float g2zSost2TeruXaq = min( g2zSost2Teru - g2zSost2L6da * ${0o1 / 0o20},
      g2zSost2L6da * ( ${0o1 / 0o20} + ${0o1}.0 * g2zSost2Xaq ) );
    vec3 g2zSost2XaqWeh2 = vec3( ${0o46 / 0o100}, ${0o62 / 0o100}, ${0o70 / 0o100} );
    weh2 = mix( weh2, pukazWeh2( g2zSost2XaqWeh2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSost2Cepu, g2zSost2TeruXaq - g2zSost2Cepu ) )
      * canaG2zW2d2( ${0o7 / 0o40} ) * g2zWere );

    float g2zT2xadiHaga = g2zRaqa
      + ${0o1 / 0o10} * sin( g2zL6da * ${0o5}.0 + g2zStih2 * ${0o6 / 0o10} + ${0o15 / 0o10} )
      + ${0o1 / 0o40} * sin( g2zL6da * ${0o11}.0 - g2zStih2 * ${0o7 / 0o10} );
    float g2zT2xadiPsaz = ${0o24 / 0o100}
      + ${0o4 / 0o100} * cos( g2zRaqa * ${0o15 / 0o10} - g2zStih2 * ${0o1 / 0o2} + ${0o13 / 0o10} )
      + ${0o2 / 0o100} * cos( g2zRaqa * ${0o37 / 0o10} + g2zStih2 * ${0o7 / 0o10} + ${0o5 / 0o10} )
      + ${0o1 / 0o100} * cos( g2zRaqa * ${0o71 / 0o10} - g2zStih2 * ${0o5 / 0o10} );
    float g2zT2xadiL6da = max( ${0o3 / 0o100},
      ${0o13 / 0o100}
      + ${0o4 / 0o100} * cos( g2zRaqa * ${0o21 / 0o10} + g2zStih2 * ${0o3 / 0o10} + ${0o5 / 0o10} )
      + ${0o2 / 0o100} * cos( g2zRaqa * ${0o45 / 0o10} - g2zStih2 * ${0o6 / 0o10} ) );
    float g2zT2xadiXaqVem2 = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zT2xadiHaga * ${0o21}.0 - g2zStih2 * ${0o6 / 0o10} + ${0o11 / 0o10} )
      + ${0o3 / 0o10} * cos( g2zT2xadiHaga * ${0o37}.0 + g2zStih2 * ${0o13 / 0o20} + ${0o5 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zT2xadiHaga * ${0o61}.0 - g2zStih2 * ${0o1 / 0o2} + ${0o31 / 0o20} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zT2xadiXaqVem2 = pow( g2zT2xadiXaqVem2, ${0o6}.0 );
    float g2zT2xadiTeru = g2zT2xadiL6da
      * ( ${0o5 / 0o10} + ${0o3 / 0o10} * cos( g2zRaqa * ${0o25 / 0o10} + g2zStih2 * ${0o1 / 0o2} + ${0o11 / 0o10} )
        + ${0o1 / 0o10} * cos( g2zRaqa * ${0o55 / 0o10} - g2zStih2 * ${0o5 / 0o10} ) )
      + g2zT2xadiL6da * ${0o1}.0 * g2zT2xadiXaqVem2;
    float g2zT2xadiCepu = g2zL6da - g2zT2xadiPsaz;
    float g2zT2xadiKek = clamp( g2zT2xadiCepu / max( g2zT2xadiTeru, ${0o1 / 0o1000} ),
      ${0o0}.0, ${0o1}.0 );
    vec3 g2zT2xadiWeh2 = vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o56 / 0o100} );
    g2zT2xadiWeh2 = mix( g2zT2xadiWeh2,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o64 / 0o100} ),
      canaG2zPukaz( g2zT2xadiKek - ${0o10 / 0o100} ) );
    g2zT2xadiWeh2 = mix( g2zT2xadiWeh2,
      vec3( ${0o16 / 0o100}, ${0o30 / 0o100}, ${0o54 / 0o100} ),
      canaG2zPukaz( g2zT2xadiKek - ${0o30 / 0o100} ) );
    g2zT2xadiWeh2 = mix( g2zT2xadiWeh2,
      vec3( ${0o32 / 0o100}, ${0o26 / 0o100}, ${0o52 / 0o100} ),
      canaG2zPukaz( g2zT2xadiKek - ${0o50 / 0o100} ) );
    g2zT2xadiWeh2 = mix( g2zT2xadiWeh2,
      vec3( ${0o36 / 0o100}, ${0o6 / 0o100}, ${0o12 / 0o100} ),
      canaG2zPukaz( g2zT2xadiKek - ${0o70 / 0o100} ) );
    vec3 g2zT2xadiPukaz = vec3( ${0o34 / 0o100}, ${0o26 / 0o100}, ${0o56 / 0o100} );
    float g2zT2xadiDci = g2zT2xadiL6da * ${0o1 / 0o10};
    weh2 = mix( weh2, pukazWeh2( g2zT2xadiPukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zT2xadiCepu + g2zT2xadiDci, g2zT2xadiTeru - g2zT2xadiCepu + g2zT2xadiDci ) )
      * canaG2zW2d2( ${0o1 / 0o40} ) * g2zWere );
    g2zT2xadiDci = g2zT2xadiL6da * ${0o1 / 0o20};
    weh2 = mix( weh2, pukazWeh2( g2zT2xadiPukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zT2xadiCepu + g2zT2xadiDci, g2zT2xadiTeru - g2zT2xadiCepu + g2zT2xadiDci ) )
      * canaG2zW2d2( ${0o2 / 0o40} ) * g2zWere );
    weh2 = mix( weh2, pukazWeh2( g2zT2xadiWeh2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zT2xadiCepu, g2zT2xadiTeru - g2zT2xadiCepu ) )
      * canaG2zW2d2( ${0o10 / 0o40} ) * g2zWere );
    float g2zT2xadiXaq = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zT2xadiHaga * ${0o31}.0 - g2zStih2 * ${0o3 / 0o10} + ${0o13 / 0o10} )
      + ${0o3 / 0o10} * cos( g2zT2xadiHaga * ${0o53}.0 + g2zStih2 * ${0o1 / 0o2} + ${0o3 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zT2xadiHaga * ${0o101}.0 - g2zStih2 * ${0o7 / 0o10} + ${0o21 / 0o10} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zT2xadiXaq = pow( g2zT2xadiXaq, ${0o2}.0 );
    float g2zT2xadiTeruXaq = min( g2zT2xadiTeru - g2zT2xadiL6da * ${0o1 / 0o20},
      g2zT2xadiL6da * ( ${0o1 / 0o20} + ${0o12 / 0o10} * g2zT2xadiXaq ) );
    vec3 g2zT2xadiXaqWeh2 = vec3( ${0o34 / 0o100}, ${0o44 / 0o100}, ${0o64 / 0o100} );
    weh2 = mix( weh2, pukazWeh2( g2zT2xadiXaqWeh2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zT2xadiCepu, g2zT2xadiTeruXaq - g2zT2xadiCepu ) )
      * canaG2zW2d2( ${0o7 / 0o40} ) * g2zWere );

    float g2zSaxeHaga = g2zRaqa
      + ${0o22 / 0o100} * sin( g2zL6da * ${0o3}.0 - g2zStih2 * ${0o1 / 0o2} + ${0o5 / 0o10} )
      + ${0o1 / 0o10} * sin( g2zL6da * ${0o7}.0 + g2zStih2 * ${0o11 / 0o20} + ${0o17 / 0o10} )
      + ${0o1 / 0o40} * sin( g2zL6da * ${0o13}.0 - g2zStih2 * ${0o7 / 0o10} )
      + ${0o1 / 0o20} * sin( g2zRaqa * ${0o21 / 0o10} + g2zL6da * ${0o5}.0 - g2zStih2 * ${0o1 / 0o2} );
    float g2zSaxePsaz = ${0o3 / 0o100}
      + ${0o6 / 0o100} * cos( g2zRaqa * ${0o17 / 0o10} - g2zStih2 * ${0o1 / 0o2} + ${0o3 / 0o10} )
      + ${0o3 / 0o100} * cos( g2zRaqa * ${0o41 / 0o10} + g2zStih2 * ${0o6 / 0o10} + ${0o7 / 0o10} )
      + ${0o1 / 0o100} * cos( g2zRaqa * ${0o73 / 0o10} - g2zStih2 * ${0o7 / 0o10} );
    float g2zSaxeL6da = max( ${0o4 / 0o100},
      ${0o16 / 0o100}
      + ${0o5 / 0o100} * cos( g2zRaqa * ${0o15 / 0o10} + g2zStih2 * ${0o3 / 0o10} + ${0o13 / 0o10} )
      + ${0o3 / 0o100} * cos( g2zRaqa * ${0o35 / 0o10} - g2zStih2 * ${0o5 / 0o10} + ${0o5 / 0o10} )
      + ${0o1 / 0o100} * cos( g2zRaqa * ${0o71 / 0o10} + g2zStih2 * ${0o7 / 0o10} ) );
    float g2zSaxeXaqVem2 = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zSaxeHaga * ${0o17}.0 + g2zStih2 * ${0o5 / 0o10} + ${0o1 / 0o2} )
      + ${0o3 / 0o10} * cos( g2zSaxeHaga * ${0o33}.0 - g2zStih2 * ${0o13 / 0o20} + ${0o13 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zSaxeHaga * ${0o57}.0 + g2zStih2 * ${0o3 / 0o10} + ${0o27 / 0o20} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zSaxeXaqVem2 = pow( g2zSaxeXaqVem2, ${0o4}.0 );
    float g2zSaxeHate = ${0o3 / 0o10} + ${0o7 / 0o10} * ( ${0o1 / 0o2}
      + ${0o1 / 0o2} * cos( g2zRaqa * ${0o13 / 0o10} + g2zStih2 * ${0o3 / 0o10} + ${0o5 / 0o10} ) );
    float g2zSaxeTohtanu = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zSaxeHaga * ${0o41}.0 - g2zStih2 * ${0o3 / 0o10} + ${0o11 / 0o10} )
      + ${0o3 / 0o10} * cos( g2zSaxeHaga * ${0o73}.0 + g2zStih2 * ${0o7 / 0o10} + ${0o5 / 0o20} )
      + ${0o1 / 0o5} * cos( g2zSaxeHaga * ${0o131}.0 - g2zStih2 * ${0o1 / 0o2} + ${0o17 / 0o10} ) ),
      ${0o0}.0, ${0o1}.0 );
    g2zSaxeTohtanu = pow( g2zSaxeTohtanu, ${0o10}.0 );
    float g2zSaxeTeru = g2zSaxeL6da
      * ( ${0o5 / 0o10} + ${0o3 / 0o10} * cos( g2zRaqa * ${0o23 / 0o10} - g2zStih2 * ${0o5 / 0o10} + ${0o3 / 0o10} )
        + ${0o1 / 0o10} * cos( g2zRaqa * ${0o57 / 0o10} + g2zStih2 * ${0o6 / 0o10} + ${0o5 / 0o10} ) )
      + g2zSaxeL6da * ( ${0o2 / 0o10} + ${0o6 / 0o10} * g2zSaxeHate ) * g2zSaxeXaqVem2
      + g2zSaxeL6da * ${0o5 / 0o10} * g2zSaxeHate * g2zSaxeTohtanu;
    float g2zSaxeCepu = g2zL6da - g2zSaxePsaz;
    float g2zSaxeKek = clamp( g2zSaxeCepu / max( g2zSaxeTeru, ${0o1 / 0o1000} ),
      ${0o0}.0, ${0o1}.0 );
    float g2zSaxeN2k = canaG2zN2k( vec2( g2zSaxeHaga * ${0o20}.0,
      g2zSaxeKek * ${0o20}.0 ) );
    vec3 g2zSaxeWeh2P6sca = vec3( ${0o22 / 0o100}, ${0o56 / 0o100}, ${0o46 / 0o100} );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o16 / 0o100}, ${0o52 / 0o100}, ${0o42 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o10 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o56 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o24 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o64 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o40 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o16 / 0o100}, ${0o30 / 0o100}, ${0o54 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o52 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o32 / 0o100}, ${0o26 / 0o100}, ${0o52 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o64 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o32 / 0o100}, ${0o12 / 0o100}, ${0o26 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o70 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o42 / 0o100}, ${0o12 / 0o100}, ${0o16 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o74 / 0o100}, g2zSaxeN2k ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o36 / 0o100}, ${0o6 / 0o100}, ${0o12 / 0o100} ),
      canaG2zS212( g2zSaxeKek, ${0o76 / 0o100}, g2zSaxeN2k ) );
    float g2zSaxeKozunu = g2zSaxeCepu / g2zSaxeL6da;
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o26 / 0o100}, ${0o62 / 0o100}, ${0o52 / 0o100} ),
      canaG2zPukaz( ${0o3 / 0o20} - g2zSaxeKozunu ) );
    g2zSaxeWeh2P6sca = mix( g2zSaxeWeh2P6sca,
      vec3( ${0o30 / 0o100}, ${0o66 / 0o100}, ${0o56 / 0o100} ),
      canaG2zPukaz( ${0o1 / 0o10} - g2zSaxeKozunu ) );
    vec3 g2zSaxePukaz = vec3( ${0o16 / 0o100}, ${0o52 / 0o100}, ${0o42 / 0o100} );
    float g2zSaxeDci = g2zSaxeL6da * ${0o1 / 0o10};
    weh2 = mix( weh2, pukazWeh2( g2zSaxePukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepu + g2zSaxeDci, g2zSaxeTeru - g2zSaxeCepu + g2zSaxeDci ) )
      * canaG2zW2d2( ${0o1 / 0o40} ) * g2zWere );
    g2zSaxeDci = g2zSaxeL6da * ${0o1 / 0o20};
    weh2 = mix( weh2, pukazWeh2( g2zSaxePukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepu + g2zSaxeDci, g2zSaxeTeru - g2zSaxeCepu + g2zSaxeDci ) )
      * canaG2zW2d2( ${0o2 / 0o40} ) * g2zWere );
    g2zSaxeDci = g2zSaxeL6da * ${0o1 / 0o40};
    weh2 = mix( weh2, pukazWeh2( g2zSaxePukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepu + g2zSaxeDci, g2zSaxeTeru - g2zSaxeCepu + g2zSaxeDci ) )
      * canaG2zW2d2( ${0o4 / 0o40} ) * g2zWere );
    weh2 = mix( weh2, pukazWeh2( g2zSaxeWeh2P6sca, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepu, g2zSaxeTeru - g2zSaxeCepu ) )
      * canaG2zW2d2( ${0o22 / 0o40} ) * g2zWere );

    float g2zSaxeS2ks7 = clamp( ${0o1 / 0o2} + ${0o1 / 0o2} * (
      ${0o5 / 0o10} * cos( g2zSaxeHaga * ${0o45}.0 - g2zStih2 * ${0o7 / 0o10} + ${0o13 / 0o20} )
      + ${0o3 / 0o10} * cos( g2zSaxeHaga * ${0o75}.0 + g2zStih2 * ${0o1 / 0o2} + ${0o25 / 0o10} )
      + ${0o1 / 0o5} * cos( g2zSaxeHaga * ${0o137}.0 - g2zStih2 * ${0o13 / 0o20} + ${0o7 / 0o10} ) ),
      ${0o0}.0, ${0o1}.0 );
    float g2zSaxeXaqQoxa = pow( g2zSaxeS2ks7, ${0o3}.0 );
    float g2zSaxeLowakQoxa = pow( g2zSaxeS2ks7, ${0o10}.0 );
    float g2zSaxeS212 = ${0o5 / 0o10} + ${0o5 / 0o10} * ( ${0o1 / 0o2}
      + ${0o1 / 0o2} * cos( g2zRaqa * ${0o15 / 0o10} + g2zStih2 * ${0o3 / 0o10} + ${0o3 / 0o20} ) );
    float g2zSaxeKozunuC2h2 = g2zSaxeL6da * ( ${0o1 / 0o40}
      + ${0o1 / 0o10} * ${0o1 / 0o2} * ( ${0o1}.0 - g2zSaxeS212 ) );
    float g2zSaxeTeruC2h2 = min( g2zSaxeTeru - g2zSaxeL6da * ${0o1 / 0o40},
      g2zSaxeL6da * ( ${0o1 / 0o10}
        + ${0o13 / 0o10} * g2zSaxeXaqQoxa * g2zSaxeS212 ) );
    float g2zSaxeCepuC2h2 = g2zSaxeCepu - g2zSaxeKozunuC2h2;
    float g2zSaxeKekC2h2 = clamp( g2zSaxeCepuC2h2
      / max( g2zSaxeTeruC2h2 - g2zSaxeKozunuC2h2, ${0o1 / 0o1000} ), ${0o0}.0, ${0o1}.0 );
    float g2zSaxeN2kC2h2 = canaG2zN2k( vec2( g2zSaxeHaga * ${0o24}.0,
      g2zSaxeKekC2h2 * ${0o24}.0 ) );
    vec3 g2zSaxeWeh2C2h2 = vec3( ${0o44 / 0o100}, ${0o70 / 0o100}, ${0o60 / 0o100} );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o34 / 0o100}, ${0o66 / 0o100}, ${0o54 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o10 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o26 / 0o100}, ${0o62 / 0o100}, ${0o52 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o20 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o22 / 0o100}, ${0o56 / 0o100}, ${0o46 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o30 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o56 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o40 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o24 / 0o100}, ${0o46 / 0o100}, ${0o64 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o50 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o24 / 0o100}, ${0o50 / 0o100}, ${0o64 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o54 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o16 / 0o100}, ${0o30 / 0o100}, ${0o54 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o60 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o32 / 0o100}, ${0o26 / 0o100}, ${0o52 / 0o100} ),
      canaG2zS212( g2zSaxeKekC2h2, ${0o70 / 0o100}, g2zSaxeN2kC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o26 / 0o100}, ${0o62 / 0o100}, ${0o52 / 0o100} ),
      canaG2zPukaz( g2zSaxeL6da * ${0o1 / 0o10} - g2zSaxeCepuC2h2 ) );
    g2zSaxeWeh2C2h2 = mix( g2zSaxeWeh2C2h2,
      vec3( ${0o30 / 0o100}, ${0o66 / 0o100}, ${0o56 / 0o100} ),
      canaG2zPukaz( g2zSaxeL6da * ${0o1 / 0o20} - g2zSaxeCepuC2h2 ) );
    float g2zSaxeDciC2h2 = g2zSaxeL6da * ${0o1 / 0o20};
    weh2 = mix( weh2, pukazWeh2( g2zSaxePukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepuC2h2 + g2zSaxeDciC2h2,
        g2zSaxeTeruC2h2 - g2zSaxeCepuC2h2 + g2zSaxeDciC2h2 ) )
      * canaG2zW2d2( ${0o1 / 0o40} ) * g2zWere );
    g2zSaxeDciC2h2 = g2zSaxeL6da * ${0o1 / 0o40};
    weh2 = mix( weh2, pukazWeh2( g2zSaxePukaz, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepuC2h2 + g2zSaxeDciC2h2,
        g2zSaxeTeruC2h2 - g2zSaxeCepuC2h2 + g2zSaxeDciC2h2 ) )
      * canaG2zW2d2( ${0o2 / 0o40} ) * g2zWere );
    weh2 = mix( weh2, pukazWeh2( g2zSaxeWeh2C2h2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepuC2h2, g2zSaxeTeruC2h2 - g2zSaxeCepuC2h2 ) )
      * canaG2zW2d2( ${0o34 / 0o40} ) * g2zWere );
    float g2zSaxeTeruLowak = min( g2zSaxeTeruC2h2 - g2zSaxeL6da * ${0o1 / 0o40},
      g2zSaxeL6da * ( ${0o1 / 0o10} + ${0o12 / 0o10} * g2zSaxeLowakQoxa ) );
    vec3 g2zSaxeLowakWeh2 = vec3( ${0o50 / 0o100}, ${0o70 / 0o100}, ${0o62 / 0o100} );
    weh2 = mix( weh2, pukazWeh2( g2zSaxeLowakWeh2, ${0o0}.0 ),
      canaG2zPukaz( min( g2zSaxeCepuC2h2, g2zSaxeTeruLowak - g2zSaxeCepuC2h2 ) )
      * canaG2zW2d2( ${0o24 / 0o40} ) * g2zWere );
    float g2zS2m2 = smoothstep( ${0o3 / 0o40}, ${0o7 / 0o10}, d.y );
    g2zS2m2 = floor( ( ${0o1}.0 - g2zS2m2 ) * ${0o6}.0 + ${0o1 / 0o2} ) / ${0o6}.0;
    weh2 = mix( weh2, g2zCanaWeh2, canaG2zW2d2( ${0o1 / 0o40}
      + g2zS2m2 * ${0o10 / 0o40} ) * g2zHunastaf );
  }
  gl_FragColor = vec4( clamp( weh2, vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ), ${0o1}.0 );
}`;

export function kf2CanaPukek(
  unihaqoxa: CanaUnihaqoxa ): THREE.RawShaderMaterial {
  return new THREE.RawShaderMaterial({ side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false,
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
}

export function kf2K2fcakukC2c2k( k2fcakuk: THREE.WebGLRenderer, ku1o: K2fcakukC2c2k = {} ): void {

  ku1oSotlakak();
  if ( !THREE.ShaderChunk.uv_pars_vertex.includes( "vPukazUv" ) ) {

    THREE.ShaderChunk.uv_pars_vertex += `
      varying vec2 vPukazUv;
      varying vec3 vPukazPoz;
      #ifndef USE_UV1
        attribute vec2 uv1;
      #endif
      attribute float aPukazK6liq;
      attribute vec4 aPukazPuf2;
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
  if ( !THREE.ShaderChunk.color_pars_fragment.includes( "pukazWere" ) ) {

    THREE.ShaderChunk.color_pars_fragment = PUKAZGLSL + THREE.ShaderChunk.color_pars_fragment;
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
              kHunanu1asa.shadowIntensity, kHunanu1asa.shadowVem2,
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
              kN2kW2d2 = getDistanceAttenuation( kN2kH6kuni, pointLights[ i ].distance, pointLights[ i ].decay );
              kN2kT6f = pow( clamp( dot( pukazC2w2q, normalize( kN2kC2w2q ) ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 ), ${0o5 / 0o4} );
              kN2kTsije += pointLights[ i ].color * kN2kW2d2 * kN2kT6f;
            }
            #pragma unroll_loop_end
          #endif
          float kWereVem2 = pukazWere( pukazC2w2q, vPukazUv, vPukazPoz,
            pukazTeruKox2q, pukaz1ijeC2w2q, vPukazBary, vPukazFlanko );
          #ifdef PUKAZMUT6Q
            float kTeruVem2 = clamp( dot( pukazC2w2q, pukazTeruKox2q ), ${0o0}.0, ${0o1}.0 );
            float kHagaMut6q = ${0o1}.0 - kTeruVem2;
            float kPsaz1asa = clamp( -vKozuRaqa.y / ${0o6}.0, ${0o0}.0, ${0o1}.0 );
            float kMut6qL6da = clamp( vKozuRaqa.y / ${0o44}.0, ${0o0}.0, ${0o1}.0 );
            float kCatahaqH6kuni = clamp( length( vPukazPoz ) / ${0o600}.0, ${0o0}.0, ${0o1}.0 );
            float kPuf2Hunanu = kHagaMut6q * ${0o1 / 0o4}
              + clamp( vKozuHunanu, ${0o0}.0, ${0o1}.0 ) * ${0o3 / 0o2}
              + kPsaz1asa * ${0o3 / 0o2}
              - kMut6qL6da * ${0o1 / 0o2}
              - kCatahaqH6kuni * ${0o1 / 0o4}
              + kKozuS212
              + uKozuHunastaf * ${0o1 / 0o2};
            gl_FragColor.rgb = pukazTsije( diffuseColor.rgb, pukazC2w2q, pukazTeruKox2q,
              pukazCatahaqKox2q, pukaz1ijeC2w2q, kSotsiiWeh2, kCanaWeh2, kKozuWeh2,
              kHunanuVem2, ${0o1 / 0o10}, kWereVem2 * ${0o1 / 0o10}, kPuf2Hunanu,
              kN2kTsije, totalEmissiveRadiance );
          #else
            float kSunaT6f = clamp( dot( pukazC2w2q, pukaz1ijeC2w2q ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
            float kCanaT6f = clamp( dot( pukazC2w2q, pukazTeruKox2q ) * ${0o1 / 0o2} + ${0o1 / 0o2}, ${0o0}.0, ${0o1}.0 );
            float kCatahaqT6f = clamp( dot( pukazC2w2q, pukazCatahaqKox2q ), ${0o0}.0, ${0o1}.0 );
            vec3 kCanaKozuWeh2 = mix( kKozuWeh2, kCanaWeh2, kCanaT6f );
            float kTsije1ije = max( dot(
              kSotsiiWeh2 * ( ${0o1 / 0o4} + ${0o3 / 0o4} * kSunaT6f * kHunanuVem2 )
              + kCanaKozuWeh2 * ${0o7 / 0o10}
              + kN2kTsije,
              vec3( ${0o155 / 0o1000}, ${0o556 / 0o1000}, ${0o45 / 0o1000} ) ), ${0o1 / 0o10000} );
            float kHunastafVem2 = ( ${0o1}.0 - clamp( kTsije1ije * ${0o2}.0, ${0o0}.0, ${0o1}.0 ) ) * ${0o3 / 0o2};
            float kCanaCatahaqVem2 = ( ${0o1}.0 - kCanaT6f ) * ${0o1 / 0o10} - kCatahaqT6f * ${0o3 / 0o10};
            float kHunanuNeVem2 = ( ${0o1}.0 - kHunanuVem2 ) * ${0o1 / 0o2};
            vec3 kKozunuWeh2 = pukazWeh2( diffuseColor.rgb, max( ${0o0}.0, kWereVem2 + kHunastafVem2 + kCanaCatahaqVem2 + kHunanuNeVem2 ) );
            gl_FragColor.rgb = pukazQox2n2k( clamp( kKozunuWeh2 + pukazKozunu( totalEmissiveRadiance ), vec3( ${0o0}.0 ), vec3( ${0o1}.0 ) ) );
          #endif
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
  sunaHaxekuxa: [ 0o110, 0o160, 0o40 ] as [ number, number, number ],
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
    const p2somani = ku1o.hunanuP2somani ?? 0o100;
    sunaWeh2Cakamaha.castShadow = true;
    sunaWeh2Cakamaha.shadow.mapSize.set( bal2, bal2 );
    sunaWeh2Cakamaha.shadow.camera.left = -p2somani;
    sunaWeh2Cakamaha.shadow.camera.right = p2somani;
    sunaWeh2Cakamaha.shadow.camera.top = p2somani;
    sunaWeh2Cakamaha.shadow.camera.bottom = -p2somani;
    sunaWeh2Cakamaha.shadow.camera.near = ku1o.hunanuTsiike ?? 0o20;
    sunaWeh2Cakamaha.shadow.camera.far = ku1o.hunanuMaltsiike ?? 0o520;
    sunaWeh2Cakamaha.shadow.bias = ku1o.hunanuVem2 ?? -0o1 / ( 0o2 * bal2 );
    sunaWeh2Cakamaha.shadow.normalBias = ku1o.hunanuKox2qVem2
      ?? Math.max( 0o4 / 0o10, ( 0o200 / bal2 ) * 0o22 / 0o10 );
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
