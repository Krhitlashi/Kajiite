// ≺⧼ ɭʃɘɹ ſɭᴜ ʌ j͑ʃɜȝ 📃 ⧽≻

import * as THREE from "three";

export type Tp2kaN2k = number[];

export interface Tp2kaQoxa {
  kadro: number[];
  weh2Oxemani: number[];
  sost2Qoxa: number[][];
  enQoxa: number[][];
  t2banuOxemani: number[][];
  tafkaq?: number;
  w6qaQoxa?: number[][];
  fkabeVepabok?: Record<string, Tp2kaN2k[]>;
  kekVepabok: Record<string, Tp2kaN2k[]>;
}

export interface Tp2kaPudal {
  hate: THREE.Group;
  tlak2: ( stih2: number ) => void;
  sahakani?: number;
}

export type Tp2kaTlak2 = ( havem2: THREE.Vector3, stih2: number, kek: string ) => void;
export type Tp2kaJufuKek = ( kanto: number, l6da: number, ka5ik: number ) => number;

export const TP2KAPAL6 = 0o1/0o100;
export const TP2KAB6QAI = Math.PI * 0o2;

export function kf2JufuB6qai( kof: number, plosteq = Infinity ): Tp2kaJufuKek {
  return ( kanto, l6da, ka5ik ) => {
    void kanto;
    void l6da;
    return Math.min(ka5ik * kof, plosteq);
  };
}

function kf2Weh2S2bana( weh2: number ): string {
  return "#" + weh2.toString(0o20).padStart(0o6, "0");
}

let tp2kaWeh2K2reiVop2: THREE.DataTexture | undefined;
function kf2Tp2kaWeh2K2rei(): THREE.DataTexture {
  if ( !tp2kaWeh2K2reiVop2 ) {
    tp2kaWeh2K2reiVop2 = new THREE.DataTexture(new Uint8Array([ 0o315, 0o350, 0o377 ]), 0o3, 0o1,
      THREE.RedFormat);
    tp2kaWeh2K2reiVop2.needsUpdate = true;
  }
  return tp2kaWeh2K2reiVop2;
}

function kf2QoxaCac2sex( qoxa: Tp2kaQoxa ): THREE.CanvasTexture {
  const [ kadroKantoMin, kadroL6daMin, kadroKantoMaks, kadroL6daMaks ] = qoxa.kadro;
  const kof = Math.min(0o4, 0o2000 / Math.max(kadroKantoMaks - kadroKantoMin, kadroL6daMaks - kadroL6daMin));
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = Math.ceil(( kadroKantoMaks - kadroKantoMin ) * kof);
  qa5esc2.height = Math.ceil(( kadroL6daMaks - kadroL6daMin ) * kof);
  const k2fcakuk = qa5esc2.getContext("2d")!;
  k2fcakuk.fillStyle = kf2Weh2S2bana(qoxa.weh2Oxemani[0o0]);
  k2fcakuk.fillRect(0o0, 0o0, qa5esc2.width, qa5esc2.height);
  [ qoxa.sost2Qoxa, qoxa.enQoxa ].forEach(( weh2QoxaKek, weh2K2fe ) => {
    k2fcakuk.fillStyle = kf2Weh2S2bana(qoxa.weh2Oxemani[weh2K2fe + 0o1]);
    k2fcakuk.beginPath();
    for ( const qoxaKek of weh2QoxaKek ) {
      for ( let n2kK2fe = 0o0; n2kK2fe < qoxaKek.length; n2kK2fe += 0o2 ) {
        const tahaqKanto = ( qoxaKek[n2kK2fe] - kadroKantoMin ) * kof;
        const tahaqL6da = ( qoxaKek[n2kK2fe + 0o1] - kadroL6daMin ) * kof;
        if ( n2kK2fe === 0o0 ) k2fcakuk.moveTo(tahaqKanto, tahaqL6da);
        else k2fcakuk.lineTo(tahaqKanto, tahaqL6da);
      }
      k2fcakuk.closePath();
    }
    k2fcakuk.fill("evenodd");
  });
  ( qoxa.w6qaQoxa ?? [] ).forEach(( [ w6qaKanto, w6qaL6da, kantoKa5ik, l6daKa5ik ], tanekK2fe ) => {
    k2fcakuk.fillStyle = kf2Weh2S2bana(qoxa.weh2Oxemani[0o0] - ( tanekK2fe + 0o1 ) * 0x101010);
    k2fcakuk.beginPath();
    k2fcakuk.ellipse(( w6qaKanto - kadroKantoMin ) * kof, ( w6qaL6da - kadroL6daMin ) * kof,
      kantoKa5ik * kof, l6daKa5ik * kof, 0o0, 0o0, TP2KAB6QAI);
    k2fcakuk.fill();
  });
  const cac2sex = new THREE.CanvasTexture(qa5esc2);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.anisotropy = 0o4;
  return cac2sex;
}

