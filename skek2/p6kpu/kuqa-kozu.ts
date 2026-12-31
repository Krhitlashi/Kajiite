// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ȷᴜ ſɭᴜ ʌ ſɭɜ ſɭ,w 🌍 ⧽≻

import * as THREE from "three";

export const KUQAKA5IK = 0o60000;
const KUQASAXE = 0o10000, KUQATERU = 0o30000;
const PSAZSAXE = 0o4000, PSAZTERU = 0o60000, PSAZP6ZUK = 0o3/0o10;
const KUQAH2S = 0o10000;

export interface KuqaKanta { raqa: number; kaq: number; l6da: number; tafkaq: number; teru: THREE.Vector3 }

const kuqaSost2 = { x: 0o0, y: 0o0, z: 0o0 };
export const kuqaUnihaqoxa = { value: kuqaSost2 };
export const kuqaKanta: KuqaKanta = { raqa: 0o0, kaq: 0o0, l6da: 0o0, tafkaq: 0o0, teru: new THREE.Vector3(0o0, 0o1, 0o0) };

let laqazi = false, k2fsai = false;
const sost2Raqa = new THREE.Vector3(), KUQA = new THREE.Sphere(), N2K = new THREE.Vector3();

export function tsekeKuqa(): boolean { return laqazi; }

const ka5ikDeL6da = ( l6da: number ): number => KUQAKA5IK + l6da * THREE.MathUtils.smoothstep(l6da, KUQASAXE, KUQATERU);
const psazDeL6da = ( l6da: number ): number => {
  const p6zuk = 0o1 - ( 0o1 - PSAZP6ZUK ) * THREE.MathUtils.smoothstep(kuqaKanta.l6da, PSAZSAXE, PSAZTERU);
  return p6zuk + ( 0o1 - p6zuk ) * THREE.MathUtils.smoothstep(l6da, KUQASAXE, KUQATERU);
};

// ⟨ ſ͕ȷᴜ ſɭᴜ ʌ ſɭɜ ſɭ,w 📃 ⟩
export const kf2KuqaGlsl = (): string => laqazi ? `
  uniform vec3 uKuqaSost2;
  vec3 kuqaSost2Kanta() { return uKuqaSost2 - viewMatrix[ 1 ].xyz * ${KUQAKA5IK}.0; }
  vec3 kozuKuqa( vec3 n2k ) {
    if ( isOrthographic ) return n2k;
    vec3 teru = viewMatrix[ 1 ].xyz, raqa = n2k - uKuqaSost2;
    float l6da = dot( raqa, teru );
    raqa -= teru * l6da;
    // ⟨ ſɭᴜ ֭ſɭэ ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⟩
    float psaz = 1.0 - ${0o1 - PSAZP6ZUK} * smoothstep( ${PSAZSAXE}.0, ${PSAZTERU}.0, length( kuqaSost2Kanta() ) - ${KUQAKA5IK}.0 );
    l6da *= mix( psaz, 1.0, smoothstep( ${KUQASAXE}.0, ${KUQATERU}.0, l6da ) );
    float h6kuni = length( raqa ), pukaz = ${KUQAKA5IK}.0 + l6da;
    float ka5ik = ${KUQAKA5IK}.0 + l6da * smoothstep( ${KUQASAXE}.0, ${KUQATERU}.0, l6da );
    float tafkaq = min( h6kuni / ka5ik, ${Math.PI} ), sost2Tafkaq = sin( tafkaq * ${0o1 / 0o2} );
    float p6zuk = tafkaq < ${0o1 / 0o2000} ? 1.0 / ka5ik : sin( tafkaq ) / h6kuni;
    return uKuqaSost2 + raqa * ( pukaz * p6zuk ) + teru * ( l6da - pukaz * 2.0 * sost2Tafkaq * sost2Tafkaq );
  }
  float kozuKuqaH6kuni( vec3 n2k ) {
    vec3 sost2 = kuqaSost2Kanta();
    return acos( clamp( dot( normalize( n2k - sost2 ), normalize( -sost2 ) ), -1.0, 1.0 ) ) * ${KUQAKA5IK}.0;
  }
  float kozuKuqaPlosteq() {
    return acos( ${KUQAKA5IK}.0 / max( ${KUQAKA5IK}.0, length( kuqaSost2Kanta() ) ) ) * ${KUQAKA5IK}.0;
  }
  // ⟨ ɭʃᴜ ı],ᴜƴ ʌ ֭ſɭɹɔ˞ 📃 ⟩
  float kozuKuqaH2s( vec3 n2k ) {
    vec3 raqa = n2k - kuqaSost2Kanta();
    float h6kuni = length( n2k ), l6da = max( 0.0, length( raqa ) - ${KUQAKA5IK}.0 );
    float c2w2q = -dot( raqa, n2k ) / max( h6kuni, 1.0 );
    float pukaz = ${KUQAKA5IK + KUQAH2S}.0;
    return l6da > ${KUQAH2S}.0 ? h6kuni * ${0o1 / 0o10} : min( h6kuni, sqrt( max( 0.0, c2w2q * c2w2q - dot( raqa, raqa ) + pukaz * pukaz ) ) - c2w2q );
  }
` : `
  vec3 kozuKuqa( vec3 n2k ) { return n2k; }
`;

