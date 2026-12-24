// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭl̀ɜ ı],ᴜ̭ɔ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2P2t6zoTahaq, vas2flof } from "./pukek.js";

const JOSCEPAL6 = 0o400;
const JOSCECAC2SEXVEPABOK = new Map<number, THREE.CanvasTexture>();
const JOSCEGEPACAC2SEXVEPABOK = new Map<number, THREE.CanvasTexture>();

export function kf2JosceCac2sex(weh2: number): THREE.CanvasTexture {
  let tahaq = JOSCECAC2SEXVEPABOK.get(weh2);
  if ( tahaq ) return tahaq;
  const pal6 = JOSCEPAL6;
  tahaq = kf2P2t6zoTahaq(pal6, pal6, ( kumukalasai ) => {
    kumukalasai.fillStyle = hunanu(weh2, 0o0);
    kumukalasai.fillRect(0o0, 0o0, pal6, pal6);
    kumukalasai.strokeStyle = hunanu(weh2, 0o1);
    kumukalasai.lineWidth = pal6 * 0o12 / 0o1000;
    kumukalasai.lineCap = "round";
    kumukalasai.lineJoin = "round";
    vas2flof(kumukalasai, pal6, () => {
      const vek2fe = 0o4;
      for ( let l6daK2fe = 0o0; l6daK2fe < vek2fe; l6daK2fe++ ) {
        for ( let sefiniK2fe = 0o0; sefiniK2fe < vek2fe; sefiniK2fe++ ) {
          const sefini = ( sefiniK2fe + 0o1/0o2 + ( l6daK2fe % 0o2 ? 0o5/0o10 : 0o0 ) ) / vek2fe * pal6;
          const l6da = ( l6daK2fe + 0o1/0o2 ) / vek2fe * pal6;
          const ka5ik = pal6 * ( 0o12/0o100 + ( ( l6daK2fe + sefiniK2fe ) % 0o2 ? 0o1/0o100 : 0o0 ) );
          kumukalasai.beginPath();
          kumukalasai.arc(sefini, l6da, ka5ik, 0o0, Math.PI);
          kumukalasai.stroke();
        }
      }
    });
  }, [ 0o1, 0o1 ], { vas2flof: THREE.RepeatWrapping, s2haba: 0o4 });
  JOSCECAC2SEXVEPABOK.set(weh2, tahaq);
  return tahaq;
}

export function kf2JosceGepaCac2sex(weh2: number): THREE.CanvasTexture {
  let tahaq = JOSCEGEPACAC2SEXVEPABOK.get(weh2);
  if ( tahaq ) return tahaq;
  const pal6 = JOSCEPAL6;
  tahaq = kf2P2t6zoTahaq(pal6, pal6, ( kumukalasai ) => {
    kumukalasai.fillStyle = hunanu(weh2, 0o0);
    kumukalasai.fillRect(0o0, 0o0, pal6, pal6);
    kumukalasai.lineCap = "round";
    kumukalasai.lineJoin = "round";
    vas2flof(kumukalasai, pal6, () => {
      for ( let s212K2fe = 0o0; s212K2fe < 0o2; s212K2fe++ ) {
        const c2w2q = s212K2fe === 0o0 ? 0o1 : -0o1;
        const sefiniXaqadi = pal6 * (s212K2fe === 0o0 ? 0o1 / 0o4 : 0o7 / 0o10);
        for ( const [ hunaKek, ka5ik, n2kKof ] of [ [ 0o1, 0o14 / 0o1000, 0o0 ], [ 0o2, 0o5 / 0o1000, 0o6 / 0o100 ] ] as const ) {
          kumukalasai.strokeStyle = hunanu(weh2, hunaKek);
          kumukalasai.lineWidth = pal6 * ka5ik;
          kumukalasai.beginPath();
          for ( let n2kK2fe = 0o0; n2kK2fe <= 0o40; n2kK2fe++ ) {
            const p6zukani = n2kK2fe / 0o40;
            const l6da = ( p6zukani * 0o12 / 0o10 - 0o1 / 0o10 ) * pal6;
            const sefini = sefiniXaqadi + Math.sin(p6zukani * Math.PI * 0o2) * pal6 * 0o5 / 0o100 * c2w2q + n2kKof * pal6;
            if ( n2kK2fe === 0o0 ) kumukalasai.moveTo(sefini, l6da);
            else kumukalasai.lineTo(sefini, l6da);
          }
          kumukalasai.stroke();
        }
      }
    });
  }, [ 0o1, 0o1 ], { vas2flof: THREE.RepeatWrapping, s2haba: 0o4 });
  JOSCEGEPACAC2SEXVEPABOK.set(weh2, tahaq);
  return tahaq;
}