interface Tp2kaKek {
  catlaq: string;
  cakamaha: THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
  kefoHavem2: Float32Array;
}

export interface Tp2kaVepaqSukf2q {
  vula: "kanto" | "soza";
  sost2L6da: number;
  ctamasai?: boolean;
  w2d2Vem2?: number;
}

export class Tp2kaVepaqCagaqi {
  readonly qoxa: Tp2kaQoxa;
  readonly kantoMin: number;
  readonly kantoMaks: number;
  readonly ceq: THREE.MeshToonMaterial;
  private readonly sukf2q: Tp2kaVepaqSukf2q;
  private readonly kekOxemani: Tp2kaKek[] = [];
  private readonly cac2sex: THREE.CanvasTexture;
  private readonly t2banuPukek = new THREE.MeshBasicMaterial({ color: 0o0 });

  constructor( qoxa: Tp2kaQoxa, sukf2q: Tp2kaVepaqSukf2q ) {
    this.qoxa = qoxa;
    this.sukf2q = sukf2q;
    const duono = (( qoxa.kadro[0o2] - qoxa.kadro[0o0] ) / 0o2) * TP2KAPAL6;
    this.kantoMin = -duono;
    this.kantoMaks = duono;
    this.cac2sex = kf2QoxaCac2sex(qoxa);
    this.ceq = this.kf2Pukek(sukf2q.w2d2Vem2 ?? 0o1);
  }

  kf2Pukek( w2d2Vem2: number ): THREE.MeshToonMaterial {
    const pukek = new THREE.MeshToonMaterial({
      map: this.cac2sex,
      gradientMap: kf2Tp2kaWeh2K2rei(),
      transparent: w2d2Vem2 < 0o1,
      opacity: w2d2Vem2,
      depthWrite: w2d2Vem2 >= 0o1,
    });
    return pukek;
  }

  soqK2fe( kanto: number ): number {
    return Math.max(0o0, Math.min(0o1, ( this.kantoMaks - kanto ) / ( this.kantoMaks - this.kantoMin )));
  }

  kantoDeTahaq( tahaqKanto: number ): number {
    const [ kadroKantoMin, , kadroKantoMaks ] = this.qoxa.kadro;
    return ( tahaqKanto - ( kadroKantoMin + kadroKantoMaks ) / 0o2 ) * TP2KAPAL6
      * ( this.sukf2q.ctamasai ? -0o1 : 0o1 );
  }

  private kf2N2k( tahaqKanto: number, l6da: number, jufu: number ): [ number, number, number ] {
    const { vula, sost2L6da } = this.sukf2q;
    return vula === "kanto"
      ? [ this.kantoDeTahaq(tahaqKanto), ( sost2L6da - l6da ) * TP2KAPAL6, jufu * TP2KAPAL6 ]
      : [ this.kantoDeTahaq(tahaqKanto), jufu * TP2KAPAL6, ( l6da - sost2L6da ) * TP2KAPAL6 ];
  }

  kf2QoxaKek( catlaq: string, jufuKek: Tp2kaJufuKek, takakK2fe = 0o30,
    pukek: THREE.Material = this.ceq ): void {
    this.kf2QoxaKekFlanko(catlaq, catlaq, jufuKek, takakK2fe, pukek, 0o0,
      undefined, undefined, 0o0);
  }

  vepaqParoKaca( catlaq: string, soqKek: string, soqJufuKek: Tp2kaJufuKek,
    kacaJufuKek: Tp2kaJufuKek, flankoKof = 0o7/0o10, takakK2fe = 0o24 ): void {
    this.kf2QoxaKekFlanko(catlaq, catlaq + ":ctamasai", kacaJufuKek, takakK2fe,
      this.ceq, -0o1, soqKek, soqJufuKek, flankoKof);
    this.kf2QoxaKekFlanko(catlaq, catlaq + ":ptamasai", kacaJufuKek, takakK2fe,
      this.ceq, 0o1, soqKek, soqJufuKek, flankoKof);
  }

