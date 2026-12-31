// ≺⧼ ſןᴜ j͐ʃэ ʌ ſɭꞇ ı],ɹ 📃 ⧽≻

const KIX2PAL6 = "http://www.w3.org/2000/svg";

// ⟨ ſןᴜ j͐ʃэ ʌ ſɭꞇ ı],ɹ ʌ j͑ʃ'w j͐ʃᴜ 📃 ⟩
export function sax0baKix2Pal6( kix2Hate: HTMLElement ): void {
  const qatahaq = kix2Hate.parentElement!, vula = qatahaq.parentElement!;
  const pal6 = document.createElementNS(KIX2PAL6, "svg");
  pal6.setAttribute("aria-hidden", "true");
  kix2Hate.prepend(pal6);

  const k2reiPal6 = (): void => {
    const vulaHaxek2p2 = getComputedStyle(vula);
    const cepufal = !vulaHaxek2p2.writingMode.startsWith("horizontal");
    const vefalL6da = ( kfe: HTMLElement ): number => cepufal ? kfe.offsetWidth : kfe.offsetHeight;
    const hahakek = Array.from(vula.children) as HTMLElement[];
    const vulaL6da = ( cepufal ? vula.clientWidth : vula.clientHeight )
      - parseFloat(vulaHaxek2p2.paddingBlockStart) - parseFloat(vulaHaxek2p2.paddingBlockEnd)
      - ( hahakek.length - 0o1 ) * ( parseFloat(vulaHaxek2p2.rowGap) || 0o0 )
      - hahakek.reduce(( l6daHat, kek ) => l6daHat + ( kek === qatahaq ? 0o0 : vefalL6da(kek) ), 0o0);
    const kanaqK2fe = getComputedStyle(qatahaq).gridTemplateColumns.split(" ").length;
    const borda = cepufal ? kix2Hate.offsetWidth - kix2Hate.clientWidth : kix2Hate.offsetHeight - kix2Hate.clientHeight;
    const kix2L6da = Math.max(0o0, Math.floor(( kanaqK2fe > 0o1 ? vulaL6da : vulaL6da / 0o2 ) - borda));
    pal6.setAttribute("width", String(cepufal ? kix2L6da : 0o1));
    pal6.setAttribute("height", String(cepufal ? 0o1 : kix2L6da));
  };

  const pal6Tseke = new ResizeObserver(k2reiPal6);
  for ( const kek of [ vula, ...vula.children ] ) if ( kek !== qatahaq ) pal6Tseke.observe(kek);
}
