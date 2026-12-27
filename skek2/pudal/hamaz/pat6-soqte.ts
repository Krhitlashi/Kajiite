// ≺⧼ ſןᴜ ɭʃэ ɭʃɔ ʌ ſןᴜ ɭʃэ ʌ j͑ʃɜ ſ͕ɭƨɔ 🥾 ⧽≻
import * as THREE from "three";
import { p6zukaSkatolaCeqQan2k } from "../../p6kpu/hakox2q.js";
import { n2kFkabe } from "./haqoxa.js";
import { HAN2KKUKO1U, HAN2KTAFNASCE, HAN2KTIKPAT6, kf2CeqTlunak, s2karanuVem2, vefalVu } from "./han2k.js";
import type { CeqHax2pa, N2k3, S2karanu } from "./han2k.js";
import { NASCESEFI, TIKPAT6JUFU } from "./havecax2l.js";
import { qoxHax2pa } from "./soq.js";

type Pat6Qaroxema = readonly [ hax2paKek: number, kabJufu: number, kabL6da: number, ctaJufu: number, ctaL6da: number, sefi: number ];

// ⟪ ſןᴜ ɭʃэ ɭʃɔ 🥾 ⟫

const PAT6QAROXEMA: Pat6Qaroxema[] = [
  [ 0o0, -0o563/0o100, 0o2346/0o100, 0o13/0o2, 0o2415/0o100, 0o546/0o100 ], [ 0o1, -0o532/0o100, 0o21, 0o506/0o100, 0o2132/0o100, 0o523/0o100 ], [ 0o2, -0o506/0o100, 0o33/0o2, 0o463/0o100, 0o1615/0o100, 0o472/0o100 ],
  [ 0o3, -0o5, 0o1215/0o100, 0o463/0o100, 0o1332/0o100, 0o452/0o100 ], [ 0o4, -0o515/0o100, 0o7, 0o506/0o100, 0o1132/0o100, 0o11/0o2 ], [ 0o5, -0o555/0o100, 0o4, 0o563/0o100, 0o1006/0o100, 0o432/0o100 ],
  [ 0o6, -0o546/0o100, 0o155/0o100, 0o646/0o100, 0o715/0o100, 0o432/0o100 ], [ 0o7, -0o3, 0o1, 0o746/0o100, 0o646/0o100, 0o435/0o100 ], [ 0o10, 0o1, 0o1, 0o1055/0o100, 0o6, 0o443/0o100 ],
  [ 0o11, 0o5, 0o1, 0o1172/0o100, 0o523/0o100, 0o452/0o100 ], [ 0o12, 0o1032/0o100, 0o1, 0o13, 0o11/0o2, 0o432/0o100 ], [ 0o13, 0o1272/0o100, 0o106/0o100, 0o14, 0o7/0o2, 0o7/0o2 ], [ 0o14, 0o14, 0o132/0o100, 0o1432/0o100, 0o5/0o2, 0o2 ],
];
const PAT6VEK2FE = 0o30;

function pat6S2karanu( kek: number, l6da: number, jufu: number ): S2karanu {
  const pat6Vem2 = s2karanuVem2(l6da, 0o15, 0o6);
  const tikVem2 = pat6Vem2 * s2karanuVem2(jufu, TIKPAT6JUFU - 0o2, TIKPAT6JUFU + 0o2);
  return [ [ HAN2KTAFNASCE + kek, 0o1 - pat6Vem2 ], [ HAN2KKUKO1U + kek, pat6Vem2 - tikVem2 ], [ HAN2KTIKPAT6 + kek, tikVem2 ] ];
}

// ⟨ ſןᴜ ɭʃэ ʌ }ʃɹƽ 📃 ⟩
function pat6N2k( hax2paKek: number, tafkaq: number, h6tuni = 0o0 ): N2k3 {
  const [ , kabJufu, kabL6da, ctaJufu, ctaL6da, sefi ] = vefalVu(PAT6QAROXEMA, hax2paKek);
  const [ sefiVem2, ctaVem2 ] = n2kFkabe(tafkaq, 0o1, 0o1, 0o13/0o4);
  const h6tuniL2ha = Math.hypot(ctaJufu - kabJufu, ctaL6da - kabL6da) / 0o2;
  const vem2 = ctaVem2 * ( 0o1 + h6tuni / h6tuniL2ha );
  return [ sefiVem2 * ( sefi + h6tuni ), ( kabL6da + ctaL6da ) / 0o2 + ( ctaL6da - kabL6da ) / 0o2 * vem2,
    ( kabJufu + ctaJufu ) / 0o2 + ( ctaJufu - kabJufu ) / 0o2 * vem2 ];
}

const sefiH6tuni = ( kek: number, hakuk: N2k3[] ): N2k3[] =>
  hakuk.map(( [ sefi, l6da, jufu ] ) => [ sefi + ( kek === 0o0 ? -NASCESEFI : NASCESEFI ), l6da, jufu ]);

