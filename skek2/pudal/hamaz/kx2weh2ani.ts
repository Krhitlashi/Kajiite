// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭᶗ‹ɹ ᶅſɔ ֭ſɭɹ }ʃꞇ 📃 ⧽≻

import * as THREE from "three";
import { hunanu, tsije } from "../../p6kpu/haweh2.js";
import type { Soqte } from "../../hasoqte/hasoqte.js";
import { k2fHapukaz, kf2Sak, kf2Sexi } from "./qa5esc2.js";
import type { Hapukaz, Qa5esc2N2k } from "./qa5esc2.js";

export type SoqtePudal = "soza" | "c2h2" | "nascete" | "tamasoqtesai" | "c2h2Tamasoqtesai" | "pat6";

const soqteCac2sexTlaq = new Map<string, THREE.CanvasTexture>();
export const soqteCa3aq = ( haxe: Soqte ): string =>
  haxe.ksaka + "|" + haxe.soqteWeh2 + "|" + haxe.tokhaxesai + "|" + haxe.c2h2 + "|" + haxe.nascete
  + "|" + ( haxe.nasceteTokhaxesai ?? haxe.tokhaxesai ) + "|" + ( haxe.sozaHunaq ?? 0o0 ) + "|" + ( haxe.nasceteHunaq ?? 0o0 )
  + "|" + vefalC2h2Hunaq(haxe) + "|" + vefalC2h2Tokhaxesai(haxe);
const vefalC2h2Hunaq = ( haxe: Soqte ): number => haxe.c2h2Hunaq ?? haxe.sozaHunaq ?? 0o0;
const vefalC2h2Tokhaxesai = ( haxe: Soqte ): number => haxe.c2h2Tokhaxesai ?? haxe.tokhaxesai;
const tsekeSexi = ( hunaq: number | undefined ): boolean => ( hunaq ?? 0o0 ) % 0o2 === 0o0;

const weh2Kek = ( weh2: number, kek: number ): string => kek < 0o0 ? hunanu(weh2, -kek) : tsije(weh2, kek);

interface Kx2weh2 {
  qa5esc2: CanvasRenderingContext2D;
  sefini: number;
  l6da: number;
  haxe: Soqte;
}

// ⟨ j͑ʃᴜƽ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
interface Hasak {
  sak: ( weh2: string, ...sakN2k: Qa5esc2N2k[] ) => void;
  cibeSak: ( ka5ik: number, ...sakN2k: Qa5esc2N2k[] ) => void;
  sexi: ( weh2: string, sakWeh2: string, pal6: Qa5esc2N2k, ...hasost2: Qa5esc2N2k[] ) => void;
}

function kf2Hasak( { qa5esc2 }: Kx2weh2, kof: number, taka: string, sost2: string, teru: string ): Hasak {
  const sak = kof / 0o2;
  return {
    sak: ( weh2, ...sakN2k ) => k2fHapukaz(qa5esc2, [ kf2Sak(...sakN2k) ], [ [ sak, weh2 ] ]),
    cibeSak: ( ka5ik, ...sakN2k ) => k2fHapukaz(qa5esc2, [ kf2Sak(...sakN2k) ], [ [ ka5ik + sak, sost2 ], [ ka5ik - sak, taka ], [ sak, teru ] ]),
    sexi: ( weh2, sakWeh2, pal6, ...hasost2 ) =>
      k2fHapukaz(qa5esc2, hasost2.map(sost2 => kf2Sexi(sost2, pal6)), [ [ kof * 0o3, sakWeh2 ], [ kof * 0o2, taka ], [ sak, weh2 ] ], true),
  };
}

function k2fTaka( { qa5esc2, sefini }: Kx2weh2, kozunu: number, koto: number, weh2: string ): void {
  qa5esc2.fillStyle = weh2;
  qa5esc2.fillRect(0o0, kozunu, sefini, koto - kozunu);
}

// ⟪ ſɟɹ ֭ſɭɹ ʌ ſɟɔȝ 📃 ⟫

