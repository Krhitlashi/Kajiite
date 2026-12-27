// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { H6W6AC2Q, h6w6aP2somani, musoteCtaSost2 } from "./h6w6.js";
import { C2H2L6DA, C2H2YMALKMARO, KNECEL6DA, KNECESEFI, MUSOTEL6DA, MUSOTEKOZONUL6DA, NASCESEFI } from "./havecax2l.js";
import { HAN2KKNECE, HAN2KKTOP2, HAN2KTAFKNECE, HAN2KZ23U, kf2CeqTlunak, vefalVu } from "./han2k.js";
import type { CeqHax2pa, N2k3 } from "./han2k.js";
import { hac2qHax2pa, qoxHax2pa, s2karanuKnece, s2karanuNasce, s2karanuSoqCeq } from "./soq.js";

type MusoteQaroxema = readonly [ l6da: number, sefi: number, jufu: number ];

// ⟨ ſ͕ɭᴜ }ʃɹƽ 📃 ⟩

const MUSOTEQAROXEMA: MusoteQaroxema[] = [
  [ 0o40, 0o21, 0o16 ], [ 0o44, 0o2015/0o100, 0o1532/0o100 ], [ 0o52, 0o17, 0o1432/0o100 ], [ 0o60, 0o1572/0o100, 0o1332/0o100 ], [ 0o66, 0o1472/0o100, 0o25/0o2 ],
  [ 0o74, 0o14, 0o1155/0o100 ], [ 0o102, 0o1263/0o100, 0o1063/0o100 ], [ 0o107, 0o1215/0o100, 0o1023/0o100 ], [ 0o114, 0o1255/0o100, 0o21/0o2 ], [ 0o120, 0o1346/0o100, 0o1072/0o100 ], [ 0o247/0o2, 0o31/0o2, 0o1063/0o100 ],
  [ 0o126, 0o1463/0o100, 0o1032/0o100 ], [ 0o130, 0o1423/0o100, 0o763/0o100 ], [ 0o13163/0o100, 0o1263/0o100, 0o715/0o100 ], [ 0o13323/0o100, 0o1063/0o100, 0o655/0o100 ], [ 0o13446/0o100, 0o706/0o100, 0o623/0o100 ],
];

const musoteFkabe = ( sefi: number, l6da: number, jufu: number, fkabeVek2fe: number, p2somani = 0o0 ): N2k3[] =>
  Array.from({ length: fkabeVek2fe + 0o1 }, ( s2tona, bahaskek2 ) => {
    const tafkaq = ( p2somani + ( 0o1 - 0o2 * p2somani ) * bahaskek2 / fkabeVek2fe ) * Math.PI * 0o2;
    return [ Math.sin(tafkaq) * sefi, l6da, Math.cos(tafkaq) * jufu ] as N2k3;
  });

function k2fTafkaqFkabe( hahax2pa: CeqHax2pa[], bahaskek2Kozonu: number, bahaskek2Koto: number ): void {
  const [ saxe, koto ] = hahax2pa;
  const kozonu = new THREE.Vector3(...saxe.hakuk[bahaskek2Kozonu]);
  const soqteC2w2q = new THREE.Vector3(...saxe.hakuk[bahaskek2Koto]).sub(kozonu).normalize();
  const hax2paC2w2q = new THREE.Vector3(...koto.hakuk[bahaskek2Kozonu]).sub(kozonu).normalize();
  const p2somani = ( Math.PI - Math.acos(Math.max(-0o1, Math.min(0o1, soqteC2w2q.dot(hax2paC2w2q)))) ) / 0o2;
  const h6tuni = H6W6AC2Q / Math.tan(p2somani);
  const sost2 = soqteC2w2q.clone().add(hax2paC2w2q).normalize();
  saxe.hakuk[bahaskek2Kozonu] = kozonu.clone().addScaledVector(sost2, H6W6AC2Q / Math.sin(p2somani) - H6W6AC2Q).toArray();
  saxe.hakuk[bahaskek2Koto] = kozonu.clone().addScaledVector(soqteC2w2q, h6tuni).toArray();
  koto.hakuk[bahaskek2Kozonu] = kozonu.clone().addScaledVector(hax2paC2w2q, h6tuni).toArray();
}

