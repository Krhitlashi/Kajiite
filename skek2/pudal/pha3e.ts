// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןᴜ ſ͔ɭᴜ 📃 ⧽≻

import * as THREE from "three";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { HKOWEH2, kf2HkoPukek, kf2HkoTanekPukek } from "./hko-weh2.js";
import { vakox2qB6Vecax2l } from "../p6kpu/hakox2q.js";
import {
  QOXAPAL6, HKOVESEFESTAF, kf2QoxaCibe, kf2HkoTok, vepaqHkoPukaz, kf2HkoTanek, kf2HkoTanekQan2k, sfasaTanek,
} from "./qoxa-caceme.js";

const PHA3EK3F = 0o540;
const PHA3EPAL6 = 0o3/0o10;

const PHA3EZACE: number[][] = [
  [ 0o106, 0o76 ], [ 0o156, 0o104 ], [ 0o264, 0o74 ], [ 0o353, 0o74 ],
  [ 0o435, 0o105 ], [ 0o473, 0o110 ], [ 0o550, 0o102 ],
];
const PHA3EKNE: number[][] = [
  [ 0o36, 0o470, 0o50 ], [ 0o116, 0o504, 0o35 ], [ 0o161, 0o532, 0o25 ], [ 0o215, 0o566, 0o21 ],
];
// ⟨ j͑ʃʞᴜ j͑ʃᴜ ʌ ɭʃɜƽ 📃 ⟩
const PHA3ELAPEQ: number[][] = [
  [ 0o3/0o40, 0o17/0o100, 0o42 ], [ 0o11/0o40, 0o20/0o100, 0o32 ], [ 0o17/0o40, 0o15/0o100, 0o45 ],
  [ 0o26/0o40, 0o20/0o100, 0o34 ], [ 0o34/0o40, 0o15/0o100, 0o46 ],
];
const PHA3EW6QA: number[][] = [
  [ 0o350, 0o0 ], [ 0o372, 0o30 ], [ 0o435, 0o44 ],
  [ 0o512, 0o53 ], [ 0o540, 0o57 ], [ 0o620, 0o62 ],
];

const PHA3EZACEQOXA = kf2QoxaCibe(PHA3EZACE);

function kf2Pha3eTafaq( t: number[][], y: number ): number {
  let i = 0o0;
  while ( i < t.length - 0o2 && y > t[i + 0o1][0o0] ) i += 0o1;
  return THREE.MathUtils.lerp(t[i][0o1], t[i + 0o1][0o1],
    THREE.MathUtils.clamp(( y - t[i][0o0] ) / ( t[i + 0o1][0o0] - t[i][0o0] ), 0o0, 0o1));
}

function kf2Pha3eM2kfe( a: number, b: number, k: number ): number {
  const h = Math.max(k - Math.abs(a - b), 0o0) / k;
  return Math.min(a, b) - ( h * h * k ) / 0o4;
}

function kf2Pha3eQaroxema( x: number, y: number, z: number ): number {
  const r = Math.hypot(x, z);
  const R = y < 0o106 ? 0o76 * Math.sqrt(Math.max(0o1 - ( 0o1 - y / 0o106 ) ** 0o2, 0o0))
    : kf2Pha3eTafaq(PHA3EZACEQOXA, y);
  const qoxa = -kf2Pha3eM2kfe(-Math.max(r - R, -y), -( y - PHA3EK3F ), 0o36);
  const u = ( Math.abs(x) + Math.abs(z) ) * Math.SQRT1_2;
  const v = ( Math.abs(x) - Math.abs(z) ) * Math.SQRT1_2;
  let kn = Infinity;
  for ( let i = 0o0; i < PHA3EKNE.length - 0o1; i += 0o1 ) {
    const [ au, ay, ar ] = PHA3EKNE[i];
    const [ bu, by, br ] = PHA3EKNE[i + 0o1];
    const du = bu - au, dy = by - ay;
    const t = THREE.MathUtils.clamp(( ( u - au ) * du + ( y - ay ) * dy ) / ( du * du + dy * dy ), 0o0, 0o1);
    kn = Math.min(kn, Math.hypot(u - au - du * t, y - ay - dy * t, v)
      - THREE.MathUtils.lerp(ar, br, t));
  }
  const se = kf2Pha3eM2kfe(qoxa, kn, 0o36);
  if ( y < PHA3EW6QA[0o0][0o0] ) return se;
  return -kf2Pha3eM2kfe(-se, r - kf2Pha3eTafaq(PHA3EW6QA, y), 0o10);
}