function kx2weh2Soza( kx2: Kx2weh2 ): void {
  const { qa5esc2, sefini, l6da, haxe } = kx2, { soqteWeh2, tokhaxesai } = haxe;
  const taka = weh2Kek(soqteWeh2, 0o0), sost2 = weh2Kek(soqteWeh2, 0o2), teru = weh2Kek(soqteWeh2, 0o4), haxeWeh2 = weh2Kek(tokhaxesai, 0o0), haxeSost2 = weh2Kek(tokhaxesai, -0o3);
  const { sak, cibeSak, sexi } = kf2Hasak(kx2, 0o12, taka, sost2, teru);
  k2fTaka(kx2, 0o0, l6da, taka);

  // ⟨ ſɭ,ɹ ſ̀ȷw ʌ j͑ʃɔ ı],ꞇ 📃 ⟩
  const Z23UN2K: Qa5esc2N2k = [ 0o0, 0o316 ], Z23UPAL6: Qa5esc2N2k = [ 0o64, 0o60 ], PUKAZ = 0o16;
  const HAKANTO: [ weh2: string, sakN2k: Qa5esc2N2k[] ][] = [
    [ sost2, [ [ 0o66, 0o134 ], [ 0o74, 0o202 ], [ 0o116, 0o234 ], [ 0o160, 0o250 ] ] ], [ teru, [ [ 0o122, 0o120 ], [ 0o132, 0o162 ], [ 0o154, 0o206 ], [ 0o222, 0o220 ] ] ],
    [ haxeSost2, [ [ 0o160, 0o102 ], [ 0o170, 0o134 ], [ 0o212, 0o156 ], [ 0o266, 0o170 ] ] ],
  ];
  for ( const [ weh2, sakN2k ] of HAKANTO ) {
    sak(weh2, ...sakN2k);
    if ( weh2 !== haxeSost2 ) sak(weh2, ...sakN2k.map(( [ sefi, l6daKek ] ): Qa5esc2N2k => [ sefi, 0o2 * Z23UN2K[0o1] - l6daKek ]));
  }
  sak(sost2, [ 0o154, 0o266 ], [ 0o166, 0o316 ], [ 0o154, 0o346 ]);
  sak(teru, [ 0o230, 0o244 ], [ 0o250, 0o316 ], [ 0o230, 0o370 ]);
  const pukaz = new Path2D(), saf = new Path2D(), z23uSexi = kf2Sexi(Z23UN2K, Z23UPAL6);
  pukaz.roundRect(PUKAZ, -0o200, sefini * 0o2, l6da + 0o200 - PUKAZ, 0o70);
  saf.rect(-0o100, -0o400, sefini * 0o4, l6da + 0o1000);
  saf.addPath(pukaz);
  const hapukaz: Hapukaz = [ [ 0o40, sost2 ], [ 0o26, taka ], [ 0o4, haxeWeh2 ] ];
  for ( const kek of hapukaz ) {
    k2fHapukaz(qa5esc2, [ pukaz ], [ kek ]);
    k2fHapukaz(qa5esc2, [ z23uSexi ], [ kek ], true);
  }
  qa5esc2.fillStyle = haxeWeh2;
  qa5esc2.fill(saf, "evenodd");

  // ⟨ ſɭᴜc̗ ɭʃɜ 📃 ⟩
  const sexiKx2weh2 = tsekeSexi(haxe.sozaHunaq);
  if ( sexiKx2weh2 ) {
    sexi(haxeWeh2, haxeSost2, [ 0o32, 0o43 ], [ 0o212, 0o656 ], [ 0o222, 0o1350 ]);
    for ( const [ l6daKek, kab6, weh2 ] of [ [ 0o1042, 0o22, sost2 ], [ 0o1104, 0o22, teru ], [ 0o1176, -0o22, sost2 ], [ 0o1536, 0o22, sost2 ], [ 0o1600, 0o22, teru ], [ 0o1642, 0o22, sost2 ] ] as const )
      sak(weh2, [ 0o122, l6daKek ], [ 0o220, l6daKek + kab6 ], [ 0o320, l6daKek ]);
    sak(teru, [ 0o442, 0o310 ], [ 0o442, 0o752 ]);
    for ( const [ sefi, kab6, weh2 ] of [ [ 0o374, -0o10, sost2 ], [ 0o442, 0o0, teru ], [ 0o510, 0o10, sost2 ] ] as const ) sak(weh2, [ sefi, 0o1142 ], [ sefi + kab6, 0o1402 ], [ sefi, 0o1652 ]);
  } else {
    for ( const [ sefi, l6daKek ] of [ [ 0o126, 0o1130 ], [ 0o220, 0o1060 ], [ 0o312, 0o1130 ] ] ) {
      cibeSak(0o22, [ sefi, 0o536 ], [ sefi, l6daKek ]);
      cibeSak(0o22, [ sefi, l6daKek + 0o72 ], [ sefi, 0o1646 ]);
    }
    for ( const sefi of [ 0o406, 0o500 ] ) cibeSak(0o22, [ sefi, 0o1142 ], [ sefi, 0o1646 ]);
    cibeSak(0o22, [ 0o442, 0o322 ], [ 0o442, 0o740 ]);
  }
  sak(sost2, [ 0o424, 0o220 ], [ 0o372, 0o310 ], [ 0o356, 0o531 ], [ 0o372, 0o752 ], [ 0o424, 0o1042 ]);
  sak(sost2, [ 0o460, 0o220 ], [ 0o512, 0o310 ], [ 0o526, 0o531 ], [ 0o512, 0o752 ], [ 0o460, 0o1042 ]);

  // ⟨ ſɟɔȝ 📃 ⟩
  const k2fU = ( weh2: string, sost2: number, teruL6da: number, psazL6da: number ): void => {
    const uSak = new Path2D();
    uSak.moveTo(sefini - sost2, teruL6da);
    uSak.arc(sefini, psazL6da - sost2, sost2, Math.PI, 0o0, true);
    k2fHapukaz(qa5esc2, [ uSak ], [ [ 0o5, weh2 ] ]);
  };
  const uWeh2 = sexiKx2weh2 ? haxeWeh2 : teru;
  k2fU(sost2, 0o170, 0o322, 0o1666);
  k2fU(uWeh2, 0o140, 0o226, 0o1626);
  k2fU(sost2, 0o110, 0o304, 0o1476);
  k2fU(uWeh2, 0o62, 0o366, 0o1354);
  if ( sexiKx2weh2 ) {
    sexi(haxeWeh2, haxeSost2, [ 0o14, 0o32 ], [ sefini, 0o726 ]);
    sak(teru, [ sefini, 0o424 ], [ sefini, 0o562 ]);
    sak(teru, [ sefini, 0o1072 ], [ sefini, 0o1224 ]);
  } else sak(sost2, [ sefini, 0o424 ], [ sefini, 0o1224 ]);
  sak(teru, [ 0o726, 0o304 ], [ 0o754, 0o270 ], [ sefini, 0o264 ], [ sefini + 0o24, 0o270 ]);
  sak(haxeWeh2, [ 0o536, 0o106 ], [ 0o570, 0o140 ], [ 0o610, 0o240 ]);
  sak(uWeh2, [ 0o676, 0o166 ], [ 0o736, 0o150 ], [ sefini, 0o144 ], [ sefini + 0o42, 0o150 ]);
  sak(sost2, [ 0o620, 0o106 ], [ 0o714, 0o100 ], [ sefini, 0o76 ]);
  sak(haxeWeh2, [ 0o556, 0o764 ], [ 0o540, 0o1060 ], [ 0o556, 0o1154 ]);
}

