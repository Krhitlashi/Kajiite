// ≺⧼ ſɟᴜ ſןᴜ ɭʃэ ʌ ʃᴜ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da, tsasaVem2 } from "../../kanta/nala/mut6q-soza.js";
import { vepaqQakaj2 } from "../../skek2/qa12ke/qakaj2.js";
import { kf2Qakaj2Ca1at6 } from "../../skek2/qa12ke/qakaj2/hatona.js";
import { vepaqHak6h6 } from "../../skek2/qa12ke/hak6h6.js";
import { vepaqIntersekcajHapa12 } from "../../skek2/qa12ke/hak6h6/hapa12.js";
import { qakaj2L6daJe, tamc2kHavem2 } from "../../skek2/qa12ke/hak6h6/veb6kek-havem2.js";
import { STUPARISERO, K6H6ATRUAP2SOMANI } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { kf2Vecax2lanNala } from "./p6kpu.js";
import type { Kas2kantaDitlakak } from "../../skek2/qa12ke/hak6h6/hahunaq.js";

const nala = kf2Vecax2lanNala(false);
const HAQAKAJ2 = tikHaqakaj2();
const qena = new THREE.Scene();
const t6g6 = new THREE.MeshStandardMaterial({ color: 0xd8d8d8 });
const t6hna = new THREE.MeshStandardMaterial({ color: 0x989898 });

const dokHatoxemani = HAQAKAJ2.map(D => vepaqQakaj2(qena, D.x, D.z, D.s2sabo ?? 0o0,
  nala.k6h6L6da, tsasaVem2, D.jufu, l6da));

const defs: Kas2kantaDitlakak[] = nala.hak6h6.map((v, i) =>
  ( { pts: nala.hascac6[ i ], w: v.sefini / 0o2, hateruni: true } as Kas2kantaDitlakak ));

for ( let i = 0o0; i < HAQAKAJ2.length; i++ ) {
  const D = HAQAKAJ2[ i ], dok = dokHatoxemani[ i ];
  if ( dok.qakaj2Ca1at6N2k.length < 0o2 ) continue;
  const r = D.s2sabo ?? 0o0;
  const qakaj2Sefini = D.x + Math.sin(r) * ( D.jufu / 0o2 );
  const qakaj2L6da = D.z + Math.cos(r) * ( D.jufu / 0o2 );
  const pontaSaxe = qakaj2L6daJe(qakaj2Sefini, qakaj2L6da) ?? nala.pa12Je(qakaj2Sefini, qakaj2L6da);
  const tlakakani = dok.qakaj2Ca1at6N2k[ 0o1 ];
  const dx = tlakakani[ 0o0 ] - qakaj2Sefini, dz = tlakakani[ 0o1 ] - qakaj2L6da;
  const sahakani = Math.hypot(dx, dz);
  const saxeni: [ number, number ] = sahakani > K6H6ATRUAP2SOMANI
    ? [ qakaj2Sefini + dx * K6H6ATRUAP2SOMANI / sahakani, qakaj2L6da + dz * K6H6ATRUAP2SOMANI / sahakani ]
    : dok.qakaj2Ca1at6N2k[ 0o0 ];
  const capat6 = kf2Qakaj2Ca1at6(saxeni, tlakakani, pontaSaxe, dok.qakaj2Hal6da);
  if ( !capat6 ) continue;
  defs.push({ pts: capat6.n2k, w: dok.kozunuSefini, capat6: true,
    l6daSukf2q: capat6.l6da, mut6qSukf2q: l6da });
}
vepaqHak6h6(qena, defs, nala.k6h6L6da, t6g6, t6hna, nala.tamc2kHan2k,
  { tamc2kHac2w2q: nala.bal2.hac2w2q, tamc2kHanece3e: nala.bal2.hapukxe,
    tamc2kHas2sabo: nala.bal2.s2sabo, tamc2kHap2somani: nala.bal2.hap2somani });
vepaqIntersekcajHapa12(qena, nala.tamc2kHan2k, nala.k6h6L6da,
  t6g6, t6hna, nala.bal2.hapukxe, nala.bal2.s2sabo,
  nala.bal2.hac2w2q, l6da, nala.bal2.hap2somani);