  // ⟨ ſȷƽᴜ ʃɔ ʌ ſɭɔƽ 📃 ⟩
  kf2FkabeKek( catlaq: string, jufuKek: Tp2kaJufuKek, tanekVek2fe = 0o50, takakVek2fe = 0o20 ): void {
    const [ kadroKantoMin, kadroL6daMin, kadroKantoMaks, kadroL6daMaks ] = this.qoxa.kadro;
    const fkabe = new THREE.CatmullRomCurve3(this.qoxa.fkabeVepabok![catlaq].map(n2k => new THREE.Vector3(...n2k)));
    const cet2Vek2fe = 0o6;
    const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    const tanekPuf2 = tanekVek2fe + cet2Vek2fe * 0o2;
    for ( let tanekK2fe = 0o0; tanekK2fe <= tanekPuf2; tanekK2fe++ ) {
      const p6zukani = Math.max(0o0, Math.min(0o1, ( tanekK2fe - cet2Vek2fe ) / tanekVek2fe));
      const cet2Vem2 = tanekK2fe < cet2Vek2fe ? tanekK2fe / cet2Vek2fe - 0o1
        : Math.max(0o0, ( tanekK2fe - cet2Vek2fe - tanekVek2fe ) / cet2Vek2fe);
      const cet2Sefini = Math.cos(cet2Vem2 * Math.PI / 0o2), cet2Hafe = Math.sin(cet2Vem2 * Math.PI / 0o2);
      const sost2 = fkabe.getPoint(p6zukani), c2w2q = fkabe.getTangent(p6zukani);
      const c2w2qSahakani = Math.hypot(c2w2q.x, c2w2q.y) || 0o1;
      const kantoC2w2q = c2w2q.x / c2w2qSahakani, l6daC2w2q = c2w2q.y / c2w2qSahakani;
      const jufu = jufuKek(sost2.x, sost2.y, sost2.z);
      for ( let takakKek = 0o0; takakKek < takakVek2fe; takakKek++ ) {
        const tafkaq = takakKek / takakVek2fe * TP2KAB6QAI;
        const tapu = Math.cos(tafkaq) * sost2.z * cet2Sefini;
        const kanto = sost2.x + kantoC2w2q * cet2Hafe * sost2.z - l6daC2w2q * tapu;
        const l6da = sost2.y + l6daC2w2q * cet2Hafe * sost2.z + kantoC2w2q * tapu;
        haxekuxa.push(...this.kf2N2k(kanto, l6da, Math.sin(tafkaq) * jufu * cet2Sefini));
        qan2k.push(( kanto - kadroKantoMin ) / ( kadroKantoMaks - kadroKantoMin ),
          0o1 - ( l6da - kadroL6daMin ) / ( kadroL6daMaks - kadroL6daMin ));
      }
      if ( tanekK2fe === tanekPuf2 ) break;
      for ( let takakKek = 0o0; takakKek < takakVek2fe; takakKek++ ) {
        const takakXaqadi = tanekK2fe * takakVek2fe + takakKek;
        const takakP2sadi = tanekK2fe * takakVek2fe + ( takakKek + 0o1 ) % takakVek2fe;
        havecax2lani.push(takakXaqadi, takakP2sadi, takakXaqadi + takakVek2fe,
          takakP2sadi, takakP2sadi + takakVek2fe, takakXaqadi + takakVek2fe);
      }
    }
    if ( ( this.sukf2q.vula === "kanto" ) !== ( this.sukf2q.ctamasai === true ) ) havecax2lani.reverse();
    const qoxa = new THREE.BufferGeometry();
    qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
    qoxa.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
    qoxa.setIndex(havecax2lani);
    this.vepaqKek(catlaq, qoxa, this.ceq);
  }