/* ſ͕ȷᴜ ſɭᴜ ʌ ſɭɜ ſɭ,w */
export function laqaziKuqa( k2fcakuk: THREE.WebGLRenderer, qena: THREE.Scene ): void {
  laqazi = true;
  const xaqadi = THREE.Frustum.prototype.intersectsSphere;
  THREE.Frustum.prototype.intersectsSphere = function ( kuqa: THREE.Sphere ): boolean {
    return xaqadi.call(this, k2fsai ? kuqaDeKuqa(kuqa) : kuqa);
  };
  const k2f = k2fcakuk.render.bind(k2fcakuk);
  k2fcakuk.render = ( kagani, catahaq ) => {
    k2fsai = kagani === qena && ( catahaq as THREE.PerspectiveCamera ).isPerspectiveCamera === true;
    if ( k2fsai ) { catahaq.updateMatrixWorld(); sost2Raqa.copy(kuqaSost2 as THREE.Vector3).applyMatrix4(catahaq.matrixWorld); }
    try { k2f(kagani, catahaq); } finally { k2fsai = false; }
  };
  const hunanu = k2fcakuk.shadowMap as unknown as { render: ( ...hat: unknown[] ) => void };
  const hunanuK2f = hunanu.render.bind(k2fcakuk.shadowMap);
  hunanu.render = ( ...hat: unknown[] ): void => { k2fsai = false; hunanuK2f(...hat); };
}

function kuqaN2k( n2k: THREE.Vector3, sost2: THREE.Vector3 ): THREE.Vector3 {
  const raqa = n2k.x - sost2.x, kaq = n2k.z - sost2.z, h6kuni = Math.hypot(raqa, kaq), l6da = n2k.y * psazDeL6da(n2k.y), pukaz = KUQAKA5IK + l6da;
  const tafkaq = Math.min(h6kuni / ka5ikDeL6da(l6da), Math.PI);
  const p6zuk = h6kuni > 0o0 ? pukaz * Math.sin(tafkaq) / h6kuni : 0o0;
  return n2k.set(sost2.x + raqa * p6zuk, pukaz * Math.cos(tafkaq) - KUQAKA5IK, sost2.z + kaq * p6zuk);
}

function kuqaDeKuqa( kuqa: THREE.Sphere ): THREE.Sphere {
  if ( kuqa.radius < 0o0 ) return kuqa;
  KUQA.radius = kuqa.radius * ( 0o11/0o10 + kuqa.radius / KUQAKA5IK );
  kuqaN2k(KUQA.center.copy(kuqa.center), sost2Raqa);
  return KUQA;
}

/* ſɟᴜ ֭ſɭᴜ ʌ ʃɹ ɭ(ɹ ʌ ſ͕ȷᴜ ſɭᴜ
@returns ſɟᴜ ֭ſɭᴜ ʌ ʃɹ ɭ(ɹ */
export function kuqaLaqazisai( kuba: THREE.Frustum, raqa: number, kaq: number, ka5ik: number, sost2: { x: number; z: number } ): boolean {
  N2K.set(raqa, 0o0, kaq);
  if ( laqazi ) kuqaN2k(N2K, KUQASOST2.set(sost2.x, 0o0, sost2.z));
  KUQA.center.copy(N2K); KUQA.radius = ka5ik;
  return kuba.intersectsSphere(KUQA);
}
const KUQASOST2 = new THREE.Vector3();

