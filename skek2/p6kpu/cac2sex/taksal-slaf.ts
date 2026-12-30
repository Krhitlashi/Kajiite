// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃᴜ ɽ͑ʃ'ꞇ ſɭᴜ ɔ˞ͷ̗ j͑ʃͷ̗ᴜʞ 📃 ⧽≻
import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Sakxo } from "../caq2q.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

const TOK2QSEFINI = 0o1000, TOK2QL6DA = 0o2000;
const TOHTAWEH2 = 0xe0d070, SOQWEH2 = 0x887050;

interface TohtaCag2b2 {
  raq: number;
  kaq: number;
  tafkaq: number;
  sahakani: number;
}

export const kf2LarikanSlafanCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2Qa5esc2Tahaq(TOK2QSEFINI, TOK2QL6DA, ( kumukalasai ) => {
    kumukalasai.clearRect(0o0, 0o0, TOK2QSEFINI, TOK2QL6DA);
    kumukalasai.lineCap = "round";
    const sakxo = kf2Sakxo(0o2721), sost2 = TOK2QSEFINI / 0o2;
    const hatCag2b2: TohtaCag2b2[] = [], hatKaye: [ number, number, number, number ][] = [];
    const kayeVem2 = 0o13;
    for ( let kayeK2fe = 0o0; kayeK2fe < kayeVem2; kayeK2fe++ ) {
      const p6zukani = ( kayeK2fe + 0o1/0o2 ) / kayeVem2, l6da = TOK2QL6DA * ( 0o17/0o20 - p6zukani * 0o15/0o20 );
      const vek2fe = kayeK2fe % 0o2 === 0o0 ? 0o1 : -0o1, sahakani = sost2 * ( 0o1/0o4 + Math.sin(Math.min(0o1, p6zukani * 0o3/0o2 + 0o1/0o10) * Math.PI) * 0o5/0o10 );
      const tlakakRaq = sost2 + vek2fe * sahakani * 0o7/0o10, tlakakL6da = l6da - sahakani * 0o5/0o10;
      hatKaye.push([ sost2, l6da, tlakakRaq, tlakakL6da ]);
      const cag2b2Vem2 = Math.max(0o1, Math.round(sahakani / 0o110));
      for ( let kek = 0o1; kek <= cag2b2Vem2; kek++ ) {
        const kekP6zukani = kek / cag2b2Vem2;
        hatCag2b2.push({ raq: sost2 + ( tlakakRaq - sost2 ) * kekP6zukani, kaq: l6da + ( tlakakL6da - l6da ) * kekP6zukani,
          tafkaq: -Math.PI / 0o2 + vek2fe * ( Math.PI / 0o4 - ( kek % 0o2 ) / 0o2 ), sahakani: 0o72 + sakxo() * 0o16 });
      }
      hatCag2b2.push({ raq: sost2, kaq: l6da - TOK2QL6DA / 0o40, tafkaq: -Math.PI / 0o2 - vek2fe * 0o3/0o4, sahakani: 0o70 + sakxo() * 0o14 });
    }
    hatCag2b2.push({ raq: sost2, kaq: 0o134, tafkaq: -Math.PI / 0o2, sahakani: 0o114 });

    // ⟨ j͑ʃɜȝ 📃 ⟩
    for ( const [ sefini, hunanuK2fe ] of [ [ 0o24, 0o3 ], [ 0o12, 0o0 ] ] ) {
      kumukalasai.strokeStyle = hunanu(SOQWEH2, hunanuK2fe);
      kumukalasai.lineWidth = sefini;
      kumukalasai.beginPath();
      kumukalasai.moveTo(sost2, TOK2QL6DA);
      kumukalasai.lineTo(sost2, 0o134);
      for ( const [ saxeniRaq, saxeniKaq, tlakakRaq, tlakakKaq ] of hatKaye ) {
        kumukalasai.moveTo(saxeniRaq, saxeniKaq);
        kumukalasai.quadraticCurveTo(saxeniRaq + ( tlakakRaq - saxeniRaq ) * 0o5/0o10, saxeniKaq + ( tlakakKaq - saxeniKaq ) / 0o4, tlakakRaq, tlakakKaq);
      }
      kumukalasai.stroke();
    }

    // ⟨ ɭʃᴜ }ʃɔƽ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
    const tohtaVem2 = 0o11;
    for ( const [ sefini, hunanuK2fe, sahakaniP6zukani ] of [ [ 0o24, 0o5, 0o1 ], [ 0o13, 0o2, 0o1 ], [ 0o5, 0o0, 0o7/0o10 ] ] ) {
      kumukalasai.strokeStyle = hunanu(TOHTAWEH2, hunanuK2fe);
      kumukalasai.lineWidth = sefini;
      kumukalasai.beginPath();
      for ( const { raq, kaq, tafkaq, sahakani } of hatCag2b2 ) {
        for ( let tohtaK2fe = 0o0; tohtaK2fe < tohtaVem2; tohtaK2fe++ ) {
          const vem2 = tohtaK2fe / ( tohtaVem2 - 0o1 ) * 0o2 - 0o1, tohtaTafkaq = tafkaq + vem2 * 0o17/0o10;
          const tohtaSahakani = sahakani * ( 0o1 - Math.abs(vem2) / 0o4 ) * sahakaniP6zukani;
          kumukalasai.moveTo(raq + Math.cos(tohtaTafkaq) * 0o10, kaq + Math.sin(tohtaTafkaq) * 0o10);
          kumukalasai.quadraticCurveTo(raq + Math.cos(tohtaTafkaq) * tohtaSahakani * 0o5/0o10, kaq + Math.sin(tohtaTafkaq) * tohtaSahakani * 0o5/0o10,
            raq + Math.cos(tohtaTafkaq - vem2 / 0o4) * tohtaSahakani, kaq + Math.sin(tohtaTafkaq - vem2 / 0o4) * tohtaSahakani);
        }
      }
      kumukalasai.stroke();
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 }));
