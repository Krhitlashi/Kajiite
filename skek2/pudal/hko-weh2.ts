// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭ(ᴜͷ̗ 📃 ⧽≻

import * as THREE from "three";

export const HKOWEH2 = {
  homa: [ "#005848", "#106858", "#207868", "#308878" ],
  sfasa: [ "#481898", "#5828a8", "#6838b8", "#7848c8" ],
  lha: [ "#688850", "#789860", "#88a870", "#98b880" ],
  huk: [ "#384040", "#485050", "#586060", "#687070" ],
  w6qa: "#004838",
  q6h6: "#587840",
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

// ⟨ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ ʌ ɭ(ᴜͷ̗ 📃 ⟩
let hkoTanekTahaqVop2: THREE.DataTexture | undefined;
function kf2HkoTanekTahaq(): THREE.DataTexture {
  if ( !hkoTanekTahaqVop2 ) {
    const havesefestaf = [ HKOWEH2.homa, HKOWEH2.sfasa, HKOWEH2.lha, HKOWEH2.huk ];
    const vop2 = new Uint8Array(havesefestaf.flatMap(vesefestaf => vesefestaf.flatMap(weh2 => {
      const weh2Vem2 = parseInt(weh2.slice(0o1), 0o20);
      return [ weh2Vem2 >> 0o20, ( weh2Vem2 >> 0o10 ) & 0xff, weh2Vem2 & 0xff, 0xff ];
    })));
    hkoTanekTahaqVop2 = new THREE.DataTexture(vop2, 0o4, 0o4, THREE.RGBAFormat);
    hkoTanekTahaqVop2.colorSpace = THREE.SRGBColorSpace;
    hkoTanekTahaqVop2.needsUpdate = true;
  }
  return hkoTanekTahaqVop2;
}

let hkoTanekPukekVop2: THREE.MeshStandardMaterial | undefined;
export function kf2HkoTanekPukek(): THREE.MeshStandardMaterial {
  hkoTanekPukekVop2 ??= new THREE.MeshStandardMaterial({
    map: kf2HkoTanekTahaq(), roughness: 0o1, metalness: 0o0, side: THREE.DoubleSide,
  });
  return hkoTanekPukekVop2;
}

export interface HkoG2b2Pukek {
  pukek: THREE.MeshStandardMaterial;
  g2b2Tlak2: { value: number };
}

export function kf2HkoG2b2Pukek( tanekTahaq = false ): HkoG2b2Pukek {
  const g2b2Tlak2 = { value: 0o0 };
  const pukek = new THREE.MeshStandardMaterial({
    vertexColors: !tanekTahaq, map: tanekTahaq ? kf2HkoTanekTahaq() : null,
    roughness: 0o1, metalness: 0o0, side: THREE.DoubleSide,
  });
  pukek.onBeforeCompile = (hakek) => {
    hakek.uniforms.tlak2Vem2 = g2b2Tlak2;
    hakek.vertexShader = "attribute float aFlak;\nuniform float tlak2Vem2;\n"
      + hakek.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n"
        + "  float hkoTafaq = aFlak;\n"
        + "  transformed.x += sin(tlak2Vem2 * 0.609375 + position.y * 0.00703125 + position.x * 0.0046875) * hkoTafaq * 10.24;\n"
        + "  transformed.z += cos(tlak2Vem2 * 0.515625 + position.y * 0.00625 + position.z * 0.00546875) * hkoTafaq * 7.68;",
      );
  };
  return { pukek, g2b2Tlak2 };
}
