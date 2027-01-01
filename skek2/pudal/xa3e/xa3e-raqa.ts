// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ſ̀ȷɔ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⧽≻

import { tsasaVem2, bs2, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { baz2Tona as s2qenaTona } from "../../../kanta/k2fe/fkabe.js";
import { HASOZAQAQUN2, hasozaKa5ikLam2v, hasozaKa5ikPussxlefa } from "./hasoza.js";
import { TLEXLEFP2SAKNOCAL } from "./habs2.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { tsekeGeneritaT6lima } from "../../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { N2kKp6taf, h6kuniKozunu, jaqoHaga, sakxoNalaRaqa, sefiniP2somani, type Cel2Raqa } from "./raqa.js";

export function neq2qTlexlefP2sa(l6daRaqa: ( raq: number, kaq: number ) => number,
  vem2: number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o62450,
  s2tonaCel2: Cel2Raqa[] = []
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const neq2qCel2: Cel2Raqa[] = [];
  const neq2qKp6taf = new N2kKp6taf<Cel2Raqa>(0o1000);
  for ( const cel2 of s2tonaCel2 ) neq2qKp6taf.neq2q(cel2.raq, cel2.kaq, cel2);
  let hatsale1a = 0o0;
  const cel2Tu5ekaniH6w6 = ( l6da: number ): number => 0o1 - s2qenaTona(0o1600, 0o2600, l6da);

  while ( neq2qCel2.length < vem2 && hatsale1a++ < 0o30000 ) {
    const { raq, kaq } = sakxoNalaRaqa(sakxoCasacakai) ?? {
      raq: ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * 0o60000,
      kaq: ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * 0o60000,
    };
    if ( Math.hypot(raq, kaq) < 0o2000 ) continue;
    if ( s2tonaK6si(raq, kaq) ) continue;
    if ( s2tonaK6h6(raq, kaq, 0o300) ) continue;
    if ( s2tonaPaq(raq, kaq, 0o300) ) continue;
    const l6da = l6daRaqa(raq, kaq);
    if ( l6da < tsasaVem2(raq, kaq) + 0o10 ) continue;
    const knocal = cel2Tu5ekaniH6w6(l6da) * ( TLEXLEFP2SAKNOCAL[bs2(raq, kaq)] ?? 0o1/0o40 );
    if ( sakxoCasacakai() > knocal ) continue;
    if ( jaqoHaga(l6daRaqa, raq, kaq) > 0o6/0o10 ) continue;
    const p6zukani = 0o63/0o100 + sakxoCasacakai() * 0o55/0o100;
    const ka5ikCel2 = hasozaKa5ikPussxlefa(p6zukani);
    let hatsiike = false;
    for ( const cel2 of neq2qKp6taf.hatsiike(raq, kaq, ka5ikCel2 + 0o1000 + HASOZAQAQUN2) ) {
      if ( Math.hypot(raq - cel2.raq, kaq - cel2.kaq) <
        h6kuniKozunu(0o400, cel2.ka5ik ?? hasozaKa5ikLam2v(cel2.p6zukani), ka5ikCel2) ) { hatsiike = true; break; }
    }
    if ( hatsiike ) continue;
    neq2qCel2.push({ raq, kaq, l6da, p6zukani, ka5ik: ka5ikCel2 });
    neq2qKp6taf.neq2q(raq, kaq, neq2qCel2[neq2qCel2.length - 0o1]);
  }
  return neq2qCel2;
}

export function neq2qHacel2(l6daRaqa: ( raq: number, kaq: number ) => number,
  vem2: number,
  raqaKa5ik: number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o53104,
  s2tonaCel2: Cel2Raqa[] = [],
  h6kuniTu5ekani = 0o1000,
  hasozaKa5ik: ( p6zukani: number ) => number = hasozaKa5ikLam2v,
  hatBs2?: readonly Bs2[],
  tikKnocal?: ( raq: number, kaq: number ) => number,
  tikLafe?: ( raq: number, kaq: number ) => number
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const neq2qCel2: Cel2Raqa[] = [];
  const neq2qKp6taf = new N2kKp6taf<Cel2Raqa>(0o1000);
  for ( const cel2 of s2tonaCel2 ) neq2qKp6taf.neq2q(cel2.raq, cel2.kaq, cel2);
  let hatsale1a = 0o0;
  const sakxoRaqa = (): number => ( sakxoCasacakai() + ( tikKnocal ? 0o1/0o2 : sakxoCasacakai() ) - 0o1 ) * raqaKa5ik * ( tikKnocal ? 0o2 : 0o1 );

  const cel2Knocal = ( raq: number, kaq: number, p6zukani: number ): boolean => {
    if ( Math.hypot(raq, kaq) < 0o2000 ) return false;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return false;
    if ( tikKnocal && sakxoCasacakai() >= tikKnocal(raq, kaq) ) return false;
    if ( tikLafe && sakxoCasacakai() >= tikLafe(raq, kaq) ) return false;
    if ( s2tonaK6si(raq, kaq) ) return false;
    if ( l6daRaqa(raq, kaq) < tsasaVem2(raq, kaq) + 0o10 ) return false;
    if ( s2tonaK6h6(raq, kaq, 0o440) ) return false;
    if ( s2tonaPaq(raq, kaq, 0o300) ) return false;
    const ka5ikCel2 = hasozaKa5ik(p6zukani);
    for ( const cel2 of neq2qKp6taf.hatsiike(raq, kaq, ka5ikCel2 + h6kuniTu5ekani + HASOZAQAQUN2) ) {
      if ( Math.hypot(raq - cel2.raq, kaq - cel2.kaq) <
        h6kuniKozunu(h6kuniTu5ekani, cel2.ka5ik ?? hasozaKa5ikLam2v(cel2.p6zukani), ka5ikCel2) ) return false;
    }
    return true;
  };

  const vatsel2niPlosteq = tsekeGeneritaT6lima() || tikLafe ? 0o200000 : 0o30000;
  while ( neq2qCel2.length < vem2 && hatsale1a++ < vatsel2niPlosteq ) {
    const { raq, kaq } = sakxoNalaRaqa(sakxoCasacakai) ?? { raq: sakxoRaqa(), kaq: sakxoRaqa() };
    if ( Math.abs(raq) > raqaKa5ik + 0o2000 || Math.abs(kaq) > raqaKa5ik + 0o2000 ) continue;
    const p6zukani = 0o63/0o100 + sakxoCasacakai() * 0o55/0o100;
    if ( !cel2Knocal(raq, kaq, p6zukani) ) continue;
    neq2qCel2.push({ raq, kaq, l6da: l6daRaqa(raq, kaq), p6zukani, ka5ik: hasozaKa5ik(p6zukani) });
    neq2qKp6taf.neq2q(raq, kaq, neq2qCel2[neq2qCel2.length - 0o1]);
  }
  return neq2qCel2;
}

export function neq2qJaqoHacel2(l6daRaqa: ( raq: number, kaq: number ) => number,
  vem2: number,
  kaqXaqadi: number, kaqTlakakani: number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o53130,
  s2tonaCel2: Cel2Raqa[] = [],
  h6kuniTu5ekani = 0o1000,
  hasozaKa5ik: ( p6zukani: number ) => number = hasozaKa5ikLam2v,
  raqKozunu = 0o0,
  sefiniRaqa = 0o340,
  hatBs2?: readonly Bs2[]
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const neq2qCel2: Cel2Raqa[] = [];
  const neq2qKp6taf = new N2kKp6taf<Cel2Raqa>(0o1000);
  for ( const cel2 of s2tonaCel2 ) neq2qKp6taf.neq2q(cel2.raq, cel2.kaq, cel2);
  let hatsale1a = 0o0;
  const s2tonaHatCel2 = new Set(s2tonaCel2);

  const kaqH6w6 = ( kaq: number ): number => s2qenaTona(kaqXaqadi, kaqXaqadi + 0o2000, kaq);

  const cel2Tu5ekaniH6w6 = ( l6da: number ): number => 0o1 - s2qenaTona(0o1600, 0o2600, l6da);

  const raqTu5ekani = ( kaq: number ): number => sefiniP2somani(sefiniRaqa, kaq, kaqH6w6);

  const hatC23u: { raq: number; kaq: number }[] = [];
  let c23uTom6K2fe = 0o0;
  while ( hatC23u.length < Math.max(0o4, Math.floor(vem2 / 0o16)) && c23uTom6K2fe++ < 0o10000 ) {
    const kaqC23u = kaqXaqadi + sakxoCasacakai() * ( kaqTlakakani - kaqXaqadi );
    if ( sakxoCasacakai() > kaqH6w6(kaqC23u) ) continue;
    const raqC23u = raqKozunu + ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * raqTu5ekani(kaqC23u);
    if ( Math.hypot(raqC23u, kaqC23u) < 0o11000 ) continue;
    if ( s2tonaK6si(raqC23u, kaqC23u) || s2tonaK6h6(raqC23u, kaqC23u, 0o200) || s2tonaPaq(raqC23u, kaqC23u, 0o200) ) continue;
    let hatsiike = false;
    for ( const c23u of hatC23u ) {
      if ( Math.hypot(raqC23u - c23u.raq, kaqC23u - c23u.kaq) < 0o4000 ) { hatsiike = true; break; }
    }
    if ( hatsiike ) continue;
    hatC23u.push({ raq: raqC23u, kaq: kaqC23u });
  }

  while ( neq2qCel2.length < vem2 && hatsale1a++ < 0o10000 ) {
    let kaq: number, raq: number;
    if ( hatC23u.length && sakxoCasacakai() < 0o3/0o4 ) {
      const c23u = hatC23u[( sakxoCasacakai() * hatC23u.length ) | 0o0];
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const h6kuni = 0o1400 * ( sakxoCasacakai() + sakxoCasacakai() );
      raq = c23u.raq + Math.sin(tafkaq) * h6kuni;
      kaq = c23u.kaq + Math.cos(tafkaq) * h6kuni;
      if ( sakxoCasacakai() > kaqH6w6(kaq) ) continue;
    } else {
      kaq = kaqXaqadi + sakxoCasacakai() * ( kaqTlakakani - kaqXaqadi );
      if ( sakxoCasacakai() > kaqH6w6(kaq) ) continue;
      raq = raqKozunu + ( sakxoCasacakai() + sakxoCasacakai() - 0o1 ) * raqTu5ekani(kaq);
    }
    if ( Math.hypot(raq, kaq) < 0o11000 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    const l6da = l6daRaqa(raq, kaq);
    if ( l6da < tsasaVem2(raq, kaq) + 0o10 ) continue;
    if ( sakxoCasacakai() > cel2Tu5ekaniH6w6(l6da) ) continue;
    if ( s2tonaK6si(raq, kaq) ) continue;
    if ( s2tonaK6h6(raq, kaq, 0o440) ) continue;
    if ( s2tonaPaq(raq, kaq, 0o300) ) continue;
    if ( jaqoHaga(l6daRaqa, raq, kaq) > 0o6/0o10 ) continue;
    const p6zukani = ( 0o63/0o100 + sakxoCasacakai() * 0o55/0o100 )
      * ( 0o1/0o2 + 0o1/0o2 * cel2Tu5ekaniH6w6(l6da) );
    const ka5ikCel2 = hasozaKa5ik(p6zukani);
    let hatsiike = false;
    for ( const cel2 of neq2qKp6taf.hatsiike(raq, kaq, ka5ikCel2 + h6kuniTu5ekani + HASOZAQAQUN2) ) {
      const h6kuniKcakca = s2tonaHatCel2.has(cel2) ? 0o400 : h6kuniTu5ekani;
      if ( Math.hypot(raq - cel2.raq, kaq - cel2.kaq) <
        h6kuniKozunu(h6kuniKcakca, cel2.ka5ik ?? hasozaKa5ikLam2v(cel2.p6zukani), ka5ikCel2) ) { hatsiike = true; break; }
    }
    if ( hatsiike ) continue;
    neq2qCel2.push({ raq, kaq, l6da, p6zukani, ka5ik: hasozaKa5ik(p6zukani) });
    neq2qKp6taf.neq2q(raq, kaq, neq2qCel2[neq2qCel2.length - 0o1]);
  }
  return neq2qCel2;
}

export function neq2qHacel2S2xuru(l6daRaqa: ( raq: number, kaq: number ) => number,
  vem2: number,
  raqKozunu: number, kaqKxa: number,
  tu5ekaniKa5ik: ( tafkaq: number ) => number,
  tsasaVem2: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o53120,
  s2tonaCel2: Cel2Raqa[] = [],
  h6kuniTu5ekani = 0o1000,
  hasozaKa5ik: ( p6zukani: number ) => number = hasozaKa5ikLam2v,
  hatBs2?: readonly Bs2[]
): Cel2Raqa[] {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const neq2qCel2: Cel2Raqa[] = [];
  const neq2qKp6taf = new N2kKp6taf<Cel2Raqa>(0o1000);
  for ( const cel2 of s2tonaCel2 ) neq2qKp6taf.neq2q(cel2.raq, cel2.kaq, cel2);
  let hatsale1a = 0o0;

  const cel2Knocal = ( raq: number, kaq: number, p6zukani: number ): boolean => {
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return false;
    if ( s2tonaK6si(raq, kaq) ) return false;
    if ( s2tonaK6h6(raq, kaq, 0o440) ) return false;
    if ( s2tonaPaq(raq, kaq, 0o300) ) return false;
    if ( l6daRaqa(raq, kaq) < tsasaVem2(raq, kaq) + 0o20 ) return false;
    const ka5ikCel2 = hasozaKa5ik(p6zukani);
    for ( const cel2 of neq2qKp6taf.hatsiike(raq, kaq, ka5ikCel2 + h6kuniTu5ekani + HASOZAQAQUN2) ) {
      if ( Math.hypot(raq - cel2.raq, kaq - cel2.kaq) <
        h6kuniKozunu(h6kuniTu5ekani, cel2.ka5ik ?? hasozaKa5ikLam2v(cel2.p6zukani), ka5ikCel2) ) return false;
    }
    return true;
  };

  while ( neq2qCel2.length < vem2 && hatsale1a++ < 0o3710 ) {
    const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
    const ka5ik = tu5ekaniKa5ik(tafkaq) + 0o600 + sakxoCasacakai() * 0o4600;
    const raq = raqKozunu + Math.cos(tafkaq) * ka5ik;
    const kaq = kaqKxa + Math.sin(tafkaq) * ka5ik;
    if ( Math.abs(raq) > 0o45000 || Math.abs(kaq) > 0o45000 ) continue;
    const p6zukani = 0o63/0o100 + sakxoCasacakai() * 0o55/0o100;
    if ( !cel2Knocal(raq, kaq, p6zukani) ) continue;
    neq2qCel2.push({ raq, kaq, l6da: l6daRaqa(raq, kaq), p6zukani, ka5ik: hasozaKa5ik(p6zukani) });
    neq2qKp6taf.neq2q(raq, kaq, neq2qCel2[neq2qCel2.length - 0o1]);
  }
  return neq2qCel2;
}
