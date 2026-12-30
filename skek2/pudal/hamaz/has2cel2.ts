// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { H6W6AC2Q, h6w6aP2somani, musoteTeruSost2 } from "./h6w6.js";
import { C2H2L6DA, C2H2L6DAKOZUNU, KNECEL6DA, KNECESEFI, MUSOTEL6DA, MUSOTEKOZUNUL6DA, NASCESEFI } from "./havecax2l.js";
import { HAN2KKNECE, HAN2KKTOP2, HAN2KTAFKNECE, HAN2KZ23U, kf2CeqTlunak, s2karanuVem2, vefalVu } from "./han2k.js";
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

function k2fTafkaqFkabe( hahax2pa: CeqHax2pa[], bahaskek2Kozunu: number, bahaskek2Koto: number ): void {
  const [ saxe, koto ] = hahax2pa;
  const kozunu = new THREE.Vector3(...saxe.hakuk[bahaskek2Kozunu]);
  const soqteC2w2q = new THREE.Vector3(...saxe.hakuk[bahaskek2Koto]).sub(kozunu).normalize();
  const hax2paC2w2q = new THREE.Vector3(...koto.hakuk[bahaskek2Kozunu]).sub(kozunu).normalize();
  const p2somani = ( Math.PI - Math.acos(Math.max(-0o1, Math.min(0o1, soqteC2w2q.dot(hax2paC2w2q)))) ) / 0o2;
  const h6kuni = H6W6AC2Q / Math.tan(p2somani);
  const sost2 = soqteC2w2q.clone().add(hax2paC2w2q).normalize();
  saxe.hakuk[bahaskek2Kozunu] = kozunu.clone().addScaledVector(sost2, H6W6AC2Q / Math.sin(p2somani) - H6W6AC2Q).toArray();
  saxe.hakuk[bahaskek2Koto] = kozunu.clone().addScaledVector(soqteC2w2q, h6kuni).toArray();
  koto.hakuk[bahaskek2Kozunu] = kozunu.clone().addScaledVector(hax2paC2w2q, h6kuni).toArray();
}

