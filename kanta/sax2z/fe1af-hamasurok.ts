// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɔ ſᶘᴜ ſȷᴜ̩ ŋᷠᴜ j͑ʃw ɽ͑ʃ'ɜƽ 📃 ⧽≻

import { XA3EHAMASUROKVEM2 } from "../../skek2/pudal/xa3e/fe1af/g2b2.js";
import type { TsiicaHamasurok } from "../../skek2/pudal/xa3e/fe1af/g2b2.js";
import type { PagaKanta } from "../../skek2/pudal/pudal-hahunaq.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";

export interface HatsiicaPusaHasukf2qani {
  hat6keqSak: S2qena[];
  hapaga: PagaKanta;
  masax2z: () => { x: number; z: number };
  tsekeVaxafaKata: () => boolean;
}

export interface HatsiicaHamasurok {
  lap2l( x: number, z: number ): readonly TsiicaHamasurok[];
}

export function kf2HerbaHamasurok( hasukf2qani: HatsiicaPusaHasukf2qani ): HatsiicaHamasurok {
  const { hat6keqSak, hapaga, masax2z, tsekeVaxafaKata } = hasukf2qani;
  const tsiicaPusa: TsiicaHamasurok[] = [
    { raq: 0o0, kaq: 0o0 }, { raq: 0o0, kaq: 0o0 }, { raq: 0o0, kaq: 0o0 }, { raq: 0o0, kaq: 0o0 },
  ];
  const hatsiicaHamasurok: TsiicaHamasurok[] = [];
  const PUSAVIDO = 0o3000;
  const PUSAVIDO2 = PUSAVIDO * PUSAVIDO;
  const herbaHaqarSefini = [ 0o0, 0o0, 0o0, 0o0 ];
  const herbaHaqarL6da = [ 0o0, 0o0, 0o0, 0o0 ];
  const herbaHaqarH6kuni = [ 0o0, 0o0, 0o0, 0o0 ];
  let herbaN2k = 0o0;

  function herbaSaxe( pukazSefini: number, pukazL6da: number, h6kuniK2fe: number ): void {
    if ( herbaN2k === XA3EHAMASUROKVEM2 && h6kuniK2fe >= herbaHaqarH6kuni[XA3EHAMASUROKVEM2 - 0o1] ) return;
    let kek = Math.min(herbaN2k, XA3EHAMASUROKVEM2 - 0o1);
    while ( kek > 0o0 && herbaHaqarH6kuni[kek - 0o1] > h6kuniK2fe ) {
      herbaHaqarH6kuni[kek] = herbaHaqarH6kuni[kek - 0o1];
      herbaHaqarSefini[kek] = herbaHaqarSefini[kek - 0o1];
      herbaHaqarL6da[kek] = herbaHaqarL6da[kek - 0o1];
      kek--;
    }
    herbaHaqarH6kuni[kek] = h6kuniK2fe;
    herbaHaqarSefini[kek] = pukazSefini;
    herbaHaqarL6da[kek] = pukazL6da;
    if ( herbaN2k < XA3EHAMASUROKVEM2 ) herbaN2k++;
  }

  let tlakakaiSefini = NaN, tlakakaiL6da = NaN, tlakakaiKata = false;
  function lap2l( pukazSefini: number, pukazL6da: number ): readonly TsiicaHamasurok[] {
    const surKata = tsekeVaxafaKata();
    if ( pukazSefini === tlakakaiSefini && pukazL6da === tlakakaiL6da && surKata === tlakakaiKata ) return hatsiicaHamasurok;
    tlakakaiSefini = pukazSefini; tlakakaiL6da = pukazL6da; tlakakaiKata = surKata;
    hatsiicaHamasurok.length = 0o0;
    // ⟨ ſ͔ɭᴜ ȏŋᷠꞇ 📃 ⟩
    if ( surKata ) {
      const herba = tsiicaPusa[0o0];
      const raqa = masax2z();
      herba.raq = raqa.x;
      herba.kaq = raqa.z;
      hatsiicaHamasurok.push(herba);
    }
    herbaN2k = 0o0;
    for ( const hat6keq of hat6keqSak ) {
      if ( !hat6keq.hate.visible ) continue;
      const dx = hat6keq.hate.position.x - pukazSefini, dz = hat6keq.hate.position.z - pukazL6da;
      const h6kuniK2fe = dx * dx + dz * dz;
      if ( h6kuniK2fe < PUSAVIDO2 ) herbaSaxe(hat6keq.hate.position.x, hat6keq.hate.position.z, h6kuniK2fe);
    }
    for ( const hapaq of hapaga.hapaga ) {
      const dx = hapaq.hate2.position.x - pukazSefini, dz = hapaq.hate2.position.z - pukazL6da;
      const h6kuniK2fe = dx * dx + dz * dz;
      if ( h6kuniK2fe < PUSAVIDO2 ) herbaSaxe(hapaq.hate2.position.x, hapaq.hate2.position.z, h6kuniK2fe);
    }
    const haf = Math.min(herbaN2k, XA3EHAMASUROKVEM2 - hatsiicaHamasurok.length);
    for ( let kek = 0o0; kek < haf; kek++ ) {
      const herba = tsiicaPusa[hatsiicaHamasurok.length];
      herba.raq = herbaHaqarSefini[kek];
      herba.kaq = herbaHaqarL6da[kek];
      hatsiicaHamasurok.push(herba);
    }
    return hatsiicaHamasurok;
  }

  return { lap2l };
}
