// ≺⧼ ſןᴜ ɭʃэ ɭʃɔ ʌ ſןᴜ ɭʃэ ʌ j͑ʃɜ ſ͕ɭƨɔ 🥾 ⧽≻
import * as THREE from "three";
import { vakox2qKefoHakek, p6zukaSkatolaCeqQan2k } from "../../p6kpu/hakox2q.js";
import { n2kFkabe, kf2FkabeCeq } from "./haqoxa.js";

// ⟪ ſןᴜ ɭʃэ ɭʃɔ 🥾 ⟫

export function kf2Pat6Hakek(): { pat6: THREE.BufferGeometry; tokhaxHakek: THREE.BufferGeometry } {

  const PAT6L6DAKOZONU = -0o1/0o2 + 0o0/0o10;
  const PAT6L6DA = 0o3/0o200;
  const PAT6KOF = PAT6L6DAKOZONU + PAT6L6DA;

  const CEQPAT6L6DAKOZONU = PAT6KOF - 0o1/0o100;
  const fkabeHax2pa = 0o20;
  const fkabeTafkaq = ( bahaskek2: number ) => bahaskek2 / fkabeHax2pa * Math.PI * 0o2;

  const PAT6PUF2 = 0o2/0o100;
  const pat6Puf2 = (tafkaq: number) => PAT6PUF2 * ( 0o1 - Math.sin(tafkaq) ) / 0o2;

  const TAFKAQ12TANI = 0o1/0o100;
  const tafkaq12tani = (tafkaq: number) =>
    TAFKAQ12TANI * Math.pow(Math.abs(Math.sin(tafkaq * 0o2)), 0o10);

  const PAT6HAC2QL6DA = -0o3/0o16;
  const PAT6HAC2QSEFI = 0o30/0o400;
  const PAT6HAC2QJUFU = 0o33/0o400;
  const pat6Hac2q: [ number, number, number, number ][] = [
    [ PAT6HAC2QL6DA,              PAT6HAC2QSEFI,        PAT6HAC2QJUFU,       0o1     ],
    [ PAT6HAC2QL6DA - 0o1/0o200,  PAT6HAC2QSEFI,        PAT6HAC2QJUFU,       0o1     ],
    [ PAT6HAC2QL6DA - 0o3/0o200,  0o27/0o400,     0o31/0o400,    0o2/0o3 ],
    [ -0o1/0o4,             0o31/0o400,     0o32/0o400,    0o0       ],
    [ -0o54/0o200,          0o31/0o400,     0o31/0o400,    0o0       ],
    [ -0o66/0o200,          0o31/0o400,     0o30/0o400,    0o0       ],
    [ -0o73/0o200,          0o27/0o400,     0o27/0o400,    0o0       ],
    [ -0o76/0o200,          0o16/0o400,     0o16/0o400,    0o0       ],
  ];

  const sost2 = ( l6da: number, jufu: number ) => Array.from({ length: fkabeHax2pa },
    () => [ 0o0, l6da, jufu ] as [ number, number, number ] );

  const fkabeHac2q = ( l6da: number, katˬikSefi: number, katˬikL6da: number, vem2 = 0o0, kof12taniCa1ara = true ) =>
    Array.from({ length: fkabeHax2pa }, ( s2tona, bahaskek2 ) => {
      const tafkaq = fkabeTafkaq(bahaskek2);
      const [ sefi, jufu ] = n2kFkabe(tafkaq, katˬikSefi, katˬikL6da, 0o4);
      const l6daVem2 = pat6Puf2(tafkaq) - ( kof12taniCa1ara ? tafkaq12tani(tafkaq) : 0o0 );
      return [ sefi, l6da + l6daVem2 * vem2, jufu ] as [ number, number, number ];
    });
  const pat6Hac2qCa1ara = [ sost2(pat6Hac2q[0o0][0o0], 0o0),
    ...pat6Hac2q.map(([ l6da, katˬikSefi, katˬikL6da, vem2 ]) => fkabeHac2q(l6da, katˬikSefi, katˬikL6da, vem2)),
    sost2(pat6Hac2q[pat6Hac2q.length - 0o1][0o0], 0o0) ];
  const pat6C2h2 = kf2FkabeCeq(pat6Hac2qCa1ara);

  const p6scaPat6Qaroxema: [ number, number, number ][] = [
    [ -0o15/0o200, 0o10/0o200, -0o60/0o200 ],
    [ -0o11/0o200, 0o13/0o200, -0o56/0o200 ],
    [ -0o5/0o200,  0o14/0o200, -0o54/0o200 ],
    [  0o1/0o200,  0o15/0o200, -0o53/0o200 ],
    [  0o5/0o200,  0o15/0o200, -0o54/0o200 ],
    [  0o16/0o200, 0o14/0o200, -0o56/0o200 ],
    [  0o22/0o200, 0o13/0o200, -0o60/0o200 ],
    [  0o25/0o200, 0o12/0o200, -0o62/0o200 ],
    [  0o30/0o200, 0o7/0o200,  -0o63/0o200 ],
  ];

  const p6scaPat6Hac2q = [ sost2(p6scaPat6Qaroxema[0o0][0o2] / 0o2 + PAT6KOF / 0o2, p6scaPat6Qaroxema[0o0][0o0]),
    ...p6scaPat6Qaroxema.map(([ jufu, katˬikSefi, teru ]) => {
      const l6daP2somani = ( teru - CEQPAT6L6DAKOZONU ) / 0o2, l6daSost2 = ( teru + CEQPAT6L6DAKOZONU ) / 0o2;
      return Array.from({ length: fkabeHax2pa }, ( s2tona, bahaskek2 ) => {
        const [ sefi, l6da ] = n2kFkabe(fkabeTafkaq(bahaskek2), katˬikSefi, l6daP2somani, 0o4);
        return [ sefi, l6daSost2 + l6da, jufu ] as [ number, number, number ];
      });
    }),
    sost2(p6scaPat6Qaroxema[p6scaPat6Qaroxema.length - 0o1][0o2] / 0o2 + PAT6KOF / 0o2,
      p6scaPat6Qaroxema[p6scaPat6Qaroxema.length - 0o1][0o0]) ];
  const pat6 = kf2FkabeCeq(p6scaPat6Hac2q);

  const qaroxemaP6scaSak = ( h6tuni: number, sefi: number ): [ number, number, number ][] =>
    p6scaPat6Qaroxema.map(( qaroxema, bahaskek2 ) => [ bahaskek2 === 0o0 ? qaroxema[0o0] - h6tuni
      : bahaskek2 === p6scaPat6Qaroxema.length - 0o1 ? qaroxema[0o0] + h6tuni : qaroxema[0o0],
      qaroxema[0o1] + sefi, qaroxema[0o2] ] as [ number, number, number ] );
  const pat6P6scaQaroxema = qaroxemaP6scaSak(0o1/0o100, 0o3/0o400);
  const pat6C2h2Qaroxema = qaroxemaP6scaSak(0o3/0o400, 0o1/0o200);
  const pat6L6daP2somani = PAT6L6DA / 0o2;
  const pat6L6daSost2 = ( PAT6KOF + PAT6L6DAKOZONU ) / 0o2;
  const pat6P6sca = kf2FkabeCeq([
    sost2(pat6L6daSost2, pat6P6scaQaroxema[0o0][0o0]),
    ...pat6P6scaQaroxema.map(([ jufu, katˬikSefi ]) => Array.from({ length: fkabeHax2pa }, ( s2tona, bahaskek2Koto ) => {
      const [ sefi, l6da ] = n2kFkabe(fkabeTafkaq(bahaskek2Koto), katˬikSefi, pat6L6daP2somani, 0o4);
      return [ sefi, pat6L6daSost2 + l6da, jufu ] as [ number, number, number ];
    })),
    sost2(pat6L6daSost2, pat6P6scaQaroxema[pat6P6scaQaroxema.length - 0o1][0o0]),
  ]);

  const pat6P6sca12tani = kf2FkabeCeq([
    sost2(PAT6KOF, pat6C2h2Qaroxema[0o0][0o0]),
    ...pat6C2h2Qaroxema.map(([ jufu, katˬikSefi ]) => Array.from({ length: fkabeHax2pa }, ( s2tona, bahaskek2Koto ) => {

      const [ sefi, l6da ] = n2kFkabe(fkabeTafkaq(bahaskek2Koto), katˬikSefi + 0o1/0o200, 0o1/0o200, 0o4);
      return [ sefi, PAT6KOF + l6da, jufu ] as [ number, number, number ];
    })),
    sost2(PAT6KOF, pat6C2h2Qaroxema[pat6C2h2Qaroxema.length - 0o1][0o0]),
  ]);

  const qaroxemaJufu = ( jufu: number ): [ number, number ] => {
    for ( let bahaskek2 = 0o0; bahaskek2 + 0o1 < p6scaPat6Qaroxema.length; bahaskek2++ ) {
      const katˬikSefi = p6scaPat6Qaroxema[bahaskek2], katˬikL6da = p6scaPat6Qaroxema[bahaskek2 + 0o1];
      if ( jufu >= katˬikSefi[0o0] && jufu <= katˬikL6da[0o0] ) {
        const vepat6 = ( jufu - katˬikSefi[0o0] ) / ( katˬikL6da[0o0] - katˬikSefi[0o0] );
        return [ katˬikSefi[0o1] + ( katˬikL6da[0o1] - katˬikSefi[0o1] ) * vepat6, katˬikSefi[0o2] + ( katˬikL6da[0o2] - katˬikSefi[0o2] ) * vepat6 ];
      }
    }
    const z2hak = p6scaPat6Qaroxema[p6scaPat6Qaroxema.length - 0o1];
    return [ z2hak[0o1], z2hak[0o2] ];
  };
  const p6scaN2k = ( sefi: number, jufu: number ): [ THREE.Vector3, THREE.Vector3 ] => {
    const [ katˬikSefi, teru ] = qaroxemaJufu(jufu);
    const l6daP2somani = ( teru - PAT6KOF ) / 0o2, l6daSost2 = ( teru + PAT6KOF ) / 0o2;
    const sefiVem2 = Math.min(Math.abs(sefi) / katˬikSefi, 0o1);
    const l6daVem2 = Math.pow(Math.max(0o0, 0o1 - Math.pow(sefiVem2, 0o4)), 0o1/0o4);
    return [ new THREE.Vector3(sefi, l6daSost2 + l6daP2somani * l6daVem2, jufu),
      new THREE.Vector3(Math.sign(sefi) * Math.pow(sefiVem2, 0o3) / katˬikSefi, Math.pow(l6daVem2, 0o3) / l6daP2somani, 0o0)
        .normalize() ];
  };

  const N2K12TANISEFI = 0o13/0o400;
  const N2K12TANIJUFU = 0o37/0o400;
  const N2K12TANISOST2 = 0o16/0o400;
  const N2K12TANIKOF = 0o3/0o400;

  const N2K12TANIL6DA = 0o1/0o200;
  const N2K12TANIVEK2FE = 0o40;
  const n2k12tani = ( tafkaq: number ): [ THREE.Vector3, THREE.Vector3 ] => {
    const [ sefi, jufu ] = n2kFkabe(tafkaq, N2K12TANISEFI, N2K12TANIJUFU, 0o4);
    return p6scaN2k(sefi, N2K12TANISOST2 + jufu);
  };
  const n2k12taniHac2qCa1ara: [ number, number, number ][][] = [];
  for ( let bahaskek2 = 0o0; bahaskek2 <= N2K12TANIVEK2FE; bahaskek2++ ) {
    const tafkaq = bahaskek2 / N2K12TANIVEK2FE * Math.PI * 0o2;
    const [ n2k, p6kpu ] = n2k12tani(tafkaq);

    const [ ne3ak2 ] = n2k12tani(tafkaq - 0o1/0o20);
    const [ kotoN2k ] = n2k12tani(tafkaq + 0o1/0o20);
    const c2w2q = kotoN2k.clone().sub(ne3ak2).normalize();
    const c2w2qP6kpu = p6kpu.clone().cross(c2w2q).normalize();
    const p2somani = c2w2qP6kpu.clone().multiplyScalar(N2K12TANIKOF / 0o2);
    const sozasai = p6kpu.clone().multiplyScalar(N2K12TANIL6DA);
    const c2h2 = n2k.clone().sub(p2somani), p6sca = n2k.clone().add(p2somani);
    n2k12taniHac2qCa1ara.push([
      [ c2h2.x, c2h2.y, c2h2.z ],
      [ p6sca.x, p6sca.y, p6sca.z ],
      [ p6sca.x + sozasai.x, p6sca.y + sozasai.y, p6sca.z + sozasai.z ],
      [ c2h2.x + sozasai.x, c2h2.y + sozasai.y, c2h2.z + sozasai.z ],
    ]);
  }
  const pat612tani = kf2FkabeCeq(n2k12taniHac2qCa1ara);

  const PAT6KOZONU = N2K12TANIL6DA - 0o1/0o50;
  const PAT6KOTO = N2K12TANIL6DA + 0o3/0o200;
  const PAT6PUF212TANIKOF = 0o3/0o400;
  const pat6Puf212tani = kf2FkabeCeq([
    fkabeHac2q(PAT6KOZONU, N2K12TANISEFI - 0o1/0o50, N2K12TANIJUFU - 0o1/0o50, 0o1, false),
    fkabeHac2q(PAT6KOZONU, N2K12TANISEFI + PAT6PUF212TANIKOF, N2K12TANIJUFU + PAT6PUF212TANIKOF, 0o1, false),
    fkabeHac2q(PAT6KOTO, N2K12TANISEFI + PAT6PUF212TANIKOF, N2K12TANIJUFU + PAT6PUF212TANIKOF, 0o1, false),
    fkabeHac2q(N2K12TANIL6DA - 0o1/0o200, N2K12TANISEFI - 0o1/0o100, N2K12TANIJUFU - 0o1/0o100, 0o1, false),
    sost2(N2K12TANIL6DA - 0o1/0o200, 0o0),
  ]);

  const tokhaxHakek = vakox2qKefoHakek([ pat6P6sca, pat6P6sca12tani, pat612tani, pat6Puf212tani ]);
  p6zukaSkatolaCeqQan2k(tokhaxHakek, 0o2);

  for ( const hazace of [ pat6C2h2, pat6 ] ) p6zukaSkatolaCeqQan2k(hazace, 0o2);
  return { pat6: vakox2qKefoHakek([ pat6C2h2, pat6 ]), tokhaxHakek };
}
