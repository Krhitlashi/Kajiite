// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭᶗ‹ɹ ᶅſɔ ֭ſɭɹ ꞁȷ̀ᴜ }ʃꞇ 📃 ⧽≻

import * as THREE from "three";
import { weh2Ruva, hunanu, tsije, hunanuWeh2 } from "../../p6kpu/haweh2.js";
import { k2fCibeSak, baz2SexiK6h6 } from "../../p6kpu/cac2sex/pukek.js";
import { ausexi, type Soqte } from "../../hasoqte/hasoqte.js";
import { vas2flofSefi, k2fQox2n2k, kx2weh2Flak, k2fSak, k2fSiraq, k2fB2tbehaga } from "./p2t6zo.js";
import { h6w6aP2somani } from "./h6w6.js";

const soqteCac2sexStoko = new Map<string, THREE.CanvasTexture>();
export const soqteCa3aq = ( haxe: Soqte ): string =>
  haxe.ksaka + "|" + haxe.soqteWeh2 + "|" + haxe.tokhaxesai + "|" + haxe.c2h2 + "|" + haxe.nascete
  + "|" + ( haxe.nasceteTokhax ?? haxe.tokhaxesai ) + "|" + ( haxe.sozaHunaq ?? 0o0 );

function kx2weh2P6sca(p2t6zo: CanvasRenderingContext2D, haxe: Soqte): void {
  const p2t6zoSefi = p2t6zo.canvas.width, p2t6zoL6da = p2t6zo.canvas.height;
  const soqteWeh2 = haxe.soqteWeh2, tokhaxWeh2 = haxe.tokhaxesai, c2h2Weh2 = haxe.c2h2;
  const soqteWeh2Ruva = weh2Ruva(soqteWeh2), tokhaxWeh2Ruva = weh2Ruva(tokhaxWeh2), c2h2Weh2Ruva = weh2Ruva(c2h2Weh2);
  p2t6zo.fillStyle = soqteWeh2Ruva;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoL6da);
  k2fQox2n2k(p2t6zo, soqteWeh2);

  kx2weh2Flak(p2t6zo, 0o40, 0o24, soqteWeh2, 0o1, 0o3/0o10);
  kx2weh2Flak(p2t6zo, 0o124, 0o34, soqteWeh2, 0o1, 0o25/0o100);
  kx2weh2Flak(p2t6zo, 0o254, 0o34, soqteWeh2, 0o1, 0o25/0o100);
  kx2weh2Flak(p2t6zo, 0o340, 0o24, soqteWeh2, 0o1, 0o3/0o10);

  p2t6zo.lineCap = "round";
  p2t6zo.lineJoin = "round";

  const p6scaSakCa1ara: [ number, number, number ][] = [
    [ 0o0, hunanuWeh2(soqteWeh2, 0o1), 0o6 ],
    [ 0o10, hunanuWeh2(tokhaxWeh2, 0o1), 0o4 ],
    [ 0o20, hunanuWeh2(soqteWeh2, 0o2), 0o3 ],
  ];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    for ( const [ h6tuni, weh2, kof ] of p6scaSakCa1ara ) {
      k2fCibeSak(p2t6zo, [
        [ 0o200 + c2w2q * ( 0o60 + h6tuni ), 0o134 + h6tuni ],
        [ 0o200 + c2w2q * ( 0o114 + h6tuni ), 0o170 ],
        [ 0o200 + c2w2q * ( 0o110 + h6tuni ), 0o270 ],
        [ 0o200 + c2w2q * ( 0o70 + h6tuni ), 0o334 - h6tuni ],
      ], weh2, kof);
      k2fCibeSak(p2t6zo, [
        [ 0o200 + c2w2q * ( 0o70 + h6tuni ), 0o354 + h6tuni ],
        [ 0o200 + c2w2q * ( 0o134 + h6tuni / 0o2 ), 0o430 ],
        [ 0o200 + c2w2q * ( 0o130 + h6tuni / 0o2 ), 0o620 ],
        [ 0o200 + c2w2q * ( 0o100 + h6tuni ), 0o720 - h6tuni ],
      ], weh2, kof);
    }
  }

  const LAZL6DA = 0o24;
  p2t6zo.fillStyle = hunanu(soqteWeh2, 0o1);
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, LAZL6DA);
  p2t6zo.fillStyle = tsije(soqteWeh2, 0o1);
  p2t6zo.fillRect(0o0, 0o4, p2t6zoSefi, 0o12);
  k2fSak(p2t6zo, [ [ 0o0, LAZL6DA ], [ p2t6zoSefi, LAZL6DA ] ], hunanu(soqteWeh2, 0o2), 0o1);

  const hunaSakCa1ara: [ [ number, number ][], [ number, number ][] ] = [ [], [] ];
  const siraqCa1ara: [ [ number, number ][], [ number, number ][] ] = [ [], [] ];
  for ( let l6da = LAZL6DA; l6da <= p2t6zoL6da; l6da += 0o4 ) {
    const p2somani = h6w6aP2somani(0o1 - l6da / p2t6zoL6da) * p2t6zoSefi;
    hunaSakCa1ara[0o0].push([ 0o200 + p2somani + 0o6, l6da ]);
    hunaSakCa1ara[0o1].push([ 0o200 - p2somani - 0o6, l6da ]);
    siraqCa1ara[0o0].push([ 0o200 + p2somani + 0o1, l6da ]);
    siraqCa1ara[0o1].push([ 0o200 - p2somani - 0o1, l6da ]);
  }
  k2fSiraq(p2t6zo, hunaSakCa1ara[0o0], hunanu(soqteWeh2, 0o1, 0o5/0o10), 0o2);
  k2fSiraq(p2t6zo, hunaSakCa1ara[0o1], hunanu(soqteWeh2, 0o1, 0o5/0o10), 0o2);

  k2fSiraq(p2t6zo, siraqCa1ara[0o0], tokhaxWeh2Ruva, 0o4);
  k2fSiraq(p2t6zo, siraqCa1ara[0o1], tokhaxWeh2Ruva, 0o4);

  const kx2weh2Fkabe = ( sefi: number, l6da: number, katˬik: number ) => {
    ausexi(p2t6zo, sefi, l6da, katˬik + 0o11, tokhaxWeh2Ruva);
    ausexi(p2t6zo, sefi, l6da, katˬik + 0o5, soqteWeh2Ruva);
    ausexi(p2t6zo, sefi, l6da, katˬik + 0o4, tokhaxWeh2Ruva);
    ausexi(p2t6zo, sefi, l6da, katˬik, c2h2Weh2Ruva);
  };
  kx2weh2Fkabe(0o200 - 0o50, 0o250, 0o16);
  kx2weh2Fkabe(0o200 + 0o50, 0o250, 0o16);
  kx2weh2Fkabe(0o200 - 0o50, 0o540, 0o13);
  kx2weh2Fkabe(0o200 + 0o50, 0o540, 0o13);

  ausexi(p2t6zo, 0o200, 0o120, 0o36, tokhaxWeh2Ruva);
  ausexi(p2t6zo, 0o200, 0o120, 0o14, c2h2Weh2Ruva);
  for ( const sefiC2w2q of [ -0o1, 0o1 ] ) for ( const l6daC2w2q of [ -0o1, 0o1 ] ) {
    const sefiN2k = 0o200 + sefiC2w2q * 0o30, l6daN2k = 0o120 + l6daC2w2q * 0o30;
    p2t6zo.strokeStyle = hunanu(tokhaxWeh2, 0o1, 0o7/0o10);
    p2t6zo.lineWidth = 0o3;
    p2t6zo.beginPath();
    p2t6zo.moveTo(sefiN2k, l6daN2k);
    p2t6zo.quadraticCurveTo(0o200 + sefiC2w2q * 0o21, l6daN2k, 0o200 + sefiC2w2q * 0o17, 0o120 + l6daC2w2q * 0o36);
    p2t6zo.moveTo(sefiN2k, l6daN2k);
    p2t6zo.quadraticCurveTo(sefiN2k, 0o120 + l6daC2w2q * 0o21, 0o200 + sefiC2w2q * 0o32, 0o120 + l6daC2w2q * 0o17);
    p2t6zo.stroke();
  }
  const sakSost2Ca1ara: [ number, number, number ][] = [
    [ 0o1,        0o3, hunanuWeh2(soqteWeh2, 0o2) ],
    [ 0o7/0o10,   0o4, hunanuWeh2(tokhaxWeh2, 0o1) ],
    [ 0o44/0o100, 0o2, hunanuWeh2(soqteWeh2, 0o3) ],
  ];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const l6daKozonu = 0o120 + c2w2q * 0o42;
    for ( const [ vap6zukani, kof, weh2 ] of sakSost2Ca1ara ) {
      const p2somani = 0o34 * vap6zukani, l6da = 0o24 * vap6zukani;
      k2fCibeSak(p2t6zo, [
        [ 0o200 - p2somani, l6daKozonu ],
        [ 0o200 - p2somani / 0o2, l6daKozonu + c2w2q * l6da * 0o13/0o10 ],
        [ 0o200 + p2somani / 0o2, l6daKozonu + c2w2q * l6da * 0o13/0o10 ],
        [ 0o200 + p2somani, l6daKozonu ],
      ], weh2, kof);
    }
  }

  p2t6zo.lineCap = "round";
  p2t6zo.lineJoin = "round";

  vas2flofSefi(p2t6zo, () => {
    k2fCibeSak(p2t6zo, [
      [ -0o37, 0o70 ], [ -0o34, 0o230 ], [ 0o34, 0o230 ], [ 0o37, 0o70 ],
    ], tokhaxWeh2, 0o6);
    k2fCibeSak(p2t6zo, [
      [ -0o27, 0o64 ], [ -0o24, 0o174 ], [ 0o24, 0o174 ], [ 0o27, 0o64 ],
    ], hunanuWeh2(soqteWeh2, 0o2), 0o2);
  });

  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      k2fCibeSak(p2t6zo, [
        [ c2w2q * 0o64, 0o70 ], [ c2w2q * 0o72, 0o142 ],
        [ c2w2q * 0o46, 0o142 ], [ c2w2q * 0o54, 0o70 ],
      ], hunanuWeh2(soqteWeh2, 0o2), 0o3);
    }
  });

  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      k2fCibeSak(p2t6zo, [
        [ 0o0, 0o226 ], [ c2w2q * 0o34, 0o270 ],
        [ c2w2q * 0o50, 0o374 ], [ c2w2q * 0o50, 0o444 ],
      ], hunanuWeh2(soqteWeh2, 0o2), 0o3);
      k2fCibeSak(p2t6zo, [
        [ c2w2q * 0o50, 0o444 ], [ c2w2q * 0o50, 0o510 ],
        [ c2w2q * 0o26, 0o544 ], [ c2w2q * 0o21, 0o570 ],
      ], tokhaxWeh2, 0o6);
      k2fCibeSak(p2t6zo, [
        [ c2w2q * 0o14, 0o236 ], [ c2w2q * 0o52, 0o270 ],
        [ c2w2q * 0o64, 0o342 ], [ c2w2q * 0o60, 0o400 ],
      ], hunanuWeh2(soqteWeh2, 0o1), 0o2);
      k2fCibeSak(p2t6zo, [
        [ c2w2q * 0o62, 0o474 ], [ c2w2q * 0o64, 0o540 ],
        [ c2w2q * 0o44, 0o604 ], [ c2w2q * 0o30, 0o624 ],
      ], hunanuWeh2(soqteWeh2, 0o2), 0o2);
    }
  });
  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      for ( const l6da of [ 0o260, 0o520 ] ) {
        p2t6zo.save();
        p2t6zo.translate(c2w2q * 0o40, l6da);
        p2t6zo.rotate(c2w2q * Math.PI / 0o10);
        const slaf = new Path2D();
        slaf.moveTo(0o0, -0o14);
        slaf.bezierCurveTo(0o6, -0o14, 0o14, 0o6, 0o0, 0o14);
        slaf.bezierCurveTo(-0o14, 0o6, -0o6, -0o14, 0o0, -0o14);
        slaf.closePath();
        p2t6zo.strokeStyle = hunanu(tokhaxWeh2, 0o1);
        p2t6zo.lineWidth = 0o3;
        p2t6zo.stroke(slaf);
        k2fCibeSak(p2t6zo, [
          [ 0o0, -0o6 ], [ 0o3, -0o2 ], [ 0o3, 0o2 ], [ 0o0, 0o6 ],
        ], hunanuWeh2(soqteWeh2, 0o1), 0o3);
        p2t6zo.restore();
      }
    }
  });

  vas2flofSefi(p2t6zo, () => {
    p2t6zo.fillStyle = tokhaxWeh2Ruva;
    p2t6zo.fill(baz2SexiK6h6(0o0, 0o370, 0o21, 0o100));
    p2t6zo.fillStyle = soqteWeh2Ruva;
    p2t6zo.fill(baz2SexiK6h6(0o0, 0o370, 0o6, 0o30));
  });

  vas2flofSefi(p2t6zo, () => {
    k2fCibeSak(p2t6zo, [
      [ -0o17, 0o660 ], [ -0o14, 0o560 ], [ 0o14, 0o560 ], [ 0o17, 0o660 ],
    ], tokhaxWeh2, 0o6);
    k2fCibeSak(p2t6zo, [
      [ -0o10, 0o700 ], [ -0o6, 0o622 ], [ 0o6, 0o622 ], [ 0o10, 0o700 ],
    ], hunanuWeh2(soqteWeh2, 0o2), 0o2);
  });

  const ksokoH6tuniCa1ara: [ number, number, number, number, number ][] = [
    [ 0o54, 0o70,  0o30, 0o2, hunanuWeh2(soqteWeh2, 0o2) ],
    [ 0o62, 0o104, 0o42, 0o3, hunanuWeh2(tokhaxWeh2, 0o1) ],
    [ 0o72, 0o114, 0o52, 0o2, hunanuWeh2(soqteWeh2, 0o1) ],
  ];
  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      for ( const [ sefiKozonu, sefiKoto, l6daP2somani, kof, weh2 ] of ksokoH6tuniCa1ara ) {
        k2fCibeSak(p2t6zo, [
          [ c2w2q * sefiKozonu, 0o444 - l6daP2somani ],
          [ c2w2q * sefiKoto, 0o444 - l6daP2somani / 0o2 ],
          [ c2w2q * sefiKoto, 0o444 + l6daP2somani / 0o2 ],
          [ c2w2q * sefiKozonu, 0o444 + l6daP2somani ],
        ], weh2, kof);
      }
    }
  });

  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      k2fCibeSak(p2t6zo, [
        [ c2w2q * 0o46, 0o34 ], [ c2w2q * 0o60, 0o54 ],
        [ c2w2q * 0o44, 0o100 ], [ c2w2q * 0o42, 0o114 ],
      ], hunanuWeh2(tokhaxWeh2, 0o1), 0o3);
    }
  });

  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      for ( const h6tuni of [ 0o0, 0o12 ] ) {
        k2fCibeSak(p2t6zo, [
          [ c2w2q * 0o24, p2t6zoL6da - 0o64 - h6tuni ],
          [ c2w2q * 0o34, p2t6zoL6da - 0o34 - h6tuni ],
          [ c2w2q * 0o46, p2t6zoL6da - 0o34 - h6tuni ],
          [ c2w2q * 0o56, p2t6zoL6da - 0o66 - h6tuni ],
        ], hunanuWeh2(soqteWeh2, 0o2), 0o2);
      }
    }
  });

  p2t6zo.fillStyle = tokhaxWeh2Ruva;
  p2t6zo.fillRect(0o0, p2t6zoL6da - 0o14, p2t6zoSefi, 0o14);
  p2t6zo.fillStyle = hunanu(soqteWeh2, 0o1, 0o5/0o10);
  p2t6zo.fillRect(0o0, p2t6zoL6da - 0o17, p2t6zoSefi, 0o3);
  p2t6zo.fillStyle = hunanu(tokhaxWeh2, 0o1, 0o5/0o10);
  p2t6zo.fillRect(0o0, p2t6zoL6da - 0o14, p2t6zoSefi, 0o2);
}