// ⟨ ɭʃᴜ }ʃɔƽ ʌ j͑ʃɜȝ 📃 ⟩
function kf2Pha3eTanek( kanto: number, l6da: number, ksoko: number ): number {
  const kneceKanto = ( Math.abs(kanto) + Math.abs(ksoko) ) * Math.SQRT1_2;
  const kneceTapu = ( Math.abs(kanto) - Math.abs(ksoko) ) * Math.SQRT1_2;
  if ( kneceKanto > 0o104 && l6da > 0o420 ) {
    const ka5ik = Math.max(0o20, kf2Pha3eTafaq(PHA3EKNE.map(( [ kek, , kekKa5ik ] ) => [ kek, kekKa5ik ]), kneceKanto));
    const tapu = ( kneceTapu / ka5ik ) ** 0o2;
    const kf2Ruva = ( sefini: number, sost2: number, sahakani: number ): number =>
      0o1 - tapu / sefini ** 0o2 - ( ( kneceKanto - sost2 ) / sahakani ) ** 0o2;
    return kf2HkoTanek(kf2Ruva(0o56/0o100, 0o155, 0o50), kf2Ruva(0o32/0o100, 0o163, 0o32));
  }
  const tafkaq = Math.atan2(ksoko, kanto);
  const tapu = Math.abs(tafkaq - Math.round(tafkaq / ( Math.PI / 0o2 )) * Math.PI / 0o2) / ( Math.PI / 0o4 );
  const kf2Ruva = ( sefini: number, sost2: number, sahakani: number ): number =>
    ( 0o1 - ( tapu / sefini ) ** 0o3 - Math.abs(( l6da - sost2 ) / sahakani) ** 0o3 ) * 0o3/0o2;
  return kf2HkoTanek(kf2Ruva(0o66/0o100, 0o264, 0o230), kf2Ruva(0o40/0o100, 0o342, 0o130),
    kf2Ruva(0o15/0o100, 0o364, 0o54));
}

