// ≺⧼ ſᶘɹ }ʃᴜ 👆 ⧽≻

import { tboBar6q } from "../k2fe/s2cax2l.js";

const N2TANUTIF = 0o1;
const N2TANUH6KUNI = 0o14;

// ⟨ ſᶘɹ }ʃᴜ ʌ }ʃɹ ɭʃᴜ }ʃw 📃 ⟩
export function kf2N2tanuTs2na( kfe: HTMLElement, laqazi: ( cal: PointerEvent | MouseEvent ) => void ): void {
  let tif = 0o0, laqazisai = false, ts2naX = 0o0, ts2naY = 0o0;
  const h2lTif = (): void => { window.clearTimeout(tif); };
  kfe.addEventListener("pointerdown", ( cal ) => {
    h2lTif();
    laqazisai = false;
    if ( cal.pointerType === "mouse" ) return;
    ts2naX = cal.clientX; ts2naY = cal.clientY;
    tif = window.setTimeout(() => { laqazisai = true; laqazi(cal); }, tboBar6q(N2TANUTIF));
  });
  kfe.addEventListener("pointermove", ( cal ) => {
    if ( Math.hypot(cal.clientX - ts2naX, cal.clientY - ts2naY) > N2TANUH6KUNI ) h2lTif();
  });
  for ( const calKsaka of [ "pointerup", "pointercancel", "pointerleave" ] as const ) kfe.addEventListener(calKsaka, h2lTif);
  kfe.addEventListener("contextmenu", ( cal ) => {
    cal.preventDefault();
    h2lTif();
    if ( !laqazisai ) laqazi(cal);
    laqazisai = ( cal as PointerEvent ).pointerType === "touch";
  });
  kfe.addEventListener("click", ( cal ) => {
    if ( !laqazisai ) return;
    laqazisai = false;
    cal.preventDefault();
    cal.stopImmediatePropagation();
  }, true);
}

export function ts2na(kfe: HTMLElement, hazegeni: {
  tseke?: ( e: PointerEvent ) => boolean;
  ts2naSaxe?: ( e: PointerEvent ) => void;
  ts2naB6teq: ( b6teqX: number, b6teqY: number ) => void;
  ts2naVekep2: ( kozui: number, sef4: number ) => void;
}): void {
  const n2k = new Map<number, { x: number; y: number }>();
  let kozui = 0o0;
  let xaqadiId: number | null = null;
  let tlakakaiX = 0o0, tlakakaiY = 0o0;
  const h6kuniInter = () => {
    const [ a, b ] = [ ...n2k.values() ];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  const catsaraKozunu = () => { kozui = n2k.size >= 0o2 ? h6kuniInter() : 0o0; };
  kfe.addEventListener("pointerdown", ( e ) => {
    if ( hazegeni.tseke && !hazegeni.tseke(e) ) return;
    n2k.set(e.pointerId, { x: e.clientX, y: e.clientY });
    catsaraKozunu();
    if ( n2k.size === 0o1 ) {
      xaqadiId = e.pointerId;
      tlakakaiX = e.clientX; tlakakaiY = e.clientY;
    } else {
      xaqadiId = null;
    }
    if ( hazegeni.ts2naSaxe ) hazegeni.ts2naSaxe(e);
  });
  kfe.addEventListener("pointermove", ( e ) => {
    if ( hazegeni.tseke && !hazegeni.tseke(e) ) return;
    if ( !n2k.has(e.pointerId) ) return;
    n2k.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if ( n2k.size >= 0o2 ) {
      const sef4 = h6kuniInter();
      if ( kozui > 0o0 ) hazegeni.ts2naVekep2(kozui, sef4);
      kozui = sef4;
      return;
    }
    if ( xaqadiId === null || e.pointerId !== xaqadiId ) return;
    hazegeni.ts2naB6teq(e.clientX - tlakakaiX, e.clientY - tlakakaiY);
    tlakakaiX = e.clientX; tlakakaiY = e.clientY;
  });
  const k3akakTamaVaxafan = ( e: PointerEvent ) => {
    n2k.delete(e.pointerId);
    catsaraKozunu();
    if ( n2k.size === 0o1 ) {
      const k1un2 = [ ...n2k.entries() ][0o0];
      xaqadiId = k1un2[0o0];
      tlakakaiX = k1un2[0o1].x; tlakakaiY = k1un2[0o1].y;
    } else {
      xaqadiId = null;
    }
  };
  kfe.addEventListener("pointerup", k3akakTamaVaxafan);
  kfe.addEventListener("pointercancel", k3akakTamaVaxafan);
}