export function kf2H6w6MusoteCeq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o50;
  const HAL6DA = [ 0o40, 0o42, 0o45, 0o51, 0o55, 0o61, 0o65, 0o71, 0o75, 0o101, 0o105, 0o111, 0o115, 0o241/0o2, 0o247/0o2, 0o126, 0o130, 0o13163/0o100, 0o13323/0o100, 0o13446/0o100 ];
  const hahax2pa = HAL6DA.map(( l6da ): CeqHax2pa => {
    const vepat6 = ( l6da - MUSOTEKOZUNUL6DA ) / MUSOTEL6DA;
    const [ , sefi, jufu ] = vefalVu(MUSOTEQAROXEMA, l6da);
    const p2somani = h6w6aP2somani(vepat6);
    const hakuk = musoteFkabe(sefi, l6da, jufu, fkabeVek2fe, p2somani).map(( [ n2kSefi, , n2kJufu ], bahaskek2 ) => {
      const tafkaq = ( p2somani + ( 0o1 - 0o2 * p2somani ) * bahaskek2 / fkabeVek2fe ) * Math.PI * 0o2;
      return [ n2kSefi, l6da + musoteTeruSost2(tafkaq, vepat6), n2kJufu ] as N2k3;
    });
    return { hakuk, vem2: vepat6, s2karanu: s2karanuSoqCeq };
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
  const fkabeVek2fe = 0o40, TERUSOST2 = 0o5, H6KUNI = 0o106/0o100;
  const HAL6DA = [ 0o50, 0o52, 0o55, 0o61, 0o65, 0o71, 0o75, 0o101, 0o105, 0o111, 0o115, 0o241/0o2, 0o247/0o2, 0o126, 0o261/0o2, 0o13223/0o100, 0o13363/0o100 ];
  const hahax2pa = HAL6DA.map(( l6da ): CeqHax2pa => {
    const [ , musoteSefi, musoteJufu ] = vefalVu(MUSOTEQAROXEMA, l6da), cek2Pal6 = 0o1 - 0o14/0o100 * s2karanuVem2(l6da, 0o76, C2H2L6DAKOZUNU);
    const sefi = musoteSefi * cek2Pal6, jufu = musoteJufu * cek2Pal6;
    const sost2 = TERUSOST2 * Math.max(0o0, 0o1 - ( l6da - C2H2L6DAKOZUNU ) / 0o30);
    return { hakuk: musoteFkabe(sefi - H6KUNI, l6da, jufu - H6KUNI, fkabeVek2fe).map(( [ n2kSefi, , n2kJufu ], bahaskek2 ) =>
      [ n2kSefi, l6da + sost2 * ( Math.cos(bahaskek2 / fkabeVek2fe * Math.PI * 0o2) + 0o1 ) / 0o2, n2kJufu ] as N2k3),
      vem2: ( l6da - C2H2L6DAKOZUNU ) / C2H2L6DA, s2karanu: s2karanuSoqCeq };
  });
  // ⟨ j͑ʃɜȝ ɭʃɔ ʌ ſןw ſɭᴜƴ 📃 ⟩
  const pukaz = hahax2pa[0o0], kf2Pukaz = ( pal6: number, l6daSost2: number ): CeqHax2pa =>
    ( { ...pukaz, hakuk: pukaz.hakuk.map(( [ sefi, l6da, jufu ] ) => [ sefi * pal6, l6da + l6daSost2, jufu * pal6 ]) } );
  hahax2pa.unshift(kf2Pukaz(0o72/0o100, -0o1/0o4), kf2Pukaz(0o76/0o100, -0o3/0o10));
  // ⟨ j͐ʃᴜƴ 📃 ⟩
  for ( const [ l6da, ka5ik ] of [ [ 0o13473/0o100, 0o565/0o100 ], [ 0o13573/0o100, 0o534/0o100 ], [ 0o13643/0o100, 0o5 ], [ 0o135, 0o452/0o100 ] ] )
    hahax2pa.push({ hakuk: musoteFkabe(ka5ik, l6da, ka5ik, fkabeVek2fe).map(( [ sefi, n2kL6da, jufu ] ) => [ sefi, n2kL6da, jufu - 0o1/0o4 ]), vem2: 0o1, s2karanu: [ [ HAN2KZ23U, 0o1 ] ] });
  const ceq = kf2CeqTlunak();
  ceq.tlunak(hahax2pa);
  return ceq.kf2Ceq();
}

// ⟨ ɭʃᴜ ŋᷠᴜ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟩

export interface TamasoqtesaiHunaq {
  ca3aq: string;
  kozunu: number;
  koto: number;
  sak: number;
}

export const HATAMASOQTESAIHUNAQ: TamasoqtesaiHunaq[] = [
  { ca3aq: "tamasoqtesaiKol2nu", kozunu: 0o0, koto: 0o10, sak: 0o4 },
  { ca3aq: "tamasoqtesaiKab6", kozunu: 0o0, koto: 0o20, sak: 0o4 },
  { ca3aq: "tamasoqtesaiTaf", kozunu: -0o10, koto: 0o10, sak: 0o0 },
  { ca3aq: "tamasoqtesaiHaga", kozunu: -0o10, koto: 0o10, sak: 0o0 },
  { ca3aq: "tamasoqtesaiSefini", kozunu: -0o10, koto: 0o10, sak: 0o0 },
  { ca3aq: "tamasoqtesaiSahakani", kozunu: -0o10, koto: 0o10, sak: 0o0 },
];

// ⟨ ɭʃᴜ ŋᷠᴜ j͑ʃɜȝ ɭʃɔ ʌ ɭʃɹ j͑ʃᴜ 📃 ⟩
export function tamasoqtesaiP2sa( oxemani: unknown ): number[] | null {
  if ( !Array.isArray(oxemani) ) return null;
  const hunaq = HATAMASOQTESAIHUNAQ.map(( { kozunu, koto, sak }, kek ) => {
    const vem2: unknown = oxemani[kek];
    return typeof vem2 === "number" && Number.isFinite(vem2) ? Math.max(kozunu, Math.min(koto, Math.round(vem2))) : sak;
  });
  return hunaq.some(( vem2, kek ) => vem2 !== HATAMASOQTESAIHUNAQ[kek].sak) ? hunaq : null;
}

const TAMASOQTESAISAK = HATAMASOQTESAIHUNAQ.map(hunaq => hunaq.sak);

export function kf2TamasoqtesaiCeq( hunaq: readonly number[] = TAMASOQTESAISAK ): THREE.BufferGeometry {
  const fkabeVek2fe = 0o60, KA5IKKOZUNU = 0o446/0o100;
  const [ kol2nu, kab6, taf, haga, sefini, sahakani ] = hunaq;
  // ⟨ ſɭ,ᴜƴ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
  const vefalB6ka = ( tafkaq: number ): number => {
    const tafVem2 = taf / 0o10, b6kaTafkaq = tafkaq * kol2nu, b6ka = Math.cos(b6kaTafkaq);
    const tafB6ka = tafVem2 > 0o0 ? 0o1 - 0o2 * Math.abs(Math.sin(b6kaTafkaq / 0o2)) : 0o2 * Math.abs(Math.cos(b6kaTafkaq / 0o2)) - 0o1;
    return kol2nu === 0o0 ? 0o0 : b6ka + ( tafB6ka - b6ka ) * Math.abs(tafVem2);
  };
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
      hahax2pa.push(...hac2qHax2pa([ [ KNECEL6DA + KA5IKKOZUNU * Math.cos(tafkaq), 0o446/0o100 * Math.sin(tafkaq), 0o23/0o4 * Math.sin(tafkaq), 0o0 ] ],
        sefiSost2, fkabeVek2fe, () => [ [ HAN2KKNECE + kek, 0o1 ] ]).map(hax2pa => ( { ...hax2pa, vem2: bahaskek2 / 0o5 * l6daVem2(KNECEL6DA) } )));
    }
    TAMASOQTESAIQAROXEMA.forEach(( [ l6da, sefi, jufu ] ) => {
      const s2karanu = l6da > 0o74 ? s2karanuKnece(kek, l6da) : [ [ HAN2KTAFKNECE + kek, 0o1 ] ] as [ number, number ][];
      const [ hax2pa ] = hac2qHax2pa([ [ l6da, sefi, jufu, 0o0 ] ], sefiSost2, fkabeVek2fe, () => s2karanu);
      hax2pa.vem2 = l6daVem2(l6da);
      const zazVem2 = Math.max(0o0, 0o1 - ( l6da - 0o153/0o2 ) / 0o10), l6daH6kuni = zazVem2 * sahakani * 0o3/0o10;
      const sefiniPal6 = 0o1 + sefini * 0o6/0o100 * s2karanuVem2(-l6da, -0o101, -0o153/0o2) * ( sefini < 0o0 ? 0o6/0o10 : 0o1 );
      if ( zazVem2 > 0o0 || sefiniPal6 !== 0o1 ) hax2pa.hakuk = hax2pa.hakuk.map(( [ n2kSefi, n2kL6da, n2kJufu ], bahaskek2 ) => {
        const tafkaq = bahaskek2 / fkabeVek2fe * Math.PI * 0o2;
        return [ sefiSost2 + ( n2kSefi - sefiSost2 ) * sefiniPal6,
          n2kL6da - l6daH6kuni - zazVem2 * ( kab6 * 0o5/0o20 * vefalB6ka(tafkaq) - haga * 0o3/0o10 * Math.cos(tafkaq) ), n2kJufu * sefiniPal6 ];
      });
      hahax2pa.push(hax2pa);
    });
    // ⟨ ɭʃᴜ ŋᷠᴜ ʌ ſןw ſɭᴜƴ 📃 ⟩
    const c2h2Ka5ik = 0o432/0o100 * Math.min(0o1, 0o1 + sefini * 0o6/0o100), c2h2 = hac2qHax2pa([ [ 0o71, c2h2Ka5ik, c2h2Ka5ik, 0o0 ] ], sefiSost2, fkabeVek2fe, () => [ [ HAN2KTAFKNECE + kek, 0o1 ] ])
      .map(hax2pa => ( { ...hax2pa, vem2: 0o51/0o10000 } ));
    const sahak = hahax2pa[hahax2pa.length - 0o1];
    ceq.tlunak(hahax2pa);
    const qoxC2h2: CeqHax2pa = { ...sahak, vem2: 0o51/0o10000, hakuk: sahak.hakuk.map(( [ n2kSefi, n2kL6da, n2kJufu ] ) =>
      [ sefiSost2 + ( n2kSefi - sefiSost2 ) * 0o7/0o10, n2kL6da + 0o1/0o10, n2kJufu * 0o7/0o10 ]) };
    ceq.tlunak([ { ...sahak, vem2: 0o51/0o10000 }, qoxC2h2, ...c2h2, qoxHax2pa(c2h2[0o0]) ], 0o1, () => 0o1/0o4);
  }
  return ceq.kf2Ceq();
}

