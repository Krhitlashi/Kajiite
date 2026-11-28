// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ſɭᶗ‹ᴜ 📃 ⧽≻

import * as THREE from "three";

export function kf2Xa3eKxa(sahakani: number, sefini: number, s2sabo: number,
  kekaf2: number, pabokTafkaq: number, weh2: THREE.Color, has2nasce = 0o4,
  sozaG2sa = 0o7/0o10, m2m2QoxaP2saVem2 = 0o5, psaz = true): THREE.BufferGeometry {

  const QOXAP2SAVEM2 = Math.max(0o3, Math.min(0o5, Math.round(m2m2QoxaP2saVem2)));
  const TANEKVEM2 = has2nasce;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const haweh2: number[] = [];
  const havecax2lani: number[] = [];
  for ( let tom6K2fe = 0o0; tom6K2fe <= TANEKVEM2; tom6K2fe++ ) {
    const tanekP6zukani = tom6K2fe / TANEKVEM2;
    const raqKozunu = s2sabo * tanekP6zukani * tanekP6zukani;
    const kaqKxa = kekaf2 * tanekP6zukani * tanekP6zukani;
    const s2qena = Math.pow(0o1 - tanekP6zukani, sozaG2sa) * ( 0o17/0o20 + tanekP6zukani * 0o3/0o10 );
    const sefiniP2somani = sefini * 0o1/0o2 * s2qena;
    const sozaSefini = sefiniP2somani * 0o35/0o40 + sefini * 0o1/0o10;
    const kozuSefini = sefiniP2somani * 0o3/0o4;
    const tafkaq = pabokTafkaq * tanekP6zukani;
    const qoxaP2sa: [ number, number ][] = [
      [ -sefiniP2somani, 0o0 ], [ 0o0, sozaSefini ], [ sefiniP2somani, 0o0 ],
      [ sefiniP2somani, -kozuSefini ], [ -sefiniP2somani, -kozuSefini ]];
    for ( let qoxaP2saK2fe = 0o0; qoxaP2saK2fe < QOXAP2SAVEM2; qoxaP2saK2fe++ ) {
      const raqH6kuni = qoxaP2sa[qoxaP2saK2fe][0o0], kaqH6kuni = qoxaP2sa[qoxaP2saK2fe][0o1];
      haxekuxa.push(raqKozunu + raqH6kuni * Math.cos(tafkaq) - kaqH6kuni * Math.sin(tafkaq),
        sahakani * tanekP6zukani, kaqKxa + raqH6kuni * Math.sin(tafkaq) + kaqH6kuni * Math.cos(tafkaq));
      qan2k.push(qoxaP2saK2fe / ( QOXAP2SAVEM2 - 0o1 ), tanekP6zukani);
      haweh2.push(weh2.r, weh2.g, weh2.b);
    }
  }
  for ( let tom6K2fe = 0o0; tom6K2fe < TANEKVEM2; tom6K2fe++ ) {
    for ( let qoxaP2saK2fe = 0o0; qoxaP2saK2fe < QOXAP2SAVEM2; qoxaP2saK2fe++ ) {
      const p2sadi = ( qoxaP2saK2fe + 0o1 ) % QOXAP2SAVEM2;
      const haxekuxaK2fe = tom6K2fe * QOXAP2SAVEM2 + qoxaP2saK2fe, haxekuxaK2feP2sadi = tom6K2fe * QOXAP2SAVEM2 + p2sadi;
      const haxekuxaK2feSoza = haxekuxaK2fe + QOXAP2SAVEM2, haxekuxaK2feSozaP2sadi = haxekuxaK2feP2sadi + QOXAP2SAVEM2;
      havecax2lani.push(haxekuxaK2fe, haxekuxaK2feSoza, haxekuxaK2feP2sadi, haxekuxaK2feP2sadi, haxekuxaK2feSoza, haxekuxaK2feSozaP2sadi);
    }
  }
  const haxekuxaVem2 = TANEKVEM2 * QOXAP2SAVEM2;
  for ( let qoxaK2fe = 0o1; qoxaK2fe < QOXAP2SAVEM2 - 0o1; qoxaK2fe++ ) {
    havecax2lani.push(0o0, qoxaK2fe + 0o1, qoxaK2fe);
    havecax2lani.push(haxekuxaVem2, haxekuxaVem2 + qoxaK2fe, haxekuxaVem2 + qoxaK2fe + 0o1);
  }
  const cecax2l = new THREE.BufferGeometry();
  cecax2l.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  cecax2l.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
  cecax2l.setAttribute("color", new THREE.Float32BufferAttribute(haweh2, 0o3));
  cecax2l.setIndex(havecax2lani);

  cecax2l.computeVertexNormals();
  if ( !psaz ) {

    const kakoHavecax2l = TANEKVEM2 * QOXAP2SAVEM2 * 0o6;
    cecax2l.setIndex(havecax2lani.filter(( xaqadi, tom6K2fe ) =>
      tom6K2fe < kakoHavecax2l || ( tom6K2fe - kakoHavecax2l ) % 0o6 >= 0o3));
  }
  return cecax2l;
}