export function kf2H6w6MusoteCeq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o50;
  const HAL6DA = [ 0o40, 0o42, 0o45, 0o51, 0o55, 0o61, 0o65, 0o71, 0o75, 0o101, 0o105, 0o111, 0o115, 0o241/0o2, 0o247/0o2, 0o126, 0o130, 0o13163/0o100, 0o13323/0o100, 0o13446/0o100 ];
  const hahax2pa = HAL6DA.map(( l6da ): CeqHax2pa => {
    const vepat6 = ( l6da - MUSOTEKOZONUL6DA ) / MUSOTEL6DA;
    const [ , sefi, jufu ] = vefalVu(MUSOTEQAROXEMA, l6da);
    const p2somani = h6w6aP2somani(vepat6);
    const hakuk = musoteFkabe(sefi, l6da, jufu, fkabeVek2fe, p2somani).map(( [ n2kSefi, , n2kJufu ], bahaskek2 ) => {
      const tafkaq = ( p2somani + ( 0o1 - 0o2 * p2somani ) * bahaskek2 / fkabeVek2fe ) * Math.PI * 0o2;
      return [ n2kSefi, l6da + musoteCtaSost2(tafkaq, vepat6), n2kJufu ] as N2k3;
    });
    return { hakuk, vem2: vepat6, s2karanu: s2karanuSoqCeq(l6da) };
  });
  k2fTafkaqFkabe(hahax2pa, 0o0, 0o1);
  k2fTafkaqFkabe(hahax2pa, fkabeVek2fe, fkabeVek2fe - 0o1);

  // ⟨ j͐ʃᴜƴ 📃 ⟩
  const LAZQAROXEMA: [ l6da: number, ka5ik: number, vem2: number ][] = [
    [ 0o13546/0o100, 0o632/0o100, 0o76/0o100 ], [ 0o13646/0o100, 0o575/0o100, 0o76/0o100 ], [ 0o13755/0o100, 0o563/0o100, 0o77/0o100 ], [ 0o14015/0o100, 0o543/0o100, 0o77/0o100 ],
    [ 0o14006/0o100, 0o25/0o4, 0o100/0o100 ], [ 0o275/0o2, 0o506/0o100, 0o1 ],
  ];
  for ( const [ l6da, ka5ik, vem2 ] of LAZQAROXEMA )
    hahax2pa.push({ hakuk: musoteFkabe(ka5ik, l6da, ka5ik, fkabeVek2fe)
      .map(( [ sefi, n2kL6da, jufu ] ) => [ sefi, n2kL6da - 0o3/0o4 * ( jufu / ka5ik + 0o1 ) / 0o2, jufu - 0o1/0o4 ]),
      vem2, s2karanu: [ [ HAN2KZ23U, 0o1 ] ] });
  const ceq = kf2CeqTlunak();
  ceq.tlunak(hahax2pa);
  return ceq.kf2Ceq();
}

export function kf2C2h2Ceq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o40, CTASOST2 = 0o10, H6TUNI = 0o106/0o100;
  const HAL6DA = [ 0o45, 0o50, 0o54, 0o60, 0o64, 0o71, 0o76, 0o103, 0o110, 0o115, 0o121, 0o124, 0o255/0o2, 0o261/0o2, 0o13223/0o100, 0o13363/0o100 ];
  const hahax2pa = HAL6DA.map(( l6da ): CeqHax2pa => {
    const [ , sefi, jufu ] = vefalVu(MUSOTEQAROXEMA, l6da);
    const sost2 = CTASOST2 * Math.max(0o0, 0o1 - ( l6da - C2H2YMALKMARO ) / 0o30);
    return { hakuk: musoteFkabe(sefi - H6TUNI, l6da, jufu - H6TUNI, fkabeVek2fe).map(( [ n2kSefi, , n2kJufu ], bahaskek2 ) =>
      [ n2kSefi, l6da + sost2 * ( Math.cos(bahaskek2 / fkabeVek2fe * Math.PI * 0o2) + 0o1 ) / 0o2, n2kJufu ] as N2k3),
      vem2: ( l6da - C2H2YMALKMARO ) / C2H2L6DA, s2karanu: s2karanuSoqCeq(l6da) };
  });
  const ceq = kf2CeqTlunak();
  ceq.tlunak(hahax2pa);
  return ceq.kf2Ceq();
}

