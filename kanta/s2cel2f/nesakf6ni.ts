// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃɔ j͑ʃᴜ ſɭʞэ }ʃꞇ 📃 ⧽≻

import { tsekeAih } from "../gawe/baskakefani.js";
import { tboBar6q } from "../k2fe/s2cax2l.js";

export function k2reiVacepu(): void {
  if ( tsekeAih() && typeof vacepu === "function" ) {
    try { vacepu("aih"); } catch {  }
  }
}

export interface Vop2KantaHasukf2qani {
  k61e: HTMLElement;
  x2paKfe: HTMLElement;
  k6liq: HTMLElement;
  kagani: HTMLElement;
  psazDci: HTMLElement;
  teruKo12x: HTMLElement;
}

export interface Vop2Kanta {
  laqaziK61e( k61eCa3aq: string, tif?: number ): void;
  catsaraX2pa( k2fe: string ): void;
  kf2Kufu( vepaq: () => void, tif?: number ): void;
  pulsiCafas(): void;
}

export function kf2Vop2Kanta( hasukf2qani: Vop2KantaHasukf2qani ): Vop2Kanta {
  const { k61e, x2paKfe, k6liq, kagani, psazDci, teruKo12x } = hasukf2qani;
  let k61eTifS2tosax: ReturnType<typeof setTimeout> | null = null;
  let tlakakaiCa3aq = "";

  function laqaziK61e(k61eCa3aq: string, tif = 0o113/0o20) {
    if ( k61eTifS2tosax ) clearTimeout(k61eTifS2tosax);
    k61e.innerHTML = k61eCa3aq;
    k2reiVacepu();
    k61e.classList.add("laqazi");
    k61eTifS2tosax = setTimeout(() => k61e.classList.remove("laqazi"), tboBar6q(tif));
  }

  function catsaraX2pa(k2fe: string): void {
    if ( tlakakaiCa3aq === k2fe ) return;
    tlakakaiCa3aq = k2fe;
    x2paKfe.innerHTML = k2fe;
    k2reiVacepu();
  }

  function kf2Kufu(vepaq: () => void, tif = 0o121/0o100) {
    k6liq.classList.add("laqazi");
    setTimeout(() => {
      vepaq();
      setTimeout(() => { k6liq.classList.remove("laqazi"); }, tboBar6q(0o32/0o100));
    }, tboBar6q(tif) / 0o2);
  }

  function pulsiCafas() {
    kagani.classList.remove("saxe");
    void kagani.offsetWidth;
    kagani.classList.add("saxe");
    psazDci.classList.remove("dcicab6ka");
    void psazDci.offsetWidth;
    psazDci.classList.add("dcicab6ka");
    setTimeout(() => {
      teruKo12x.classList.remove("dcicab6ka");
      void teruKo12x.offsetWidth;
      teruKo12x.classList.add("dcicab6ka");
    }, tboBar6q(0o32/0o100));
  }

  return { laqaziK61e, catsaraX2pa, kf2Kufu, pulsiCafas };
}