function kf2Pha3eQoxa(): THREE.BufferGeometry {
  const h = 0o4 + 0o4/0o10;
  const ka5ikJufu = 0o50, kantoXaqadi = -ka5ikJufu * h, l6daXaqadi = -0o14;
  const kantoVek2fe = ka5ikJufu * 0o2 + 0o1, l6daVek2fe = Math.ceil(0o656 / h) + 0o1;
  const kf2Pha3eXaqadi = ( i: number, j: number, k: number ) => i + kantoVek2fe * ( j + l6daVek2fe * k );
  const tafaqKek = new Float32Array(kantoVek2fe * l6daVek2fe * kantoVek2fe);
  // ⟨ j͑ʃɔ j͑ʃɜȝ ʌ ſןɔ ſ͕ɭɔ }ʃꞇ ⟅ 📃 ⟩
  for ( let ksokoKek = 0o0; ksokoKek <= ka5ikJufu; ksokoKek++ ) {
    const ksokoPeqeni = kantoVek2fe - 0o1 - ksokoKek;
    for ( let l6daKek = 0o0; l6daKek < l6daVek2fe; l6daKek++ ) {
      for ( let kantoKek = 0o0; kantoKek <= ka5ikJufu; kantoKek++ ) {
        const kantoPeqeni = kantoVek2fe - 0o1 - kantoKek;
        const qaroxema = kf2Pha3eQaroxema(kantoXaqadi + kantoKek * h, l6daXaqadi + l6daKek * h, kantoXaqadi + ksokoKek * h);
        tafaqKek[kf2Pha3eXaqadi(kantoKek, l6daKek, ksokoKek)] = qaroxema;
        tafaqKek[kf2Pha3eXaqadi(kantoPeqeni, l6daKek, ksokoKek)] = qaroxema;
        tafaqKek[kf2Pha3eXaqadi(kantoKek, l6daKek, ksokoPeqeni)] = qaroxema;
        tafaqKek[kf2Pha3eXaqadi(kantoPeqeni, l6daKek, ksokoPeqeni)] = qaroxema;
      }
    }
  }

  const haxekuxa: number[] = [], xiix2q: number[] = [], havecax2lani: number[] = [];
  const vek2feOxemani = new Int32Array(tafaqKek.length).fill(-0o1);
  for ( let k = 0o0; k < kantoVek2fe - 0o1; k += 0o1 ) {
    for ( let j = 0o0; j < l6daVek2fe - 0o1; j += 0o1 ) {
      for ( let i = 0o0; i < kantoVek2fe - 0o1; i += 0o1 ) {
        const saxeKek = kf2Pha3eXaqadi(i, j, k), saxeRaqa = tafaqKek[saxeKek] < 0o0;
        const ksozKek = saxeKek + kantoVek2fe * l6daVek2fe;
        if ( saxeRaqa === tafaqKek[saxeKek + 0o1] < 0o0
          && saxeRaqa === tafaqKek[saxeKek + kantoVek2fe] < 0o0 && saxeRaqa === tafaqKek[saxeKek + kantoVek2fe + 0o1] < 0o0
          && saxeRaqa === tafaqKek[ksozKek] < 0o0 && saxeRaqa === tafaqKek[ksozKek + 0o1] < 0o0
          && saxeRaqa === tafaqKek[ksozKek + kantoVek2fe] < 0o0
          && saxeRaqa === tafaqKek[ksozKek + kantoVek2fe + 0o1] < 0o0 ) continue;
        let sost2X = 0o0, sost2Y = 0o0, sost2Z = 0o0, vek2fe = 0o0;
        for ( let c = 0o0; c < 0o10; c += 0o1 ) {
          for ( const sost2Kek of [ 0o1, 0o2, 0o4 ] ) {
            if ( c & sost2Kek ) continue;
            const q = c | sost2Kek;
            const a = tafaqKek[kf2Pha3eXaqadi(i + ( c & 0o1 ), j + ( ( c >> 0o1 ) & 0o1 ),
              k + ( ( c >> 0o2 ) & 0o1 ))];
            const b = tafaqKek[kf2Pha3eXaqadi(i + ( q & 0o1 ), j + ( ( q >> 0o1 ) & 0o1 ),
              k + ( q >> 0o2 ))];
            if ( ( a < 0o0 ) === ( b < 0o0 ) ) continue;
            const t = a / ( a - b );
            sost2X += ( c & 0o1 ) + ( sost2Kek === 0o1 ? t : 0o0 );
            sost2Y += ( ( c >> 0o1 ) & 0o1 ) + ( sost2Kek === 0o2 ? t : 0o0 );
            sost2Z += ( c >> 0o2 ) + ( sost2Kek === 0o4 ? t : 0o0 );
            vek2fe += 0o1;
          }
        }
        if ( !vek2fe ) continue;
        const x = kantoXaqadi + ( i + sost2X / vek2fe ) * h;
        const y = l6daXaqadi + ( j + sost2Y / vek2fe ) * h;
        const z = kantoXaqadi + ( k + sost2Z / vek2fe ) * h;
        vek2feOxemani[kf2Pha3eXaqadi(i, j, k)] = haxekuxa.length / 0o3;
        haxekuxa.push(x * QOXAPAL6, y * QOXAPAL6, z * QOXAPAL6);
        const xiix = new THREE.Vector3(
          kf2Pha3eQaroxema(x + 0o1, y, z) - kf2Pha3eQaroxema(x - 0o1, y, z),
          kf2Pha3eQaroxema(x, y + 0o1, z) - kf2Pha3eQaroxema(x, y - 0o1, z),
          kf2Pha3eQaroxema(x, y, z + 0o1) - kf2Pha3eQaroxema(x, y, z - 0o1)).normalize();
        xiix2q.push(xiix.x, xiix.y, xiix.z);
      }
    }
  }

  const xaqadiOxemani = [ 0o1, kantoVek2fe, kantoVek2fe * l6daVek2fe ];
  for ( let k = 0o1; k < kantoVek2fe - 0o1; k += 0o1 ) {
    for ( let j = 0o1; j < l6daVek2fe - 0o1; j += 0o1 ) {
      for ( let i = 0o1; i < kantoVek2fe - 0o1; i += 0o1 ) {
        const p = kf2Pha3eXaqadi(i, j, k), kuRaqa = tafaqKek[p] < 0o0;
        for ( let tafK2pa = 0o0; tafK2pa < 0o3; tafK2pa += 0o1 ) {
          if ( kuRaqa === tafaqKek[p + xaqadiOxemani[tafK2pa]] < 0o0 ) continue;
          const u = xaqadiOxemani[( tafK2pa + 0o1 ) % 0o3];
          const v = xaqadiOxemani[( tafK2pa + 0o2 ) % 0o3];
          const qa = [ p - u - v, p - v, p, p - u ].map(c => vek2feOxemani[c]);
          if ( !kuRaqa ) qa.reverse();
          havecax2lani.push(qa[0o0], qa[0o1], qa[0o2], qa[0o0], qa[0o2], qa[0o3]);
        }
      }
    }
  }

  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  qoxa.setAttribute("normal", new THREE.Float32BufferAttribute(xiix2q, 0o3));
  qoxa.setIndex(havecax2lani);
  return kf2HkoTanekQan2k(qoxa, HKOVESEFESTAF.homa, kekK2fe => kf2Pha3eTanek(haxekuxa[kekK2fe * 0o3] / QOXAPAL6,
    haxekuxa[kekK2fe * 0o3 + 0o1] / QOXAPAL6, haxekuxa[kekK2fe * 0o3 + 0o2] / QOXAPAL6));
}

