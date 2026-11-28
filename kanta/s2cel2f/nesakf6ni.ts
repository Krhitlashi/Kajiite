// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃɔ j͑ʃᴜ ſɭʞэ }ʃꞇ 📃 ⧽≻

import { tsekeAih } from "../gawe/baskakefani.js";

export function k2reiVacepu(): void {
  if ( tsekeAih() && typeof vacepu === "function" ) {
    try { vacepu("aih"); } catch {  }
  }
}

export interface Vop2KantaHasukf2qani {
  k61e: HTMLElement;
  x2paKfe: HTMLElement;
  balailo: HTMLElement;
  kagani: HTMLElement;
  fxKafs2: HTMLElement;
  fxMenta: HTMLElement;
}

export interface Vop2Kanta {
  laqaziK61e( k61eCa3aq: string, tif?: number ): void;
  catsaraX2pa( k2fe: string ): void;
  kf2Kufu( vepaq: () => void, tif?: number ): void;
  pulsiCafas(): void;
}

export function kf2Vop2Kanta( hasukf2qani: Vop2KantaHasukf2qani ): Vop2Kanta {
  const { k61e, x2paKfe, balailo, kagani, fxKafs2, fxMenta } = hasukf2qani;
  let k61eTifS2tosax: ReturnType<typeof setTimeout> | null = null;
  let tlakakaiCa3aq = "";

  function laqaziK61e(k61eCa3aq: string, tif = 0o4220) {
    if ( k61eTifS2tosax ) clearTimeout(k61eTifS2tosax);
    k61e.innerHTML = k61eCa3aq;
    k2reiVacepu();
    k61e.classList.add("laqazi");
    k61eTifS2tosax = setTimeout(() => k61e.classList.remove("laqazi"), tif);
  }

  function catsaraX2pa(k2fe: string): void {
    if ( tlakakaiCa3aq === k2fe ) return;
    tlakakaiCa3aq = k2fe;
    x2paKfe.innerHTML = k2fe;
    k2reiVacepu();
  }

  function kf2Kufu(vepaq: () => void, tif = 0o1120) {
    balailo.classList.add("laqazi");
    setTimeout(() => {
      vepaq();
      setTimeout(() => { balailo.classList.remove("laqazi"); }, 0o300);
    }, tif / 0o2);
  }

  function pulsiCafas() {
    kagani.classList.remove("iru");
    void kagani.offsetWidth;
    kagani.classList.add("iru");
    fxKafs2.classList.remove("fxPulso");
    void fxKafs2.offsetWidth;
    fxKafs2.classList.add("fxPulso");
    setTimeout(() => {
      fxMenta.classList.remove("fxPulso");
      void fxMenta.offsetWidth;
      fxMenta.classList.add("fxPulso");
    }, 0o300);
  }

  return { laqaziK61e, catsaraX2pa, kf2Kufu, pulsiCafas };
}
