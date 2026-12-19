// ≺⧼ ſɭэ ֭ſɭэ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ 🛣️ ⧽≻

import * as THREE from "three";
import { kf2T6g6Pukek, kf2T6hnaPukek } from "../p6kpu/pukek.js";
import { sax0baPukazQan2k } from "../p6kpu/haqoxa.js";
import { kf2K6h6Hapukek } from "./hak6h6/habakawe-katoma.js";
import { STUPARISERO, surGrid, K6H6ASEFINI, K6H6AKMARL6DA,
  K6H6ATRUAP2SOMANI } from "./hak6h6/havecax2l.js";
import { kf2Qakaj2KawoniQoxa, kf2Qakaj2Qoxa, kf2Qakaj2JoqaQoxa } from "./qakaj2/haqoxa.js";
import { vek2feCa1at6 } from "./qakaj2/hatona.js";
import { kf2Qakaj2L6da } from "./hak6h6/veb6kek-havem2.js";
import { HAQAKAJ2OQASEFINI, QAKAJ2KOZUNUASEFINI, type Qakaj2Qaroxema, type Qakaj2 } from "./qakaj2/hahunaq.js";

export function vepaqQakaj2(
  qena: THREE.Scene,
  pukazSefini: number,
  pukazL6da: number,
  c2w2q: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  tsasaSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  jufu = 0o14,
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number = l6daSukf2q
): Qakaj2 {
  const group = new THREE.Group();
  const k6h6Sefini = QAKAJ2KOZUNUASEFINI;
  const kozunuJufu = jufu;

  const kof = K6H6ASEFINI;

  const { teruPukek: t6g6, bordaPukek: t6hna } = kf2K6h6Hapukek(
    kf2T6g6Pukek(), kf2T6hnaPukek(), -0o2, -0o2, -0o1, -0o1 );

  const joqaStrio = HAQAKAJ2OQASEFINI;
  const joqaPsaz = -0o1/0o40;
  const l2haP2somani = k6h6Sefini / 0o2 + joqaStrio;
  const l2haProud = 0o1/0o500;

  const p2somaniKek = kozunuJufu / 0o2;
  const c2w2qH0sef = Math.cos(c2w2q), c2w2qH01elu = Math.sin(c2w2q);
  const nalaSefini = ( lx: number, lz: number ) => pukazSefini + c2w2qH0sef * lx + c2w2qH01elu * lz;
  const nalaL6da = ( lx: number, lz: number ) => pukazL6da - c2w2qH01elu * lx + c2w2qH0sef * lz;

  const qakaj2Sefini = pukazSefini + c2w2qH01elu * p2somaniKek, qakaj2L6da = pukazL6da + c2w2qH0sef * p2somaniKek;
  let k6h6Hal6da = l6daSukf2q(pukazSefini, pukazL6da);
  for ( const ofseto of [ -0o6/0o10, 0o0, 0o6/0o10 ] ) {
    k6h6Hal6da = Math.max(k6h6Hal6da, l6daSukf2q(qakaj2Sefini + c2w2qH0sef * ofseto, qakaj2L6da - c2w2qH01elu * ofseto));
  }

  k6h6Hal6da = surGrid(k6h6Hal6da + K6H6AKMARL6DA) - K6H6AKMARL6DA;

  kf2Qakaj2L6da(qakaj2Sefini, qakaj2L6da, k6h6Hal6da + K6H6AKMARL6DA);

  const tlunakQakaj2Kozu = ( sost2L6da: number, sahakani: number, teru: number ): void => {
    const kozuni = teru - kof;
    const surfacaVecax2l = new THREE.ExtrudeGeometry(
      kf2Qakaj2Qoxa(k6h6Sefini, sahakani),
      { depth: kof, bevelEnabled: false }
    );
    surfacaVecax2l.rotateX(-Math.PI / 0o2);
    sax0baPukazQan2k(surfacaVecax2l);
    const soza = new THREE.Mesh(surfacaVecax2l, t6g6);
    soza.position.set(0o0, kozuni, sost2L6da);
    soza.castShadow = soza.receiveShadow = true;
    group.add(soza);

    const pukaz = new THREE.Mesh(
      sax0baPukazQan2k(kf2Qakaj2JoqaQoxa(k6h6Sefini, sahakani, joqaStrio, kof + 0o1/0o20)),
      t6hna
    );
    pukaz.position.set(0o0, kozuni + joqaPsaz, sost2L6da);
    pukaz.castShadow = pukaz.receiveShadow = true;
    group.add(pukaz);

    const l2haTeru = kozuni - 0o1/0o200;
    let mut6qKmaProfunda = Infinity;
    for ( const lz of [ -sahakani / 0o2 - joqaStrio, -sahakani / 0o4, 0o0, sahakani / 0o4, sahakani / 0o2 ] ) {
      for ( const lx of [ -l2haP2somani, 0o0, l2haP2somani ] ) {
        mut6qKmaProfunda = Math.min(mut6qKmaProfunda,
          mut6qSukf2q(nalaSefini(lx, sost2L6da + lz), nalaL6da(lx, sost2L6da + lz)) - k6h6Hal6da);
      }
    }

    if ( mut6qKmaProfunda < kozuni + joqaPsaz ) {
      const l2haPsaz = mut6qKmaProfunda - 0o1/0o4;
      const l2haVecax2l = new THREE.ExtrudeGeometry(
        kf2Qakaj2KawoniQoxa(k6h6Sefini, sahakani, joqaStrio + l2haProud),
        { depth: l2haTeru - l2haPsaz, bevelEnabled: false }
      );
      l2haVecax2l.rotateX(-Math.PI / 0o2);
      sax0baPukazQan2k(l2haVecax2l);
      const l2haMaso = new THREE.Mesh(l2haVecax2l, t6hna);
      l2haMaso.position.set(0o0, l2haPsaz, sost2L6da);
      l2haMaso.castShadow = l2haMaso.receiveShadow = true;
      group.add(l2haMaso);
    }
  };

  const ne3ak2Insido = K6H6ATRUAP2SOMANI + 0o2;
  let mut6qMaks = -Infinity;
  for ( let lz = -p2somaniKek; lz <= p2somaniKek - ne3ak2Insido; lz += 0o2 ) {
    for ( const lx of [ -l2haP2somani, 0o0, l2haP2somani ] )
      mut6qMaks = Math.max(mut6qMaks, mut6qSukf2q(nalaSefini(lx, lz), nalaL6da(lx, lz)));
  }
  const ferdekaTeru = Math.max(surGrid(tsasaSukf2q(pukazSefini, pukazL6da) + 0o3/0o20),
    Number.isFinite(mut6qMaks) ? surGrid(mut6qMaks + K6H6AKMARL6DA) : -Infinity);
  const tap2Teru = k6h6Hal6da + K6H6AKMARL6DA;
  const fl6da = tap2Teru - ferdekaTeru;
  const s2l2meCa1at6 = fl6da > STUPARISERO * 0o1/0o2;
  const k2fe = s2l2meCa1at6
    ? vek2feCa1at6(fl6da) : 0o0;

  const stuparaSahakani = s2l2meCa1at6
    ? Math.min(kozunuJufu * 0o1/0o2, Math.max(0o2, k2fe * 0o1/0o2)) : 0o0;
  const qakaj2L6daLocala = s2l2meCa1at6 ? ferdekaTeru - k6h6Hal6da : kof;

  const qakaj2C2h2 = K6H6ATRUAP2SOMANI + stuparaSahakani;
  const qakaj2Sahakani = Math.max(0o2, kozunuJufu - qakaj2C2h2);
  const qakaj2Sost2L6da = -qakaj2C2h2 / 0o2;
  const haqaroxema: Qakaj2Qaroxema[] = [];

  const stuparaSaxeoLz = p2somaniKek - K6H6ATRUAP2SOMANI;
  const stuparaFinaLz = stuparaSaxeoLz - stuparaSahakani;
  const qakaj2Ca1at6N2k: [ number, number ][] = s2l2meCa1at6 ? [
    [ nalaSefini(0o0, stuparaSaxeoLz), nalaL6da(0o0, stuparaSaxeoLz) ],
    [ nalaSefini(0o0, stuparaFinaLz), nalaL6da(0o0, stuparaFinaLz) ],
  ] : [];
  const qakaj2Hal6da = k6h6Hal6da + qakaj2L6daLocala;
  tlunakQakaj2Kozu(qakaj2Sost2L6da, qakaj2Sahakani, qakaj2L6daLocala);
  haqaroxema.push({ lx: 0o0, lz: qakaj2Sost2L6da, w: l2haP2somani * 0o2, d: qakaj2Sahakani, y: qakaj2Hal6da });

  group.position.set(pukazSefini, k6h6Hal6da, pukazL6da);
  group.rotation.y = c2w2q;
  qena.add(group);

  return { group, x: pukazSefini, z: pukazL6da, kozunuSefini: k6h6Sefini, kozunuJufu,
    kozunuHal6da: k6h6Hal6da + kof, qakaj2Hal6da, haqaroxema, qakaj2Ca1at6N2k };
}
