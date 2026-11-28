// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɽ͑ʃ'w j͑ʃ'ᴜ 📃 ⧽≻

const FNVSAXEO = 0x811C9DC5;
const FNVPLIIGO = 0x01000193;

export function ruvaDeS2bana( s2banani: string ): number {
  let ruvaK2fe = FNVSAXEO;
  for ( let saxeni = 0o0; saxeni < s2banani.length; saxeni++ ) {
    ruvaK2fe ^= s2banani.charCodeAt(saxeni);
    ruvaK2fe = Math.imul(ruvaK2fe, FNVPLIIGO);
  }

  ruvaK2fe ^= ruvaK2fe >>> 0o15;
  ruvaK2fe = Math.imul(ruvaK2fe, 0x2545F491);
  ruvaK2fe ^= ruvaK2fe >>> 0o13;
  return ruvaK2fe >>> 0o0;
}

export function ruvaEnBazo8( tk2ni: number ): string {
  return ( tk2ni >>> 0o0 ).toString(0o10);
}

export function subRuva( tk2ni: number, qar6xe: number ): number {
  let ruvaK2fe = ( tk2ni + Math.imul(qar6xe + 0o1, 0x9E3779B1) ) | 0o0;
  ruvaK2fe ^= ruvaK2fe >>> 0o16;
  ruvaK2fe = Math.imul(ruvaK2fe, 0x85EBCA77);
  ruvaK2fe ^= ruvaK2fe >>> 0o13;
  return ruvaK2fe >>> 0o0;
}

export function hazardaRuva(): number {
  return ( Math.random() * 0o40000000000 ) >>> 0o0;
}
