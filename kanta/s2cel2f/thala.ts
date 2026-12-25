export function kf2Thala(ksaka: HTMLElement, hatC2h2: HTMLElement[], catsiinaKu3a?: () => void, sukf2qita?: boolean, weh2?: string): HTMLElement {
  const thala = document.createElement("thala");
  thala.className = "sukf2qthala";
  if ( weh2 ) thala.dataset.weh2 = weh2;
  const soq = document.createElement("ciihii");
  const hatKafas = hatC2h2.filter( kek => kek instanceof HTMLCanvasElement );
  soq.append(...hatC2h2.filter( kek => !( kek instanceof HTMLCanvasElement ) ));
  thala.append(ksaka, ...hatKafas, soq);
  if ( sukf2qita !== undefined ) {
    thala.classList.toggle("sukf2qita", sukf2qita);
    thala.setAttribute("aria-pressed", String(sukf2qita));
  }
  if ( catsiinaKu3a ) thala.addEventListener("click", catsiinaKu3a);
  else thala.classList.add("nece3e");
  return thala;
}

export function kf2KsakaSak(ksakaNom: string): HTMLParagraphElement {
  const ksakaSak = document.createElement("p");
  ksakaSak.className = "ksaka";
  ksakaSak.textContent = ksakaNom;
  return ksakaSak;
}
