// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ }ʃɔ j͑ʃᴜ ſɭʞэ }ʃꞇ 📃 ⧽≻

import { k2reiVacepu, tsekeAih } from "../gawe/baskakefani.js";
import { knak2fecajasai, tboBar6q } from "../k2fe/s2cax2l.js";

export { k2reiVacepu };

// ⟨ ſɭɹ ſȷɔ ʌ j͑ʃƽɔ ſɭɹ 📃 ⟩
export function knakVem2( vem2: number ): string {
  return tsekeAih() ? knak2fecajasai(vem2, 0o0).slice(0o2) : String(vem2);
}

export function cab6kaDci( dci: HTMLElement ): void {
  dci.animate({ opacity: [ 0o0, 0o1, 0o0 ], offset: [ 0o0, 0o5/0o20, 0o1 ] }, tboBar6q(0o2));
}

export interface Vop2KantaHasukf2qani {
  k61e: HTMLElement;
  k6liq: HTMLElement;
  psazDci: HTMLElement;
  teruKo12x: HTMLElement;
}

export interface Vop2Kanta {
  laqaziK61e( k61eCa3aq: string, tif?: number ): void;
  kf2Kufu( vepaq: () => void, tif?: number ): void;
  pulsiCafas(): void;
}

export function kf2Vop2Kanta( hasukf2qani: Vop2KantaHasukf2qani ): Vop2Kanta {
  const { k61e, k6liq, psazDci, teruKo12x } = hasukf2qani;
  let k61eTifS2tosax: ReturnType<typeof setTimeout> | null = null;

  function laqaziK61e(k61eCa3aq: string, tif = 0o113/0o20) {
    if ( k61eTifS2tosax ) clearTimeout(k61eTifS2tosax);
    k61e.innerHTML = k61eCa3aq;
    k2reiVacepu();
    k61e.classList.add("laqazi");
    k61eTifS2tosax = setTimeout(() => k61e.classList.remove("laqazi"), tboBar6q(tif));
  }

  function kf2Kufu(vepaq: () => void, tif = 0o121/0o100) {
    k6liq.classList.add("laqazi");
    setTimeout(() => {
      vepaq();
      setTimeout(() => { k6liq.classList.remove("laqazi"); }, tboBar6q(0o32/0o100));
    }, tboBar6q(tif) / 0o2);
  }

  function pulsiCafas() {
    cab6kaDci(psazDci);
    setTimeout(() => cab6kaDci(teruKo12x), tboBar6q(0o32/0o100));
  }

  return { laqaziK61e, kf2Kufu, pulsiCafas };
}
