const HEKE = 2.140326371882111;
const HEKEBAR6Q = HEKE / 1e3;
function tbo(bar6q) {
	return bar6q * HEKEBAR6Q;
}
const KNAK2FECAJASAI = "ɔıɿцэꞟɩƨ";
function knak2fecajasai(k2fe, kuxa = 2) {
	const neni = k2fe < 0;
	const k2feSa = 8 ** kuxa;
	const xekuxa = Math.round(Math.abs(k2fe) * k2feSa);
	const k2feXa = Math.floor(xekuxa / k2feSa);
	const okef = kuxa === 0 ? "" : "." + (xekuxa % k2feSa).toString(8).padStart(kuxa, "0").replace(/[0-7]/g, (okef) => KNAK2FECAJASAI[Number(okef)]);
	return (neni ? "-" : "") + "ꞙɭ" + k2feXa.toString(8).replace(/[0-7]/g, (okef) => KNAK2FECAJASAI[Number(okef)]) + okef;
}
// kanta/tahaq/3ohk2ni52sai.ts
const SAPSE1ITIF = HEKE / 60;
const SAPSE1ITIFL6DA = HEKE / 30;
const SAPSE1ITIFKOL2 = HEKE / 6;
const SAPSE1ITIFCAK2P2KOL2 = HEKE / 4;
const TIFPLOSTEQ = tbo(.25);
const TIFL6DAVEM2 = 5 / 4;
const TIFPUF2VEM2 = 9 / 8;
const K2FETIFN2K = 8;
const TIFL6DAN2K = 4;
const TIFPUF2N2K = 512;
const P6ZUKPAL6 = 1 / 8;
const P6ZUKPUF2 = .5;
const P6ZUKSOST2 = 1 / 8;
const TIFQA3AKAKVEM2 = 8;
function kf2Catu5ek3oheni(hasukf2qani = {}) {
	const cak2p2Kufu = hasukf2qani.cak2p2Kufu ?? false;
	const l2haSapse1i = hasukf2qani.l2haSapse1i ?? false;
	const p6zukPuf2 = Math.max(.25, Math.min(1, hasukf2qani.p6zukPuf2 ?? P6ZUKPUF2));
	let ksaba = true;
	let p6zuk = 1;
	let tifK2fe = -1e400;
	let tifXaqadi = -1e400;
	let k2feTifN2k = K2FETIFN2K;
	let tifL6daN2k = 0;
	let tifPuf2N2k = 0;
	let k2feN2k = 0;
	let tifKufuN2k = 0;
	let tifSapse1i = cak2p2Kufu ? SAPSE1ITIFL6DA : SAPSE1ITIF;
	function celaTifSapse1i() {
		if (!ksaba) return cak2p2Kufu ? SAPSE1ITIFCAK2P2KOL2 : SAPSE1ITIFKOL2;
		return cak2p2Kufu ? SAPSE1ITIFL6DA : SAPSE1ITIF;
	}
	function s2tosax() {
		tifK2fe = -1e400;
		tifXaqadi = -1e400;
		k2feTifN2k = K2FETIFN2K;
		tifL6daN2k = 0;
		tifPuf2N2k = 0;
		tifSapse1i = celaTifSapse1i();
	}
	function catsaraKsaba(ksabaXaqadi) {
		if (ksaba === ksabaXaqadi) return;
		ksaba = ksabaXaqadi;
		s2tosax();
	}
	function tlak2P6zuk(sapse1i, tifVahakani) {
		if (sapse1i > tifVahakani * TIFQA3AKAKVEM2) {
			tifL6daN2k = 0;
			tifPuf2N2k = 0;
			tifSapse1i = tifVahakani;
			return;
		}
		tifSapse1i += (sapse1i - tifSapse1i) * P6ZUKSOST2;
		if (k2feTifN2k > 0) {
			k2feTifN2k--;
			return;
		}
		if (tifSapse1i > tifVahakani * TIFL6DAVEM2) {
			tifL6daN2k++;
			tifPuf2N2k = 0;
		} else if (tifSapse1i < tifVahakani * TIFPUF2VEM2) {
			tifPuf2N2k++;
			tifL6daN2k = 0;
		} else {
			tifL6daN2k = 0;
			tifPuf2N2k = 0;
		}
		if (tifL6daN2k >= TIFL6DAN2K && p6zuk > p6zukPuf2) {
			p6zuk = Math.max(p6zukPuf2, p6zuk - P6ZUKPAL6);
			tifL6daN2k = 0;
		} else if (tifPuf2N2k >= TIFPUF2N2K && p6zuk < 1) {
			p6zuk = Math.min(1, p6zuk + P6ZUKPAL6);
			tifPuf2N2k = 0;
		}
	}
	function tsekeK2fCafas(stih2) {
		const tifVahakani = celaTifSapse1i();
		if (l2haSapse1i && ksaba) {
			const sapse1i = tifXaqadi === -1e400 ? tifVahakani : Math.max(0, stih2 - tifXaqadi);
			tifXaqadi = stih2;
			k2feN2k++;
			tlak2P6zuk(sapse1i, tifVahakani);
			return true;
		}
		if (stih2 + TIFPLOSTEQ < tifK2fe) {
			tifKufuN2k++;
			return false;
		}
		if (tifK2fe === -1e400) tifK2fe = stih2;
		tifK2fe = stih2 - tifK2fe >= tifVahakani ? stih2 + tifVahakani : tifK2fe + tifVahakani;
		const sapse1i = tifXaqadi === -1e400 ? tifVahakani : Math.max(0, stih2 - tifXaqadi);
		tifXaqadi = stih2;
		k2feN2k++;
		tlak2P6zuk(sapse1i, tifVahakani);
		return true;
	}
	return {
		tsekeK2fCafas,
		s2tosax,
		catsaraKsaba,
		get p6zukani() {
			return p6zuk;
		},
		get celaTifSapse1i() {
			return celaTifSapse1i();
		},
		get k2feN2k() {
			return k2feN2k;
		},
		get tifKufuN2k() {
			return tifKufuN2k;
		},
		get tifSapse1i() {
			return tifSapse1i;
		}
	};
}
// caht2/vecax2l/3ohk2ni52sai.ts
const SAPSE1I = 32;
const FIKSITAPARTO = .25;
const ETATOLEREMO = tbo(1 / 512);
const SAKXOMUQ = tbo(1e3 / 48);
const SAKXOSEHE = tbo(1e3 / 56);
function hafDe(kozunuHaf, p6zukani) {
	return kozunuHaf * (FIKSITAPARTO + .75 * p6zukani * p6zukani);
}
function simuliSakxo(hakagani) {
	let p6zukani = 1;
	let tifL6daN2k = 0;
	let tifPuf2N2k = 0;
	let ne3ak2Tif = -1e400;
	let kfekoc2kai = 0;
	let k2feN2k = 0;
	let haf = 0;
	let ciitaHaf = 0;
	for (let tif = 0; tif <= SAPSE1I; tif += hakagani.kf2TahaqSapse1i) {
		if (tif + ETATOLEREMO < kfekoc2kai) continue;
		const sapse1i = ne3ak2Tif === -1e400 ? hakagani.kf2TahaqSapse1i : tif - ne3ak2Tif;
		ne3ak2Tif = tif;
		if (sapse1i > SAKXOMUQ) {
			tifL6daN2k++;
			tifPuf2N2k = 0;
		} else if (sapse1i < SAKXOSEHE) {
			tifPuf2N2k++;
			tifL6daN2k = 0;
		}
		if (tifL6daN2k >= 12 && p6zukani > .75) {
			p6zukani = Math.max(.75, p6zukani - .25);
			tifL6daN2k = 0;
		} else if (tifPuf2N2k >= 88 && p6zukani < 1) {
			p6zukani = Math.min(1, p6zukani + 1 / 8);
			tifPuf2N2k = 0;
		}
		const kosto = hafDe(hakagani.kozunuHaf, p6zukani);
		kfekoc2kai = tif + kosto;
		haf += kosto;
		ciitaHaf += p6zukani * p6zukani;
		k2feN2k++;
	}
	return {
		haTahaqHe: k2feN2k / SAPSE1I,
		hafParto: haf / SAPSE1I,
		haciitaHe: ciitaHaf / SAPSE1I,
		p6zukani,
		celaTifSapse1i: hakagani.kf2TahaqSapse1i
	};
}
function simuliCatu5ek(hakagani) {
	const catu5ek3oheni = kf2Catu5ek3oheni({ cak2p2Kufu: hakagani.cak2p2Kufu });
	if (hakagani.ksabaKufu) catu5ek3oheni.catsaraKsaba(false);
	let kfekoc2kai = 0;
	let haf = 0;
	let ciitaHaf = 0;
	for (let tif = 0; tif <= SAPSE1I; tif += hakagani.kf2TahaqSapse1i) {
		if (tif + ETATOLEREMO < kfekoc2kai || !catu5ek3oheni.tsekeK2fCafas(tif)) continue;
		const kosto = hafDe(hakagani.kozunuHaf, catu5ek3oheni.p6zukani);
		kfekoc2kai = tif + kosto;
		haf += kosto;
		ciitaHaf += catu5ek3oheni.p6zukani * catu5ek3oheni.p6zukani;
	}
	return {
		haTahaqHe: catu5ek3oheni.k2feN2k / SAPSE1I,
		hafParto: haf / SAPSE1I,
		haciitaHe: ciitaHaf / SAPSE1I,
		p6zukani: catu5ek3oheni.p6zukani,
		celaTifSapse1i: catu5ek3oheni.celaTifSapse1i
	};
}
function s2pebe(hakagani) {
	const sakxo = simuliSakxo(hakagani);
	const catu5ek3oheni = simuliCatu5ek(hakagani);
	const hafS2qana = (1 - catu5ek3oheni.hafParto / sakxo.hafParto) * 100;
	const sakxoTahaqHaf = sakxo.hafParto / sakxo.haTahaqHe;
	const catu5ek3oheniTahaqHaf = catu5ek3oheni.hafParto / catu5ek3oheni.haTahaqHe;
	const hafS2bana = (hafS2qana < 0 ? "-ꞙɭ" : "ꞙɭ") + Math.abs(Math.round(hafS2qana)).toString(8) + "%";
	console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ${hakagani.ksaka} | ſɭw ſᶘɜ ʌ j͑ʃᴜ ı],ɔ ${knak2fecajasai(sakxo.haTahaqHe)}/He ｡ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${knak2fecajasai(sakxo.p6zukani)} | ſɭw ſᶘɜ ʌ ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ ʌ j͑ʃƨꞇ ֭ſɭɹ ${knak2fecajasai(catu5ek3oheni.haTahaqHe)}/He ｡ ſɭэ ᶗ‹ ${knak2fecajasai(1 / catu5ek3oheni.celaTifSapse1i)}/He ｡ j͑ʃƨꞇʞ ʌ ſɭэ }ʃᴜ ${knak2fecajasai(catu5ek3oheni.celaTifSapse1i, 3)} He ｡ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${knak2fecajasai(catu5ek3oheni.p6zukani)} | j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ${knak2fecajasai(sakxoTahaqHaf, 3)} → ${knak2fecajasai(catu5ek3oheniTahaqHaf, 3)} He | ſ͕ɭᴜƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠɜ ${knak2fecajasai(sakxo.hafParto)} → ${knak2fecajasai(catu5ek3oheni.hafParto)} | j͑ʃ'ɔ ſ̀ȷᴜȝ ${hafS2bana} | ſɟɹ ɭʃᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ${knak2fecajasai(sakxo.haciitaHe)} → ${knak2fecajasai(catu5ek3oheni.haciitaHe)}`);
	return {
		sakxo,
		catu5ek3oheni
	};
}
function cel2nu(thaweni, vop2lna) {
	if (!thaweni) throw new Error(`( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ${vop2lna}`);
}
cel2nu(knak2fecajasai(8, 0) === "ꞙɭıɔ", "ſɭɹ ſȷɔ ʌ j͑ʃᴜ ı],ɔ ｡ ꞙɭıɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
cel2nu(knak2fecajasai(.5) === "ꞙɭɔ.эɔ", "ſ͕ɭᴜƣ̋ ʌ ſɭɹ ſȷɔ ｡ ꞙɭıɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
cel2nu(knak2fecajasai(-.5) === "-ꞙɭɔ.эɔ", "ſ͕ɭᴜƣ̋ ʌ ſןɔ ｡ ꞙɭıɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
const l6da = s2pebe({
	ksaka: "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ŋᷠɹ",
	kf2TahaqSapse1i: tbo(1e3 / 120),
	kozunuHaf: tbo(6)
});
cel2nu(l6da.catu5ek3oheni.haTahaqHe < l6da.sakxo.haTahaqHe * 3 / 4, "ſɭw ſᶘɜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ʌ ſןɔ ʌ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ŋᷠɹ");
cel2nu(l6da.catu5ek3oheni.p6zukani === 1, "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ŋᷠɹ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭw ſᶘɜ");
const gel = s2pebe({
	ksaka: "ſɟᴜ ſȷᴜɔ˞ ｡ j͑ʃƨꞇʞ ʌ ſןɔ ʌ ſɭɹ ſȷɔ",
	kf2TahaqSapse1i: tbo(1e3 / 144),
	kozunuHaf: tbo(6)
});
const taj2TifHe = 60 / HEKE;
cel2nu(Math.abs(gel.catu5ek3oheni.haTahaqHe - taj2TifHe) < taj2TifHe * 1 / 16, "ſɭw ſᶘɜ ʌ ſɭэ }ʃᴜ ｡ ſןɔ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſɭэ ᶗ‹ ʌ ſɟᴜ ſȷᴜɔ˞ ｡ j͑ʃƨꞇʞ ʌ ſןɔ ʌ ſɭɹ ſȷɔ");
cel2nu(gel.catu5ek3oheni.p6zukani === 1, "ſɟᴜ ſȷᴜɔ˞ ｡ j͑ʃƨꞇʞ ʌ ſןɔ ʌ ſɭɹ ſȷɔ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭw ſᶘɜ");
const kufu3oheni = s2pebe({
	ksaka: "ı],ᴜ ſ͕ȷᴜ j͑ʃᴜꞇ ʌ ſןᴜ j͐ʃэ ŋᷠɹ",
	kf2TahaqSapse1i: tbo(1e3 / 60),
	kozunuHaf: tbo(60),
	cak2p2Kufu: true
});
cel2nu(kufu3oheni.catu5ek3oheni.p6zukani < kufu3oheni.sakxo.p6zukani, "ı],ᴜ ſ͕ȷᴜ j͑ʃᴜꞇ ʌ ſןᴜ j͐ʃэ ŋᷠɹ ｡ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃ'ɔ ŋᷠɹ ʌ ɭl̀ᴜȝ ſןᴜ ɭʃɔ");
cel2nu(kufu3oheni.catu5ek3oheni.haTahaqHe > kufu3oheni.sakxo.haTahaqHe, "ſɭw ſᶘɜ ʌ ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ ʌ j͑ʃƨꞇ ֭ſɭɹ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ jɟɜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ");
const tif36 = s2pebe({
	ksaka: "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ",
	kf2TahaqSapse1i: tbo(1e3 / 30),
	kozunuHaf: tbo(20),
	cak2p2Kufu: true
});
cel2nu(tif36.catu5ek3oheni.p6zukani === 1, "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭэ }ʃᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ");
cel2nu(tif36.sakxo.p6zukani < 1, "ſɭw ſᶘɜ ʌ j͑ʃᴜ ı],ɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ");
const ksabaKufu = s2pebe({
	ksaka: "ſɟᴜ ſȷᴜɔ˞ ʌ ſɭɜ ʃɔ j͑ʃᴜꞇ",
	kf2TahaqSapse1i: tbo(1e3 / 120),
	kozunuHaf: tbo(6),
	ksabaKufu: true
});
cel2nu(ksabaKufu.catu5ek3oheni.celaTifSapse1i === HEKE / 6, "ſɟᴜ ſȷᴜɔ˞ ʌ ſɭɜ ʃɔ j͑ʃᴜꞇ ｡ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃƨꞇʞ ʌ ſɭэ }ʃᴜ ɭl̀ᴜ");
cel2nu(ksabaKufu.catu5ek3oheni.hafParto < ksabaKufu.sakxo.hafParto / 4, "ſɟᴜ ſȷᴜɔ˞ ʌ ſɭɜ ʃɔ j͑ʃᴜꞇ ｡ ſןɔ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗");
const hafTifCatu5ek = kf2Catu5ek3oheni();
let hafTif = 0;
for (let kek = 0; kek < 64; kek++) {
	hafTifCatu5ek.tsekeK2fCafas(hafTif);
	hafTif += HEKE / (kek % 2 === 0 ? 30 : 60);
}
cel2nu(hafTifCatu5ek.p6zukani < 1, "ſȷƽᴜ ɭʃᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭэ }ʃᴜ ʌ jɟɜ ʌ ſɭᴜ j͑ʃƨɔ ɭl̀ᴜ");
const kol2 = kf2Catu5ek3oheni();
for (let kek = 0; kek < 128; kek++) kol2.tsekeK2fCafas(kek * (HEKE / 60));
kol2.tsekeK2fCafas(65536);
cel2nu(kol2.p6zukani === 1, "j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭw ſᶘɜ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
console.log("( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ſɭw ſᶘɜ ʌ ſɭɹ ſᶘɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ｡ ſןɔ");
export {};
