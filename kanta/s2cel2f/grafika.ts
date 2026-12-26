// ≺⧼ ſɭw ſᶘɜ 🖥️ ⧽≻

import { vefalKu1o, ve3aqKu1o } from "../../skek2/p6kpu/ku1o.js";

// j͑ʃw ſɭʞɹȝ ʌ ſɭw ſᶘɜ ⟅
export function sax0baGrafika( kuba: HTMLElement ): void {
  for ( const ksaka of [ "grafika", "sapse1i" ] ) {
    const tik = vefalKu1o<string>(ksaka, "auto");
    kuba.querySelectorAll<HTMLElement>(`[data-${ksaka}]`).forEach(ca12na => {
      const skek = ca12na.dataset[ksaka]!;
      ca12na.setAttribute("aria-pressed", String(skek === tik));
      ca12na.addEventListener("click", () => {
        if ( skek === tik ) return;
        ve3aqKu1o(ksaka, skek);
        window.location.reload();
      });
    });
  }
}