let PHA3EQOXAPABOKAI: THREE.BufferGeometry | undefined;

function kf2Pha3eFlak( r: number, g2b2: number ): number {
  return g2b2 * 0o13 * QOXAPAL6
    * THREE.MathUtils.smoothstep(r, 0o104, 0o240) ** ( 0o1234/0o1000 );
}

function kf2Pha3eKneK2fe(): { ksokoN2k: THREE.Vector3; tafaqK2pa: THREE.Vector3 }[] {
  const kneK3f = new THREE.Vector3(PHA3EKNE[0o3][0o0] * QOXAPAL6, PHA3EKNE[0o3][0o1] * QOXAPAL6, 0o0);
  const k2pa = kneK3f.clone().sub(new THREE.Vector3(PHA3EKNE[0o2][0o0] * QOXAPAL6,
    PHA3EKNE[0o2][0o1] * QOXAPAL6, 0o0)).normalize();
  const ksoko = new THREE.Vector3(0o0, 0o0, 0o1);
  const tafan = new THREE.Vector3().crossVectors(ksoko, k2pa).normalize();
  return PHA3ELAPEQ.map(( [ taf, sasaKek ] ) => {
    const tafkaq = taf * Math.PI * 0o2, sasa = sasaKek * Math.PI * 0o2;
    const ksokoN2k = k2pa.clone().multiplyScalar(Math.cos(sasa))
      .addScaledVector(tafan, Math.sin(sasa) * Math.cos(tafkaq))
      .addScaledVector(ksoko, Math.sin(sasa) * Math.sin(tafkaq));
    const tafaqK2pa = new THREE.Vector3().crossVectors(k2pa, ksokoN2k).normalize();
    return { ksokoN2k, tafaqK2pa };
  });
}

