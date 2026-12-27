// ≺⧼ ɭʃэ jᴜ ꞁȷ̀ɔ ʌ j͑ʃᴜ ʃɜ 📃 ⧽≻

import { SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";

export const KRADAPASO = 0o400;

export function kradaN2k( SkeK2V: number, paso: number = SKULPTAPASO, origino: number = 0o0 ): number {
  return origino + Math.round(( SkeK2V - origino ) / paso ) * paso;
}

export function kradaN2kX( SkeK2V: number, paso: number = SKULPTAPASO, origino: number = SKULPTAORIGINO[0o0] ): number {
  return kradaN2k(SkeK2V, paso, origino);
}

export function kradaN2kZ( SkeK2V: number, paso: number = SKULPTAPASO, origino: number = SKULPTAORIGINO[0o1] ): number {
  return kradaN2k(SkeK2V, paso, origino);
}

export function kradaPunkto( N2kX: number, N2kZ: number, paso: number = SKULPTAPASO ):
  [ number, number ] {
  return [ kradaN2kX(N2kX, paso), kradaN2kZ(N2kZ, paso) ];
}