// ⟪ ſɟɹ ֭ſɭɹ 📃 ⟫

function kx2weh2C2h2( kx2: Kx2weh2 ): void {
  const { qa5esc2, sefini, l6da, haxe } = kx2, { c2h2 } = haxe, tokhaxesai = vefalC2h2Tokhaxesai(haxe);
  const taka = weh2Kek(c2h2, 0o0), sost2 = weh2Kek(c2h2, 0o3), teru = weh2Kek(c2h2, 0o5), haxeWeh2 = weh2Kek(tokhaxesai, 0o0), haxeSost2 = weh2Kek(tokhaxesai, -0o3);
  const { sak, sexi } = kf2Hasak(kx2, 0o12, taka, sost2, teru), sexiKx2weh2 = tsekeSexi(vefalC2h2Hunaq(haxe)), psaz = l6da + 0o24;
  k2fTaka(kx2, 0o0, l6da, taka);
  k2fTaka(kx2, 0o0, 0o30, haxeWeh2);
  // ⟨ ſɭ,ɹ ſ̀ȷw ʌ j͑ʃᴜƽ 📃 ⟩
  const k2fCepuSak = ( weh2: string, sost2: number, teruL6da: number, ka5ik: number, ...sakN2k: Qa5esc2N2k[] ): void => {
    const cepuSak = new Path2D(), qaroxema: Qa5esc2N2k[] = [ [ ka5ik, teruL6da + ka5ik ], [ ka5ik, teruL6da + ka5ik + 0o100 ], [ ka5ik, teruL6da + ka5ik + 0o200 ], ...sakN2k, [ ka5ik, psaz ] ];
    for ( const c2w2q of [ -0o1, 0o1 ] ) cepuSak.addPath(kf2Sak(...qaroxema.map(( [ sefi, l6daKek ] ): Qa5esc2N2k => [ sost2 + sefi * c2w2q, l6daKek ])));
    cepuSak.moveTo(sost2 - ka5ik, teruL6da + ka5ik);
    cepuSak.arc(sost2, teruL6da + ka5ik, ka5ik, Math.PI, 0o0);
    k2fHapukaz(qa5esc2, [ cepuSak ], [ [ 0o5, weh2 ] ]);
  };
  const SEXIL6DA = 0o1434, HACEPUSAK = [ [ 0o210, 0o104, 0o210, haxeWeh2 ], [ 0o152, 0o144, 0o162, sost2 ], [ 0o114, 0o204, 0o134, haxeSost2 ], [ 0o56, 0o244, 0o104, teru ] ] as const;
  for ( const [ ka5ik, teruL6da, sexiKa5ik, weh2 ] of HACEPUSAK )
    if ( sexiKx2weh2 ) k2fCepuSak(weh2, 0o0, teruL6da, ka5ik, [ ka5ik, SEXIL6DA - 0o200 ], [ sexiKa5ik, SEXIL6DA ], [ ka5ik, SEXIL6DA + 0o200 ], [ ka5ik, SEXIL6DA + 0o300 ]);
    else k2fCepuSak(weh2, 0o0, teruL6da, ka5ik);
  if ( sexiKx2weh2 ) {
    sak(sost2, [ 0o0, 0o320 ], [ 0o0, SEXIL6DA - 0o74 ]);
    sexi(haxeWeh2, haxeSost2, [ 0o36, 0o24 ], [ 0o0, SEXIL6DA ]);
    sak(sost2, [ 0o0, SEXIL6DA + 0o74 ], [ 0o0, psaz ]);
  } else sak(sost2, [ 0o0, 0o320 ], [ 0o0, psaz ]);
  // ⟨ ſɭэ ֭ſɭэ ʌ j͑ʃᴜƽ 📃 ⟩
  for ( const [ ka5ik, teruL6da, weh2 ] of [ [ 0o254, 0o70, sost2 ], [ 0o204, 0o140, haxeSost2 ], [ 0o134, 0o210, teru ], [ 0o64, 0o260, sost2 ] ] as const ) k2fCepuSak(weh2, sefini, teruL6da, ka5ik);
  sak(teru, [ sefini, 0o340 ], [ sefini, psaz ]);
  for ( const [ sefi, weh2 ] of [ [ 0o270, teru ], [ 0o350, sost2 ], [ 0o430, teru ] ] as const ) sak(weh2, [ sefi, 0o100 ], [ sefi, psaz ]);
}