function kx2weh2Soza(p2t6zo: CanvasRenderingContext2D, haxe: Soqte): void {
  kx2weh2P6sca(p2t6zo, haxe);
  if ( ( haxe.sozaHunaq ?? 0o0 ) % 0o2 === 0o1 ) return;
  const soqteWeh2 = haxe.soqteWeh2, tokhaxWeh2 = haxe.tokhaxesai;
  const soqteWeh2Ruva = weh2Ruva(soqteWeh2);
  const p2t6zoSefi = p2t6zo.canvas.width;
  const s2sabo = 0o36;

  p2t6zo.fillStyle = soqteWeh2Ruva;
  p2t6zo.fillRect(0o0, 0o40, s2sabo, 0o700);
  p2t6zo.fillRect(p2t6zoSefi - s2sabo, 0o40, s2sabo, 0o700);
  p2t6zo.lineCap = "round";
  p2t6zo.lineJoin = "round";

  const kf2SiraqHuna = ( sost2: number, ka5ik: number, kozonu: number, z2hak: number ) => {
    p2t6zo.beginPath();
    p2t6zo.moveTo(sost2 - ka5ik, kozonu);
    p2t6zo.lineTo(sost2 - ka5ik, z2hak - ka5ik);
    p2t6zo.quadraticCurveTo(sost2 - ka5ik, z2hak, sost2, z2hak);
    p2t6zo.quadraticCurveTo(sost2 + ka5ik, z2hak, sost2 + ka5ik, z2hak - ka5ik);
    p2t6zo.lineTo(sost2 + ka5ik, kozonu);
  };
  for ( const sost2 of [ 0o0, p2t6zoSefi ] ) {
    p2t6zo.strokeStyle = hunanu(soqteWeh2, 0o2);
    p2t6zo.lineWidth = 0o12;
    kf2SiraqHuna(sost2, 0o24, 0o110, 0o700);
    p2t6zo.stroke();
    p2t6zo.strokeStyle = hunanu(tokhaxWeh2, 0o1);
    p2t6zo.lineWidth = 0o7;
    kf2SiraqHuna(sost2, 0o24, 0o110, 0o700);
    p2t6zo.stroke();
    p2t6zo.strokeStyle = hunanu(soqteWeh2, 0o2);
    p2t6zo.lineWidth = 0o10;
    kf2SiraqHuna(sost2, 0o13, 0o164, 0o540);
    p2t6zo.stroke();
    p2t6zo.strokeStyle = hunanu(tokhaxWeh2, 0o1);
    p2t6zo.lineWidth = 0o5;
    kf2SiraqHuna(sost2, 0o13, 0o164, 0o540);
    p2t6zo.stroke();
    k2fB2tbehaga(p2t6zo, sost2, 0o350, 0o6, 0o10, hunanu(tokhaxWeh2, 0o1), null);
  }
}

