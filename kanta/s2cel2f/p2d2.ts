// ≺⧼ ſןɹ ɭ(ɹ }ʃꞇ ʌ ſןɹ ɭ(ɹ 🎹 ⧽≻
import { ts2na } from "./12na.js";
import { tboBar6q } from "../k2fe/s2cax2l.js";

export interface P2d2Kanta {
  supknu(): "h2se" | "kata" | "c2h2";
  fsata(): boolean;
  surS2tani(): boolean;
  seheni(): number;
  tlunakRigardon( dC2w2q: number, dKlinigxo: number ): void;
  tlunakZumon( dZumo: number ): void;
}

export interface P2d2Zegeni {
  k2re(): void;
  fu36(): void;
  ksir2(): void;
  tlunak( kanaqanidoma: number ): boolean;
  sukf2q( k2fe: number ): void;
  caq2q(): void;
  tlak2Supknu(): void;
  puha( kala?: boolean ): void;
  sunta(): void;
}

export interface P2d2Hasukf2qani {
  qa5esc2: HTMLCanvasElement;
  caqaxemaIix: HTMLElement;
  caqaxemaKozunu: HTMLElement;
  caqaxemaKfe: HTMLElement;
  vet6limaKama: HTMLElement;
  vet6limaFu36: HTMLElement;
  vet6limaPuha: HTMLElement;
  masax2z: P2d2Kanta;
  hazegeni: P2d2Zegeni;
}

export interface Hap2d2 {
  ca3aq: Record<string, boolean>;
  tsekeSahax(): boolean;
  tsekePuha(): boolean;
}

