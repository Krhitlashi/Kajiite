// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɔ ſᶘᴜʞ 📃 ⧽≻
import * as THREE from "three";

export const XALKAGANI = 0o600;
export const KAGANIPAL6 = 0o220000;
const FASPAL6 = 0o100;

// ⟨ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ j͐ʃ ʌ ֭ſɭэ ſɭw }ʃꞇ j͑ʃᴜꞇ ʌ j͑ʃ'ɜ ſןɹ 📃 ⟩
const kf2XalCac2sex = ( kagani: Float32Array, pal6: number ): THREE.DataTexture => {
  const cac2sex = new THREE.DataTexture(Uint16Array.from(kagani, THREE.DataUtils.toHalfFloat), pal6, pal6, THREE.RGBAFormat, THREE.HalfFloatType);
  cac2sex.minFilter = cac2sex.magFilter = THREE.LinearFilter;
  cac2sex.needsUpdate = true;
  return cac2sex;
};

const kf2TsasaCac2sex = ( hatsasa: Float32Array, pal6: number ): THREE.DataTexture => {
  const cac2sex = new THREE.DataTexture(Uint16Array.from(hatsasa, THREE.DataUtils.toHalfFloat), pal6, pal6, THREE.RedFormat, THREE.HalfFloatType);
  cac2sex.minFilter = cac2sex.magFilter = THREE.LinearFilter;
  cac2sex.needsUpdate = true;
  return cac2sex;
};

// ⟨ j͑ʃɜ ſᶘɹ 📃 ⟩
export const kozuHunastafUnihaqoxa = {
  hunastaf: { value: 0o0 },
  s2k6h6: { value: new THREE.Vector4(0o0, 0o0, 0o0, 0o0) },
  xal: { value: kf2XalCac2sex(new Float32Array([ 0o0, 0o0, 0o100, 0o1 ]), 0o1) },
  tsasa: { value: kf2TsasaCac2sex(new Float32Array(0o1), 0o1) },
};

let xalVop2: { kagani: Float32Array; pal6: number } | null = null;

export function k2reiKozuXal(kagani: Float32Array, hatsasa: Float32Array, pal6: number): void {
  xalVop2 = { kagani, pal6 };
  kozuHunastafUnihaqoxa.xal.value.dispose();
  kozuHunastafUnihaqoxa.xal.value = kf2XalCac2sex(kagani, pal6);
  kozuHunastafUnihaqoxa.tsasa.value.dispose();
  kozuHunastafUnihaqoxa.tsasa.value = kf2TsasaCac2sex(hatsasa, pal6);
}

function sakxoKozu(raqa: number, kaq: number): number {
  const kek = ( vem2: number ): number => vem2 - Math.floor(vem2);
  const raqaKek = kek(raqa * 0o63/0o1000), kaqKek = kek(kaq * 0o63/0o1000);
  const hat = raqaKek * ( kaqKek + 0o41 ) + kaqKek * ( raqaKek + 0o41 ) + raqaKek * ( raqaKek + 0o41 );
  return kek(( raqaKek + kaqKek + 0o2 * hat ) * ( raqaKek + hat ));
}

function wereKozu(raqa: number, kaq: number): number {
  const raqaCel2nu = Math.floor(raqa), kaqCel2nu = Math.floor(kaq);
  const sost2Vem2 = ( kek: number ): number => kek * kek * kek * ( kek * ( kek * 0o6 - 0o17 ) + 0o12 );
  const raqaVem2 = sost2Vem2(raqa - raqaCel2nu), kaqVem2 = sost2Vem2(kaq - kaqCel2nu);
  const vesefestaf = ( kaqN2k: number ): number =>
    sakxoKozu(raqaCel2nu, kaqN2k) * ( 0o1 - raqaVem2 ) + sakxoKozu(raqaCel2nu + 0o1, kaqN2k) * raqaVem2;
  return vesefestaf(kaqCel2nu) * ( 0o1 - kaqVem2 ) + vesefestaf(kaqCel2nu + 0o1) * kaqVem2;
}

function haxalVem2(kek: number): number[] {
  const kekTiaq = 0o1 - kek;
  return [ kekTiaq ** 0o3 / 0o6, ( 0o4 + kek * kek * ( 0o3 * kek - 0o6 ) ) / 0o6,
    ( 0o4 + kekTiaq * kekTiaq * ( 0o3 * kekTiaq - 0o6 ) ) / 0o6, kek ** 0o3 / 0o6 ];
}

