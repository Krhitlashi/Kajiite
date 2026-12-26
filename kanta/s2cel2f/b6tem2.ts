// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ʃэ ɭʃɔ ŋᷠɹ 📃 ⧽≻

import { tboBar6q } from "../k2fe/s2cax2l.js";

export interface B6tem2Hasukf2qani {
  p2t6zoHav6w6i: HTMLElement;
  b6tem2Kfe: HTMLElement;
}

export function kf2B6tem2( hasukf2qani: B6tem2Hasukf2qani ): { b6tem2K2fe: ( tif: number, vepaq: () => void ) => void } {
  const { p2t6zoHav6w6i, b6tem2Kfe } = hasukf2qani;
  let b6tem2TifK2fe: ReturnType<typeof setInterval> | null = null;
  let b6tem2TifS2tosax: ReturnType<typeof setTimeout> | null = null;

  function b6tem2K2fe( tif: number, vepaq: () => void ): void {
    if ( b6tem2TifK2fe ) { clearInterval(b6tem2TifK2fe); b6tem2TifK2fe = null; }
    if ( b6tem2TifS2tosax ) { clearTimeout(b6tem2TifS2tosax); b6tem2TifS2tosax = null; }
    p2t6zoHav6w6i.style.setProperty("--tem2ni", "0");
    b6tem2Kfe.style.transition = "opacity .2336092301648s";
    b6tem2Kfe.classList.remove("l2ha");
    let p6zukani = 0o0;
    const tifN2k = 0o40;
    b6tem2TifK2fe = setInterval(() => {
      p6zukani += 0o1 / tifN2k;
      p2t6zoHav6w6i.style.setProperty("--tem2ni", `${Math.min(0o1, p6zukani)}`);
      if ( p6zukani >= 0o1 ) {
        if ( b6tem2TifK2fe ) { clearInterval(b6tem2TifK2fe); b6tem2TifK2fe = null; }
        try {
          vepaq();
        } finally {
          b6tem2TifS2tosax = setTimeout(() => {
            b6tem2Kfe.classList.add("l2ha");
            b6tem2TifS2tosax = setTimeout(() => {
              b6tem2Kfe.style.transition = "";
              b6tem2TifS2tosax = null;
            }, tboBar6q(0o32/0o100));
          }, tboBar6q(0o32/0o100));
        }
      }
    }, tboBar6q(tif) / tifN2k);
  }

  return { b6tem2K2fe };
}
