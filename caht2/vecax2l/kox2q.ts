// ≺⧼ ſɭɜ ı],ɹȝ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qDuKefoHakek, vakox2qB6Vecax2l }
  from "../../skek2/p6kpu/hakox2q.js";
import { kf2Xa3eKxa } from "../../skek2/pudal/xa3e/fe1af/hakxa.js";
import { kf2Xa3eSakxo } from "../../skek2/pudal/xa3e/sakxo-xa3e.js";
import { tbo, knak2fecajasai } from "../../kanta/k2fe/s2cax2l.js";

const K6H6VEK2FE = 0o11;

function kox2q( kax2ta: THREE.BufferGeometry[] ): THREE.BufferGeometry {
  return kax2ta.slice(0o1).reduce(( ale1a, bal2 ) => vakox2qDuKefoHakek(ale1a, bal2), kax2ta[0o0]);
}

function kf2Hakxa( sefini: number, vek2fe: number, tk2ni: number ): THREE.BufferGeometry[] {
  const sakxo = kf2Xa3eSakxo(tk2ni);
  const hakxa: THREE.BufferGeometry[] = [];
  const lha = new THREE.Color();
  const nex2ca = new THREE.Color();
  const p2somani = sefini * 0o1/0o2;
  const vepat6ni = sefini / vek2fe;
  for ( let k2paZ = 0o0; k2paZ < vek2fe; k2paZ++ ) {
    for ( let k2paX = 0o0; k2paX < vek2fe; k2paX++ ) {
      const rx = -p2somani + ( k2paX + sakxo() ) * vepat6ni;
      const rz = -p2somani + ( k2paZ + sakxo() ) * vepat6ni;
      const h6kuni = Math.min(0o1, Math.hypot(rx, rz) / p2somani);
      const tafkaq = Math.atan2(rz, rx);
      const sahakani = 0o14/0o100 + sakxo() * 0o2/0o10;
      const sefini = 0o2/0o100 + sakxo() * 0o2/0o100;
      const sahakaniK6h6 = sahakani * ( 0o5/0o100 + sakxo() * 0o15/0o100 )
        * ( 0o5/0o10 + h6kuni * 0o5/0o10 );
      const s2sabo = Math.cos(tafkaq) * sahakaniK6h6 + ( sakxo() - 0o1/0o2 ) * 0o6/0o100 * sahakani;
      const kekaf2 = Math.sin(tafkaq) * sahakaniK6h6 + ( sakxo() - 0o1/0o2 ) * 0o6/0o100 * sahakani;
      const s2saboKxa = ( sakxo() - 0o1/0o2 ) * 0o16/0o10;
      const nex2caKxa = sakxo() < 0o1/0o4;
      if ( nex2caKxa ) {
        nex2ca.setRGB(0o21/0o20, 0o33/0o40 + sakxo() * 0o1/0o10, 0o13/0o40 + sakxo() * 0o5/0o40);
      } else {
        lha.setRGB(0o27/0o40 + sakxo() * 0o13/0o40, 0o63/0o100 + sakxo() * 0o11/0o40, 0o5/0o10 + sakxo() * 0o23/0o100);
      }
      const kxa = kf2Xa3eKxa(sahakani, sefini, s2sabo, kekaf2, s2saboKxa,
        nex2caKxa ? nex2ca : lha, 0o2, 0o5/0o10);
      kxa.translate(rx, 0o0, rz);
      hakxa.push(kxa);
    }
  }
  return hakxa;
}

function kant2( ale1a: THREE.BufferGeometry, bal2: THREE.BufferGeometry ): boolean {
  const haksaka = [ "position", "normal", "uv", "color" ];
  for ( const ksaka of haksaka ) {
    const xaha = ale1a.getAttribute(ksaka), yaha = bal2.getAttribute(ksaka);
    if ( ( xaha === undefined ) !== ( yaha === undefined ) ) return false;
    if ( xaha === undefined || yaha === undefined ) continue;
    if ( xaha.count !== yaha.count || xaha.itemSize !== yaha.itemSize ) return false;
    const ale1aOxemani = xaha.array as Float32Array, bal2Oxemani = yaha.array as Float32Array;
    for ( let s2cax2l = 0o0; s2cax2l < ale1aOxemani.length; s2cax2l++ ) if ( ale1aOxemani[s2cax2l] !== bal2Oxemani[s2cax2l] ) return false;
  }
  return ale1a.index === null && bal2.index === null;
}

const hakxa = kf2Hakxa(0o33/0o10, 0o17, 0o2715);
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ｡ ſɭᴜc̗ ɭʃɜ = ${hakxa.length} ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ = ${kant2(kox2q(hakxa), vakox2qB6Vecax2l(hakxa))}`);

const kox2qita = hakxa.map(( kax2, s2cax2l ) => {
  if ( s2cax2l % 0o3 !== 0o0 ) return kax2;
  const kobesai = kax2.clone();
  kobesai.deleteAttribute("color");
  return kobesai;
});
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ｡ j͑ʃ'ᴜ ſɭɜ ı],ɹȝ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ = ${kant2(kox2q(kox2qita), vakox2qB6Vecax2l(kox2qita))}`);

let c2naH2y2k = Infinity, c2naSef4 = Infinity;
for ( let k6h6 = 0o0; k6h6 < K6H6VEK2FE; k6h6++ ) {
  const ale1aSef4 = ( k6h6 & 0o1 ) === 0o1;
  const stih2 = performance.now();
  if ( ale1aSef4 ) vakox2qB6Vecax2l(hakxa); else kox2q(hakxa);
  const stih2Sef4 = performance.now();
  if ( ale1aSef4 ) kox2q(hakxa); else vakox2qB6Vecax2l(hakxa);
  const stih2H2y2k = performance.now();
  const dSef4 = ale1aSef4 ? stih2Sef4 - stih2 : stih2H2y2k - stih2Sef4;
  const dH2y2k = ale1aSef4 ? stih2H2y2k - stih2Sef4 : stih2Sef4 - stih2;
  if ( dH2y2k < c2naH2y2k ) c2naH2y2k = dH2y2k;
  if ( dSef4 < c2naSef4 ) c2naSef4 = dSef4;
}
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ｡ ſȷƽᴜ ɭʃᴜ ʌ j͑ʃƨꞇ ֭ſɭɹ = ${knak2fecajasai(tbo(c2naH2y2k), 0o6)} He ｡ ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ ʌ j͑ʃƨꞇ ֭ſɭɹ = ${knak2fecajasai(tbo(c2naSef4), 0o6)} He ｡ ſɭᴜ j͐ʃᴜ }ʃꞇ = ${(c2naH2y2k / c2naSef4).toFixed(0o1)}x`);