function kx2weh2C2h2(p2t6zo: CanvasRenderingContext2D, haxe: Soqte): void {
  const p2t6zoSefi = p2t6zo.canvas.width, p2t6zoL6da = p2t6zo.canvas.height;
  const c2h2Weh2 = haxe.c2h2, tokhaxWeh2 = haxe.tokhaxesai;
  const c2h2Weh2Ruva = weh2Ruva(c2h2Weh2), tokhaxWeh2Ruva = weh2Ruva(tokhaxWeh2);
  p2t6zo.fillStyle = c2h2Weh2Ruva;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoL6da);
  k2fQox2n2k(p2t6zo, c2h2Weh2);

  kx2weh2Flak(p2t6zo, 0o120, 0o30, c2h2Weh2, 0o1, 0o25/0o100);
  kx2weh2Flak(p2t6zo, 0o260, 0o30, c2h2Weh2, 0o1, 0o25/0o100);

  const SIRAQSOST2 = 0o40;
  p2t6zo.lineCap = "round";
  p2t6zo.lineJoin = "round";

  for ( const h6tuni of [ 0o56, 0o126 ] ) {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      k2fCibeSak(p2t6zo, [
        [ 0o200 + c2w2q * h6tuni, SIRAQSOST2 + 0o20 ],
        [ 0o200 + c2w2q * ( h6tuni + 0o22 ), 0o240 ],
        [ 0o200 + c2w2q * ( h6tuni - 0o20 ), 0o500 ],
        [ 0o200 + c2w2q * h6tuni, p2t6zoL6da - SIRAQSOST2 ],
      ], hunanuWeh2(c2h2Weh2, 0o2), 0o3);
      k2fCibeSak(p2t6zo, [
        [ 0o200 + c2w2q * ( h6tuni + 0o10 ), 0o220 ],
        [ 0o200 + c2w2q * ( h6tuni + 0o24 ), 0o330 ],
        [ 0o200 + c2w2q * ( h6tuni - 0o6 ), 0o504 ],
        [ 0o200 + c2w2q * ( h6tuni + 0o10 ), 0o620 ],
      ], hunanuWeh2(c2h2Weh2, 0o1), 0o2);
    }
  }

  p2t6zo.strokeStyle = hunanu(c2h2Weh2, 0o2);
  p2t6zo.lineWidth = 0o2;
  p2t6zo.beginPath();
  p2t6zo.moveTo(0o200 - 0o54, SIRAQSOST2 + 0o10);
  p2t6zo.quadraticCurveTo(0o200, SIRAQSOST2 + 0o50, 0o200 + 0o54, SIRAQSOST2 + 0o10);
  p2t6zo.stroke();

  k2fB2tbehaga(p2t6zo, 0o200, 0o166, 0o42, 0o44, null, hunanu(c2h2Weh2, 0o2, 0o5/0o10), 0o2);
  ausexi(p2t6zo, 0o200, 0o166, 0o24, tokhaxWeh2Ruva);
  ausexi(p2t6zo, 0o200, 0o166, 0o11, c2h2Weh2Ruva);

  p2t6zo.lineCap = "round";
  p2t6zo.lineJoin = "round";

  const kx2weh2Fkabe = ( l6daSost2: number, p2somani: number, weh2: number, kof: number ) => {
    const l6daKsoko = l6daSost2 - ( 0o600 - l6daSost2 ) / 0o3;
    k2fCibeSak(p2t6zo, [
      [ 0o200 - p2somani, 0o600 ],
      [ 0o200 - p2somani * 0o5/0o10, l6daKsoko ],
      [ 0o200 + p2somani * 0o5/0o10, l6daKsoko ],
      [ 0o200 + p2somani, 0o600 ],
    ], weh2, kof);
  };
  kx2weh2Fkabe(0o250, 0o52, hunanuWeh2(c2h2Weh2, 0o2), 0o3);
  kx2weh2Fkabe(0o330, 0o40, hunanuWeh2(c2h2Weh2, 0o3), 0o2);
  kx2weh2Fkabe(0o410, 0o30, hunanuWeh2(tokhaxWeh2, 0o1), 0o3);
  kx2weh2Fkabe(0o470, 0o20, tokhaxWeh2, 0o4);
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    k2fCibeSak(p2t6zo, [
      [ 0o200 + c2w2q * 0o6, 0o504 ],
      [ 0o200 + c2w2q * 0o16, 0o524 ],
      [ 0o200 + c2w2q * 0o22, 0o564 ],
      [ 0o200 + c2w2q * 0o12, 0o604 ],
    ], hunanuWeh2(c2h2Weh2, 0o2), 0o3);
    k2fCibeSak(p2t6zo, [
      [ 0o200 + c2w2q * 0o4, 0o530 ],
      [ 0o200 + c2w2q * 0o10, 0o544 ],
      [ 0o200 + c2w2q * 0o14, 0o574 ],
      [ 0o200 + c2w2q * 0o6, 0o614 ],
    ], hunanuWeh2(tokhaxWeh2, 0o1), 0o2);
    k2fCibeSak(p2t6zo, [
      [ 0o200 + c2w2q * 0o16, 0o644 ],
      [ 0o200 + c2w2q * 0o22, 0o662 ],
      [ 0o200 + c2w2q * 0o14, 0o720 ],
      [ 0o200 + c2w2q * 0o4, 0o744 ],
    ], hunanuWeh2(c2h2Weh2, 0o2), 0o3);
  }

  for ( const sefiH6tuni of [ -0o102, 0o102 ] ) {
    ausexi(p2t6zo, 0o200 + sefiH6tuni, 0o160, 0o12, hunanu(c2h2Weh2, 0o3));
    ausexi(p2t6zo, 0o200 + sefiH6tuni, 0o160, 0o7, tokhaxWeh2Ruva);
    ausexi(p2t6zo, 0o200 + sefiH6tuni, 0o440, 0o11, hunanu(c2h2Weh2, 0o2));
  }
  ausexi(p2t6zo, 0o200, 0o360, 0o10, hunanu(tokhaxWeh2, 0o1));
  ausexi(p2t6zo, 0o200, 0o640, 0o13, hunanu(tokhaxWeh2, 0o1));
  ausexi(p2t6zo, 0o200, 0o640, 0o6, c2h2Weh2Ruva);

  vas2flofSefi(p2t6zo, () => ausexi(p2t6zo, 0o0, 0o166, 0o20, hunanu(c2h2Weh2, 0o2)));
  vas2flofSefi(p2t6zo, () => {
    for ( const c2w2q of [ -0o1, 0o1 ] ) {
      k2fCibeSak(p2t6zo, [
        [ c2w2q * 0o4, SIRAQSOST2 ], [ c2w2q * 0o34, 0o250 ],
        [ c2w2q * 0o24, 0o510 ], [ c2w2q * 0o4, p2t6zoL6da - SIRAQSOST2 ],
      ], hunanuWeh2(c2h2Weh2, 0o1), 0o3);
    }
  });

}

