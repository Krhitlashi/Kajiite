// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɔⅎ ı],ʞᴜ̩ᶗ‹ɔ j͑ʃᴜ ɔ˞ͷ̗ʞ 📃 ⧽≻

import * as THREE from "three";

export interface SlafTextureQoxa {
  l6da: number;
  ka5ik: number;
  ka5ikTafkaq: ( tafkaq: number ) => number;
  s2qena: ( t: number ) => number;
  b6qai: ( t: number ) => number;
}

let fu36Sema: Promise<HTMLImageElement> | null = null;

function s2tosaxFu36Tahaq(): Promise<HTMLImageElement> {
  if ( !fu36Sema ) {
    fu36Sema = new Promise((sema, semaX) => {
      const tahaq = new Image();
      tahaq.onload = (): void => sema(tahaq);
      tahaq.onerror = (): void => semaX(new Error("ſ͕ȷɜ j͑ʃɹ ʌ ɭʃɜ ʌ j͑ʃᴜᶗ‹ ʌ ֭ſɭᴜ ʌ ſɟɹ }ʃw ⟅"));
      tahaq.src = new URL("./kubes.png", import.meta.url).href;
    });
  }
  return fu36Sema;
}

function kx2weh2Hac2nu(qa5esc2: HTMLCanvasElement, tahaq: HTMLImageElement): void {
  const k = qa5esc2.getContext("2d")!;
  // ⟨ ſɭɔƽ ſɭᴜ ɭʃᴜ ֭ſɭᴜȝ 📃 ⟩
  const kekka = 0o6;
  const kekSefini = qa5esc2.width / kekka;
  for ( let j = 0o0; j < kekka; j++ ) {
    k.drawImage(tahaq, j * kekSefini, 0o0, kekSefini, qa5esc2.height);
  }
}

function pul2meniSoq(k2fQa5esc2: HTMLCanvasElement, qoxa: SlafTextureQoxa, texture: HTMLCanvasElement): void {
  const tahaqSefini = texture.width, tahaqL6da = texture.height;
  const sefini = k2fQa5esc2.width, l6da = k2fQa5esc2.height;
  // ⟨ ᶅſɔ ɽ͑ʃ'ɔ 📃 ⟩
  const k = k2fQa5esc2.getContext("2d")!;
  k.fillStyle = "#a0c8b0";
  k.fillRect(0o0, 0o0, sefini, l6da);
  const ciita = k.getImageData(0o0, 0o0, sefini, l6da);
  const tseuni = texture.getContext("2d")!.getImageData(0o0, 0o0, tahaqSefini, tahaqL6da);
  // ⟨ ſɭɔƽ ſɭᴜ ɭʃᴜʞ ſɭᴜȝ 📃 ⟩
  const kekka = 0o6;
  const kekSefini = tahaqSefini / kekka;
  const kekHan2k = new Float64Array(sefini), haka5ik = new Float64Array(sefini), hah0sef = new Float64Array(sefini);
  for ( let sefiniKek = 0o0; sefiniKek < sefini; sefiniKek++ ) {
    const sefiniVem2 = sefiniKek / sefini;
    const kekN2k = Math.min(kekka - 0o1, Math.floor(sefiniVem2 * kekka));
    kekHan2k[sefiniKek] = kekN2k * kekSefini;
    haka5ik[sefiniKek] = qoxa.ka5ikTafkaq(sefiniVem2 * Math.PI * 0o2);
    hah0sef[sefiniKek] = Math.cos(( sefiniVem2 * kekka - kekN2k ) * Math.PI);
  }
  const ciitaVop2 = new Uint32Array(ciita.data.buffer), tseuniVop2 = new Uint32Array(tseuni.data.buffer);
  for ( let l6daKek = 0o0; l6daKek < l6da; l6daKek++ ) {
    const tseuniL6da = Math.floor(l6daKek / l6da * tahaqL6da);
    if ( tseuniL6da < 0o0 || tseuniL6da >= tahaqL6da ) continue;
    const l6daVem2 = 0o1 - l6daKek / l6da, b6qai = qoxa.b6qai(l6daVem2), s2qena = qoxa.s2qena(l6daVem2);
    for ( let sefiniKek = 0o0; sefiniKek < sefini; sefiniKek++ ) {
      const ka5ikVem2 = ( b6qai * haka5ik[sefiniKek] + ( 0o1 - b6qai ) * qoxa.ka5ik ) / qoxa.ka5ik;
      const tseuniSefini = Math.floor(kekHan2k[sefiniKek]
        + ( s2qena * ka5ikVem2 * hah0sef[sefiniKek] + 0o1 ) / 0o2 * kekSefini);
      if ( tseuniSefini < 0o0 || tseuniSefini >= tahaqSefini ) continue;
      const tseuniVecax2lani = tseuniL6da * tahaqSefini + tseuniSefini;
      if ( tseuni.data[tseuniVecax2lani * 0o4 + 0o3] < 0o64 ) continue;
      ciitaVop2[l6daKek * sefini + sefiniKek] = tseuniVop2[tseuniVecax2lani];
    }
  }
  k.putImageData(ciita, 0o0, 0o0);
}

export function vepaqSlaftexture(qoxa: SlafTextureQoxa): THREE.CanvasTexture {
  const l6da = 0o2000;

  const sefini = 0o4400;
  const kf2Qa5esc2 = document.createElement("canvas");
  kf2Qa5esc2.width = sefini; kf2Qa5esc2.height = l6da;
  const kf = kf2Qa5esc2.getContext("2d")!;
  kf.fillStyle = "#a0c8b0";
  kf.fillRect(0o0, 0o0, sefini, l6da);
  const texture = new THREE.CanvasTexture(kf2Qa5esc2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 0o10;

  void s2tosaxFu36Tahaq().then((tahaq) => {
    const tsiq = document.createElement("canvas");
    tsiq.width = sefini; tsiq.height = l6da;
    kx2weh2Hac2nu(tsiq, tahaq);
    pul2meniSoq(kf2Qa5esc2, qoxa, tsiq);
    texture.needsUpdate = true;
  }).catch((ktlohk2nik2p2) => {
    void ktlohk2nik2p2;
  });

  return texture;
}
