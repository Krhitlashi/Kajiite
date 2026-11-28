// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɜ ſ̀ȷᴜ ſɭᴜƽ 📃 ⧽≻

import * as THREE from "three";

export interface SotlakakKu1o {
  tapu: number;
  cepuTeru: number;
  cepuPsaz: number;
  nar2sa: number;
  havem2: number;
  las: number;
  s2karanu: number;
}

export const SO3AKAKTAJ2: SotlakakKu1o = {
  tapu: 0o3/0o4,
  cepuTeru: 0o2,
  cepuPsaz: 0o5/0o10,
  nar2sa: -0o2,
  havem2: 0o377/0o20,
  las: 0o3/0o31,
  s2karanu: 0o1,
};

export interface Hufwuk2Tsije {
  weh2: number;
  tlohe: number;
  h6kuni: number;
  so3akak: number;
}

export const HUFWUK2TSIJE: Hufwuk2Tsije = {
  weh2: 0xf89838,
  tlohe: 0o7,
  h6kuni: 0o40,
  so3akak: 0o2,
};

export interface SotlakakEsxaq {
  tapu: string;
  cepuTeru: string;
  cepuPsaz: string;
  nar2sa: string;
  vem2: string;
  las: string;
  s2karanu: string;
}

export function so3akakGLSL( v: SotlakakEsxaq ): string {
  return `
float so3akakKek( const in vec3 ceqXekuxa, const in vec3 lupaXekuxa, const in float h6kuniPal6, const in float vek2fK2fe ) {
	vec3 lVector = lupaXekuxa - ceqXekuxa;
	vec3 kameraC2w2q = transpose( mat3( viewMatrix ) ) * lVector;
	float tapu = length( kameraC2w2q.xz );
	float l6da = -kameraC2w2q.y;
	float qan2kYH6kuni = l6da > 0.0 ? l6da * ${v.cepuTeru} : l6da * ${v.cepuPsaz};
	float kkaxteH6kuni = length( vec2( tapu * ${v.tapu}, qan2kYH6kuni ) );
	float h6kuniVem2 = 1.0 / max( pow( kkaxteH6kuni, vek2fK2fe ), 0.01 );
	if ( h6kuniPal6 > 0.0 ) {
		float tasa = saturate( kkaxteH6kuni / h6kuniPal6 );
		float cah6k6 = pow2( saturate( 1.0 - pow4( tasa ) ) );
		float vek2fK2fe = exp( ${v.nar2sa} * tasa * tasa );
		h6kuniVem2 *= cah6k6 * mix( 1.0, vek2fK2fe, tasa * tasa );
	}
// ⟪ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ ʌ ſᶘꞇ ɭl̀ɔ ʌ ⺓ ʌ ſɭɹ ſȷɔ ⟅ 📃 ⟫
	float srgb = pow( clamp( h6kuniVem2, 0.0, 1.0 ), 1.0 / 2.2 );
	float vem2 = srgb * ${v.vem2};
	float s2karanu = ( floor( vem2 ) + smoothstep( 0.0, ${v.las}, fract( vem2 ) ) ) / ${v.vem2};
	return pow( mix( srgb, s2karanu, ${v.s2karanu} ), 2.2 );
}
`;
}

export function glslK2fe( k2fe: number ): string {
  const kef = k2fe.toString();
  return kef.includes( "." ) || kef.includes( "e" ) ? kef : kef + ".0";
}

function kf2SotlakakGLSL( glslSak: string, s2bana = "" ): void {
  if ( THREE.ShaderChunk.lights_pars_begin.includes( "so3akakKek" ) ) return;
  THREE.ShaderChunk.lights_pars_begin = THREE.ShaderChunk.lights_pars_begin
    .replace( "float getSpotAttenuation", s2bana + glslSak + "\nfloat getSpotAttenuation" )
    .replace(
      "light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );",
      "light.color *= so3akakKek( geometryPosition, pointLight.position, pointLight.distance, pointLight.decay );"
    );
}

export function ku1oSotlakak( ku1o: SotlakakKu1o = SO3AKAKTAJ2 ): void {
  const glslKanta = so3akakGLSL({
    tapu: glslK2fe( ku1o.tapu ),
    cepuTeru: glslK2fe( ku1o.cepuTeru ),
    cepuPsaz: glslK2fe( ku1o.cepuPsaz ),
    nar2sa: glslK2fe( ku1o.nar2sa ),
    vem2: glslK2fe( ku1o.havem2 ),
    las: glslK2fe( ku1o.las ),
    s2karanu: glslK2fe( ku1o.s2karanu ),
  });
  kf2SotlakakGLSL( glslKanta );
}

export interface SotlakakC2c2k {
  tapu: THREE.IUniform< number >;
  cepuTeru: THREE.IUniform< number >;
  cepuPsaz: THREE.IUniform< number >;
  nar2sa: THREE.IUniform< number >;
  vem2: THREE.IUniform< number >;
  las: THREE.IUniform< number >;
  s2karanu: THREE.IUniform< number >;
}

