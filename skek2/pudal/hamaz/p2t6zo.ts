// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןɹ ɭʃэ ſɭ,ɜ 📃 ⧽≻

export type P2t6zoN2k = readonly [ sefi: number, l6da: number ];

// ⟨ j͑ʃᴜƽ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function kf2Sak( ...hatlaka: P2t6zoN2k[] ): Path2D {
  const sak = new Path2D();
  sak.moveTo(...hatlaka[0o0]);
  if ( hatlaka.length === 0o3 ) {
    const [ kozunu, sost2, koto ] = hatlaka;
    sak.quadraticCurveTo(0o2 * sost2[0o0] - ( kozunu[0o0] + koto[0o0] ) / 0o2, 0o2 * sost2[0o1] - ( kozunu[0o1] + koto[0o1] ) / 0o2, ...koto);
    return sak;
  }
  hatlaka.slice(0o1).forEach(( koto, kek ) => {
    const ne3ak2 = hatlaka[Math.max(0o0, kek - 0o1)], kozunu = hatlaka[kek], pana = hatlaka[Math.min(hatlaka.length - 0o1, kek + 0o2)];
    sak.bezierCurveTo(kozunu[0o0] + ( koto[0o0] - ne3ak2[0o0] ) / 0o6, kozunu[0o1] + ( koto[0o1] - ne3ak2[0o1] ) / 0o6,
      koto[0o0] - ( pana[0o0] - kozunu[0o0] ) / 0o6, koto[0o1] - ( pana[0o1] - kozunu[0o1] ) / 0o6, ...koto);
  });
  return sak;
}

// ⟨ j͑ʃɔ ı],ꞇ 📃 ⟩
const SEXIKAB6 = 0o1/0o10;
export function kf2Sexi( [ sefi, l6da ]: P2t6zoN2k, [ sefini, l6daVem2 ]: P2t6zoN2k ): Path2D {
  const sexi = new Path2D();
  const hatlaka: P2t6zoN2k[] = [ [ 0o0, -l6daVem2 ], [ sefini, 0o0 ], [ 0o0, l6daVem2 ], [ -sefini, 0o0 ] ];
  sexi.moveTo(sefi, l6da - l6daVem2);
  hatlaka.forEach(( kozunu, kek ) => {
    const koto = hatlaka[( kek + 0o1 ) % 0o4];
    sexi.quadraticCurveTo(sefi + ( kozunu[0o0] + koto[0o0] ) * SEXIKAB6, l6da + ( kozunu[0o1] + koto[0o1] ) * SEXIKAB6, sefi + koto[0o0], l6da + koto[0o1]);
  });
  sexi.closePath();
  return sexi;
}

// ⟨ ſןw ſɭᴜƴ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
export type Hapukaz = readonly ( readonly [ ka5ik: number, weh2: string ] )[];
export function k2fHapukaz( p2t6zo: CanvasRenderingContext2D, hakibe: readonly Path2D[], hapukaz: Hapukaz, h2q = false ): void {
  p2t6zo.lineCap = p2t6zo.lineJoin = "round";
  for ( const [ ka5ik, weh2 ] of hapukaz ) {
    p2t6zo.strokeStyle = p2t6zo.fillStyle = weh2;
    p2t6zo.lineWidth = 0o2 * ka5ik;
    for ( const kibe of hakibe ) {
      p2t6zo.stroke(kibe);
      if ( h2q ) p2t6zo.fill(kibe);
    }
  }
}