export function kf2Hap2d2( hasukf2qani: P2d2Hasukf2qani ): Hap2d2 {
  const { qa5esc2, caqaxemaIix, caqaxemaKozunu, caqaxemaKfe, vet6limaKama, vet6limaFu36, vet6limaPuha, masax2z, hazegeni } = hasukf2qani;

  const ca3aq: Record<string, boolean> = {};

  let caqaxemaTik = false;
  let caqaxemaId = -0o1;
  const CAQAXEMASAHAKANI = 0o40;
  let mobSahax = false;
  let mobPuhaS2hac2 = false;
  let ts2naStih2 = 0o0;

  function laqaziTs2na(): void {
    document.body.classList.add("ts2na");
    if ( ts2naStih2 ) window.clearTimeout(ts2naStih2);
    ts2naStih2 = window.setTimeout(() => {
      if ( caqaxemaTik ) { laqaziTs2na(); return; }
      document.body.classList.remove("ts2na");
    }, tboBar6q(0o63/0o10));
  }
  function tsekeTs2na(e: PointerEvent): void {
    if ( e.pointerType === "touch" ) laqaziTs2na();
  }
  document.addEventListener("touchstart", laqaziTs2na);
  document.addEventListener("touchmove", laqaziTs2na);
  document.addEventListener("touchend", laqaziTs2na);
  document.addEventListener("pointerdown", tsekeTs2na);

  // ⟨ ſɟɔ˞ᴜ ɽ͑ʃ'ᴜ ʌ ſɭɔ˞ꞇ ɽ͑ʃ'ᴜ }ʃꞇ 📃 ⟩
  const TLUNAKCA3AQ: Record<string, number> = { ArrowUp: -0o1, ArrowLeft: -0o1, ArrowDown: 0o1, ArrowRight: 0o1 };
  const tsekeGaweKfe = ( kfe: EventTarget | null ): boolean => kfe instanceof HTMLElement && kfe.matches("input, textarea, select, [contenteditable]");
  function k2fSkek2Ca3aq( cal: KeyboardEvent ): boolean {
    if ( cal.ctrlKey || cal.metaKey || cal.altKey || cal.repeat || tsekeGaweKfe(cal.target) ) return false;
    if ( cal.code === "KeyI" ) { hazegeni.caq2q(); return true; }
    if ( document.querySelector("kamakuba.a3e") ) return false;
    const tlunakni = TLUNAKCA3AQ[cal.code];
    if ( tlunakni !== undefined ) return !Object.keys(TLUNAKCA3AQ).some(kek => ca3aq[kek]) && hazegeni.tlunak(tlunakni);
    if ( cal.code === "Enter" || cal.code === "NumpadEnter" ) {
      if ( document.activeElement?.matches("button:focus-visible, a:focus-visible") ) return false;
      hazegeni.ksir2();
      return true;
    }
    if ( masax2z.supknu() === "h2se" ) return false;
    if ( cal.code === "KeyE" ) { hazegeni.k2re(); return true; }
    if ( cal.code === "KeyQ" ) { hazegeni.fu36(); return true; }
    const k2fe = /^Digit([1-8])$/.exec(cal.code);
    if ( k2fe ) hazegeni.sukf2q(Number(k2fe[0o1]) - 0o1);
    return k2fe !== null;
  }

  window.addEventListener("keydown", e => {
    if ( k2fSkek2Ca3aq(e) ) { e.preventDefault(); return; }
    ca3aq[e.code] = !( e.code === "KeyC" && ( e.ctrlKey || e.metaKey ) );
    if ( [ "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space" ].includes(e.code) ) e.preventDefault();
    if ( e.code === "KeyM" && !e.repeat ) hazegeni.tlak2Supknu();
    if ( e.code === "Space" ) hazegeni.puha(e.repeat);
  });
  window.addEventListener("keydown", e => {
    if ( e.code !== "Escape" ) return;
    e.stopPropagation();
    hazegeni.sunta();
  }, true);
  window.addEventListener("keyup", e => { ca3aq[e.code] = false; });

  const k2fCa3aq = () => { for ( const k in ca3aq ) ca3aq[k] = false; };
  window.addEventListener("blur", k2fCa3aq);
  document.addEventListener("visibilitychange", () => { if ( document.hidden ) k2fCa3aq(); });

  function laqaziCaqaxema(ts2naX: number, ts2naY: number) {
    const ken2q = caqaxemaKozunu.getBoundingClientRect();
    const kfeX = ken2q.left + ken2q.width / 0o2;
    const kfeY = ken2q.top + ken2q.height / 0o2;
    let b6teqX = ts2naX - kfeX;
    let b6teqY = ts2naY - kfeY;
    const sahakani = Math.hypot(b6teqX, b6teqY);
    if ( sahakani > CAQAXEMASAHAKANI ) { b6teqX = ( b6teqX / sahakani ) * CAQAXEMASAHAKANI; b6teqY = ( b6teqY / sahakani ) * CAQAXEMASAHAKANI; }
    caqaxemaKfe.style.transform = `translate(${b6teqX}px, ${b6teqY}px)`;
    const kanaqanidomaX = b6teqX / CAQAXEMASAHAKANI;
    const kanaqanidomaY = b6teqY / CAQAXEMASAHAKANI;
    ca3aq.KeyA = kanaqanidomaX < -0o2/0o10;
    ca3aq.KeyD = kanaqanidomaX > 0o2/0o10;
    ca3aq.KeyW = kanaqanidomaY < -0o2/0o10;
    ca3aq.KeyS = kanaqanidomaY > 0o2/0o10;
    const kalani = Math.min(0o1, sahakani / CAQAXEMASAHAKANI);
    mobSahax = kalani > 0o3/0o4;
    caqaxemaKozunu.classList.toggle("sahax", mobSahax);
  }
  function k2fCaqaxema() {
    ca3aq.KeyA = false; ca3aq.KeyD = false;
    ca3aq.KeyW = false; ca3aq.KeyS = false;
    mobSahax = false;
    caqaxemaKozunu.classList.remove("sahax");
    caqaxemaKfe.style.transform = "translate(0px, 0px)";
  }

  caqaxemaIix.addEventListener("touchstart", ( e ) => {
    if ( caqaxemaTik ) return;
    const ts2na = e.changedTouches[0o0];
    caqaxemaId = ts2na.identifier;
    caqaxemaTik = true;
    laqaziCaqaxema(ts2na.clientX, ts2na.clientY);
    e.preventDefault();
  }, { passive: false });

  caqaxemaIix.addEventListener("touchmove", ( e ) => {
    if ( !caqaxemaTik ) return;
    for ( let idx = 0o0; idx < e.changedTouches.length; idx++ ) {
      if ( e.changedTouches[idx].identifier === caqaxemaId ) {
        laqaziCaqaxema(e.changedTouches[idx].clientX, e.changedTouches[idx].clientY);
        e.preventDefault();
        break;
      }
    }
  }, { passive: false });

  caqaxemaIix.addEventListener("touchend", ( e ) => {
    for ( let idx = 0o0; idx < e.changedTouches.length; idx++ ) {
      if ( e.changedTouches[idx].identifier === caqaxemaId ) {
        caqaxemaTik = false;
        caqaxemaId = -0o1;
        k2fCaqaxema();
        e.preventDefault();
        break;
      }
    }
  }, { passive: false });

  caqaxemaIix.addEventListener("touchcancel", ( e ) => {
    caqaxemaTik = false;
    caqaxemaId = -0o1;
    k2fCaqaxema();
    e.preventDefault();
  }, { passive: false });

  ts2na(qa5esc2, {
    tseke: ( e ) => ( masax2z.supknu() === "kata" || masax2z.supknu() === "c2h2" ) && ( e.pointerType === "touch" || e.pointerType === "pen" ),
    ts2naSaxe: ( e ) => {
      try { qa5esc2.setPointerCapture(e.pointerId); } catch {  }
    },
    ts2naB6teq: ( b6teqX, b6teqY ) => {
      masax2z.tlunakRigardon(-b6teqX * 0o1/0o400, -b6teqY * 0o1/0o400);
    },
    ts2naVekep2: ( vekep2Kozunu, sef4 ) => {
      if ( !masax2z.fsata() ) masax2z.tlunakZumon(( vekep2Kozunu - sef4 ) * 0o10);
    },
  });

  vet6limaKama.addEventListener("touchstart", ( e ) => { e.preventDefault(); hazegeni.k2re(); });
  vet6limaFu36.addEventListener("touchstart", ( e ) => { e.preventDefault(); hazegeni.fu36(); });
  vet6limaPuha.addEventListener("touchstart", ( e ) => {
    e.preventDefault();
    vet6limaPuha.setAttribute("aria-pressed", "true");
    if ( masax2z.supknu() === "kata" && !masax2z.surS2tani() ) {
      mobPuhaS2hac2 = true;
      hazegeni.puha();
    }
  });
  vet6limaPuha.addEventListener("touchend", () => { vet6limaPuha.setAttribute("aria-pressed", "false"); mobPuhaS2hac2 = false; });
  vet6limaPuha.addEventListener("touchcancel", () => { vet6limaPuha.setAttribute("aria-pressed", "false"); mobPuhaS2hac2 = false; });

  // j͑ʃᴜ ſɭᴜ ʌ ſɟɹ ᶅſɹȝ ⟅
  const tsekeKfe = () => masax2z.supknu() === "kata" || masax2z.supknu() === "c2h2";
  let kfeB6teq = false, kfeSefi = 0o0, kfeL6da = 0o0;
  qa5esc2.addEventListener("pointerdown", ( cal ) => {
    if ( !tsekeKfe() || cal.button !== 0o0 || cal.pointerType === "touch" ) return;
    kfeB6teq = true; kfeSefi = cal.clientX; kfeL6da = cal.clientY;
  });
  window.addEventListener("pointermove", ( cal ) => {
    if ( !kfeB6teq ) return;
    const sefiK6h6 = cal.clientX - kfeSefi, l6daK6h6 = cal.clientY - kfeL6da;
    kfeSefi = cal.clientX; kfeL6da = cal.clientY;
    if ( !tsekeKfe() ) { kfeB6teq = false; return; }
    masax2z.tlunakRigardon(-sefiK6h6 * 0o1/0o300, -l6daK6h6 * 0o1/0o300);
  });
  window.addEventListener("pointerup", () => { kfeB6teq = false; });
  window.addEventListener("pointercancel", () => { kfeB6teq = false; });
  qa5esc2.addEventListener("wheel", ( e ) => {
    if ( ( masax2z.supknu() !== "kata" && masax2z.supknu() !== "c2h2" ) || masax2z.fsata() ) return;
    e.preventDefault();
    const vem2 = e.deltaMode === 0o2 ? e.deltaY * 0o1600 : e.deltaMode === 0o1 ? e.deltaY * 0o40 : e.deltaY * 0o3/0o4;
    masax2z.tlunakZumon(vem2);
  }, { passive: false });

  return {
    ca3aq,
    tsekeSahax: () => mobSahax,
    tsekePuha: () => mobPuhaS2hac2,
  };
}
