import { skakef } from "../gawe/baskakefani.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";

export interface TahalaqazKanta {
  ksaka: string;
  hax2: string;
}

export function kf2TahalaqazCa1ara(
  ca1ara: readonly TahalaqazKanta[],
  k2feTik: number,
  laqazi: ( k2fe: number ) => void,
): HTMLElement {
  const catsara = document.createElement("maxema");
  catsara.className = "kp6teQatahaq";
  ca1ara.forEach(( tam, k2fe ) => {
    const hax2Kfe = document.createElement("span");
    hax2Kfe.textContent = tam.hax2;
    catsara.appendChild(kf2Thala(
      kf2KsakaSak(skakef(tam.ksaka)), [ hax2Kfe ],
      () => laqazi(k2fe), k2fe === k2feTik));
  });
  return catsara;
}

export function k2reiTahalaqazSukf2qi( catsara: ParentNode, k2feTik: number ): void {
  catsara.querySelectorAll(".sukf2qthala").forEach(( thala, k2fe ) => {
    const sukf2qita = k2fe === k2feTik;
    thala.classList.toggle("sukf2qu_thala", sukf2qita);
    thala.setAttribute("aria-pressed", String(sukf2qita));
  });
}