// ⟨ ɭʃᴜ ŋᷠᴜ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟩

export function kf2TamasoqtesaiCeq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o40, HAL6KSABOSAI = 0o4, KA5IKKOZONU = 0o446/0o100;
  const TAMASOQTESAIQAROXEMA: MusoteQaroxema[] = [
    [ KNECEL6DA, 0o446/0o100, 0o23/0o4 ], [ 0o122, 0o446/0o100, 0o463/0o100 ], [ 0o116, 0o432/0o100, 0o446/0o100 ], [ 0o112, 0o415/0o100, 0o432/0o100 ], [ 0o107, 0o406/0o100, 0o423/0o100 ], [ 0o213/0o2, 0o406/0o100, 0o423/0o100 ],
    [ 0o104, 0o406/0o100, 0o423/0o100 ], [ 0o205/0o2, 0o406/0o100, 0o423/0o100 ], [ 0o101, 0o412/0o100, 0o423/0o100 ], [ 0o76, 0o423/0o100, 0o435/0o100 ], [ 0o165/0o2, 0o452/0o100, 0o23/0o4 ], [ 0o157/0o2, 0o506/0o100, 0o506/0o100 ], [ 0o153/0o2, 0o535/0o100, 0o535/0o100 ],
  ];
  const l6daVem2 = ( l6da: number ): number => ( KNECEL6DA + 0o6 - l6da ) / ( KNECEL6DA + 0o6 - 0o153/0o2 );
  const ceq = kf2CeqTlunak();
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const c2w2q = kek === 0o0 ? -0o1 : 0o1, sefiSost2 = c2w2q * KNECESEFI;
    const hahax2pa: CeqHax2pa[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 < 0o5; bahaskek2++ ) {
      const tafkaq = bahaskek2 / 0o5 * Math.PI / 0o2;
      hahax2pa.push(...hac2qHax2pa([ [ KNECEL6DA + KA5IKKOZONU * Math.cos(tafkaq), 0o446/0o100 * Math.sin(tafkaq), 0o23/0o4 * Math.sin(tafkaq), 0o0 ] ],
        sefiSost2, fkabeVek2fe, () => [ [ HAN2KKNECE + kek, 0o1 ] ]).map(hax2pa => ( { ...hax2pa, vem2: bahaskek2 / 0o5 * l6daVem2(KNECEL6DA) } )));
    }
    TAMASOQTESAIQAROXEMA.forEach(( [ l6da, sefi, jufu ] ) => {
      const s2karanu = l6da > 0o74 ? s2karanuKnece(kek, l6da) : [ [ HAN2KTAFKNECE + kek, 0o1 ] ] as [ number, number ][];
      const [ hax2pa ] = hac2qHax2pa([ [ l6da, sefi, jufu, 0o0 ] ], sefiSost2, fkabeVek2fe, () => s2karanu);
      hax2pa.vem2 = l6daVem2(l6da);
      if ( l6da < 0o66 ) hax2pa.hakuk = hax2pa.hakuk.map(( [ n2kSefi, n2kL6da, n2kJufu ], bahaskek2 ) => {
        const vem2 = 0o1 - Math.abs(( bahaskek2 / fkabeVek2fe * HAL6KSABOSAI ) % 0o1 * 0o2 - 0o1);
        return [ n2kSefi, n2kL6da + 0o3/0o2 - 0o3 * Math.pow(0o1 - vem2, 0o3/0o2), n2kJufu ];
      });
      hahax2pa.push(hax2pa);
    });
    // ⟨ ɭʃᴜ ŋᷠᴜ ʌ ſןw ſɭᴜƴ 📃 ⟩
    const c2h2 = hac2qHax2pa([ [ 0o71, 0o432/0o100, 0o432/0o100, 0o0 ] ], sefiSost2, fkabeVek2fe, () => [ [ HAN2KTAFKNECE + kek, 0o1 ] ])
      .map(hax2pa => ( { ...hax2pa, vem2: 0o51/0o10000 } ));
    const sahak = hahax2pa[hahax2pa.length - 0o1];
    ceq.tlunak(hahax2pa);
    ceq.tlunak([ { ...sahak, vem2: 0o51/0o10000 }, ...c2h2, qoxHax2pa(c2h2[0o0]) ], 0o1, () => 0o1/0o4);
  }
  return ceq.kf2Ceq();
}

