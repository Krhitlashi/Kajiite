// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɔ ſᶘᴜʞ 📃 ⧽≻

// ⟨ j͑ʃɜ ſᶘɹ 📃 ⟩
export const kozuHunastafUnihaqoxa = { hunastaf: { value: 0o0 } };

export const KOZUS212GLSL = `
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
float kozuPtowok( vec2 qan ) {
  vec2 c2ta = floor( qan );
  vec2 raqaKek = fract( qan );
  float hatVem2 = ${0o0}.0;
  for ( int cel2nuKekL6da = -1; cel2nuKekL6da <= 1; cel2nuKekL6da++ ) {
    for ( int cel2nuKekSefini = -1; cel2nuKekSefini <= 1; cel2nuKekSefini++ ) {
      vec2 kanto = vec2( float( cel2nuKekSefini ), float( cel2nuKekL6da ) );
      vec2 ruva = c2ta + kanto;
      vec2 sakxoN2k = vec2( kozuSakxo( ruva ), kozuSakxo( ruva + vec2( ${0o13}.0, ${0o37}.0 ) ) );
      vec2 sost2 = kanto + ${0o1 / 0o4} + sakxoN2k * ${0o1 / 0o2};
      vec2 phaka = raqaKek - sost2;
      float ka5ik = ${0o5 / 0o10} + kozuSakxo( ruva + vec2( ${0o25}.0, ${0o17}.0 ) ) * ${0o1 / 0o4};
      float kVem2 = max( ${0o0}.0, ${0o1}.0 - dot( phaka, phaka ) / ( ka5ik * ka5ik ) );
      hatVem2 += kVem2 * kVem2;
    }
  }
  return clamp( hatVem2, ${0o0}.0, ${0o1}.0 );
}
float kozuPukaz( float vem2, float plosteq ) {
  #if __VERSION__ >= 300
    float tasa = max( fwidth( vem2 ) * ${0o3 / 0o2}, ${0o1 / 0o40} );
  #else
    float tasa = ${0o1 / 0o20};
  #endif
  return smoothstep( plosteq - tasa, plosteq + tasa, vem2 );
}
// ⟨ j͑ʃɹ ſᶘɹ 📃 ⟩
float kozuS212( vec3 raqa, vec3 kox2q, float h6kuni ) {
  float kSost2H6kuni = ${0o1}.0 - smoothstep( ${0o140}.0, ${0o440}.0, h6kuni );
  vec2 kQanRaqa = raqa.xz;
  float kHaga = ${0o1}.0 - clamp( kox2q.y, ${0o0}.0, ${0o1}.0 );

  float kHagaMaha = kozuWere( kQanRaqa * ${0o1 / 0o100} ) - ${0o1 / 0o2};
  float kHagaSost2 = kozuWere( kQanRaqa * ${0o1 / 0o30} + vec2( kHagaMaha, -kHagaMaha ) ) - ${0o1 / 0o2};
  float kHagaW2d2 = ${0o1}.0 - smoothstep( ${0o1 / 0o10}, ${0o3 / 0o10}, kHaga );
  float kL6daHaga = raqa.y + ( kHagaMaha * ${0o3 / 0o2} + kHagaSost2 * ${0o3 / 0o4} ) * kHagaW2d2;

  float kC2w2qSaxe = kL6daHaga >= ${0o0}.0 ? ${0o1}.0 : ${-0o1}.0;
  float kH6kuniHaga = kC2w2qSaxe * log( ${0o1}.0 + abs( kL6daHaga ) * ${0o1 / 0o4} ) * ${0o3 / 0o2};
  float kL6daFkabe = ${0o1 / 0o2} + ${0o1 / 0o2} * cos( kH6kuniHaga * ${Math.PI * 0o2} );

  vec2 kQanPtowok = kQanRaqa * ${0o1 / 0o12}
    + vec2( kHagaMaha * ${0o2}.0 + kHagaSost2 * ${0o1 / 0o2}, kHagaSost2 * ${0o2}.0 + kHagaMaha * ${0o1 / 0o2} )
    + kox2q.xz * ( kL6daHaga * ${0o1 / 0o4} );
  float kPtowokHat = kozuPtowok( kQanPtowok );
  float kWere = mix( kL6daFkabe, kPtowokHat * ${0o5 / 0o10} + kL6daFkabe * ${0o3 / 0o10}, ${0o1 / 0o4} + ${0o3 / 0o4} * kSost2H6kuni );

  float kS212Saxe = kozuPukaz( kWere, ${0o1 / 0o4} );
  float kS212K2fe = kozuPukaz( kWere, ${0o1 / 0o2} );
  float kS212Tlakak = kozuPukaz( kWere, ${0o3 / 0o4} );
  float kL6daS212 = ${0o3}.0 - kS212Saxe - kS212K2fe - kS212Tlakak;

  float kPsazQan = kozuPtowok( vec2( kQanRaqa.x * ${0o1 / 0o12} + kHagaSost2, raqa.y * ${0o1 / 0o4} ) );
  float kPsazFkabe = ${0o1 / 0o2} + ${0o1 / 0o2} * cos( raqa.y * ${Math.PI} );
  float kPsazWere = kPsazQan * ${0o1 / 0o2} + kPsazFkabe * ${0o1 / 0o2};
  float kPsazS212 = ${0o3}.0 - kozuPukaz( kPsazWere, ${0o1 / 0o4} )
    - kozuPukaz( kPsazWere, ${0o1 / 0o2} )
    - kozuPukaz( kPsazWere, ${0o3 / 0o4} );

  float kPsazW2d2 = ${0o1}.0 - kozuPukaz( raqa.y, ${-0o1 / 0o2} );
  return mix( kL6daS212, kPsazS212, kPsazW2d2 );
}
`;