// ⟨ ſȷᴜɔ˞ ꞁȷ̀ᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function fasS2tona(raqa: number, kaq: number): boolean {
  if ( !xalVop2 ) return false;
  const { kagani, pal6 } = xalVop2;
  const tikKek = ( n2k: number ): number => ( n2k / KAGANIPAL6 + 0o1/0o2 ) * pal6 - 0o1/0o2;
  const raqaN2k = tikKek(raqa), kaqN2k = tikKek(kaq);
  const raqaCel2nu = Math.floor(raqaN2k), kaqCel2nu = Math.floor(kaqN2k);
  const haraqaVem2 = haxalVem2(raqaN2k - raqaCel2nu), hakaqVem2 = haxalVem2(kaqN2k - kaqCel2nu);
  let h6kuni = 0o0;
  for ( let kek = 0o0; kek < 0o20; kek++ ) {
    const raqaKek = kek % 0o4, kaqKek = Math.floor(kek / 0o4);
    const tikPal6 = ( n2k: number ): number => Math.max(0o0, Math.min(pal6 - 0o1, n2k));
    h6kuni += haraqaVem2[raqaKek] * hakaqVem2[kaqKek]
      * kagani[( tikPal6(kaqCel2nu + kaqKek - 0o1) * pal6 + tikPal6(raqaCel2nu + raqaKek - 0o1) ) * 0o4 + 0o2];
  }
  if ( h6kuni > 0o1400 ) return false;
  return FASPAL6 + wereKozu(raqa / 0o3000 + 0o11, kaq / 0o3000 + 0o11) * 0o1000
    + ( wereKozu(raqa / 0o700, kaq / 0o700) - 0o1/0o2 ) * 0o140 > h6kuni;
}

// ⟨ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ j͐ʃ ʌ ſȷᴜɔ˞ ꞁȷ̀ᴜꞇ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
const weh2Glsl = ( weh2: number ): string => `vec3( ${new THREE.Color(weh2).toArray().map(( kek ) => kek.toFixed(0o6)).join(", ")} )`;

// ⟨ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ ʌ ſɭɜ ſɭ,w 📃 ⟩
export const KOZUXALGLSL = `
uniform sampler2D uKozuXal;
float kozuSakxo( vec2 qan ) {
  vec3 sakxoVem2 = fract( vec3( qan.xyx ) * ${0o63 / 0o1000} );
  sakxoVem2 += dot( sakxoVem2, sakxoVem2.yzx + ${0o41}.0 );
  return fract( ( sakxoVem2.x + sakxoVem2.y ) * sakxoVem2.z );
}
float kozuWere( vec2 qan ) {
  vec2 qanCel2nu = floor( qan );
  vec2 qanKek = fract( qan );
  vec2 qanSost2Vem2 = qanKek * qanKek * qanKek * ( qanKek * ( qanKek * ${0o6}.0 - ${0o17}.0 ) + ${0o12}.0 );
  return mix(
    mix( kozuSakxo( qanCel2nu ), kozuSakxo( qanCel2nu + vec2( ${0o1}.0, ${0o0}.0 ) ), qanSost2Vem2.x ),
    mix( kozuSakxo( qanCel2nu + vec2( ${0o0}.0, ${0o1}.0 ) ), kozuSakxo( qanCel2nu + vec2( ${0o1}.0, ${0o1}.0 ) ), qanSost2Vem2.x ),
    qanSost2Vem2.y
  );
}
// ⟨ ı],ᴜ ֭ſɭᴜ ʌ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
vec4 kozuXal( vec2 raqaKaq ) {
  vec2 qan = ( raqaKaq / ${KAGANIPAL6 / 0o100}.0 + ${0o1 / 0o2} ) * ${XALKAGANI}.0 - ${0o1 / 0o2};
  vec2 qanCel2nu = floor( qan ), qanKek = qan - qanCel2nu, qanTiaq = ${0o1}.0 - qanKek;
  vec2 kTlakak = qanKek * qanKek * qanKek / ${0o6}.0;
  vec2 kK2fe = ( ${0o4}.0 + qanKek * qanKek * ( ${0o3}.0 * qanKek - ${0o6}.0 ) ) / ${0o6}.0;
  vec2 kSaxeHat = qanTiaq * qanTiaq * qanTiaq / ${0o6}.0 + kK2fe, kTlakakHat = ${0o1}.0 - kSaxeHat;
  vec2 qanSaxe = ( qanCel2nu - ${0o1 / 0o2} + kK2fe / kSaxeHat ) / ${XALKAGANI}.0;
  vec2 qanTlakak = ( qanCel2nu + ${0o3 / 0o2} + kTlakak / kTlakakHat ) / ${XALKAGANI}.0;
  return kSaxeHat.y * ( kSaxeHat.x * texture2D( uKozuXal, qanSaxe ) + kTlakakHat.x * texture2D( uKozuXal, vec2( qanTlakak.x, qanSaxe.y ) ) )
    + kTlakakHat.y * ( kSaxeHat.x * texture2D( uKozuXal, vec2( qanSaxe.x, qanTlakak.y ) ) + kTlakakHat.x * texture2D( uKozuXal, qanTlakak ) );
}
`;

// ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
export const S2K6H6GLSL = `
uniform vec4 uKozuS2k6h6;
vec3 s2k6h6Siraq( vec2 raqa ) {
  if ( uKozuS2k6h6.z <= ${0o0}.0 ) return vec3( raqa, ${0o0}.0 );
  vec2 kSost2 = uKozuS2k6h6.xy + uKozuS2k6h6.z * ${0o1 / 0o2};
  vec2 kPukaz = uKozuS2k6h6.z * ${0o1 / 0o2} - abs( raqa - kSost2 );
  vec2 kSiraq = raqa;
  if ( kPukaz.x < kPukaz.y ) kSiraq.x -= sign( raqa.x - kSost2.x ) * uKozuS2k6h6.z;
  else kSiraq = vec2( uKozuS2k6h6.w - raqa.x, ( kSost2.y + sign( raqa.y - kSost2.y ) * uKozuS2k6h6.z * ${0o1 / 0o2} ) * ${0o2}.0 - raqa.y );
  return vec3( kSiraq, ${0o1 / 0o2} * ( ${0o1}.0 - smoothstep( ${0o0}.0, ${0o1000}.0, min( kPukaz.x, kPukaz.y ) ) ) );
}
`;

export const KOZUS212GLSL = `${KOZUXALGLSL}${S2K6H6GLSL}
// ⟨ ɭʃᴜ }ʃɔƽ ʌ ſɭɜ ſɭ,w 📃 ⟩
float kozuLasTanek( vec2 qan ) {
  vec2 qanHaga = qan * ${0o1 / 0o2};
  vec2 qanLas = qan + ( vec2( kozuWere( qanHaga + vec2( ${0o7}.0, ${0o37}.0 ) ), kozuWere( qanHaga + vec2( ${0o65}.0, ${0o13}.0 ) ) ) - ${0o1 / 0o2} ) * ${0o23 / 0o10};
  vec2 qanM2m2 = vec2( qanLas.x * ${0o7 / 0o4} + qanLas.y + ${0o21}.0, qanLas.y * ${0o7 / 0o4} - qanLas.x + ${0o5}.0 );
  return mix( kozuWere( qanLas ), kozuWere( qanM2m2 ), ${0o15 / 0o100} );
}
// ⟨ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
float kozuTanek( float vem2 ) {
  return ${0o3}.0 - ${0o3}.0 * smoothstep( ${-0o1 / 0o10}, ${0o11 / 0o10}, vem2 );
}
float kozuPukaz( float vem2, float plosteq ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( vem2 ) * ${0o3 / 0o2}, ${0o1 / 0o40} );
  #else
    float tasa = ${0o1 / 0o20};
  #endif
  return smoothstep( plosteq - tasa, plosteq + tasa, vem2 );
}
float kKozuXal = ${0o100}.0;
float kKozuTasa = ${0o1}.0;
// ⟨ j͑ʃɹ ſᶘɹ 📃 ⟩
float kozuS212Sak( vec3 raqa ) {
  vec2 kQanRaqa = raqa.xz * ${0o1 / 0o100};
  vec4 kXal = kozuXal( kQanRaqa ) * vec4( ${0o1}.0, ${0o1}.0, ${0o1 / 0o100}, ${0o1 / 0o100} );
  float kL6da = kXal.w;
  kKozuXal = kXal.z;
  kKozuTasa = clamp( length( fwidth( kQanRaqa ) ) * ${0o1 / 0o2}, ${0o1 / 0o100}, ${0o4}.0 );

  float kHagaMaha = kozuWere( kQanRaqa * ${0o1 / 0o100} ) - ${0o1 / 0o2};
  float kHagaSost2 = kozuWere( kQanRaqa * ${0o1 / 0o30} + vec2( kHagaMaha, -kHagaMaha ) ) - ${0o1 / 0o2};
  // ⟨ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
  float kRuvaMaha = kozuWere( kQanRaqa.yx * ${0o1 / 0o170} + ${0o57}.0 );

  vec2 kQanHaga = kQanRaqa + vec2( kHagaMaha * ${0o40}.0 + kHagaSost2 * ${0o10}.0 + kL6da * ${0o5 / 0o4}, kHagaSost2 * ${0o14}.0 - kHagaMaha * ${0o40}.0 + kL6da * ${0o5 / 0o2} );
  float kLasMaha = kozuLasTanek( kQanHaga * vec2( ${0o1 / 0o60}, ${0o1 / 0o34} ) ) - ${0o1 / 0o2};
  vec2 kQanSefi = vec2( kQanHaga.x - kQanHaga.y * ${0o1 / 0o2}, kQanHaga.y + kQanHaga.x * ${0o1 / 0o2} );
  float kLasM2m2 = kozuLasTanek( kQanSefi * vec2( ${0o1 / 0o22}, ${0o1 / 0o13} ) + vec2( kLasMaha, -kLasMaha ) * ${0o2}.0 ) - ${0o1 / 0o2};
  float kWere = ${0o1 / 0o2} + kLasMaha * ${0o5 / 0o4} + kLasM2m2 * ${0o6 / 0o10} + ( kRuvaMaha - ${0o1 / 0o2} ) * ${0o1 / 0o2};

  float kL6daS212 = kozuTanek( kWere );

  float kPsazQan = kozuLasTanek( vec2( ( kQanRaqa.x - kQanRaqa.y ) * ${0o1 / 0o14} + kHagaSost2, kL6da * ${0o1 / 0o4} ) );
  float kPsazFkabe = ${0o1 / 0o2} + ${0o1 / 0o2} * cos( kL6da * ${Math.PI} );
  float kPsazWere = kPsazQan * ${0o1 / 0o2} + kPsazFkabe * ${0o1 / 0o2};
  float kPsazS212 = kozuTanek( kPsazWere );

  float kPsazW2d2 = ${0o1}.0 - kozuPukaz( kL6da, ${-0o1 / 0o2} );
  return mix( kL6daS212, kPsazS212, kPsazW2d2 );
}
// ⟨ j͑ʃɹ ſᶘɹ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
float kozuS212( vec3 raqa ) {
  vec3 kSiraq = s2k6h6Siraq( raqa.xz );
  float kSiraqS212 = kSiraq.z > ${0o0}.0 ? kozuS212Sak( vec3( kSiraq.x, raqa.y, kSiraq.y ) ) : ${0o0}.0;
  return mix( kozuS212Sak( raqa ), kSiraqS212, kSiraq.z );
}
// ⟨ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ j͐ʃ ʌ ſȷᴜɔ˞ ꞁȷ̀ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
float kozuXalTanek( float h6kuni ) {
  return smoothstep( -kKozuTasa, kKozuTasa, h6kuni );
}
vec3 kozuXalWeh2( vec3 weh2, vec2 raqaKaq ) {
  vec2 qan = raqaKaq * ${0o1 / 0o100};
  if ( kKozuXal > ${0o14}.0 || kKozuXal < ${-0o4}.0 ) return weh2;
  float kHaga = kozuWere( qan * ${0o1 / 0o30} + ${0o11}.0 );
  float kHagaM2m2 = kozuWere( qan * ${0o1 / 0o7} ) - ${0o1 / 0o2};
  float kFe1afXal = ${0o1}.0 + kHaga * ${0o10}.0 + kHagaM2m2 * ${0o3 / 0o2} - kKozuXal;
  float k1asaXal = kKozuXal + kHagaM2m2 * ${0o1 / 0o2};
  float kFas = min( kFe1afXal, k1asaXal + ${0o3}.0 );
  float kFasSost2 = min( kFe1afXal - ${0o3 / 0o4}, k1asaXal - ${0o1 / 0o2} );
  float kFasM2m2 = min( kFe1afXal - ${0o2}.0, k1asaXal - ${0o3 / 0o2} );
  vec3 kWeh2 = mix( weh2, ${weh2Glsl(0x807060)}, kozuXalTanek( kFas ) );
  kWeh2 = mix( kWeh2, ${weh2Glsl(0x988878)}, kozuXalTanek( kFasSost2 ) );
  kWeh2 = mix( kWeh2, ${weh2Glsl(0xa89888)}, kozuXalTanek( kFasM2m2 ) );
  float kSiraqQan = ( kozuWere( qan * ${0o1 / 0o5} + ${0o37}.0 ) - ${0o5 / 0o10} ) * ${0o10}.0;
  float kSiraqH6kuni = abs( fract( k1asaXal * ${0o1 / 0o2} ) - ${0o1 / 0o2} ) * ${0o2}.0;
  float kSiraq = ${0o3 / 0o20} - length( vec2( max( -kSiraqQan, ${0o0}.0 ), kSiraqH6kuni ) );
  return mix( kWeh2, ${weh2Glsl(0xb8a898)}, kozuXalTanek( min( kSiraq, kFasM2m2 - ${0o1 / 0o4} ) ) );
}
`;
