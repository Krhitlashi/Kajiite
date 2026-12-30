// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɜȝ 📃 ⧽≻

import * as THREE from "three";
import { HAN2KKTOP2, HAN2KZ23U, HAN2KWOPO, HAN2KKNECE, HAN2KTAFKNECE, HAN2KZAZ, HAN2KNASCE,
  HAN2KTAFNASCE, HAN2KKUKO1U, HAN2KTIKPAT6, kf2CeqTlunak, kf2Fkabe, kf2S2karanu, s2karanuVem2 } from "./han2k.js";
import type { CeqHax2pa, S2karanu } from "./han2k.js";
import { KNECEL6DA, KNECESEFI, NASCESEFI, PAT6L6DA, SASAY,
  TAFANITAMCESAIL6DA, TAFKNECEL6DA, ZAZL6DA } from "./havecax2l.js";

type SoqQaroxema = readonly [ l6da: number, sefi: number, jufu: number, jufuSost2: number ];

// ⟨ ſɭɜ ı],ɹȝ ʌ }ʃɹƽ 📃 ⟩

export const s2karanuSoqCeq = ( l6da: number ): S2karanu =>
  kf2S2karanu(HAN2KKTOP2, HAN2KZ23U, s2karanuVem2(l6da, 0o101, 0o121));

export function s2karanuKnece( kek: number, l6da: number ): S2karanu {
  const tafknece = KNECEL6DA + TAFKNECEL6DA, zaz = tafknece + ZAZL6DA;
  return l6da > tafknece - 0o6
    ? kf2S2karanu(HAN2KKNECE + kek, HAN2KTAFKNECE + kek, s2karanuVem2(l6da, tafknece + 0o4, tafknece - 0o4))
    : kf2S2karanu(HAN2KTAFKNECE + kek, HAN2KZAZ + kek, s2karanuVem2(l6da, zaz + 0o2, zaz - 0o2));
}

export function s2karanuNasce( kek: number, l6da: number ): S2karanu {
  const tafnasce = SASAY + TAFANITAMCESAIL6DA;
  if ( l6da > SASAY - 0o16 ) return kf2S2karanu(HAN2KKTOP2, HAN2KNASCE + kek, s2karanuVem2(l6da, SASAY + 0o2, SASAY - 0o14));
  if ( l6da > PAT6L6DA + 0o10 ) return kf2S2karanu(HAN2KNASCE + kek, HAN2KTAFNASCE + kek, s2karanuVem2(l6da, tafnasce + 0o6, tafnasce - 0o6));
  return kf2S2karanu(HAN2KTAFNASCE + kek, HAN2KKUKO1U + kek, s2karanuVem2(l6da, PAT6L6DA + 0o4, PAT6L6DA - 0o2));
}

// ⟨ j͑ʃɜȝ 📃 ⟩

const SOQQAROXEMA: SoqQaroxema[] = [
  [ 0o135, 0o455/0o100, 0o455/0o100, -0o1/0o2 ], [ 0o267/0o2, 0o615/0o100, 0o5, -0o1/0o2 ], [ 0o132, 0o1063/0o100, 0o532/0o100, -0o1/0o4 ], [ 0o130, 0o13, 0o563/0o100, 0o0 ],
  [ 0o253/0o2, 0o27/0o2, 0o623/0o100, 0o0 ], [ 0o122, 0o1246/0o100, 0o663/0o100, 0o1/0o4 ], [ 0o116, 0o1155/0o100, 0o655/0o100, 0o1/0o4 ], [ 0o111, 0o1055/0o100, 0o606/0o100, 0o0 ],
  [ 0o105, 0o1046/0o100, 0o606/0o100, 0o0 ], [ 0o101, 0o1115/0o100, 0o15/0o2, -0o1/0o4 ], [ 0o75, 0o1155/0o100, 0o672/0o100, -0o1/0o2 ], [ 0o71, 0o1132/0o100, 0o646/0o100, -0o1/0o4 ], [ 0o153/0o2, 0o6, 0o5, 0o0 ],
];

const KNECEQAROXEMA: SoqQaroxema[] = [
  [ 0o547/0o4, 0o3/0o2, 0o3/0o2, 0o0 ], [ 0o131, 0o13/0o4, 0o13/0o4, 0o0 ], [ 0o126, 0o4, 0o4, 0o0 ], [ 0o122, 0o372/0o100, 0o4, 0o0 ], [ 0o114, 0o7/0o2, 0o355/0o100, 0o1/0o4 ], [ 0o107, 0o306/0o100, 0o323/0o100, 0o0 ],
  [ 0o104, 0o3, 0o315/0o100, -0o1/0o4 ], [ 0o101, 0o306/0o100, 0o315/0o100, 0o0 ], [ 0o76, 0o306/0o100, 0o315/0o100, 0o1/0o4 ], [ 0o71, 0o5/0o2, 0o255/0o100, 0o1/0o4 ], [ 0o65, 0o2, 0o232/0o100, 0o1/0o4 ], [ 0o63, 0o155/0o100, 0o215/0o100, 0o1/0o4 ],
];

const NASCEQAROXEMA: SoqQaroxema[] = [
  [ 0o77, 0o3, 0o4, 0o0 ], [ 0o74, 0o463/0o100, 0o555/0o100, -0o1/0o4 ], [ 0o67, 0o5, 0o563/0o100, -0o1/0o4 ], [ 0o60, 0o446/0o100, 0o515/0o100, 0o1/0o4 ], [ 0o50, 0o4, 0o11/0o2, 0o1/0o4 ],
  [ 0o43, 0o355/0o100, 0o406/0o100, 0o1/0o2 ], [ 0o37, 0o346/0o100, 0o372/0o100, 0o1/0o4 ], [ 0o32, 0o355/0o100, 0o406/0o100, -0o1/0o2 ], [ 0o25, 0o7/0o2, 0o372/0o100, -0o1/0o2 ], [ 0o16, 0o255/0o100, 0o3, -0o1/0o4 ],
  [ 0o10, 0o246/0o100, 0o3, -0o1/0o4 ],
];