// ⟨ ſɟɹ ֭ſɭɹ ʌ ɭʃᴜ ŋᷠᴜ 📃 ⟩
function kx2weh2C2h2Tamasoqtesai( kx2: Kx2weh2 ): void {
  const { sefini, l6da, haxe } = kx2, { c2h2 } = haxe, tokhaxesai = vefalC2h2Tokhaxesai(haxe);
  const taka = weh2Kek(c2h2, 0o0), sost2 = weh2Kek(c2h2, 0o3), teru = weh2Kek(c2h2, 0o5), haxeWeh2 = weh2Kek(tokhaxesai, 0o0), haxeSost2 = weh2Kek(tokhaxesai, -0o3);
  const { sak, sexi } = kf2Hasak(kx2, 0o14, taka, sost2, teru);
  k2fTaka(kx2, 0o0, l6da, taka);
  if ( !tsekeSexi(vefalC2h2Hunaq(haxe)) ) for ( const [ sefi, weh2 ] of [ [ 0o0, teru ], [ 0o60, sost2 ], [ 0o140, haxeSost2 ], [ 0o220, sost2 ], [ sefini, teru ] ] as const ) sak(weh2, [ sefi, -0o24 ], [ sefi, l6da ]);
  k2fTaka(kx2, l6da - 0o234, l6da, haxeWeh2);
  k2fTaka(kx2, l6da - 0o234, l6da - 0o214, haxeSost2);
  if ( !tsekeSexi(vefalC2h2Hunaq(haxe)) ) return;
  sak(haxeWeh2, [ 0o0, 0o320 ], [ sefini / 0o2, 0o364 ], [ sefini, 0o320 ]);
  sak(sost2, [ 0o0, 0o400 ], [ sefini / 0o2, 0o444 ], [ sefini, 0o400 ]);
  sexi(haxeWeh2, haxeSost2, [ 0o34, 0o50 ], [ 0o0, 0o1364 ]);
  sak(teru, [ 0o0, 0o544 ], [ 0o0, 0o1174 ]);
  sak(sost2, [ sefini, 0o544 ], [ sefini, l6da - 0o344 ]);
  sak(sost2, [ 0o110, 0o620 ], [ 0o124, 0o1100 ], [ 0o130, 0o1400 ]);
}

