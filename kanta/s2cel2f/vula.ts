// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃ'w j͐ʃᴜ 📃 ⧽≻

export interface S2k61o {
  h6w6i(): void;

  pukxei(): void;

  kobe(): void;
  tsekeH6w6ita(): boolean;
}

const s2k61oBal2 = new Map<string, S2k61o>();
const h6w6iOxemani = new Map<string, ( () => void )[]>();
const vasakaOxemani = new Map<string, ( () => void )[]>();
let stih2Id: string | null = null;
let tlakakaiId: string | null = null;
let ca12naP2sa = false;

export function k2reiRaqaSaxe( kfe: Element ): void {
  kfe.querySelector(":scope > maxema")?.scrollTo(0o0, 0o0);
}

export function kf2S2k61o( id: string, tlak2H6w6i?: () => void, tlak2Vasaka?: () => void ): S2k61o {
  const kxe = s2k61oBal2.get(id);
  if ( kxe ) {
    if ( tlak2H6w6i ) h6w6iOxemani.get(id)!.push(tlak2H6w6i);
    if ( tlak2Vasaka ) vasakaOxemani.get(id)!.push(tlak2Vasaka);
    return kxe;
  }
  const kfe = document.getElementById(id);
  if ( !kfe ) throw new Error("j͑ʃɹ ɭʃɜ }ʃᴜ ʌ }ʃɹ ɭʃᴜ }ʃw ｡ " + id);
  h6w6iOxemani.set(id, tlak2H6w6i ? [ tlak2H6w6i ] : []);
  vasakaOxemani.set(id, tlak2Vasaka ? [ tlak2Vasaka ] : []);

  let h6w6ni = false;
  function k2reiVasaka( h6w6ita: boolean ): void {
    h6w6ni = h6w6ita;
    kfe!.classList.toggle("a3e", h6w6ita);
    if ( kfe!.localName === "kamakuba" ) kfe!.classList.toggle("laqazi", h6w6ita);
    for ( const vasaka of vasakaOxemani.get(id)! ) vasaka();
  }

  function kobe(): void {
    if ( !kfe!.classList.contains("a3e") ) return;
    if ( stih2Id === id ) stih2Id = null;
    k2reiVasaka(false);
  }

  new MutationObserver(() => {
    if ( !h6w6ni || kfe.classList.contains("a3e") ) return;
    if ( stih2Id === id ) stih2Id = null;
    k2reiVasaka(false);
  }).observe(kfe, { attributes: true, attributeFilter: [ "class" ] });

  const s2k61o: S2k61o = {
    h6w6i(): void {
      if ( kfe!.classList.contains("a3e") ) return;
      const z2hakai = stih2Id;
      if ( z2hakai && z2hakai !== id ) {
        tlakakaiId = z2hakai;
        s2k61oBal2.get(z2hakai)?.kobe();
      } else {
        tlakakaiId = null;
      }
      stih2Id = id;
      if ( !ca12naP2sa ) k2reiRaqaSaxe(kfe!);
      k2reiVasaka(true);
      for ( const f of h6w6iOxemani.get(id)! ) f();
    },
    pukxei(): void {
      if ( !kfe!.classList.contains("a3e") ) return;
      const ca12na = tlakakaiId && tlakakaiId !== id ? tlakakaiId : null;
      if ( stih2Id === id ) stih2Id = null;
      tlakakaiId = null;
      k2reiVasaka(false);
      ca12naP2sa = true;
      if ( ca12na ) s2k61oBal2.get(ca12na)?.h6w6i();
      ca12naP2sa = false;
    },
    kobe,
    tsekeH6w6ita: () => kfe!.classList.contains("a3e"),
  };
  s2k61oBal2.set(id, s2k61o);

  document.getElementById(id + "Sunta")?.addEventListener("click", () => s2k61o.pukxei());
  return s2k61o;
}

export function pukxeiOxemaniVula(): void {
  for ( const s2k61oUnu of s2k61oBal2.values() ) s2k61oUnu.kobe();
  stih2Id = null;
  tlakakaiId = null;
}

// ⟪ ſɟɹ ᶅſɹȝ ʌ j͑ʃ'w j͐ʃᴜ 📃 ⟫

function k2reiVulaSefi( cal: WheelEvent ): void {
  if ( cal.defaultPrevented || cal.ctrlKey || cal.shiftKey || Math.abs(cal.deltaY) <= Math.abs(cal.deltaX) ) return;
  for ( let kfe = cal.target instanceof Element ? cal.target : null; kfe; kfe = kfe.parentElement ) {
    if ( kfe.scrollWidth <= kfe.clientWidth + 0o1 ) continue;
    const haxek2p2 = getComputedStyle(kfe);
    const gaweSefi = haxek2p2.writingMode;
    if ( gaweSefi === "horizontal-tb" || !/auto|scroll/.test(haxek2p2.overflowX) ) continue;
    const vem2 = cal.deltaMode === 0o2 ? cal.deltaY * kfe.clientWidth : cal.deltaMode === 0o1 ? cal.deltaY * 0o20 : cal.deltaY;
    const kozuSefi = kfe.scrollLeft;
    kfe.scrollLeft += gaweSefi.endsWith("-rl") ? -vem2 : vem2;
    if ( kfe.scrollLeft === kozuSefi ) continue;
    cal.preventDefault();
    return;
  }
}

document.addEventListener("wheel", k2reiVulaSefi, { passive: false });