export function kf2Pat6Hakek(): { pat6: THREE.BufferGeometry; tokhaxHakek: THREE.BufferGeometry } {
  const pat6 = kf2CeqTlunak(), tokhax = kf2CeqTlunak();
  const kf2Hax2pa = ( kek: number, hakuk: N2k3[] ): CeqHax2pa => {
    const sost2L6da = hakuk.reduce(( l2ha, n2k ) => l2ha + n2k[0o1], 0o0) / hakuk.length;
    const sost2Jufu = hakuk.reduce(( l2ha, n2k ) => l2ha + n2k[0o2], 0o0) / hakuk.length;
    return { hakuk: sefiH6tuni(kek, hakuk), vem2: 0o0, s2karanu: pat6S2karanu(kek, sost2L6da, sost2Jufu) };
  };
  const fkabeN2k = ( hax2paKek: number, h6tuni: number, l6daH6tuni = 0o0 ): N2k3[] =>
    Array.from({ length: PAT6VEK2FE + 0o1 }, ( s2tona, bahaskek2 ) => {
      const [ sefi, l6da, jufu ] = pat6N2k(hax2paKek, ( bahaskek2 % PAT6VEK2FE ) / PAT6VEK2FE * Math.PI * 0o2, h6tuni);
      return [ sefi, l6da + l6daH6tuni, jufu ];
    });

  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const hahax2pa = Array.from({ length: 0o30 }, ( s2tona, bahaskek2 ) => kf2Hax2pa(kek, fkabeN2k(bahaskek2 / 0o2 + 0o1/0o4, 0o0)));
    pat6.tlunak([ ...hahax2pa, qoxHax2pa(hahax2pa[hahax2pa.length - 0o1]) ]);

    // ⟨ ſןᴜ ɭʃэ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟩
    const LAZATLAKA: [ h6tuni: number, l6da: number ][] = [
      [ -0o72/0o100, -0o3 ], [ -0o72/0o100, 0o1/0o4 ], [ -0o1/0o2, 0o46/0o100 ], [ 0o0, 0o52/0o100 ], [ 0o23/0o100, 0o315/0o1000 ], [ 0o35/0o100, -0o1/0o4 ], [ 0o35/0o100, -0o5/0o4 ], [ 0o23/0o100, -0o7/0o4 ], [ -0o63/0o1000, -0o2 ],
    ];
    const lazaHakuk = LAZATLAKA.map(( [ h6tuni, l6da ] ) => kf2Hax2pa(kek, fkabeN2k(0o0, h6tuni, l6da)));
    tokhax.tlunak(lazaHakuk);
    pat6.tlunak([ lazaHakuk[0o0], qoxHax2pa(lazaHakuk[0o0]) ], -0o1);

    // ⟨ ſןᴜ ɭʃэ ʌ ſɭɜ ſɭ,w 📃 ⟩
    const KOZUQAROXEMA: [ jufu: number, sefi: number ][] = [
      [ -0o623/0o100, 0o3/0o2 ], [ -0o6, 0o272/0o100 ], [ -0o5, 0o406/0o100 ], [ -0o3, 0o446/0o100 ], [ 0o0, 0o455/0o100 ], [ 0o4, 0o466/0o100 ], [ 0o7, 0o472/0o100 ], [ 0o11, 0o455/0o100 ], [ 0o1263/0o100, 0o4 ], [ 0o14, 0o3 ], [ 0o1455/0o100, 0o3/0o2 ],
    ];
    const kozu = KOZUQAROXEMA.map(( [ jufu, sefi ] ) => kf2Hax2pa(kek, Array.from({ length: PAT6VEK2FE + 0o1 }, ( s2tona, bahaskek2 ) => {
      const [ kozuSefi, kozuL6da ] = n2kFkabe(( bahaskek2 % PAT6VEK2FE ) / PAT6VEK2FE * Math.PI * 0o2, sefi, 0o72/0o100, 0o5);
      return [ kozuSefi, 0o72/0o100 + kozuL6da, jufu ] as N2k3;
    })));
    tokhax.tlunak([ qoxHax2pa(kozu[0o0]), ...kozu, qoxHax2pa(kozu[kozu.length - 0o1]) ]);

    // ⟨ ſןᴜ ɭʃэ ʌ ſɭɔƽ 📃 ⟩
    const LUPVEK2FE = 0o40;
    const lupTlaka: [ number, number ][] = [ [ -0o35/0o100, -0o1/0o4 ], [ -0o315/0o1000, 0o35/0o100 ], [ 0o315/0o1000, 0o35/0o100 ], [ 0o35/0o100, -0o1/0o4 ] ];
    const lup = lupTlaka.map(( [ sefiVem2, h6tuni ] ) => Array.from({ length: LUPVEK2FE + 0o1 }, ( s2tona, bahaskek2 ) => {
      const [ sefi, jufu ] = n2kFkabe(( bahaskek2 % LUPVEK2FE ) / LUPVEK2FE * Math.PI * 0o2, 0o50/0o100 + sefiVem2 / 0o4, 0o135/0o100 + sefiVem2, 0o3);
      return pat6N2k(0o35/0o4 - jufu, Math.PI / 0o2 - sefi, h6tuni);
    }));
    const lupHax2pa = lup.map(( hakuk ): CeqHax2pa => ( { hakuk: sefiH6tuni(kek, hakuk), vem2: 0o0,
      s2karanu: pat6S2karanu(kek, 0o5, TIKPAT6JUFU - 0o1) } ));
    tokhax.tlunak([ ...lupHax2pa, lupHax2pa[0o0] ], -0o1);
  }
  const hahazace = [ pat6.kf2Ceq(), tokhax.kf2Ceq() ];
  for ( const hazace of hahazace ) p6zukaSkatolaCeqQan2k(hazace, 0o1/0o40);
  return { pat6: hahazace[0o0], tokhaxHakek: hahazace[0o1] };
}
