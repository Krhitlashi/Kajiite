// ≺⧼ ſɟᴜ ſɟɹ ᶅſɹƽ ꞁȷ̀ᴜꞇ ʌ ſɟᴜƽ ꞁȷ̀ᴜ }ʃꞇ ʌ ֭ſɭᴜ ֭ſɭw ſȷп́w ſɭɹ 🏮 ⧽≻
import { VepaqSpec } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import { l6da, tsasa, tsasaVem2 } from "../mut6q-soza.js";
import { kradaPunkto } from "../krado.js";

export interface LampQar {
  x: number;
  z: number;
  y: number;
  s2sabo?: number;
  grupSost2?: [ number, number ];
}

export type LampTlunakani = ( raqa: number, kaq: number, kozunuY?: number, s2sabo?: number,
  t2bakano?: boolean ) => boolean;

export function kf2LampTlunakani(
  vepaqPudal: VepaqSpec[],
  lampHaqar: LampQar[],
): LampTlunakani {
  const estasKfekoc2kai = ( raqa: number, kaq: number, tsasaB: boolean ): boolean => {
    if ( tsasaB && ( tsasa( raqa, kaq ) || l6da( raqa, kaq ) <= tsasaVem2( raqa, kaq ) + 0o1/0o10 ) ) return false;
    for ( const kak of vepaqPudal ) {
      const difX = Math.sin( kak.rot || 0o0 ), difZ = Math.cos( kak.rot || 0o0 );
      const kevX = kak.x + difX * ( kak.d / 0o2 + 0o14/0o10 );
      const kevZ = kak.z + difZ * ( kak.d / 0o2 + 0o14/0o10 );
      if ( Math.hypot( raqa - kevX, kaq - kevZ ) < 0o4 ) return false;
      if ( Math.hypot( raqa - kak.x, kaq - kak.z ) < Math.max( kak.w, kak.d ) / 0o2 + 0o14/0o10 ) return false;
    }
    return !lampHaqar.some( hxeuxfo => Math.hypot( raqa - hxeuxfo.x, kaq - hxeuxfo.z ) < 0o2 );
  };
  return ( raqa, kaq, kozunuY, s2sabo = Math.PI / 0o4, t2bakano = true ): boolean => {
    [ raqa, kaq ] = kradaPunkto(raqa, kaq);
    const hakandidato: [ number, number ][] = [ [ raqa, kaq ] ];
    if ( kozunuY === undefined && t2bakano ) {
      for ( const h6kuni of [ 0o1/0o2, 0o1, 0o3/0o2, 0o2, 0o3 ] ) {
        for ( let saxeni = 0o0; saxeni < 0o20; saxeni++ ) {
          const tafkaq = saxeni * Math.PI * 0o2 / 0o20;
          hakandidato.push([ raqa + Math.cos( tafkaq ) * h6kuni, kaq + Math.sin( tafkaq ) * h6kuni ]);
        }
      }
    }
    const kraditaj: [ number, number ][] = [];
    for ( const [ hx, hz ] of hakandidato ) {
      const [ kx, kz ] = kradaPunkto(hx, hz);
      if ( kraditaj.some(([ qx, qz ]) => Math.abs(qx - kx) < 0o1/0o100 && Math.abs(qz - kz) < 0o1/0o100) ) continue;
      kraditaj.push([ kx, kz ]);
    }
    for ( const [ px, pz ] of kraditaj ) {
      if ( !estasKfekoc2kai(px, pz, kozunuY === undefined) ) continue;
      lampHaqar.push({ x: px, z: pz, y: kozunuY ?? l6da( px, pz ), s2sabo });
      return true;
    }
    return false;
  };
}

export function kf2LampK2pa(
  tlunakani: LampTlunakani,
  lampHaqar: LampQar[],
): ( raqa: number, kaq: number, h6kuni: number ) => void {
  return ( raqa, kaq, h6kuni ) => {
    if ( lampHaqar.some( hxeuxfo => hxeuxfo.grupSost2
      && Math.hypot( hxeuxfo.grupSost2[0o0] - raqa, hxeuxfo.grupSost2[0o1] - kaq ) < 0o1/0o100 ) ) return;
    const ofsetoj: [ number, number ][] = [ [ 0o0, 0o0 ] ];
    for ( const h6kuni of [ 0o1/0o2, 0o1, 0o3/0o2, 0o2, 0o3 ] ) {
      for ( let saxeni = 0o0; saxeni < 0o20; saxeni++ ) {
        const tafkaq = saxeni * Math.PI * 0o2 / 0o20;
        ofsetoj.push([ Math.cos(tafkaq) * h6kuni, Math.sin(tafkaq) * h6kuni ]);
      }
    }
    for ( const [ ox, oz ] of ofsetoj ) {
      const xaqadi = lampHaqar.length;
      for ( const dx of [ -h6kuni, h6kuni ] ) {
        for ( const dz of [ -h6kuni, h6kuni ] ) {
          if ( !tlunakani(raqa + ox + dx, kaq + oz + dz, undefined, undefined, false) ) {
            lampHaqar.splice(xaqadi);
            break;
          }
        }
        if ( lampHaqar.length === xaqadi ) break;
      }
      if ( lampHaqar.length - xaqadi !== 0o4 ) continue;
      for ( let saxeni = xaqadi; saxeni < lampHaqar.length; saxeni++ )
        lampHaqar[saxeni].grupSost2 = [ raqa, kaq ];
      return;
    }
  };
}