// ⟪ }ʃᴜ j͑ʃᴜ̭ɔ ɭʃɔ 📃 ⟫

function kx2weh2Nascete( kx2: Kx2weh2 ): void {
  const { sefini, l6da, haxe } = kx2, { nascete } = haxe, tokhaxesaiWeh2 = haxe.nasceteTokhaxesai ?? haxe.tokhaxesai;
  const taka = weh2Kek(nascete, 0o0), sost2 = weh2Kek(nascete, 0o2), teru = weh2Kek(nascete, 0o3), haxeWeh2 = weh2Kek(tokhaxesaiWeh2, 0o0), haxeSost2 = weh2Kek(tokhaxesaiWeh2, -0o3);
  const { sak, cibeSak, sexi } = kf2Hasak(kx2, 0o13, taka, sost2, teru);
  k2fTaka(kx2, 0o0, l6da, taka);
  cibeSak(0o24, [ 0o0, 0o132 ], [ 0o0, l6da - 0o106 ]);
  const sexiKx2weh2 = tsekeSexi(haxe.nasceteHunaq);
  cibeSak(0o24, [ sefini, 0o132 ], [ sefini, sexiKx2weh2 ? 0o1154 : l6da - 0o106 ]);
  if ( !sexiKx2weh2 ) {
    sak(haxeWeh2, [ 0o72, -0o24 ], [ 0o72, l6da + 0o24 ]);
    sak(haxeSost2, [ 0o136, -0o24 ], [ 0o136, l6da + 0o24 ]);
    return;
  }
  sak(haxeWeh2, [ 0o70, -0o24 ], [ 0o70, 0o1060 ], [ 0o64, 0o1250 ], [ 0o56, 0o1440 ], [ 0o70, 0o1700 ], [ 0o70, l6da + 0o24 ]);
  sak(haxeSost2, [ 0o130, -0o24 ], [ 0o130, 0o1060 ], [ 0o120, 0o1250 ], [ 0o112, 0o1440 ], [ 0o130, 0o1700 ], [ 0o130, l6da + 0o24 ]);
  sexi(weh2Kek(nascete, -0o3), sost2, [ 0o16, 0o24 ], ...[ 0o1316, 0o1442, 0o1566 ].map(( l6daKek ): Qa5esc2N2k => [ sefini, l6daKek ]));
}

// ⟪ ɭʃᴜ ŋᷠᴜ j͑ʃɜȝ ɭʃɔ j͑ʃᴜꞇ 📃 ⟫

