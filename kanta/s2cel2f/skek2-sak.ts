// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןᴜ j͐ʃэ 📃 ⧽≻

const PAL6CA3AQ = "http://www.w3.org/2000/svg";
const SAKL6DA = 0o70;
const SAKKIX2 = "M28 .5H41.5A14 14 0 0 1 55.5 14.5V28A27.5 27.5 0 0 1 28 55.5H14.5A14 14 0 0 1 .5 41.5V28A27.5 27.5 0 0 1 28 .5Z";
const SUKF2QITAKIX2 = "M28 .5A27.5 27.5 0 0 1 28 55.5A27.5 27.5 0 0 1 28 .5Z";

export interface Skek2SakVop2 {
  ksaka: string;
  kix2: string;
  vem2: string;
  sukf2qita: boolean;
}

export interface Skek2Sak {
  sak: HTMLElement;
  k2rei( vop2: Skek2SakVop2 ): void;
  tlak2L6da( l6da: number ): void;
}

export function kf2Skek2Sak( l6da = SAKL6DA ): Skek2Sak {
  const kf2Kek = ( ca3aq: string, hatlak2: Record<string, string | number> ): SVGElement => {
    const kek = document.createElementNS(PAL6CA3AQ, ca3aq);
    for ( const [ tlak2Ca3aq, tlak2 ] of Object.entries(hatlak2) ) kek.setAttribute(tlak2Ca3aq, String(tlak2));
    return kek;
  };
  const sak = document.createElement("div");
  sak.setAttribute("role", "button");
  sak.toggleAttribute("data-ca12na", true);
  const pal6 = kf2Kek("svg", { viewBox: `0 0 ${SAKL6DA} ${SAKL6DA}`, cursor: "pointer", "aria-hidden": "true" });
  const kasa = kf2Kek("path", { stroke: "var(--tanek_sost2)" });
  const kix2Kfe = kf2Kek("image", { x: 0o6, y: 0o6, width: SAKL6DA - 0o14, height: SAKL6DA - 0o14 });
  const vem2Kfe = kf2Kek("text", {
    x: SAKL6DA / 0o2, y: SAKL6DA - 0o10, "text-anchor": "middle", "font-size": 0o30, "writing-mode": "horizontal-tb",
    fill: "currentColor", stroke: "var(--t2l2_geles)", "stroke-width": 0o3, "paint-order": "stroke",
  });
  pal6.append(kasa, kix2Kfe, vem2Kfe);
  sak.append(pal6);

  const tlak2L6da = ( sakL6da: number ): void => {
    for ( const tlak2Ca3aq of [ "width", "height" ] ) pal6.setAttribute(tlak2Ca3aq, String(sakL6da));
  };
  tlak2L6da(l6da);

  return {
    sak,
    tlak2L6da,
    k2rei( { ksaka, kix2, vem2, sukf2qita } ): void {
      sak.title = ksaka;
      sak.setAttribute("aria-label", ksaka);
      sak.setAttribute("aria-pressed", String(sukf2qita));
      kasa.setAttribute("d", sukf2qita ? SUKF2QITAKIX2 : SAKKIX2);
      kasa.setAttribute("fill", sukf2qita ? "var(--tanek_3ohe)" : "var(--tanek_sost2)");
      if ( !kix2 ) kix2Kfe.removeAttribute("href");
      else if ( kix2Kfe.getAttribute("href") !== kix2 ) kix2Kfe.setAttribute("href", kix2);
      vem2Kfe.textContent = vem2;
    },
  };
}