  private kf2QoxaKekFlanko( catlaqKefo: string, catlaq: string, jufuKek: Tp2kaJufuKek,
    takakK2fe: number, pukek: THREE.Material, flanko: number,
    soqKek: string | undefined, soqJufuKek: Tp2kaJufuKek | undefined,
    flankoKof: number ): void {
    const n2kOxemani = this.qoxa.kekVepabok[catlaqKefo];
    const [ kadroKantoMin, kadroL6daMin, kadroKantoMaks, kadroL6daMaks ] = this.qoxa.kadro;
    const lokoOxemani: number[] = [];
    const qan2k: number[] = [];
    const indeksoj: number[] = [];
    for ( const [ tahaqKanto, kozunu, koto ] of n2kOxemani ) {
      const sost2 = ( kozunu + koto ) / 0o2;
      const ka5ik = ( koto - kozunu ) / 0o2;
      for ( let takakKek = 0o0; takakKek < takakK2fe; takakKek++ ) {
        const tafaq = ( takakKek / takakK2fe ) * TP2KAB6QAI;
        const l6da = sost2 + ka5ik * Math.cos(tafaq);
        const jufu = jufuKek(tahaqKanto, l6da, ka5ik) * Math.sin(tafaq);
        const flankoJufu = soqKek && soqJufuKek
          ? flanko * this.kf2SoqPlanko(soqKek, soqJufuKek, tahaqKanto, kozunu)
            * flankoKof
          : 0o0;
        lokoOxemani.push(...this.kf2N2k(tahaqKanto, l6da, jufu + flankoJufu));
        qan2k.push(( tahaqKanto - kadroKantoMin ) / ( kadroKantoMaks - kadroKantoMin ),
          0o1 - ( l6da - kadroL6daMin ) / ( kadroL6daMaks - kadroL6daMin));
      }
    }
    for ( let n2kK2fe = 0o0; n2kK2fe < n2kOxemani.length - 0o1; n2kK2fe++ ) {
      for ( let takakKek = 0o0; takakKek < takakK2fe; takakKek++ ) {
        const takakXaqadi = n2kK2fe * takakK2fe + takakKek;
        const takakP2sadi = n2kK2fe * takakK2fe + (( takakKek + 0o1 ) % takakK2fe);
        indeksoj.push(takakXaqadi, takakP2sadi, takakXaqadi + takakK2fe,
          takakP2sadi, takakP2sadi + takakK2fe, takakXaqadi + takakK2fe);
      }
    }
    let volumeno = 0o0;
    const n2kXaqadi = new THREE.Vector3();
    const n2kP2sadi = new THREE.Vector3();
    const n2kK2fe = new THREE.Vector3();
    for ( let indekso = 0o0; indekso < indeksoj.length; indekso += 0o3 ) {
      n2kXaqadi.fromArray(lokoOxemani, indeksoj[indekso] * 0o3);
      n2kP2sadi.fromArray(lokoOxemani, indeksoj[indekso + 0o1] * 0o3);
      n2kK2fe.fromArray(lokoOxemani, indeksoj[indekso + 0o2] * 0o3);
      volumeno += n2kXaqadi.dot(n2kP2sadi.cross(n2kK2fe));
    }
    if ( volumeno < 0o0 ) indeksoj.reverse();

    const qoxa = new THREE.BufferGeometry();
    qoxa.setAttribute("position", new THREE.Float32BufferAttribute(lokoOxemani, 0o3));
    qoxa.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
    qoxa.setIndex(indeksoj);
    this.vepaqKek(catlaq, qoxa, pukek);
  }

  private kf2SoqPlanko( soqKek: string, soqJufuKek: Tp2kaJufuKek,
    tahaqKanto: number, tahaqL6da: number ): number {
    const { kozunu, koto } = this.kekLimigoj(soqKek, tahaqKanto);
    const soqSost2 = ( kozunu + koto ) / 0o2;
    const soqKa5ik = ( koto - kozunu ) / 0o2;
    if ( soqKa5ik <= 0o0 ) return 0o0;
    const tahaqKof = ( tahaqL6da - soqSost2 ) / soqKa5ik;
    if ( Math.abs(tahaqKof) >= 0o1 ) return 0o0;
    return soqJufuKek(tahaqKanto, soqSost2, soqKa5ik)
      * Math.sqrt(0o1 - tahaqKof * tahaqKof);
  }

  private vepaqKek( catlaq: string, qoxa: THREE.BufferGeometry, pukek: THREE.Material ): void {
    qoxa.computeVertexNormals();
    const cakamaha = new THREE.Mesh(qoxa, pukek);
    cakamaha.name = catlaq;
    cakamaha.frustumCulled = false;
    const kefoHavem2 = Float32Array.from(qoxa.attributes.position.array);
    this.kekOxemani.push({ catlaq, cakamaha, kefoHavem2 });
  }