function kx2weh2Tamasoqtesai( kx2: Kx2weh2 ): void {
  const { sefini, l6da, haxe } = kx2, { soqteWeh2, tokhaxesai } = haxe;
  const taka = weh2Kek(soqteWeh2, 0o0), sost2 = weh2Kek(soqteWeh2, 0o2), teru = weh2Kek(soqteWeh2, 0o4), haxeWeh2 = weh2Kek(tokhaxesai, 0o0), haxeSost2 = weh2Kek(tokhaxesai, -0o3);
  const { sak, cibeSak, sexi } = kf2Hasak(kx2, 0o17, taka, sost2, teru);
  k2fTaka(kx2, 0o0, l6da, taka);
  k2fTaka(kx2, 0o0, 0o146, weh2Kek(soqteWeh2, -0o2));
  k2fTaka(kx2, 0o0, 0o134, haxeSost2);
  k2fTaka(kx2, 0o0, 0o120, haxeWeh2);
  const sexiKx2weh2 = tsekeSexi(haxe.sozaHunaq);
  for ( const sefi of [ 0o0, sefini ] ) sak(teru, [ sefi, 0o230 ], [ sefi, 0o310 ]);
  sak(sost2, [ 0o0, 0o372 ], [ sefini / 0o2, 0o364 ], [ sefini, 0o372 ]);
  sak(haxeWeh2, [ 0o34, 0o454 ], [ 0o124, 0o574 ], [ 0o150, 0o726 ], [ 0o124, 0o1072 ], [ 0o50, 0o1200 ]);
  if ( !sexiKx2weh2 ) {
    sak(teru, [ sefini / 0o2, 0o230 ], [ sefini / 0o2, 0o310 ]);
    for ( const [ sefi, teruL6da, psazL6da ] of [ [ 0o0, 0o620, 0o1060 ], [ 0o0, 0o1274, 0o1604 ], [ sefini, 0o512, 0o1154 ], [ sefini, 0o1274, 0o1604 ] ] ) cibeSak(0o32, [ sefi, teruL6da ], [ sefi, psazL6da ]);
    sak(haxeSost2, [ sefini / 0o2, 0o1262 ], [ sefini / 0o2, 0o1616 ]);
    return;
  }
  // ⟨ j͑ʃɔ ı],ꞇ 📃 ⟩
  k2fHapukaz(kx2.qa5esc2, [ kf2Sexi([ sefini / 0o2, 0o260 ], [ 0o22, 0o27 ]) ], [ [ 0o4, haxeWeh2 ] ], true);
  sexi(haxeWeh2, haxeSost2, [ 0o56, 0o76 ], [ 0o0, 0o1464 ]);
  sak(teru, [ 0o0, 0o606 ], [ 0o0, 0o1072 ]);
  sak(sost2, [ 0o34, 0o574 ], [ 0o70, 0o726 ], [ 0o40, 0o1072 ]);
  sak(teru, [ sefini, 0o512 ], [ sefini, 0o1154 ]);
  sak(sost2, [ 0o222, 0o466 ], [ 0o226, 0o726 ], [ 0o214, 0o1200 ]);
  sak(teru, [ sefini, 0o1344 ], [ sefini, 0o1604 ]);
}

// ⟪ ſןᴜ ɭʃэ ɭʃɔ 📃 ⟫