// ⟨ ſɟɹ ֭ſɭɹ ʌ ɭʃᴜ ŋᷠᴜ 📃 ⟩
export function kf2C2h2TamasoqtesaiCeq(): THREE.BufferGeometry {
  const FKABEVEK2FE = 0o40, KA5IK = 0o415/0o100, JUFU = 0o432/0o100;
  const QAROXEMA: MusoteQaroxema[] = [ [ KNECEL6DA, KA5IK, JUFU ], [ 0o122, 0o415/0o100, 0o423/0o100 ], [ 0o116, 0o374/0o100, 0o406/0o100 ], [ 0o112, 0o356/0o100, 0o372/0o100 ],
    [ 0o107, 0o350/0o100, 0o364/0o100 ], [ 0o213/0o2, 0o350/0o100, 0o364/0o100 ], [ 0o104, 0o350/0o100, 0o364/0o100 ], [ 0o205/0o2, 0o346/0o100, 0o360/0o100 ], [ 0o101, 0o342/0o100, 0o352/0o100 ],
    [ 0o76, 0o330/0o100, 0o336/0o100 ], [ 0o72, 0o316/0o100, 0o322/0o100 ], [ 0o67, 0o310/0o100, 0o312/0o100 ], [ 0o66, 0o320/0o100, 0o322/0o100 ], [ 0o65, 0o320/0o100, 0o322/0o100 ], [ 0o64, 0o310/0o100, 0o312/0o100 ] ];
  const l6daVem2 = ( l6da: number ): number => ( KNECEL6DA + 0o4 - l6da ) / ( KNECEL6DA - 0o60 );
  const ceq = kf2CeqTlunak();
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const sefiSost2 = ( kek === 0o0 ? -0o1 : 0o1 ) * KNECESEFI;
    const kf2Hax2pa = ( l6da: number, sefi: number, jufu: number ): CeqHax2pa =>
      ( { ...hac2qHax2pa([ [ l6da, sefi, jufu, 0o0 ] ], sefiSost2, FKABEVEK2FE, () => l6da > 0o74 ? s2karanuKnece(kek, Math.min(l6da, KNECEL6DA)) : [ [ HAN2KTAFKNECE + kek, 0o1 ] ])[0o0], vem2: 0o1 - l6daVem2(l6da) } );
    const hahax2pa = [ 0o0, 0o1, 0o2, 0o3, 0o4 ].map(( bahaskek2 ): CeqHax2pa => {
      const tafkaq = bahaskek2 / 0o5 * Math.PI / 0o2;
      return { ...kf2Hax2pa(KNECEL6DA + KA5IK * Math.cos(tafkaq), KA5IK * Math.sin(tafkaq), JUFU * Math.sin(tafkaq)), s2karanu: [ [ HAN2KKNECE + kek, 0o1 ] ], vem2: 0o1 };
    });
    hahax2pa.push(...QAROXEMA.map(qaroxema => kf2Hax2pa(...qaroxema)));
    ceq.tlunak([ ...hahax2pa, kf2Hax2pa(0o66, 0o2, 0o2) ]);
  }
  return ceq.kf2Ceq();
}

