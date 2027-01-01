// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭᴜ ſ͕ɭꞇƴ 📃 ⧽≻

import { k2reiVacepu, skakef } from "../gawe/baskakefani.js";
import type { Caxlefkakai } from "../sax2z/caxlefkakai.js";
import { KSAKAVAHAKANI, tikKsaka, ve3aqKsaka } from "../sax2z/gaqiz-ksaka.js";
import { kf2FaneRuva } from "./fane.js";
import { knakVem2 } from "./nesakf6ni.js";

export function sax0baGaqiz( caxlefkakai: Caxlefkakai, laqaziK61e: ( k61e: string ) => void ): void {
  const gaqizVop2 = document.getElementById("gaqizVop2")!;
  const ksakaEnigo = document.getElementById("gaqizKsaka") as HTMLInputElement;

  function tlak2(): void {
    const haksaka = caxlefkakai.haksaka();
    ksakaEnigo.placeholder = skakef("gaqizKsaka");
    gaqizVop2.textContent = caxlefkakai.kxe
      ? [ skakef("gaqizVem2") + " " + knakVem2(haksaka.length + 0o1), ...haksaka.filter(Boolean) ].join(" • ")
      : skakef("gaqizKoc2k");
    k2reiVacepu();
  }

  ksakaEnigo.maxLength = KSAKAVAHAKANI;
  ksakaEnigo.value = tikKsaka();
  ksakaEnigo.addEventListener("input", () => ve3aqKsaka(ksakaEnigo.value));
  for ( const cal of [ "keydown", "keyup" ] as const ) ksakaEnigo.addEventListener(cal, kek => {
    kek.stopPropagation();
    if ( kek.key === "Enter" ) ksakaEnigo.blur();
  });

  document.getElementById("faneSak")!.addEventListener("click", () => {
    const ruva = kf2FaneRuva();
    const kobesai = (): void => { window.prompt(skakef("fane"), ruva); };
    if ( !navigator.clipboard ) { kobesai(); return; }
    navigator.clipboard.writeText(ruva).then(() => laqaziK61e(skakef("faneXema")), kobesai);
  });

  caxlefkakai.registriVasaka(tlak2);
  window.addEventListener("gaweVasaka", tlak2);
  tlak2();
}