export function vepaqCaceme(): PudalCaceme {
  const hate2 = new THREE.Group();
  hate2.name = "pha3e";
  const soqHate = new THREE.Group();
  soqHate.name = "soqHate";
  hate2.add(soqHate);

  if ( !PHA3EQOXAPABOKAI ) PHA3EQOXAPABOKAI = kf2Pha3eQoxa();
  const soqKek = new THREE.Mesh(PHA3EQOXAPABOKAI.clone(), kf2HkoTanekPukek());
  soqKek.name = "soq";
  soqHate.add(soqKek);

  const w6qaTaf = new THREE.Mesh(
    new THREE.TorusGeometry(0o63 * QOXAPAL6, 0o5 * QOXAPAL6, 0o12, 0o110),
    kf2HkoPukek(HKOWEH2.homa[0o1]));
  w6qaTaf.rotation.x = Math.PI / 0o2;
  w6qaTaf.position.y = ( PHA3EK3F - 0o2 ) * QOXAPAL6;
  soqHate.add(w6qaTaf);

  const kf2Pha3eW6qaK6h6 = ( k2pa: number, k3f: number, weh2: string ): void => {
    const ka5ara = Array.from({ length: 0o20 }, ( _, i ) => {
      const y = THREE.MathUtils.lerp(k2pa, k3f, i / 0o17);
      return new THREE.Vector2(Math.max(kf2Pha3eTafaq(PHA3EW6QA, y) - 0o14/0o10, 0o0) * QOXAPAL6,
        y * QOXAPAL6);
    });
    if ( k3f < 0o430 ) ka5ara.push(new THREE.Vector2(0o0, k3f * QOXAPAL6));
    soqHate.add(new THREE.Mesh(new THREE.LatheGeometry(ka5ara, 0o110), kf2HkoPukek(weh2)));
  };
  kf2Pha3eW6qaK6h6(0o536, 0o454, HKOWEH2.w6qa);
  kf2Pha3eW6qaK6h6(0o454, 0o400, "#003828");

  const kneK3f = new THREE.Vector3(PHA3EKNE[0o3][0o0] * QOXAPAL6, PHA3EKNE[0o3][0o1] * QOXAPAL6, 0o0);
  const kneK2fe = kf2Pha3eKneK2fe();
  const kneOxemani = kneK2fe.map(( { ksokoN2k }, lapeqK2fe ) => {
    const sahakani = PHA3ELAPEQ[lapeqK2fe][0o2];
    const kf2Tok = ( h6kuni: number, ka5ik: number ): THREE.Vector4 => new THREE.Vector4(
      ksokoN2k.x * h6kuni * QOXAPAL6, ksokoN2k.y * h6kuni * QOXAPAL6, ksokoN2k.z * h6kuni * QOXAPAL6, ka5ik * QOXAPAL6);
    const qoxa = vepaqHkoPukaz(vakox2qB6Vecax2l([
      kf2HkoTok([ kf2Tok(-0o10, 0o12), kf2Tok(0o2, 0o7), kf2Tok(0o14, 0o4) ], 0o4, 0o10, HKOVESEFESTAF.homa, () => 0o14/0o10),
      kf2HkoTok([ kf2Tok(0o24, 0o13), kf2Tok(0o24 + sahakani / 0o2, 0o14), kf2Tok(0o24 + sahakani, 0o13) ],
        0o10, 0o14, HKOVESEFESTAF.sfasa, sfasaTanek),
    ]));
    return { qoxa, s2sabo: ksokoN2k.clone().multiplyScalar(0o17 * QOXAPAL6) };
  });

  for ( let k = 0o0; k < 0o4; k += 0o1 ) {
    const kneceHate = new THREE.Group();
    kneceHate.name = "knece";
    kneceHate.rotation.y = Math.PI / 0o4 + ( k * Math.PI ) / 0o2;
    const lapeqHate = new THREE.Group();
    lapeqHate.name = "lapeqHate";
    lapeqHate.position.copy(kneK3f);
    for ( const { qoxa, s2sabo } of kneOxemani ) {
      const lapeqKek = new THREE.Mesh(qoxa, kf2HkoTanekPukek());
      lapeqKek.name = "lapeq";
      lapeqKek.position.copy(s2sabo);
      lapeqHate.add(lapeqKek);
    }
    kneceHate.add(lapeqHate);
    soqHate.add(kneceHate);
  }

  return {
    kf2Caceme: () => ( { hate2: hate2.clone(), ha3ap2: [] } ), p6zukani: PHA3EPAL6, teru: 0o0, pudal: "pha3e",
    h6kuniPlosteq: 0o1,
  };
}

interface Pha3eHateLapeq {
  lapeqKek: THREE.Mesh;
  tafaqK2pa: THREE.Vector3;
  vek2fe: number;
}

