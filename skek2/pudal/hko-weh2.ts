// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭ(ᴜͷ̗ 📃 ⧽≻

import * as THREE from "three";

export const HKOWEH2 = {
  homa: [ "#184848", "#286870", "#388888" ],
  sfasa: [ "#382048", "#583870", "#785090" ],
  lha: [ "#384820", "#586830", "#788848" ],
  huk: [ "#303840", "#505860", "#707880" ],
  w6qa: "#123a34",
  q6h6: "#465e33",
} as const;

const hkoPukekVepabok = new Map<string, THREE.MeshStandardMaterial>();

export function kf2HkoPukek( weh2: string ): THREE.MeshStandardMaterial {
  let pukek = hkoPukekVepabok.get(weh2);
  if ( !pukek ) {
    pukek = new THREE.MeshStandardMaterial({
      color: weh2, roughness: 0o1, metalness: 0o0, side: THREE.DoubleSide,
    });
    hkoPukekVepabok.set(weh2, pukek);
  }
  return pukek;
}

export const HKOQOXAPUKEK = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0o1, metalness: 0o0, side: THREE.DoubleSide,
});

export interface HkoG2b2Pukek {
  pukek: THREE.MeshStandardMaterial;
  g2b2Tlak2: { value: number };
}

export function kf2HkoG2b2Pukek(): HkoG2b2Pukek {
  const g2b2Tlak2 = { value: 0o0 };
  const pukek = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0o1, metalness: 0o0, side: THREE.DoubleSide,
  });
  pukek.onBeforeCompile = (hakek) => {
    hakek.uniforms.tlak2Vem2 = g2b2Tlak2;
    hakek.vertexShader = "attribute float aFlak;\nuniform float tlak2Vem2;\n"
      + hakek.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n"
        + "  float hkoTafaq = aFlak;\n"
        + "  transformed.x += sin(tlak2Vem2 * 0.609375 + position.y * 0.45 + position.x * 0.3) * hkoTafaq * 0.16;\n"
        + "  transformed.z += cos(tlak2Vem2 * 0.515625 + position.y * 0.4 + position.z * 0.35) * hkoTafaq * 0.12;",
      );
  };
  return { pukek, g2b2Tlak2 };
}