function kx2weh2Pat6( kx2: Kx2weh2 ): void {
  const { sefini, l6da, haxe } = kx2;
  const pat6Weh2 = ( haxe.pat6Hunaq ?? 0o0 ) % 0o2 === 0o1 ? haxe.pat6Tokhaxesai ?? haxe.tokhaxesai : haxe.pat6te;
  const { cibeSak } = kf2Hasak(kx2, 0o11, weh2Kek(pat6Weh2, -0o1), weh2Kek(pat6Weh2, 0o1), weh2Kek(pat6Weh2, 0o3)), KA5IK = 0o22;
  k2fTaka(kx2, 0o0, l6da, weh2Kek(pat6Weh2, -0o1));
  const vepat6L6da = ( vem2: number ): number => l6da * ( 0o1 - vem2 );
  const HASAK: Qa5esc2N2k[][] = [
    [ [ 0o0, vepat6L6da(0o6/0o100) ], [ 0o0, vepat6L6da(0o31/0o100) ] ],
    [ [ 0o74, vepat6L6da(0o6/0o100) ], [ 0o74, vepat6L6da(0o33/0o100) ], [ 0o100, vepat6L6da(0o44/0o100) ], [ 0o64, vepat6L6da(0o64/0o100) ], [ 0o50, vepat6L6da(0o73/0o100) ] ],
    [ [ 0o164, vepat6L6da(0o6/0o100) ], [ 0o164, vepat6L6da(0o33/0o100) ], [ 0o200, vepat6L6da(0o50/0o100) ], [ 0o154, vepat6L6da(0o66/0o100) ] ],
    [ [ 0o254, vepat6L6da(0o6/0o100) ], [ 0o254, vepat6L6da(0o42/0o100) ] ],
    [ [ sefini, vepat6L6da(0o6/0o100) ], [ sefini, vepat6L6da(0o35/0o100) ] ],
    [ [ 0o0, vepat6L6da(0o44/0o100) ], [ 0o0, vepat6L6da(0o73/0o100) ] ],
  ];
  for ( const sakN2k of HASAK ) cibeSak(KA5IK, ...sakN2k);
}

// ⟪ ſɭꞇ ı],ɹ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟫

interface SoqteQa5esc2 {
  pal6: Qa5esc2N2k;
  vek2fe: number;
  sost2: number;
  kx2weh2: ( kx2: Kx2weh2 ) => void;
}

const SOQTEQA5ESC2OXEMANI: Record<SoqtePudal, SoqteQa5esc2> = {
  soza: { pal6: [ 0o1000, 0o2000 ], vek2fe: 0o2, sost2: 0o0, kx2weh2: kx2weh2Soza },
  c2h2: { pal6: [ 0o1000, 0o2000 ], vek2fe: 0o2, sost2: 0o0, kx2weh2: kx2weh2C2h2 },
  nascete: { pal6: [ 0o240, 0o2000 ], vek2fe: 0o4, sost2: 0o0, kx2weh2: kx2weh2Nascete },
  tamasoqtesai: { pal6: [ 0o300, 0o2000 ], vek2fe: 0o4, sost2: 0o0, kx2weh2: kx2weh2Tamasoqtesai },
  c2h2Tamasoqtesai: { pal6: [ 0o300, 0o2000 ], vek2fe: 0o4, sost2: 0o0, kx2weh2: kx2weh2C2h2Tamasoqtesai },
  pat6: { pal6: [ 0o400, 0o1000 ], vek2fe: 0o2, sost2: -0o1/0o2, kx2weh2: kx2weh2Pat6 },
};

export function soqteCac2sex( haxe: Soqte, pudal: SoqtePudal ): THREE.CanvasTexture {
  const ca3aq = ( pudal === "pat6" ? [ haxe.pat6te, haxe.pat6Tokhaxesai ?? haxe.tokhaxesai, haxe.pat6Hunaq ?? 0o0 ].join("|") : soqteCa3aq(haxe) ) + "|" + pudal;
  const cac2sexTlaq = soqteCac2sexTlaq.get(ca3aq);
  if ( cac2sexTlaq ) return cac2sexTlaq;
  const { pal6: [ sefini, l6da ], vek2fe, sost2, kx2weh2 } = SOQTEQA5ESC2OXEMANI[pudal];
  const qa5esc2Hakek = document.createElement("canvas");
  qa5esc2Hakek.width = sefini; qa5esc2Hakek.height = l6da;
  kx2weh2({ qa5esc2: qa5esc2Hakek.getContext("2d")!, sefini, l6da, haxe });
  const cac2sex = new THREE.CanvasTexture(qa5esc2Hakek);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.wrapS = THREE.MirroredRepeatWrapping;
  cac2sex.repeat.x = vek2fe;
  cac2sex.offset.x = sost2;
  cac2sex.anisotropy = 0o10;
  soqteCac2sexTlaq.set(ca3aq, cac2sex);
  return cac2sex;
}
