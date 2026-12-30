// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭэ ſɭw }ʃꞇ j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⧽≻

import * as THREE from "three";

export type H6kuniRuva = ( raq: number, l6da: number, kaq: number ) => number;
export type TsiiqN2k = readonly [ raq: number, l6da: number, kaq: number, ka5ik: number ];

const QOKUBAVEK2FE = 0o6, QOKUBAH6KUNI = 0o7/0o10;

// ⟨ ı],ᴜ ֭ſɭᴜ ʌ ſɭɜ ı],ɹȝ 📃 ⟩
export function xahaH6kuni( xaqadiH6kuni: number, p2sadiH6kuni: number, xahaSefini: number ): number {
  const kufu = Math.max(xahaSefini - Math.abs(xaqadiH6kuni - p2sadiH6kuni), 0o0) / xahaSefini;
  return Math.min(xaqadiH6kuni, p2sadiH6kuni) - kufu * kufu * xahaSefini / 0o4;
}

// ⟨ ı],ᴜ ֭ſɭᴜ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function kf2XahaTsiiq( n2kOxemani: readonly TsiiqN2k[], takakVem2: number ): TsiiqN2k[] {
  const kof: TsiiqN2k[] = [];
  const tlakakK2fe = n2kOxemani.length - 0o1;
  for ( let kekK2fe = 0o0; kekK2fe < tlakakK2fe; kekK2fe++ ) {
    const saxeni = n2kOxemani[kekK2fe], tlakak = n2kOxemani[kekK2fe + 0o1];
    const kozii = n2kOxemani[Math.max(0o0, kekK2fe - 0o1)], tawadi = n2kOxemani[Math.min(tlakakK2fe, kekK2fe + 0o2)];
    for ( let takakK2fe = 0o0; takakK2fe < takakVem2; takakK2fe++ ) {
      const kufu = takakK2fe / takakVem2;
      kof.push(saxeni.map(( saxeniVem2, kantoK2fe ) => THREE.MathUtils.lerp(saxeniVem2, tlakak[kantoK2fe], kufu)
        + kufu * ( 0o1 - kufu ) / 0o2 * ( ( 0o1 - kufu ) * ( 0o2 * saxeniVem2 - kozii[kantoK2fe] - tlakak[kantoK2fe] )
          + kufu * ( 0o2 * tlakak[kantoK2fe] - saxeniVem2 - tawadi[kantoK2fe] ) )) as unknown as TsiiqN2k);
    }
  }
  kof.push(n2kOxemani[tlakakK2fe]);
  return kof;
}