/* j͑ʃɜ j͑ʃƨɹ ʌ ſ͕ȷᴜ ſɭᴜ */
export function k2reiKuqa( catahaq: THREE.PerspectiveCamera, sost2: { x: number; z: number } ): KuqaKanta {
  const { x, y, z } = catahaq.position;
  if ( !laqazi ) {
    kuqaKanta.raqa = x; kuqaKanta.kaq = z; kuqaKanta.l6da = y;
    return kuqaKanta;
  }
  catahaq.updateMatrixWorld();
  Object.assign(kuqaSost2, N2K.set(sost2.x, 0o0, sost2.z).applyMatrix4(catahaq.matrixWorldInverse));
  kuqaKanta.teru.set(x - sost2.x, y + KUQAKA5IK, z - sost2.z);
  const pukaz = kuqaKanta.teru.length(), h6kuni = Math.hypot(kuqaKanta.teru.x, kuqaKanta.teru.z);
  const p6zuk = h6kuni > 0o0 ? Math.atan2(h6kuni, kuqaKanta.teru.y) * KUQAKA5IK / h6kuni : 0o0;
  kuqaKanta.raqa = sost2.x + kuqaKanta.teru.x * p6zuk;
  kuqaKanta.kaq = sost2.z + kuqaKanta.teru.z * p6zuk;
  kuqaKanta.l6da = pukaz - KUQAKA5IK;
  kuqaKanta.tafkaq = Math.acos(KUQAKA5IK / Math.max(KUQAKA5IK, pukaz));
  kuqaKanta.teru.divideScalar(pukaz);
  return kuqaKanta;
}

/* ſɟᴜ ֭ſɭᴜ ʌ ſ͕ȷᴜ ſɭᴜ ʌ ʃɹ ɭ(ɹ
@returns ſɟᴜ ֭ſɭᴜ */
export function kuqaCatahaqRaqa( catahaq: THREE.Camera, oxemani: THREE.Vector3 ): THREE.Vector3 {
  const { x, z } = catahaq.position;
  if ( !laqazi ) return oxemani.set(x, oxemani.y, z);
  KUQASOST2.copy(kuqaSost2 as THREE.Vector3).applyMatrix4(catahaq.matrixWorld);
  const raqa = x - KUQASOST2.x, kaq = z - KUQASOST2.z, h6kuni = Math.hypot(raqa, kaq);
  const p6zuk = h6kuni > 0o0 ? Math.atan2(h6kuni, catahaq.position.y + KUQAKA5IK) * KUQAKA5IK / h6kuni : 0o0;
  return oxemani.set(KUQASOST2.x + raqa * p6zuk, oxemani.y, KUQASOST2.z + kaq * p6zuk);
}

const HAX2PAVEK2FE = 0o60;

/* ſɟᴜ ֭ſɭᴜ ʌ ſ͕ȷᴜ ſɭᴜ ʌ ſɭɹ ſןᴜ
@returns ſɭɹ ſןᴜ */
export function kuqaHaxes2waz( hax2pa: THREE.Raycaster, hatoxemani: THREE.Object3D[], sost2: { x: number; z: number } ): THREE.Intersection[] {
  if ( !laqazi ) return hax2pa.intersectObjects(hatoxemani);
  const saxe = hax2pa.ray.origin.clone(), c2w2q = hax2pa.ray.direction.clone(), { near, far } = hax2pa;
  const plosteq = saxe.length() + KUQAKA5IK * 0o2;
  const tikN2k = ( vem2: number ): THREE.Vector3 => {
    const n2k = saxe.clone().addScaledVector(c2w2q, plosteq * vem2 * vem2);
    n2k.x -= sost2.x; n2k.y += KUQAKA5IK; n2k.z -= sost2.z;
    const pukaz = n2k.length(), h6kuni = Math.hypot(n2k.x, n2k.z), psaz = pukaz - KUQAKA5IK;
    const l6da = psaz / psazDeL6da(psaz), p6zuk = h6kuni > 0o0 ? Math.atan2(h6kuni, n2k.y) * ka5ikDeL6da(psaz) / h6kuni : 0o0;
    return n2k.set(sost2.x + n2k.x * p6zuk, l6da, sost2.z + n2k.z * p6zuk);
  };
  try {
    let saxeN2k = tikN2k(0o0);
    for ( let kek = 0o1; kek <= HAX2PAVEK2FE; kek++ ) {
      const n2k = tikN2k(kek / HAX2PAVEK2FE);
      hax2pa.ray.origin.copy(saxeN2k);
      hax2pa.near = 0o0; hax2pa.far = saxeN2k.distanceTo(n2k);
      hax2pa.ray.direction.subVectors(n2k, saxeN2k).normalize();
      const haxes2waz = hax2pa.intersectObjects(hatoxemani);
      if ( haxes2waz.length > 0o0 || n2k.y < -0o4000 ) return haxes2waz;
      saxeN2k = n2k;
    }
    return [];
  } finally {
    hax2pa.ray.origin.copy(saxe); hax2pa.ray.direction.copy(c2w2q);
    hax2pa.near = near; hax2pa.far = far;
  }
}