export const SO3AKAKC2CAK: SotlakakEsxaq = {
  tapu: "uLampaHor",
  cepuTeru: "uLampaVkma",
  cepuPsaz: "uLampaVsub",
  nar2sa: "uLampaVost",
  vem2: "uLampaBand",
  las: "uLampaTrans",
  s2karanu: "uLampaKvant",
};

export function qumuSotlakakC2c2k(
  ku1o: SotlakakKu1o = SO3AKAKTAJ2 ): SotlakakC2c2k {
  return {
    tapu: { value: ku1o.tapu },
    cepuTeru: { value: ku1o.cepuTeru },
    cepuPsaz: { value: ku1o.cepuPsaz },
    nar2sa: { value: ku1o.nar2sa },
    vem2: { value: ku1o.havem2 },
    las: { value: ku1o.las },
    s2karanu: { value: ku1o.s2karanu },
  };
}

export function ku1oPufosakanSotlakak(): void {
  const s2bana = Object.values( SO3AKAKC2CAK )
    .map( ( kef2 ) => `uniform float ${kef2};` ).join( "\n" );
  kf2SotlakakGLSL( so3akakGLSL( SO3AKAKC2CAK ), s2bana + "\n" );
}

export function kf2SotlakakC2c2kPukek( pukek: THREE.MeshStandardMaterial,
  c2c2k: SotlakakC2c2k ): THREE.MeshStandardMaterial {
  const haca1araKf2 = pukek.onBeforeCompile;
  pukek.onBeforeCompile = ( glslKanta, k2fcakuk ) => {
    haca1araKf2.call( pukek, glslKanta, k2fcakuk );
    glslKanta.uniforms[ SO3AKAKC2CAK.tapu ] = c2c2k.tapu;
    glslKanta.uniforms[ SO3AKAKC2CAK.cepuTeru ] = c2c2k.cepuTeru;
    glslKanta.uniforms[ SO3AKAKC2CAK.cepuPsaz ] = c2c2k.cepuPsaz;
    glslKanta.uniforms[ SO3AKAKC2CAK.nar2sa ] = c2c2k.nar2sa;
    glslKanta.uniforms[ SO3AKAKC2CAK.vem2 ] = c2c2k.vem2;
    glslKanta.uniforms[ SO3AKAKC2CAK.las ] = c2c2k.las;
    glslKanta.uniforms[ SO3AKAKC2CAK.s2karanu ] = c2c2k.s2karanu;
  };
  pukek.customProgramCacheKey = () => "lampaFaloVigla";
  return pukek;
}

export function so3akakSrgbJS( tapu: number, l6da: number,
  h6kuni: number, so3akak: number, ku1o: SotlakakKu1o ): number {
  const qan2kY = -l6da;
  const qan2kYH6kuni = qan2kY > 0o0 ? qan2kY * ku1o.cepuTeru : qan2kY * ku1o.cepuPsaz;
  const kkaxteH6kuni = Math.hypot( tapu * ku1o.tapu, qan2kYH6kuni );
  let h6kuniVem2 = 0o1 / Math.max( Math.pow( kkaxteH6kuni, so3akak ), 0o1/0o144 );
  if ( h6kuni > 0o0 ) {
    const tasa = Math.max( 0o0, Math.min( 0o1, kkaxteH6kuni / h6kuni ) );
    const cah6k6 = Math.pow( Math.max( 0o0, Math.min( 0o1, 0o1 - Math.pow( tasa, 0o4 ) ) ), 0o2 );
    const vek2fK2fe = Math.exp( ku1o.nar2sa * tasa * tasa );
    h6kuniVem2 *= cah6k6 * ( 0o1 + ( vek2fK2fe - 0o1 ) * tasa * tasa );
  }
  const srgb = Math.pow( Math.max( 0o0, Math.min( 0o1, h6kuniVem2 ) ), 0o5/0o11 );
  const vem2 = srgb * ku1o.havem2;
  const vem2Ceq = vem2 - Math.floor( vem2 );
  const tasa2 = Math.max( 0o0, Math.min( 0o1, vem2Ceq / ku1o.las ) );
  const xaha = tasa2 * tasa2 * ( 0o3 - 0o2 * tasa2 );
  const s2karanu = ( Math.floor( vem2 ) + xaha ) / ku1o.havem2;
  return srgb + ( s2karanu - srgb ) * ku1o.s2karanu;
}

// Compatibility exports for out-of-scope rendering consumers.
export { qumuSotlakakC2c2k as "kf2SotlakakUnihaqoxan",
  kf2SotlakakC2c2kPukek as "c2kSotlakakUnihaqoxan",
  SO3AKAKC2CAK as "SO3AKAKKSAKAJ" };
export type SotlakakUnihaqoxa = SotlakakC2c2k;