function kx2weh2Nascete(p2t6zo: CanvasRenderingContext2D, haxe: Soqte): void {
  const p2t6zoSefi = p2t6zo.canvas.width, p2t6zoL6da = p2t6zo.canvas.height;
  const nasceteWeh2 = haxe.nascete, tokhaxWeh2 = haxe.nasceteTokhax ?? haxe.tokhaxesai;
  const nasceteWeh2Ruva = weh2Ruva(nasceteWeh2), tokhaxWeh2Ruva = weh2Ruva(tokhaxWeh2);
  p2t6zo.fillStyle = nasceteWeh2Ruva;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoL6da);
  k2fQox2n2k(p2t6zo, nasceteWeh2);
  kx2weh2Flak(p2t6zo, 0o200, 0o40, nasceteWeh2, 0o1, 0o3/0o10);
  kx2weh2Flak(p2t6zo, 0o60, 0o24, nasceteWeh2, 0o1, 0o25/0o100);
  kx2weh2Flak(p2t6zo, 0o340, 0o24, nasceteWeh2, 0o1, 0o25/0o100);

  const nasceteTanekCa1ara: [ number, number ][] = [
    [ 0o40, 0o1 ], [ 0o140, -0o1 ], [ 0o240, 0o1 ], [ 0o340, -0o1 ],
  ];
  for ( const [ sefi, c2w2q ] of nasceteTanekCa1ara ) {
    k2fCibeSak(p2t6zo, [
      [ sefi, 0o10 ], [ sefi + c2w2q * 0o20, 0o240 ],
      [ sefi - c2w2q * 0o20, 0o540 ], [ sefi, p2t6zoL6da - 0o10 ],
    ], tokhaxWeh2, 0o6);
    k2fCibeSak(p2t6zo, [
      [ sefi + c2w2q * 0o12, 0o110 ], [ sefi + c2w2q * 0o32, 0o274 ],
      [ sefi - c2w2q * 0o2, 0o524 ], [ sefi + c2w2q * 0o12, 0o720 ],
    ], hunanuWeh2(tokhaxWeh2, 0o1), 0o3);
    for ( const c2w2qP2sadi of [ -0o1, 0o1 ] ) {
      k2fCibeSak(p2t6zo, [
        [ sefi + c2w2qP2sadi * 0o14, 0o304 ], [ sefi + c2w2qP2sadi * 0o36, 0o370 ],
        [ sefi + c2w2qP2sadi * 0o34, 0o520 ], [ sefi + c2w2qP2sadi * 0o12, 0o610 ],
      ], hunanuWeh2(nasceteWeh2, 0o1), 0o3);
      k2fCibeSak(p2t6zo, [
        [ sefi + c2w2qP2sadi * 0o20, 0o344 ], [ sefi + c2w2qP2sadi * 0o30, 0o410 ],
        [ sefi + c2w2qP2sadi * 0o26, 0o500 ], [ sefi + c2w2qP2sadi * 0o16, 0o554 ],
      ], hunanuWeh2(nasceteWeh2, 0o2), 0o2);
    }
  }

  p2t6zo.fillStyle = tokhaxWeh2Ruva;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, 0o3);
  p2t6zo.fillStyle = hunanu(tokhaxWeh2, 0o1, 0o5/0o10);
  p2t6zo.fillRect(0o0, 0o3, p2t6zoSefi, 0o2);

  p2t6zo.fillStyle = hunanu(nasceteWeh2, 0o1, 0o5/0o10);
  p2t6zo.fillRect(0o0, 0o657, p2t6zoSefi, 0o3);

  const nasceteFkabeCa1ara: [ number, number, number ][] = [
    [ 0o200, 0o564, 0o15 ],
    [ 0o200, 0o613, 0o12 ],
    [ 0o200, 0o645, 0o11 ],
    [ 0o0,     0o574, 0o11 ],
    [ 0o0,     0o625, 0o10 ],
  ];
  for ( const [ sefi, l6da, katˬik ] of nasceteFkabeCa1ara ) {
    if ( sefi === 0o0 ) vas2flofSefi(p2t6zo, () => ausexi(p2t6zo, 0o0, l6da, katˬik, hunanu(nasceteWeh2, 0o2)));
    else ausexi(p2t6zo, sefi, l6da, katˬik, hunanu(nasceteWeh2, 0o2));
  }

  p2t6zo.fillStyle = hunanu(nasceteWeh2, 0o2);
  p2t6zo.fillRect(0o0, p2t6zoL6da - 0o6, p2t6zoSefi, 0o3);
}

