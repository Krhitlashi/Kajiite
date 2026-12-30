// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠw ɭʃэȝ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⧽≻
import * as THREE from "three";
import { k2fSiraq, kf2Qa5esc2Tahaq, kf2S2gelK6h6, ve3aqTahaq } from "./pukek.js";
import { kf2Sakxo } from "../caq2q.js";

export const kf2KozuanCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2Qa5esc2Tahaq(0o1000, 0o1000, ( kuns2bana ) => {
    kuns2bana.clearRect(0o0, 0o0, 0o1000, 0o1000);
    const sakxo = kf2Sakxo(0o2721);
    const cx = 0o400, cy = 0o400;
    const hakozonu = [ 0x88a068, 0x98a878, 0x789058, 0xa8b088 ];
    k2fSiraq(kuns2bana,
      kf2S2gelK6h6(cx, cy, 0o200, 0o6, 0o12/0o100, sakxo() * Math.PI * 0o2),
      hakozonu[0o0], 0o10, 0o4);
    const haxet7 = 0o6;
    for ( let i = 0o0; i < haxet7; i++ ) {
      const a = ( i / haxet7 + sakxo() * 0o2/0o10 ) * Math.PI * 0o2;
      const d = 0o200 + sakxo() * 0o40;
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
      const r = 0o60 + sakxo() * 0o40;
      k2fSiraq(kuns2bana,
        kf2S2gelK6h6(x, y, r, 0o4 + ( ( sakxo() * 0o3 ) | 0o0 ), 0o15/0o100, sakxo() * Math.PI * 0o2),
        hakozonu[( i + 0o1 ) % hakozonu.length], 0o6, 0o2);
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 }));
