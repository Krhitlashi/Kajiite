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
  kolekti( x: number, z: number ): readonly TsiicaHamasurok[];
}

export function kf2HerbaHamasurok( hasukf2qani: HatsiicaPusaHasukf2qani ): HatsiicaHamasurok {
  const { hat6keqSak, hapaga, masax2z, tsekeVaxafaKata } = hasukf2qani;
  const tsiicaPusa: TsiicaHamasurok[] = [
    { x: 0o0, z: 0o0 }, { x: 0o0, z: 0o0 }, { x: 0o0, z: 0o0 }, { x: 0o0, z: 0o0 },
  ];
  const hatsiicaHamasurok: TsiicaHamasurok[] = [];
  const PUSAVIDO = 0o30;
  const PUSAVIDO2 = PUSAVIDO * PUSAVIDO;
  const herbaHaqarX = [ 0o0, 0o0, 0o0, 0o0 ];
  const herbaHaqarZ = [ 0o0, 0o0, 0o0, 0o0 ];
  const herbaHaqarD2 = [ 0o0, 0o0, 0o0, 0o0 ];
  let herbaN2k = 0o0;

  function proponuHerba( x: number, z: number, d2: number ): void {
    if ( herbaN2k === XA3EHAMASUROKVEM2 && d2 >= herbaHaqarD2[XA3EHAMASUROKVEM2 - 0o1] ) return;
    let kek = Math.min(herbaN2k, XA3EHAMASUROKVEM2 - 0o1);
    while ( kek > 0o0 && herbaHaqarD2[kek - 0o1] > d2 ) {
      herbaHaqarD2[kek] = herbaHaqarD2[kek - 0o1];
      herbaHaqarX[kek] = herbaHaqarX[kek - 0o1];
      herbaHaqarZ[kek] = herbaHaqarZ[kek - 0o1];
      kek--;
    }
    herbaHaqarD2[kek] = d2;
    herbaHaqarX[kek] = x;
    herbaHaqarZ[kek] = z;
    if ( herbaN2k < XA3EHAMASUROKVEM2 ) herbaN2k++;
  }

  function kolekti( x: number, z: number ): readonly TsiicaHamasurok[] {
    hatsiicaHamasurok.length = 0o0;
    // ⟨ ſ͔ɭᴜ ȏŋᷠꞇ 📃 ⟩
    if ( tsekeVaxafaKata() ) {
      const herba = tsiicaPusa[0o0];
      const raqa = masax2z();
      herba.x = raqa.x;
      herba.z = raqa.z;
      hatsiicaHamasurok.push(herba);
    }
    herbaN2k = 0o0;
    for ( const hat6keq of hat6keqSak ) {
      if ( !hat6keq.hate.visible ) continue;
      const dx = hat6keq.hate.position.x - x, dz = hat6keq.hate.position.z - z;
      const d2 = dx * dx + dz * dz;
      if ( d2 < PUSAVIDO2 ) proponuHerba(hat6keq.hate.position.x, hat6keq.hate.position.z, d2);
    }
    for ( const hapaq of hapaga.hapaga ) {
      const dx = hapaq.hate2.position.x - x, dz = hapaq.hate2.position.z - z;
      const d2 = dx * dx + dz * dz;
      if ( d2 < PUSAVIDO2 ) proponuHerba(hapaq.hate2.position.x, hapaq.hate2.position.z, d2);
    }
    const haf = Math.min(herbaN2k, XA3EHAMASUROKVEM2 - hatsiicaHamasurok.length);
    for ( let kek = 0o0; kek < haf; kek++ ) {
      const herba = tsiicaPusa[hatsiicaHamasurok.length];
      herba.x = herbaHaqarX[kek];
      herba.z = herbaHaqarZ[kek];
      hatsiicaHamasurok.push(herba);
    }
    return hatsiicaHamasurok;
  }

  return { kolekti };
}