function kx2weh2Tamasoqtesai(p2t6zo: CanvasRenderingContext2D, haxe: Soqte): void {
  const p2t6zoSefi = p2t6zo.canvas.width, p2t6zoL6da = p2t6zo.canvas.height;
  const soqteWeh2 = haxe.soqteWeh2, tokhaxWeh2 = haxe.tokhaxesai;
  const soqteWeh2Ruva = weh2Ruva(soqteWeh2), tokhaxWeh2Ruva = weh2Ruva(tokhaxWeh2);
  p2t6zo.fillStyle = soqteWeh2Ruva;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoL6da);
  k2fQox2n2k(p2t6zo, soqteWeh2);
  p2t6zo.fillStyle = tokhaxWeh2Ruva;
  p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, 0o10);
  p2t6zo.fillStyle = hunanu(tokhaxWeh2, 0o1, 0o5/0o10);
  p2t6zo.fillRect(0o0, 0o10, p2t6zoSefi, 0o3);
  for ( const sost2 of [ 0o0, p2t6zoSefi / 0o2 ] ) {
    vas2flofSefi(p2t6zo, () => {
      for ( const c2w2q of [ -0o1, 0o1 ] ) {
        k2fCibeSak(p2t6zo, [
          [ sost2 + c2w2q * 0o6, 0o42 ],
          [ sost2 + c2w2q * 0o34, 0o54 ],
          [ sost2 + c2w2q * 0o32, 0o114 ],
          [ sost2 + c2w2q * 0o10, 0o132 ],
        ], hunanuWeh2(tokhaxWeh2, 0o1), 0o4);
        k2fCibeSak(p2t6zo, [
          [ sost2 + c2w2q * 0o14, 0o46 ],
          [ sost2 + c2w2q * 0o44, 0o66 ],
          [ sost2 + c2w2q * 0o40, 0o124 ],
          [ sost2 + c2w2q * 0o26, 0o144 ],
        ], hunanuWeh2(soqteWeh2, 0o2), 0o3);
        k2fCibeSak(p2t6zo, [
          [ sost2 + c2w2q * 0o4, 0o56 ],
          [ sost2 + c2w2q * 0o20, 0o66 ],
          [ sost2 + c2w2q * 0o16, 0o106 ],
          [ sost2 + c2w2q * 0o4, 0o116 ],
        ], hunanuWeh2(soqteWeh2, 0o1), 0o2);
      }
    });
  }

  for ( let bahaskek2 = 0o0; bahaskek2 < 0o10; bahaskek2++ )
    ausexi(p2t6zo, bahaskek2 * 0o20 + 0o10, 0o26, 0o6, hunanu(tokhaxWeh2, 0o1));
  ausexi(p2t6zo, 0o0, p2t6zoL6da - 0o24, 0o22, tokhaxWeh2Ruva);
  ausexi(p2t6zo, p2t6zoSefi, p2t6zoL6da - 0o24, 0o22, tokhaxWeh2Ruva);
  ausexi(p2t6zo, p2t6zoSefi / 0o2, p2t6zoL6da - 0o24, 0o22, tokhaxWeh2Ruva);
  kx2weh2Flak(p2t6zo, 0o40, 0o16, soqteWeh2, 0o1, 0o3/0o10);
  kx2weh2Flak(p2t6zo, 0o100, 0o16, soqteWeh2, 0o1, 0o3/0o10);
  kx2weh2Flak(p2t6zo, 0o140, 0o16, soqteWeh2, 0o1, 0o3/0o10);
  p2t6zo.fillStyle = hunanu(soqteWeh2, 0o1, 0o5/0o10);
  p2t6zo.fillRect(0o0, p2t6zoL6da - 0o10, p2t6zoSefi, 0o10);
}
const SOQTEP2T6ZOCA1ARA: Record<string, [ number, number ]> = {
  soq: [ 0o400, 0o1000 ],
  c2h2: [ 0o400, 0o1000 ],
  nascete: [ 0o400, 0o1000 ],
  tamasoqtesai: [ 0o200, 0o200 ],
};