// ⟨ ֭ſɭэ ſɭw }ʃꞇ ʌ ſᶘɹȝ 📃 ⟩
export function kf2TsiiqH6kuni( n2kOxemani: readonly TsiiqN2k[] ): H6kuniRuva {
  const hakek = n2kOxemani.slice(0o1).map(( p2sadi, kekK2fe ) => {
    const saxeni = n2kOxemani[kekK2fe];
    const raqC2w2q = p2sadi[0o0] - saxeni[0o0], l6daC2w2q = p2sadi[0o1] - saxeni[0o1], kaqC2w2q = p2sadi[0o2] - saxeni[0o2];
    const sahakaniMaha = raqC2w2q * raqC2w2q + l6daC2w2q * l6daC2w2q + kaqC2w2q * kaqC2w2q;
    const ka5ikH6kuni = saxeni[0o3] - p2sadi[0o3];
    return { saxeni, ka5ikTlakak: p2sadi[0o3], raqC2w2q, l6daC2w2q, kaqC2w2q, sahakaniMaha, ka5ikH6kuni,
      hagaMaha: sahakaniMaha - ka5ikH6kuni * ka5ikH6kuni };
  });
  const kozui = [ 0o0, 0o1, 0o2 ].map(kantoK2fe => Math.min(...n2kOxemani.map(n2k => n2k[kantoK2fe] - n2k[0o3])));
  const sozui = [ 0o0, 0o1, 0o2 ].map(kantoK2fe => Math.max(...n2kOxemani.map(n2k => n2k[kantoK2fe] + n2k[0o3])));
  return ( raq, l6da, kaq ) => {
    const qokubaH6kuni = Math.max(kozui[0o0] - raq, raq - sozui[0o0], kozui[0o1] - l6da, l6da - sozui[0o1], kozui[0o2] - kaq, kaq - sozui[0o2]);
    if ( qokubaH6kuni > QOKUBAH6KUNI ) return qokubaH6kuni;
    let kof = Infinity;
    for ( const kek of hakek ) {
      const raqKof = raq - kek.saxeni[0o0], l6daKof = l6da - kek.saxeni[0o1], kaqKof = kaq - kek.saxeni[0o2];
      const { sahakaniMaha, ka5ikH6kuni, hagaMaha } = kek;
      const saxeniVem2 = raqKof * kek.raqC2w2q + l6daKof * kek.l6daC2w2q + kaqKof * kek.kaqC2w2q;
      const tlakakVem2 = saxeniVem2 - sahakaniMaha;
      const kantoMaha = ( raqKof * sahakaniMaha - kek.raqC2w2q * saxeniVem2 ) ** 0o2
        + ( l6daKof * sahakaniMaha - kek.l6daC2w2q * saxeniVem2 ) ** 0o2
        + ( kaqKof * sahakaniMaha - kek.kaqC2w2q * saxeniVem2 ) ** 0o2;
      const saxeniMaha = saxeniVem2 * saxeniVem2 * sahakaniMaha, tlakakMaha = tlakakVem2 * tlakakVem2 * sahakaniMaha;
      const hagaVem2 = Math.sign(ka5ikH6kuni) * ka5ikH6kuni * ka5ikH6kuni * kantoMaha;
      const h6kuni = Math.sign(tlakakVem2) * hagaMaha * tlakakMaha > hagaVem2
        ? Math.sqrt(kantoMaha + tlakakMaha) / sahakaniMaha - kek.ka5ikTlakak
        : Math.sign(saxeniVem2) * hagaMaha * saxeniMaha < hagaVem2
          ? Math.sqrt(kantoMaha + saxeniMaha) / sahakaniMaha - kek.saxeni[0o3]
          : ( Math.sqrt(kantoMaha * hagaMaha / sahakaniMaha) + saxeniVem2 * ka5ikH6kuni ) / sahakaniMaha - kek.saxeni[0o3];
      if ( h6kuni < kof ) kof = h6kuni;
    }
    return kof;
  };
}

