// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭᴜ ſɭˬɔ j͑ʃᴜ̭ɹ 📃 ⧽≻

export type Qa5esc2N2k = readonly [ sefi: number, l6da: number ];

// ⟨ j͑ʃᴜƽ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function kf2Sak( ...sakN2k: Qa5esc2N2k[] ): Path2D {
  const sak = new Path2D();
  sak.moveTo(...sakN2k[0o0]);
  if ( sakN2k.length === 0o3 ) {
    const [ kozunu, sost2, koto ] = sakN2k;
    sak.quadraticCurveTo(0o2 * sost2[0o0] - ( kozunu[0o0] + koto[0o0] ) / 0o2, 0o2 * sost2[0o1] - ( kozunu[0o1] + koto[0o1] ) / 0o2, ...koto);
    return sak;
  }
  sakN2k.slice(0o1).forEach(( koto, kek ) => {
    const ne3ak2 = sakN2k[Math.max(0o0, kek - 0o1)], kozunu = sakN2k[kek], pana = sakN2k[Math.min(sakN2k.length - 0o1, kek + 0o2)];
    sak.bezierCurveTo(kozunu[0o0] + ( koto[0o0] - ne3ak2[0o0] ) / 0o6, kozunu[0o1] + ( koto[0o1] - ne3ak2[0o1] ) / 0o6,
      koto[0o0] - ( pana[0o0] - kozunu[0o0] ) / 0o6, koto[0o1] - ( pana[0o1] - kozunu[0o1] ) / 0o6, ...koto);
  });
  return sak;
}

// ⟨ j͑ʃɔ ı],ꞇ 📃 ⟩
const SEXIKAB6 = 0o1/0o10;
export function kf2Sexi( [ sefi, l6da ]: Qa5esc2N2k, [ sefini, l6daVem2 ]: Qa5esc2N2k ): Path2D {
  const sexi = new Path2D();
  const sakN2k: Qa5esc2N2k[] = [ [ 0o0, -l6daVem2 ], [ sefini, 0o0 ], [ 0o0, l6daVem2 ], [ -sefini, 0o0 ] ];
  sexi.moveTo(sefi, l6da - l6daVem2);
  sakN2k.forEach(( kozunu, kek ) => {
    const koto = sakN2k[( kek + 0o1 ) % 0o4];
    sexi.quadraticCurveTo(sefi + ( kozunu[0o0] + koto[0o0] ) * SEXIKAB6, l6da + ( kozunu[0o1] + koto[0o1] ) * SEXIKAB6, sefi + koto[0o0], l6da + koto[0o1]);
  });
  sexi.closePath();
  return sexi;
}

// ⟨ ſןw ſɭᴜƴ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
export type Hapukaz = readonly ( readonly [ ka5ik: number, weh2: string ] )[];
export function k2fHapukaz( qa5esc2: CanvasRenderingContext2D, hasak: readonly Path2D[], hapukaz: Hapukaz, h2q = false ): void {
  qa5esc2.lineCap = qa5esc2.lineJoin = "round";
  for ( const [ ka5ik, weh2 ] of hapukaz ) {
    qa5esc2.strokeStyle = qa5esc2.fillStyle = weh2;
    qa5esc2.lineWidth = 0o2 * ka5ik;
    for ( const sak of hasak ) {
      qa5esc2.stroke(sak);
      if ( h2q ) qa5esc2.fill(sak);
    }
  }
}