export function soqteCac2sex(haxe: Soqte, pudal: string): THREE.CanvasTexture {
  const ca3aq = soqteCa3aq(haxe) + "|" + pudal;
  const cac2sexStoko = soqteCac2sexStoko.get(ca3aq);
  if ( cac2sexStoko ) return cac2sexStoko;
  const [ sefini, l6da ] = SOQTEP2T6ZOCA1ARA[pudal] ?? SOQTEP2T6ZOCA1ARA.soq;
  const p2t6zo = document.createElement("canvas");
  p2t6zo.width = sefini; p2t6zo.height = l6da;
  const kuns2bana = p2t6zo.getContext("2d")!;
  if ( pudal === "soq" ) kx2weh2P6sca(kuns2bana, haxe);
  else if ( pudal === "soza" ) kx2weh2Soza(kuns2bana, haxe);
  else if ( pudal === "c2h2" ) kx2weh2C2h2(kuns2bana, haxe);
  else if ( pudal === "nascete" ) kx2weh2Nascete(kuns2bana, haxe);
  else kx2weh2Tamasoqtesai(kuns2bana, haxe);
  const cac2sex = new THREE.CanvasTexture(p2t6zo);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.wrapS = THREE.RepeatWrapping;
  if ( pudal !== "tamasoqtesai" ) cac2sex.offset.x = 0o1/0o2;
  soqteCac2sexStoko.set(ca3aq, cac2sex);
  return cac2sex;
}