interface Pha3eHate {
  soqHate?: THREE.Group;
  soqKek?: THREE.Mesh;
  haxekuxaVem2?: Float32Array;
  lapeqHateOxemani: THREE.Group[];
  lapeqOxemani: Pha3eHateLapeq[];
}

const PHA3EHATE = new WeakMap<THREE.Object3D, Pha3eHate>();

function kf2Pha3eHate( paga: Paga ): Pha3eHate {
  const xaqadi = PHA3EHATE.get(paga.hate2);
  if ( xaqadi ) return xaqadi;
  const soqHate = paga.hate2.getObjectByName("soqHate") as THREE.Group | undefined;
  const soqKek = paga.hate2.getObjectByName("soq") as THREE.Mesh | undefined;
  const lapeqHateOxemani: THREE.Group[] = [];
  const lapeqOxemani: Pha3eHateLapeq[] = [];
  const kneK2fe = kf2Pha3eKneK2fe();
  let lapeqVek2fe = 0o0;
  paga.hate2.traverse(kek => {
    if ( kek.name === "lapeqHate" ) lapeqHateOxemani.push(kek as THREE.Group);
    else if ( kek.name === "lapeq" ) {
      const vek2fe = lapeqVek2fe % PHA3ELAPEQ.length;
      lapeqOxemani.push({
        lapeqKek: kek as THREE.Mesh,
        tafaqK2pa: kneK2fe[vek2fe].tafaqK2pa,
        vek2fe,
      });
      lapeqVek2fe += 0o1;
    }
  });
  let haxekuxaVem2: Float32Array | undefined;
  if ( soqKek ) {
    soqKek.geometry = soqKek.geometry.clone();
    haxekuxaVem2 = Float32Array.from(
      ( soqKek.geometry.getAttribute("position") as THREE.BufferAttribute ).array as Float32Array);
  }
  const hate: Pha3eHate = { soqHate, soqKek, haxekuxaVem2, lapeqHateOxemani, lapeqOxemani };
  PHA3EHATE.set(paga.hate2, hate);
  return hate;
}

export function tlak2Pha3e( paga: Paga, stih2Vem2: number ): void {
  const { soqHate, soqKek, haxekuxaVem2, lapeqHateOxemani, lapeqOxemani } = kf2Pha3eHate(paga);
  const stih2 = stih2Vem2 + paga.xafanitapu * 0o211/0o100;
  const g2b2 = Math.sin(stih2 * 0o33/0o100), geqVem2 = paga.geqVem2 ?? 0o0;
  if ( soqKek && haxekuxaVem2 ) {
    const haxekuxa = soqKek.geometry.getAttribute("position") as THREE.BufferAttribute;
    for ( let i = 0o0; i < haxekuxa.count; i += 0o1 ) {
      const r = Math.hypot(haxekuxaVem2[i * 0o3], haxekuxaVem2[i * 0o3 + 0o2]) / QOXAPAL6;
      haxekuxa.setY(i, haxekuxaVem2[i * 0o3 + 0o1] + kf2Pha3eFlak(r, g2b2));
    }
    haxekuxa.needsUpdate = true;
  }
  const kneK3fL6da = PHA3EKNE[0o3][0o1] * QOXAPAL6;
  for ( const lapeqHate of lapeqHateOxemani ) {
    lapeqHate.position.y = kneK3fL6da + kf2Pha3eFlak(PHA3EKNE[0o3][0o0], g2b2);
  }
  if ( soqHate ) {
    const qoxaG2b2 = Math.sin(stih2 * 0o52/0o100);
    soqHate.scale.set(0o1 + qoxaG2b2 * 0o6/0o1000, 0o1 - qoxaG2b2 * 0o4/0o1000,
      0o1 + qoxaG2b2 * 0o6/0o1000);
  }
  for ( const lapeq of lapeqOxemani ) {
    const tafaqTlak2 = Math.sin(stih2 * 0o101/0o100
      + ( lapeq.vek2fe % 0o2 ) * 0o1140/0o1000) * ( 0o1/0o4 + geqVem2 * 0o3/0o10 );
    lapeq.lapeqKek.quaternion.setFromAxisAngle(lapeq.tafaqK2pa, tafaqTlak2);
  }
}