// ⟨ ֭ſɭᴜ }ʃᴜ j͑ʃᴜ̭ɔ 📃 ⟩

export function kf2Nascete(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o34;
  const NASCETEQAROXEMA: [ l6da: number, sefi: number, jufu: number, jufuSost2: number ][] = [
    [ 0o101, 0o446/0o100, 0o6, -0o1/0o4 ], [ 0o76, 0o506/0o100, 0o632/0o100, -0o1/0o4 ], [ 0o72, 0o523/0o100, 0o632/0o100, -0o1/0o4 ], [ 0o65, 0o523/0o100, 0o623/0o100, 0o0 ], [ 0o57, 0o515/0o100, 0o572/0o100, 0o0 ], [ 0o52, 0o472/0o100, 0o532/0o100, 0o1/0o4 ],
    [ 0o115/0o2, 0o455/0o100, 0o506/0o100, 0o1/0o4 ], [ 0o44, 0o446/0o100, 0o5, 0o1/0o2 ], [ 0o42, 0o443/0o100, 0o472/0o100, 0o1/0o2 ], [ 0o40, 0o11/0o2, 0o472/0o100, 0o1/0o4 ], [ 0o73/0o2, 0o435/0o100, 0o472/0o100, 0o0 ],
    [ 0o32, 0o432/0o100, 0o466/0o100, -0o1/0o4 ], [ 0o26, 0o426/0o100, 0o23/0o4, -0o1/0o4 ], [ 0o22, 0o415/0o100, 0o11/0o2, -0o1/0o4 ], [ 0o15, 0o363/0o100, 0o4, 0o0 ],
  ];
  const l6daVem2 = ( l6da: number ): number => l6da > 0o42 ? 0o34/0o100 + ( l6da - 0o42 ) / 0o37 * 0o1/0o2 : ( l6da - 0o15 ) / 0o25 * 0o34/0o100;
  const ceq = kf2CeqTlunak();
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const hahax2pa = hac2qHax2pa(NASCETEQAROXEMA, kek === 0o0 ? -NASCESEFI : NASCESEFI, fkabeVek2fe, l6da => s2karanuNasce(kek, l6da));
    hahax2pa.forEach(( hax2pa, bahaskek2 ) => { hax2pa.vem2 = l6daVem2(NASCETEQAROXEMA[bahaskek2][0o0]); });
    ceq.tlunak([ ...hahax2pa, { ...qoxHax2pa(hahax2pa[hahax2pa.length - 0o1]), vem2: 0o0 } ]);
  }
  const hacap2 = hac2qHax2pa([ [ 0o104, 0o1063/0o100, 0o7, -0o1/0o4 ], [ 0o100, 0o12, 0o746/0o100, -0o1/0o4 ], [ 0o74, 0o1246/0o100, 0o763/0o100, -0o1/0o4 ], [ 0o70, 0o1232/0o100, 0o732/0o100, -0o1/0o4 ], [ 0o65, 0o10, 0o6, 0o0 ] ],
    0o0, fkabeVek2fe, () => [ [ HAN2KKTOP2, 0o1 ] ]).map(hax2pa => ( { ...hax2pa, vem2: 0o76/0o100 } ));
  ceq.tlunak([ ...hacap2, qoxHax2pa(hacap2[hacap2.length - 0o1]) ], 0o1, () => 0o1/0o2);
  return ceq.kf2Ceq();
}