const PAT6QAROXEMA: [ jufu: number, sefi: number, l6da: number ][] = [
  [ -0o5, 0o3/0o2, 0o4 ], [ -0o4, 0o255/0o100, 0o7 ], [ -0o1, 0o3, 0o11 ], [ 0o2, 0o315/0o100, 0o10 ], [ 0o13/0o2, 0o355/0o100, 0o5 ], [ 0o21/0o2, 0o355/0o100, 0o7/0o2 ], [ 0o25/0o2, 0o5/0o2, 0o13/0o4 ],
];

// ⟨ ſɟɔȝ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function hac2qHax2pa( qaroxemaHakek: readonly SoqQaroxema[], sefiSost2: number, fkabeVek2fe: number,
  s2karanu: ( l6da: number ) => S2karanu, vap6zukani = 0o2 ): CeqHax2pa[] {
  return qaroxemaHakek.map(([ l6da, sefi, jufu, jufuSost2 ]) => ( {
    hakuk: kf2Fkabe([ sefiSost2, l6da, jufuSost2 ], sefi, jufu, vap6zukani, fkabeVek2fe), vem2: 0o0, s2karanu: s2karanu(l6da) } ));
}

// ⟨ ſɭɜ ı],ɹȝ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function qoxHax2pa( hax2pa: CeqHax2pa ): CeqHax2pa {
  const sost2 = [ 0o0, 0o0, 0o0 ], kol2nu = hax2pa.hakuk.length - 0o1;
  for ( let bahaskek2 = 0o0; bahaskek2 < kol2nu; bahaskek2++ )
    for ( let kek = 0o0; kek < 0o3; kek++ ) sost2[kek] += hax2pa.hakuk[bahaskek2][kek] / kol2nu;
  return { ...hax2pa, hakuk: hax2pa.hakuk.map(() => [ sost2[0o0], sost2[0o1], sost2[0o2] ]) };
}

export function kf2SoqCeq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o24;
  const ceq = kf2CeqTlunak();
  const tlunakQox = ( hahax2pa: CeqHax2pa[] ): void =>
    ceq.tlunak([ qoxHax2pa(hahax2pa[0o0]), ...hahax2pa, qoxHax2pa(hahax2pa[hahax2pa.length - 0o1]) ]);
  tlunakQox(hac2qHax2pa(SOQQAROXEMA, 0o0, fkabeVek2fe + 0o4, s2karanuSoqCeq));
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const c2w2q = kek === 0o0 ? -0o1 : 0o1;
    tlunakQox(hac2qHax2pa(KNECEQAROXEMA, c2w2q * KNECESEFI, fkabeVek2fe, l6da => s2karanuKnece(kek, l6da)));
    tlunakQox(hac2qHax2pa(NASCEQAROXEMA, c2w2q * NASCESEFI, fkabeVek2fe, l6da => s2karanuNasce(kek, l6da)));
    const hapat6 = PAT6QAROXEMA.map(([ jufu, sefi, l6da ]): CeqHax2pa => ( {
      hakuk: kf2Fkabe([ 0o0, 0o0, 0o0 ], sefi, l6da / 0o2 - 0o3/0o4, 0o3, fkabeVek2fe)
        .map(([ fkabeSefi, , fkabeL6da ]) => [ c2w2q * NASCESEFI + fkabeSefi, l6da / 0o2 + 0o3/0o4 + fkabeL6da, jufu ]),
      vem2: 0o0, s2karanu: kf2S2karanu(HAN2KKUKO1U + kek, HAN2KTIKPAT6 + kek, s2karanuVem2(jufu, 0o5, 0o10)) } ));
    tlunakQox(hapat6);
  }
  return ceq.kf2Ceq();
}

export function kf2Laz(): THREE.BufferGeometry {
  const ceq = kf2CeqTlunak();
  const LAZQAROXEMA: SoqQaroxema[] = [
    [ 0o317/0o2, 0o500/0o100, 0o460/0o100, -0o226/0o100 ], [ 0o314/0o2, 0o500/0o100, 0o432/0o100, -0o172/0o100 ], [ 0o311/0o2, 0o500/0o100, 0o401/0o100, -0o132/0o100 ], [ 0o615/0o4, 0o501/0o100, 0o501/0o100, -0o7/0o100 ], [ 0o613/0o4, 0o502/0o100, 0o542/0o100, 0o34/0o100 ],
    [ 0o611/0o4, 0o502/0o100, 0o603/0o100, 0o75/0o100 ], [ 0o606/0o4, 0o500/0o100, 0o555/0o100, 0o52/0o100 ], [ 0o141, 0o477/0o100, 0o536/0o100, 0o34/0o100 ], [ 0o140, 0o476/0o100, 0o513/0o100, 0o10/0o100 ], [ 0o137, 0o475/0o100, 0o472/0o100, -0o15/0o100 ],
    [ 0o135, 0o455/0o100, 0o463/0o100, -0o1/0o4 ], [ 0o133, 0o532/0o100, 0o515/0o100, -0o1/0o4 ], [ 0o263/0o2, 0o6, 0o13/0o2, -0o1/0o4 ],
  ];
  ceq.tlunak(hac2qHax2pa(LAZQAROXEMA, 0o0, 0o60, l6da => kf2S2karanu(HAN2KZ23U, HAN2KWOPO, s2karanuVem2(l6da, 0o133, 0o143))), 0o1, () => 0o0);
  return ceq.kf2Ceq();
}
