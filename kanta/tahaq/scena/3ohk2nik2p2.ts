// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɜ ֭ſɭƽɹ }ʃꞇ ſɭɹ ſןɹ 📃 ⧽≻

import { skakef } from "../../gawe/baskakefani.js";

function laqaziKuba( b6tem2El: HTMLElement, gekare: string[] ): void {
  const kuba = document.createElement("thala");
  kuba.id = "sargaTlohk2nik2p2";
  kuba.className = "sozanu er2ha n2tase a3e";
  kuba.setAttribute("role", "alert");
  const ksaka = document.createElement("ksaka"), hate2 = document.createElement("p"), maxema = document.createElement("maxema");
  hate2.textContent = skakef("hate2Sxargxo");
  ksaka.appendChild(hate2);
  kuba.append(ksaka, maxema);
  for ( const gekareKsaka of gekare ) {
    const x2pa = document.createElement("p");
    x2pa.textContent = gekareKsaka;
    maxema.appendChild(x2pa);
  }
  const ca12na = document.createElement("button");
  ca12na.type = "button";
  ca12na.textContent = skakef("webglReprovi");
  ca12na.addEventListener("click", () => location.reload());
  maxema.appendChild(ca12na);
  document.body.appendChild(kuba);
  b6tem2El.classList.remove("laqazi");
}

export function laqaziTlohk2nik2p2( b6tem2El: HTMLElement ): void {
  laqaziKuba(b6tem2El, [ skakef("webglNeSubtenata"), skakef("webglDetalo") ]);
}

export function laqaziSargxaTlohk2nik2p2( b6tem2El: HTMLElement, tlohk2nik2p2: unknown ): void {
  console.error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) }ʃᴜ j͐ʃᴜ ʌ ꞙɭɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ", tlohk2nik2p2);
  if ( document.getElementById("sargaTlohk2nik2p2") ) return;
  const gekare = tlohk2nik2p2 instanceof Error ? tlohk2nik2p2.message : String(tlohk2nik2p2);
  laqaziKuba(b6tem2El, [ gekare ]);
}