// ⟨ ֭ſɭᴜ }ʃᴜ j͑ʃᴜ̭ɔ 📃 ⟩

export function kf2Nascete(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o34;
  const NASCETEQAROXEMA: [ l6da: number, sefi: number, jufu: number, jufuSost2: number ][] = [
    [ 0o101, 0o3, 0o4, -0o1/0o4 ], [ 0o76, 0o420/0o100, 0o526/0o100, -0o1/0o4 ], [ 0o72, 0o523/0o100, 0o632/0o100, -0o1/0o4 ], [ 0o65, 0o523/0o100, 0o623/0o100, 0o0 ], [ 0o57, 0o515/0o100, 0o572/0o100, 0o0 ], [ 0o52, 0o472/0o100, 0o532/0o100, 0o1/0o4 ],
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
  const hacap2 = hac2qHax2pa([ [ 0o104, 0o763/0o100, 0o614/0o100, 0o0 ], [ 0o100, 0o1114/0o100, 0o672/0o100, 0o0 ], [ 0o74, 0o1200/0o100, 0o740/0o100, -0o1/0o4 ], [ 0o70, 0o1232/0o100, 0o732/0o100, -0o1/0o4 ], [ 0o65, 0o10, 0o6, 0o0 ] ],
    0o0, fkabeVek2fe, () => [ [ HAN2KKTOP2, 0o1 ] ]).map(hax2pa => ( { ...hax2pa, vem2: 0o76/0o100 } ));
  ceq.tlunak([ ...hacap2, qoxHax2pa(hacap2[hacap2.length - 0o1]) ], 0o1, () => 0o1/0o2);
  return ceq.kf2Ceq();
}
