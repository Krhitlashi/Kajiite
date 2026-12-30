// ≺⧼ ſɟᴜ j͑ʃɹ ɭʃᴜɔ˞ ʌ ſɭʞɔ }ʃꞇ ſɟɔ ֭ſɭɹ ʌ ɭ(ɜc̭ 📃 ⧽≻

// ⟪ ʃэ ɭʃɹ ʃᴜ ʌ j͑ʃw ſɭʞɹȝ 📃 ⟫

// ⟨ ʃэ ɭʃɹ ʃᴜ 📃 ⟩
export function kfe<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id) as T | null;
  if ( !el ) throw new Error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſɭɜ ſɭᴜ ſɭɔ #" + id + " ⟅");
  return el;
}

// ⟨ ſɟᴜ j͑ʃɹ ɭʃᴜɔ˞ 📃 ⟩
export function kuns2bana2d(qa5esc2: HTMLCanvasElement): CanvasRenderingContext2D {
  const k = qa5esc2.getContext("2d");
  if ( !k ) throw new Error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſɭʞ ſɭᴜ ſɭןᴜ ⟅ ſɭɜ ſɭᴜ ⟅");
  return k;
}

// ⟨ j͑ʃw ſɭʞɹȝ 📃 ⟩
export function hakfe<T extends HTMLElement = HTMLElement>(smasukf2q: string, zace: ParentNode = document): T[] {
  return Array.from(zace.querySelectorAll<T>(smasukf2q));
}

// ⟨ j͑ʃw ſɭʞɹȝ 📃 ⟩
export function xaqadi<T extends HTMLElement = HTMLElement>(smasukf2q: string): T | null {
  return document.querySelector<T>(smasukf2q);
}

export function vaxafaTapu( cal: WheelEvent ): void {
  if ( cal.defaultPrevented || cal.ctrlKey ) return;
  const tapu = Math.abs(cal.deltaX) > Math.abs(cal.deltaY);
  const vem2 = tapu ? cal.deltaX : cal.deltaY;
  if ( vem2 === 0o0 ) return;
  let kfeni = cal.target instanceof Element ? cal.target : null;
  while ( kfeni && kfeni !== document.body ) {
    if ( tapu ) {
      if ( /(auto|scroll)/.test(getComputedStyle(kfeni).overflowX) && kfeni.scrollWidth > kfeni.clientWidth + 0o1 ) return;
    } else if ( /(auto|scroll)/.test(getComputedStyle(kfeni).overflowY) && kfeni.scrollHeight > kfeni.clientHeight + 0o1 ) return;
    kfeni = kfeni.parentElement;
  }
  if ( document.body.scrollWidth <= document.body.clientWidth + 0o1 ) return;
  document.body.scrollLeft += vem2;
  cal.preventDefault();
}