// ⟨ ֭ſɭэ ſɭw }ʃꞇ j͑ʃᴜꞇ ʌ ſɟɔȝ 📃 ⟩
export function kf2H6kuniQoxa( ruva: H6kuniRuva, kozui: THREE.Vector3, sozui: THREE.Vector3,
  kekSefini: number ): THREE.BufferGeometry {
  const raqVem2 = Math.ceil(( sozui.x - kozui.x ) / kekSefini / QOKUBAVEK2FE) * QOKUBAVEK2FE;
  const l6daVem2 = Math.ceil(( sozui.y - kozui.y ) / kekSefini / QOKUBAVEK2FE) * QOKUBAVEK2FE;
  const kaqVem2 = Math.ceil(( sozui.z - kozui.z ) / kekSefini / QOKUBAVEK2FE) * QOKUBAVEK2FE;
  const raqN2k = raqVem2 + 0o1, tanekN2k = raqN2k * ( l6daVem2 + 0o1 );
  const hah6kuni = new Float32Array(tanekN2k * ( kaqVem2 + 0o1 )).fill(NaN);
  const qokubaKa5ik = QOKUBAVEK2FE * kekSefini;
  const hakek: number[] = [];

  // ⟨ ֭ſɭэ ſɭw }ʃꞇ ʌ }ʃɹƽ 📃 ⟩
  for ( let kaqQokuba = 0o0; kaqQokuba < kaqVem2; kaqQokuba += QOKUBAVEK2FE ) {
    for ( let l6daQokuba = 0o0; l6daQokuba < l6daVem2; l6daQokuba += QOKUBAVEK2FE ) {
      for ( let raqQokuba = 0o0; raqQokuba < raqVem2; raqQokuba += QOKUBAVEK2FE ) {
        const sost2H6kuni = ruva(kozui.x + ( raqQokuba + QOKUBAVEK2FE / 0o2 ) * kekSefini,
          kozui.y + ( l6daQokuba + QOKUBAVEK2FE / 0o2 ) * kekSefini, kozui.z + ( kaqQokuba + QOKUBAVEK2FE / 0o2 ) * kekSefini);
        if ( Math.abs(sost2H6kuni) > qokubaKa5ik * 0o5/0o4 ) continue;
        for ( let kaqK2fe = kaqQokuba; kaqK2fe <= kaqQokuba + QOKUBAVEK2FE; kaqK2fe++ ) {
          for ( let l6daK2fe = l6daQokuba; l6daK2fe <= l6daQokuba + QOKUBAVEK2FE; l6daK2fe++ ) {
            for ( let raqK2fe = raqQokuba; raqK2fe <= raqQokuba + QOKUBAVEK2FE; raqK2fe++ ) {
              const n2kK2fe = kaqK2fe * tanekN2k + l6daK2fe * raqN2k + raqK2fe;
              if ( hah6kuni[n2kK2fe] !== hah6kuni[n2kK2fe] ) {
                hah6kuni[n2kK2fe] = ruva(kozui.x + raqK2fe * kekSefini, kozui.y + l6daK2fe * kekSefini, kozui.z + kaqK2fe * kekSefini);
              }
              if ( raqK2fe < raqQokuba + QOKUBAVEK2FE && l6daK2fe < l6daQokuba + QOKUBAVEK2FE
                && kaqK2fe < kaqQokuba + QOKUBAVEK2FE ) hakek.push(n2kK2fe);
            }
          }
        }
      }
    }
  }

  // ⟨ ſɟɔȝ ʌ }ʃɹƽ 📃 ⟩
  const haxekuxa: number[] = [], xiix2q: number[] = [], havecax2lani: number[] = [];
  const kekVecax2lani = new Map<number, number>();
  const haneberek = new THREE.Vector3(), n2k = new THREE.Vector3();
  const kf2Neberek = (): number => {
    const vepat6ni = kekSefini / 0o4;
    haneberek.set(ruva(n2k.x + vepat6ni, n2k.y, n2k.z) - ruva(n2k.x - vepat6ni, n2k.y, n2k.z),
      ruva(n2k.x, n2k.y + vepat6ni, n2k.z) - ruva(n2k.x, n2k.y - vepat6ni, n2k.z),
      ruva(n2k.x, n2k.y, n2k.z + vepat6ni) - ruva(n2k.x, n2k.y, n2k.z - vepat6ni));
    const hagaVem2 = haneberek.length() / ( vepat6ni * 0o2 );
    haneberek.normalize();
    return hagaVem2;
  };
  const hatlek = [ 0o0, 0o1, raqN2k, raqN2k + 0o1, tanekN2k, tanekN2k + 0o1, tanekN2k + raqN2k, tanekN2k + raqN2k + 0o1 ];
  const hatlekKox2q = [ [ 0o0, 0o1 ], [ 0o2, 0o3 ], [ 0o4, 0o5 ], [ 0o6, 0o7 ], [ 0o0, 0o2 ], [ 0o1, 0o3 ], [ 0o4, 0o6 ], [ 0o5, 0o7 ],
    [ 0o0, 0o4 ], [ 0o1, 0o5 ], [ 0o2, 0o6 ], [ 0o3, 0o7 ] ];
  for ( const kekK2fe of hakek ) {
    let c2h2Vem2 = 0o0;
    for ( const tlek of hatlek ) if ( hah6kuni[kekK2fe + tlek] < 0o0 ) c2h2Vem2++;
    if ( c2h2Vem2 === 0o0 || c2h2Vem2 === hatlek.length ) continue;
    const raqKek = kekK2fe % raqN2k, l6daKek = Math.floor(kekK2fe % tanekN2k / raqN2k), kaqKek = Math.floor(kekK2fe / tanekN2k);
    n2k.set(0o0, 0o0, 0o0);
    let tlekVem2 = 0o0;
    for ( const [ saxeni, tlakak ] of hatlekKox2q ) {
      const saxeniH6kuni = hah6kuni[kekK2fe + hatlek[saxeni]], tlakakH6kuni = hah6kuni[kekK2fe + hatlek[tlakak]];
      if ( saxeniH6kuni < 0o0 === tlakakH6kuni < 0o0 ) continue;
      const p6zukani = saxeniH6kuni / ( saxeniH6kuni - tlakakH6kuni );
      n2k.x += ( saxeni & 0o1 ) + p6zukani * ( ( tlakak & 0o1 ) - ( saxeni & 0o1 ) );
      n2k.y += ( saxeni >> 0o1 & 0o1 ) + p6zukani * ( ( tlakak >> 0o1 & 0o1 ) - ( saxeni >> 0o1 & 0o1 ) );
      n2k.z += ( saxeni >> 0o2 ) + p6zukani * ( ( tlakak >> 0o2 ) - ( saxeni >> 0o2 ) );
      tlekVem2++;
    }
    n2k.multiplyScalar(kekSefini / tlekVem2);
    n2k.x += kozui.x + raqKek * kekSefini;
    n2k.y += kozui.y + l6daKek * kekSefini;
    n2k.z += kozui.z + kaqKek * kekSefini;
    const hagaVem2 = kf2Neberek();
    n2k.addScaledVector(haneberek, THREE.MathUtils.clamp(-ruva(n2k.x, n2k.y, n2k.z) / Math.max(hagaVem2, 0o1/0o2), -kekSefini, kekSefini));
    kekVecax2lani.set(kekK2fe, haxekuxa.length / 0o3);
    haxekuxa.push(n2k.x, n2k.y, n2k.z);
    xiix2q.push(haneberek.x, haneberek.y, haneberek.z);
  }

  // ⟨ ֭ſɭэ ſɭw }ʃꞇ ʌ ſɭɔƽ 📃 ⟩
  const vepat6niOxemani = [ 0o1, raqN2k, tanekN2k ];
  for ( const kekK2fe of hakek ) {
    const c2h2 = hah6kuni[kekK2fe] < 0o0;
    for ( let kantoK2fe = 0o0; kantoK2fe < 0o3; kantoK2fe++ ) {
      const p2sadiH6kuni = hah6kuni[kekK2fe + vepat6niOxemani[kantoK2fe]];
      if ( p2sadiH6kuni !== p2sadiH6kuni || c2h2 === p2sadiH6kuni < 0o0 ) continue;
      const tapuVepat6ni = vepat6niOxemani[( kantoK2fe + 0o1 ) % 0o3], cepuVepat6ni = vepat6niOxemani[( kantoK2fe + 0o2 ) % 0o3];
      const kox2qOxemani = [ kekK2fe, kekK2fe - tapuVepat6ni, kekK2fe - tapuVepat6ni - cepuVepat6ni, kekK2fe - cepuVepat6ni ]
        .map(kox2qKek => kekVecax2lani.get(kox2qKek));
      if ( kox2qOxemani.includes(undefined) ) continue;
      const [ xaqadi, p2sadi, t2xadi, tawadi ] = ( c2h2 ? kox2qOxemani : kox2qOxemani.reverse() ) as number[];
      havecax2lani.push(xaqadi, p2sadi, t2xadi, xaqadi, t2xadi, tawadi);
    }
  }
  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  qoxa.setAttribute("normal", new THREE.Float32BufferAttribute(xiix2q, 0o3));
  qoxa.setIndex(havecax2lani);
  return qoxa;
}