  kekLimigoj( kek: string, tahaqKanto: number ): { kozunu: number; koto: number } {
    const n2kOxemani = this.qoxa.kekVepabok[kek];
    let n2kK2fe = 0o1;
    while ( n2kK2fe < n2kOxemani.length - 0o1 && n2kOxemani[n2kK2fe][0o0] < tahaqKanto ) n2kK2fe++;
    const n2kXaqadi = n2kOxemani[n2kK2fe - 0o1];
    const n2kP2sadi = n2kOxemani[n2kK2fe];
    const kof = Math.max(0o0, Math.min(0o1,
      ( tahaqKanto - n2kXaqadi[0o0] ) / ( n2kP2sadi[0o0] - n2kXaqadi[0o0] || 0o1 )));
    return {
      kozunu: n2kXaqadi[0o1] + ( n2kP2sadi[0o1] - n2kXaqadi[0o1] ) * kof,
      koto: n2kXaqadi[0o2] + ( n2kP2sadi[0o2] - n2kXaqadi[0o2] ) * kof,
    };
  }

  private sozaJufu( kek: string, tahaqKanto: number, tahaqL6da: number, jufuKek: Tp2kaJufuKek ): number {
    const { kozunu, koto } = this.kekLimigoj(kek, tahaqKanto);
    const ka5ik = ( koto - kozunu ) / 0o2;
    const kof = Math.min(0o76/0o100,
      Math.abs(( tahaqL6da - ( kozunu + koto ) / 0o2 ) / ka5ik));
    return jufuKek(tahaqKanto, tahaqL6da, ka5ik) * Math.sqrt(0o1 - kof * kof);
  }

  private vepaqB6q( tahaqKanto: number, tahaqL6da: number, jufu: number, ka5ik: number ): void {
    const qoxa = new THREE.SphereGeometry(ka5ik * TP2KAPAL6, 0o16, 0o12);
    qoxa.translate(...this.kf2N2k(tahaqKanto, tahaqL6da, jufu));
    this.vepaqKek("t2banu", qoxa, this.t2banuPukek);
  }

  vepaqKantoT2banu( t2banu: number[], kek: string, jufuKek: Tp2kaJufuKek ): void {
    const [ tahaqKanto, tahaqL6da, ka5ik ] = t2banu;
    const jufu = this.sozaJufu(kek, tahaqKanto, tahaqL6da, jufuKek);
    this.vepaqB6q(tahaqKanto, tahaqL6da, jufu, ka5ik);
    this.vepaqB6q(tahaqKanto, tahaqL6da, -jufu, ka5ik);
  }

  vepaqWopoT2banu( t2banu: number[], kek: string ): void {
    const [ tahaqKanto, , ka5ik ] = t2banu;
    this.vepaqB6q(tahaqKanto, this.kekLimigoj(kek, tahaqKanto).kozunu, 0o0, ka5ik);
  }

  vepaqSozaT2banu( t2banu: number[], kek: string, jufuKek: Tp2kaJufuKek ): void {
    const [ tahaqKanto, tahaqL6da, ka5ik ] = t2banu;
    this.vepaqB6q(tahaqKanto, tahaqL6da, this.sozaJufu(kek, tahaqKanto, tahaqL6da, jufuKek), ka5ik);
  }

  kf2Pudal( catlaq: string, tlak2Kek: Tp2kaTlak2, kf2L6da = 0o5/0o100 ): Tp2kaPudal {
    const hate = new THREE.Group();
    const soq = new THREE.Group();
    hate.name = catlaq;
    hate.add(soq);
    for ( const kek of this.kekOxemani ) soq.add(kek.cakamaha);
    const havem2 = new THREE.Vector3();

    const tlak2 = ( stih2: number ): void => {
      for ( const { catlaq: kekCatlaq, cakamaha, kefoHavem2 } of this.kekOxemani ) {
        const haxekuxa = cakamaha.geometry.attributes.position as THREE.BufferAttribute;
        for ( let n2kK2fe = 0o0; n2kK2fe < haxekuxa.count; n2kK2fe++ ) {
          havem2.fromArray(kefoHavem2, n2kK2fe * 0o3);
          tlak2Kek(havem2, stih2, kekCatlaq);
          haxekuxa.setXYZ(n2kK2fe, havem2.x, havem2.y, havem2.z);
        }
        haxekuxa.needsUpdate = true;
        cakamaha.geometry.computeVertexNormals();
      }
      soq.position.y = kf2L6da * Math.sin(stih2 * ( 0o47/0o100 ));
    };
    tlak2(0o0);

    return { hate, tlak2 };
  }
}