qena.updateMatrixWorld(true);

const rc = new THREE.Raycaster();
const y = ( x: number, z: number ): number | null => {
  rc.set(new THREE.Vector3(x, 0o120, z), new THREE.Vector3(0o0, -0o1, 0o0));
  const h = rc.intersectObjects(qena.children, true);
  return h.length ? h[0o0].point.y : null;
};

let tutaMaks = 0o0;
for ( let i = 0o0; i < HAQAKAJ2.length; i++ ) {
  const D = HAQAKAJ2[ i ];
  const r = D.s2sabo ?? 0o0, kos = Math.cos(r), sin = Math.sin(r);
  const wx = ( lx: number, lz: number ) => D.x + kos * lx + sin * lz;
  const wz = ( lx: number, lz: number ) => D.z - sin * lx + kos * lz;
  const landX = wx(0o0, D.jufu / 0o2), landZ = wz(0o0, D.jufu / 0o2);
  const dok = dokHatoxemani[ i ];
  const ca3aq = landX + "," + landZ;
  const reg = tamc2kHavem2.get(ca3aq);

  let plosteq: { k: string; n: typeof reg } = { k: "", n: undefined };
  let dist = Infinity;
  for ( const [ k, n ] of tamc2kHavem2 ) {
    const [ qx, qz ] = k.split(",").map(Number);
    const d = Math.hypot(qx - landX, qz - landZ);
    if ( d < dist ) { dist = d; plosteq = { k, n }; }
  }
  console.log(`\n｡ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${i} @(${D.x.toFixed(0o1)},${D.z.toFixed(0o1)}) ɽ͑ʃ'ᴜ ſ͕ɭᴜ=(${landX.toFixed(0o2)},${landZ.toFixed(0o2)})`);
  console.log(`  kozunuHal6da=${dok.kozunuHal6da.toFixed(0o3)} qakaj2Hal6da=${dok.qakaj2Hal6da.toFixed(0o3)}` +
    ` j͐ʃэ ɭ(ᴜ = ${plosteq.n?.l6da.toFixed(0o3) ?? "?"} @${plosteq.k} ֭ſɭэ ſɭw }ʃꞇ = ${dist.toFixed(0o2)}` +
    ` ſ͕ɭᴜ ſ͕ɭw }ʃɹ = ${( dok.kozunuHal6da - ( plosteq.n?.l6da ?? NaN ) ).toFixed(0o3)} ֭ſɭэ ſɭэ = ${K6H6ATRUAP2SOMANI.toFixed(0o2)}`);
  const x2pa: string[] = [];
  let maks = 0o0, raqa = 0o0, ne3ak2 = NaN;
  for ( let lz = D.jufu / 0o2 + 0o3; lz >= -D.jufu / 0o2 - 0o1; lz -= (0o1/0o4) ) {
    const yy = y(wx(0o0, lz), wz(0o0, lz));
    if ( yy !== null && Number.isFinite(ne3ak2) && Math.abs(yy - ne3ak2) > maks ) {
      maks = Math.abs(yy - ne3ak2); raqa = lz;
    }
    x2pa.push(`${lz.toFixed(0o2)}:${yy === null ? "--" : yy.toFixed(0o2)}`);
    ne3ak2 = yy ?? NaN;
  }
  console.log(`  ſןw ſȷɹ ʌ ſןw ֭ſɭᴜ }ʃꞇ = ${maks.toFixed(0o3)} @lz=${raqa.toFixed(0o2)}`);
  console.log(`  ${x2pa.join(" ")}`);
  if ( maks > tutaMaks ) tutaMaks = maks;
}
console.log(`｡ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${HAQAKAJ2.length} ｡ j͐ʃэ ɭ(ᴜ ɭl̀ᴜ ſןͷ̗ɜ j͑ʃƨɔȝ ${tutaMaks.toFixed(0o3)}` +
  ` ｡ ſןͷ̗ɜ j͑ʃƨɔȝ ${STUPARISERO.toFixed(0o3)}` +
  ( tutaMaks > STUPARISERO + 0o1/0o200 ? "  ſ̀ȷᴜ̩ ſɭɹ }ʃꞇ" : "" ));
