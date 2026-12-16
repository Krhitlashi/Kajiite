// ≺⧼ ſɟᴜ ſɭɹ ſןɹ 📱 ⧽≻

// ⟪ ſɟᴜ ſɭɹ ſןɹ ʌ ſɟᴜᴜ̩ ɭʃɹ 📃 ⟫

export const cak2p2CatamaSak: boolean = ( () => {
  if ( typeof location !== "undefined" && location.search.includes("telefono") ) return true;
  const puf2Can2k = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
  const cak2p2Ksaka = typeof navigator !== "undefined"
    && /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(navigator.userAgent);
  return puf2Can2k || cak2p2Ksaka;
} )();
export const woreXaxa = typeof navigator !== "undefined" && /Edg\//.test(navigator.userAgent);
const malh6poXaxa = typeof location !== "undefined" && location.search.includes("malh6po");

export const KMAKANAQANIDOMAC2TA = woreXaxa || malh6poXaxa || cak2p2CatamaSak ? 0o1 : 0o16/0o10;
export const HUNANUBAL2 = woreXaxa || malh6poXaxa || cak2p2CatamaSak ? 0o400 : 0o2000;
export const KAK2PIKSLA = !woreXaxa && !malh6poXaxa
  && !( cak2p2CatamaSak && ( typeof devicePixelRatio !== "undefined" ? devicePixelRatio : 0o1 ) >= 0o14/0o10 );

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
export const CAK2P2KUFU3OHENI = cak2p2CatamaSak || woreXaxa || malh6poXaxa
  || cak2p2Hax2ni <= 0o4 || cak2p2Lowak <= 0o4 || ve3aqVop2 || qun2Xaxa;

export const HUNANUKAK2 = !CAK2P2KUFU3OHENI;
