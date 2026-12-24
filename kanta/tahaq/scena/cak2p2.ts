// ≺⧼ ſɟᴜ ſɭɹ ſןɹ 📱 ⧽≻

// ⟪ ſɟᴜ ſɭɹ ſןɹ ʌ ſɟᴜᴜ̩ ɭʃɹ 📃 ⟫

import { vefalKu1o } from "../../../skek2/p6kpu/ku1o.js";
import { KEV2FE } from "../../s2cel2f/kev2fe.js";

// Graphics level from the settings screen: "auto", "low", "medium" or "high".
const GRAFIKA = vefalKu1o<string>("grafika", "auto");
export const SOST2PAL6 = GRAFIKA === "medium";

export const cak2p2CatamaSak: boolean = ( () => {
  if ( typeof location !== "undefined" && location.search.includes("telefono") ) return true;
  const puf2Can2k = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
  const cak2p2Ksaka = typeof navigator !== "undefined"
    && /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(navigator.userAgent);
  return puf2Can2k || cak2p2Ksaka;
} )();
export const woreXaxa = typeof navigator !== "undefined" && /Edg\//.test(navigator.userAgent);
const malh6poXaxa = typeof location !== "undefined" && location.search.includes("malh6po");

export const KMAKANAQANIDOMAC2TA = cak2p2CatamaSak || SOST2PAL6 ? 0o6/0o10 : 0o1;
export const KAK2PIKSLA = false;

interface Cak2p2Vop2 extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}
const cak2p2Vop2 = ( typeof navigator !== "undefined" ? navigator : {} ) as Partial<Cak2p2Vop2>;
const cak2p2Hax2ni = cak2p2Vop2.deviceMemory ?? Infinity;
const cak2p2Lowak = cak2p2Vop2.hardwareConcurrency || Infinity;
const ve3aqVop2 = cak2p2Vop2.connection?.saveData === true;
const qun2Xaxa = typeof matchMedia === "function"
  && matchMedia("(prefers-reduced-motion: reduce)").matches;
const autoKufu3oheni = cak2p2CatamaSak || woreXaxa
  || cak2p2Hax2ni <= 0o4 || cak2p2Lowak <= 0o4 || ve3aqVop2 || qun2Xaxa;
export const CAK2P2KUFU3OHENI = malh6poXaxa || GRAFIKA === "low"
  || ( autoKufu3oheni && !SOST2PAL6 && GRAFIKA !== "high" );
// Frame rate from the settings screen: "30", "60", "max" or "auto". Auto halves the rate only when the
// graphics level was also chosen automatically.
const SAPSE1I = vefalKu1o<string>("sapse1i", "auto");
export const SAPSE1IKUFU = SAPSE1I === "30"
  || ( SAPSE1I !== "60" && SAPSE1I !== "max" && ( malh6poXaxa || ( CAK2P2KUFU3OHENI && GRAFIKA !== "low" ) ) );

export const L2HASAPSE1I = SAPSE1I === "max" || KEV2FE;
// High picked by hand keeps full resolution instead of blurring after a slow moment.
export const P6ZUKPUF2 = GRAFIKA === "high" || KEV2FE ? 0o1 : undefined;

export const HUNANUBAL2 = CAK2P2KUFU3OHENI || SOST2PAL6 ? 0o400 : 0o1000;
export const HUNANUKAK2 = !CAK2P2KUFU3OHENI;
