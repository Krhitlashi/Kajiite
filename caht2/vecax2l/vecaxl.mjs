// kanta/nala/ruva.ts
function subRuva(tk2ni, qar6xe) {
	let ruvaK2fe = tk2ni + Math.imul(qar6xe + 1, 0x9e3779b1) | 0;
	ruvaK2fe ^= ruvaK2fe >>> 14;
	ruvaK2fe = Math.imul(ruvaK2fe, 0x85ebca77);
	ruvaK2fe ^= ruvaK2fe >>> 11;
	return ruvaK2fe >>> 0;
}
// kanta/k2fe/fkabe.ts
function xaha(t) {
	return t * t * (3 - 2 * t);
}
function baz2Tona(lo, hi, v) {
	return xaha(Math.max(0, Math.min(1, (v - lo) / (hi - lo))));
}
// kanta/nala/csararuvasai.ts
const KANALOKONTINENTO = 1;
const KANALOJaqo = 2;
const KANALOHAKHACAHT2 = 3;
const KANALOONDETOJ = 4;
const KANALOPLANTOJ = 5;
const KANALOBESTOJ = 8;
const KANALOMONTARASEMO = 9;
const KANALOKARAKT6LIMA = 10;
const KANALO1ASA1EQAI = 11;
const KONTINENTASKALO = 17408;
const JAQOSAHAKANI = 7168;
const HAKILASKALO = 4608;
const ONDETASKALO = 1664;
const KONTINENTAFORTO = 2944;
const KONTINENTAL6DA = 128;
const JAQOFORTO = 2304;
const HAKILAFORTO = 768;
const ONDETAFORTO = 512;
const KONTINENTAMEDIANO = .5;
const MONTARAKVANTILO = .875;
const MONTARASOJLLO = 5 / 64;
const MONTARASOJLHI = .125;
const KARAKTERABAZO = 7 / 8;
const KARAKTERAVARIO = .75;
const BIOMOJAQO = 1;
const BIOMOVALO = 2;
const BIOMOEBENAJXO = 3;
const BIOMOAKVAJPLANTOJ = 4;
const BIOMOEKVIZETO = 5;
const BESTOAKVA = 1;
const BESTOPETRELA = 2;
const BESTONPC = 4;
const FONTAMINIMUMAL6DA = 1024;
const FONTADISTANCO = 2048;
const FONTAKVANTO = 20;
const FONTAFLUO = 16;
const PLANEDOFORTO = 1.625;
const PLANEDOFORTO2 = 6.625;
const PLANEDOTERPROCENTO = 41 / 64;
const PLANEDOMONTOJ = 60;
function miksu(a, b, s) {
	let n = Math.imul(a, 461845907) ^ Math.imul(b, 668265261) ^ s | 0;
	n = Math.imul(n ^ n >>> 13, 0x85ebca6b);
	return ((n ^ n >>> 11) >>> 0) / 4294967296;
}
function famaf(x, z, s) {
	const ix = Math.floor(x), iz = Math.floor(z);
	const fx = x - ix, fz = z - iz;
	const u = xaha(fx);
	const v = xaha(fz);
	const a = miksu(ix, iz, s);
	const b = miksu(ix + 1, iz, s);
	const c = miksu(ix, iz + 1, s);
	const d = miksu(ix + 1, iz + 1, s);
	return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function multoblaFamaf(x, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		tlunakani += s2karanu * famaf(x * f, z * f, s + i * 5369127);
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function kresto(x, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		const n = famaf(x * f, z * f, s + i * 668265261);
		const k = 1 - Math.abs(2 * n - 1);
		tlunakani += k * k * s2karanu;
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function miksu3(a, b, c, s) {
	let n = Math.imul(a, 461845907) ^ Math.imul(b, 668265261) ^ Math.imul(c, 374761393) ^ s | 0;
	n = Math.imul(n ^ n >>> 13, 0x85ebca6b);
	n = Math.imul(n ^ n >>> 11, 0xc2b2ae35);
	return ((n ^ n >>> 14) >>> 0) / 4294967296;
}
function famaf3(x, y, z, s) {
	const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
	const u = xaha(x - ix), v = xaha(y - iy), w = xaha(z - iz);
	const a = miksu3(ix, iy, iz, s), b = miksu3(ix + 1, iy, iz, s);
	const c = miksu3(ix, iy + 1, iz, s), d = miksu3(ix + 1, iy + 1, iz, s);
	const e = miksu3(ix, iy, iz + 1, s), f = miksu3(ix + 1, iy, iz + 1, s);
	const g = miksu3(ix, iy + 1, iz + 1, s), h = miksu3(ix + 1, iy + 1, iz + 1, s);
	const ab = a + (b - a) * u, cd = c + (d - c) * u;
	const ef = e + (f - e) * u, gh = g + (h - g) * u;
	const aba = ab + (cd - ab) * v;
	return aba + (ef + (gh - ef) * v - aba) * w;
}
function multoblaFamaf3(x, y, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		tlunakani += s2karanu * famaf3(x * f, y * f, z * f, s + i * 5369127);
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function kresto3(x, y, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		const n = famaf3(x * f, y * f, z * f, s + i * 668265261);
		const k = 1 - Math.abs(2 * n - 1);
		tlunakani += k * k * s2karanu;
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function vepaqNalaKozu(tk2ni, n, vepat6ni, tsiq, vem2, enQoxa, c2qSiraq = null) {
	const planedo = c2qSiraq === null;
	const siraq = c2qSiraq ?? 0, c2qPal6 = n - siraq * 2;
	const c2qX0 = tsiq[0] + siraq * vepat6ni, c2qZ0 = tsiq[1] + siraq * vepat6ni;
	const tsekeC2q = (raqaKek, kaqKek, surok) => Math.min(raqaKek, kaqKek) >= siraq + surok && Math.max(raqaKek, kaqKek) < siraq + c2qPal6 - surok;
	const sKontinento = subRuva(tk2ni, KANALOKONTINENTO);
	const sJaqo = subRuva(tk2ni, KANALOJaqo);
	const sHakhacaht2 = subRuva(tk2ni, KANALOHAKHACAHT2);
	const sOndetoj = subRuva(tk2ni, KANALOONDETOJ);
	const sPlantoj = subRuva(tk2ni, KANALOPLANTOJ);
	const sHapaga = subRuva(tk2ni, KANALOBESTOJ);
	const s1asa1eqai = subRuva(tk2ni, KANALO1ASA1EQAI);
	const N = n * n;
	const x0 = tsiq[0], z0 = tsiq[1];
	const centroX = x0 + (n - 1) * vepat6ni / 2;
	const centroZ = z0 + (n - 1) * vepat6ni / 2;
	const duono = (n - 1) * vepat6ni / 2;
	const planedaDirekto = (x, z) => {
		const lon = (x - centroX) / duono * Math.PI;
		let lat = (z - centroZ) / duono * (Math.PI / 2);
		lat = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, lat));
		const cl = Math.cos(lat);
		return [
			cl * Math.cos(lon),
			Math.sin(lat),
			cl * Math.sin(lon)
		];
	};
	const kontinentoj = [];
	const kontinentajHevem2 = new Float64Array(N);
	const c2h2Nala = new Uint8Array(N);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
		const id = j * n + i;
		const ena = planedo || enQoxa(x, z);
		c2h2Nala[id] = ena ? 1 : 0;
		if (!ena) continue;
		let tutul;
		if (planedo) {
			const d = planedaDirekto(x, z);
			tutul = multoblaFamaf3(d[0] * PLANEDOFORTO, d[1] * PLANEDOFORTO, d[2] * PLANEDOFORTO, 5, sKontinento);
		} else tutul = multoblaFamaf(x / KONTINENTASKALO, z / KONTINENTASKALO, 5, sKontinento);
		kontinentajHevem2[id] = tutul;
		if (tsekeC2q(i, j, 0)) kontinentoj.push(tutul);
	}
	kontinentoj.sort((a, b) => a - b);
	const havecax2l = kontinentoj.length;
	const mediano = havecax2l > 0 ? kontinentoj[havecax2l >> 1] : KONTINENTAMEDIANO;
	const plosteq = havecax2l > 0 ? kontinentoj[Math.floor(havecax2l * MONTARAKVANTILO)] : KONTINENTAMEDIANO;
	const terSojlo = havecax2l > 0 ? kontinentoj[Math.floor(havecax2l * PLANEDOTERPROCENTO)] : mediano;
	const montoVap6zukani = KARAKTERABAZO + subRuva(tk2ni, KANALOKARAKT6LIMA) % 512 / 512 * KARAKTERAVARIO;
	function l6daElKontinento(x, z, tutul) {
		const jaqo = kresto(x / JAQOSAHAKANI, z / JAQOSAHAKANI, 5, sJaqo);
		const hakhacaht2 = multoblaFamaf(x / HAKILASKALO, z / HAKILASKALO, 3, sHakhacaht2) - .5;
		const ondetoj = multoblaFamaf(x / ONDETASKALO, z / ONDETASKALO, 4, sOndetoj) - .5;
		const kozui = (tutul - mediano) * KONTINENTAFORTO + KONTINENTAL6DA;
		const jaqoMasko = baz2Tona(plosteq - MONTARASOJLLO, plosteq + MONTARASOJLHI, tutul);
		return kozui + jaqo * jaqo * JAQOFORTO * jaqoMasko * montoVap6zukani + hakhacaht2 * HAKILAFORTO + ondetoj * ONDETAFORTO;
	}
	function planedaL6daNe(x, z, tutul) {
		const d = planedaDirekto(x, z);
		const hakhacaht2 = multoblaFamaf3(d[0] * PLANEDOFORTO2, d[1] * PLANEDOFORTO2, d[2] * PLANEDOFORTO2, 4, sHakhacaht2) - .5;
		const montoJaqo = kresto3(d[0] * 21 / 8, d[1] * 21 / 8, d[2] * 21 / 8, 4, sJaqo);
		const maro = multoblaFamaf3(d[0] * 19 / 8, d[1] * 19 / 8, d[2] * 19 / 8, 3, sOndetoj) - .5;
		const con = tutul - terSojlo;
		if (con > 0) {
			const altajxo = con * 4608 + 32;
			const montoMasko = baz2Tona(0, 1 / 8, con);
			return altajxo + hakhacaht2 * 256 + montoJaqo * montoJaqo * PLANEDOMONTOJ * montoMasko * montoVap6zukani * 4;
		}
		return Math.max(-1536, -256 + con * 5120 + maro * 192);
	}
	function l6da(x, z) {
		if (planedo) {
			const d = planedaDirekto(x, z);
			return planedaL6daNe(x, z, multoblaFamaf3(d[0] * PLANEDOFORTO, d[1] * PLANEDOFORTO, d[2] * PLANEDOFORTO, 5, sKontinento));
		}
		return l6daElKontinento(x, z, multoblaFamaf(x / KONTINENTASKALO, z / KONTINENTASKALO, 5, sKontinento));
	}
	function kvantiguL6da(l6daV) {
		return l6daV <= 0 ? l6daV : Math.round(l6daV / 64) * 64;
	}
	const hal6da = new Float32Array(N);
	let planedoKrado = null;
	function l6daKrado(x, z) {
		if (planedoKrado) {
			const fx = (x - x0) / vepat6ni, fz = (z - z0) / vepat6ni;
			const i = Math.max(0, Math.min(n - 2, Math.floor(fx)));
			const j = Math.max(0, Math.min(n - 2, Math.floor(fz)));
			const tx = Math.max(0, Math.min(1, fx - i));
			const tz = Math.max(0, Math.min(1, fz - j));
			const id = j * n + i;
			const a = hal6da[id], b = hal6da[id + 1];
			const c = hal6da[id + n], d = hal6da[id + n + 1];
			return kvantiguL6da(a + (b - a) * tx + (c - a) * tz + (a - b - c + d) * tx * tz);
		}
		const kx = x0 + Math.round((x - x0) / vepat6ni) * vepat6ni;
		const kz = z0 + Math.round((z - z0) / vepat6ni) * vepat6ni;
		return kvantiguL6da(l6daElKontinento(kx, kz, multoblaFamaf(kx / KONTINENTASKALO, kz / KONTINENTASKALO, 5, sKontinento)));
	}
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
		if (planedo) hal6da[id] = kvantiguL6da(planedaL6daNe(x, z, kontinentajHevem2[id]));
		else hal6da[id] = kvantiguL6da(c2h2Nala[id] ? l6daElKontinento(x, z, kontinentajHevem2[id]) : l6da(x, z));
	}
	const tsasaMasko = new Uint8Array(N);
	const c2w2q = (i, j) => i < 0 || j < 0 || i >= n || j >= n ? false : c2h2Nala[j * n + i] === 1 && hal6da[j * n + i] < vem2;
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id] || hal6da[id] >= vem2) continue;
		if (c2w2q(i - 1, j) || c2w2q(i, j - 1)) continue;
		tsasaMasko[id] = 1;
	}
	const habs2 = new Uint8Array(N);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id]) continue;
		const h = hal6da[id];
		if (h < vem2) {
			if (famaf(c2qX0 / 2304 + i - siraq, c2qZ0 / 2304 + j - siraq, s1asa1eqai) > .5) habs2[id] = 6;
			else habs2[id] = famaf(c2qX0 / 2304 + i - siraq, c2qZ0 / 2304 + j - siraq, sPlantoj) > .5 ? BIOMOAKVAJPLANTOJ : BIOMOEKVIZETO;
			continue;
		}
		if (planedo) {
			const lat = (j / (n - 1) - .5) * Math.PI;
			const d = planedaDirekto(x0 + i * vepat6ni, z0 + j * vepat6ni);
			const malseka = multoblaFamaf3(d[0] * 25 / 8, d[1] * 25 / 8, d[2] * 25 / 8, 3, sPlantoj);
			const absLat = Math.abs(lat);
			if (h > 1152) habs2[id] = BIOMOJAQO;
			else if (absLat > 19 / 64 * Math.PI || h > 1408) habs2[id] = BIOMOVALO;
			else if (absLat > .125 * Math.PI && absLat < 21 / 64 * Math.PI && malseka < 37 / 64) habs2[id] = BIOMOEBENAJXO;
			else if (h > 256) habs2[id] = malseka > 34 / 64 ? BIOMOEKVIZETO : BIOMOVALO;
			else habs2[id] = malseka > .5 ? BIOMOEKVIZETO : BIOMOEBENAJXO;
			continue;
		}
		if (h > 1152) habs2[id] = BIOMOJAQO;
		else if (h > 256) habs2[id] = BIOMOVALO;
		else habs2[id] = BIOMOEBENAJXO;
	}
	const hapaga = new Uint8Array(N);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id]) continue;
		const h = hal6da[id];
		if (h < vem2 + 32) {
			hapaga[id] |= BESTOAKVA;
			continue;
		}
		if (famaf((i - siraq) / 12, (j - siraq) / 12, sHapaga) > .875) hapaga[id] |= BESTOPETRELA;
		const v = i > 0 && i < n - 1 ? i - 1 : i;
		const w = i > 0 && i < n - 1 ? i + 1 : i;
		const p = j > 0 && j < n - 1 ? j - 1 : j;
		const q = j > 0 && j < n - 1 ? j + 1 : j;
		if (Math.max(Math.abs(hal6da[j * n + w] - hal6da[j * n + v]), Math.abs(hal6da[q * n + i] - hal6da[p * n + i])) / (2 * vepat6ni) < .375 && h > vem2 + 64) hapaga[id] |= BESTONPC;
	}
	const hakandidato = [];
	for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id]) continue;
		const h = hal6da[id];
		if (h < FONTAMINIMUMAL6DA) continue;
		let plosteq = h;
		for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
			if (di === 0 && dj === 0) continue;
			plosteq = Math.max(plosteq, hal6da[(j + dj) * n + i + di]);
		}
		if (h >= plosteq) hakandidato.push({
			id,
			h
		});
	}
	hakandidato.sort((a, b) => b.h - a.h);
	const hatsiq = [];
	const tsekeC2qId = (id) => tsekeC2q(id % n, Math.floor(id / n), 1);
	const c2qHakandidato = hakandidato.filter((c2qKek) => tsekeC2qId(c2qKek.id));
	const c2qPlosteq = c2qHakandidato.length;
	c2qHakandidato.push(...hakandidato.filter((c2qKek) => !tsekeC2qId(c2qKek.id)));
	let c2qVem2 = 0;
	for (const [kek, k] of c2qHakandidato.entries()) {
		if (kek < c2qPlosteq && hatsiq.length >= FONTAKVANTO) continue;
		if (kek === c2qPlosteq) c2qVem2 = hatsiq.length;
		if (kek >= c2qPlosteq && hatsiq.length - c2qVem2 >= FONTAKVANTO / 4) break;
		const i = k.id % n, j = (k.id - i) / n;
		const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
		let troTsiike = false;
		for (const f of hatsiq) if (Math.hypot(f.x - x, f.z - z) < FONTADISTANCO) {
			troTsiike = true;
			break;
		}
		if (troTsiike) continue;
		hatsiq.push({
			x,
			z,
			las: FONTAFLUO
		});
	}
	const jaqoRuvaKozunu = 83 / 64 + subRuva(tk2ni, KANALOMONTARASEMO) % 2048 / 2048 * 64;
	planedoKrado = planedo ? {
		grandeco: n,
		l6da: hal6da,
		habs2,
		tsasaMasko,
		vem2
	} : null;
	return {
		ruva: tk2ni,
		l6da: l6daKrado,
		tsasaMasko,
		habs2,
		hapaga,
		hatsiq,
		jaqoRuvaKozunu,
		planedo,
		planedoKrado
	};
}
// kanta/mut6q-havop2/geles/qox2n2k.ts
const SKULPTAORIGINO = [-34816, -34816];
// kanta/mut6q-havop2/geles/1asa.ts
const SKULPTAAKVANIVELO = -288;
// skek2/p6kpu/mapqoxa.ts
const QOXASUKF2QJ = [
	{
		ruva: "c2q",
		kp6te: "●",
		ksaka: "qoxaC2q"
	},
	{
		ruva: "t6hk2",
		kp6te: "◆",
		ksaka: "qoxaT6hk2"
	},
	{
		ruva: "qotawa",
		kp6te: "■",
		ksaka: "qoxaQotawa"
	}
];
const TAFKAQPAL6 = 3 / 8;
function qoxaPal6(qoxa, pal6) {
	return qoxa === "c2q" ? pal6 : pal6 * TAFKAQPAL6;
}
function qoxaTltani(qoxa, pal6) {
	if (qoxa === "c2q") return [];
	if (qoxa === "qotawa") return [
		[pal6, pal6],
		[-pal6, pal6],
		[-pal6, -pal6],
		[pal6, -pal6]
	];
	if (qoxa === "t6hk2") {
		const ka5ik = pal6 * Math.SQRT2;
		return [
			[ka5ik, 0],
			[0, ka5ik],
			[-ka5ik, 0],
			[0, -ka5ik]
		];
	}
	const h = pal6 * Math.sqrt(3) / 2;
	return [
		[0, pal6],
		[-h, -pal6 / 2],
		[h, -pal6 / 2]
	];
}
function qoxaBsej2kuq(qoxa, pal6) {
	const rc = qoxaPal6(qoxa, pal6);
	const santaKozuni = qoxa === "qotawa" || qoxa === "t6hk2" ? rc * Math.SQRT2 : 2 * rc;
	return qoxaTltani(qoxa, pal6).map((p) => {
		const d = Math.hypot(p[0], p[1]) || 64;
		return [p[0] * (1 - santaKozuni / d), p[1] * (1 - santaKozuni / d)];
	});
}
function pukazXiix2qKa5ik(tltani) {
	const n = tltani.length;
	const xiix2q = [];
	const haka5ik = [];
	for (let i = 0; i < n; i++) {
		const a = tltani[i], b = tltani[(i + 1) % n];
		const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
		const d = Math.hypot(mx, mz) || 64;
		xiix2q.push([mx / d, mz / d]);
		haka5ik.push(d);
	}
	return {
		xiix2q,
		haka5ik
	};
}
function pukazBsej2kuq(xiix2q, haka5ik, x, z) {
	for (let i = 0; i < xiix2q.length; i++) if (xiix2q[i][0] * x + xiix2q[i][1] * z > haka5ik[i] + 1 / 8) return false;
	return true;
}
const qoxaVepabok = /* @__PURE__ */ new Map();
function vefalQoxaVop2(qoxa, pal6) {
	const ca3aq = qoxa + "|" + pal6;
	let vop2 = qoxaVepabok.get(ca3aq);
	if (vop2 !== void 0) return vop2;
	const rc = qoxaPal6(qoxa, pal6);
	const tltani = qoxaTltani(qoxa, pal6);
	const { xiix2q, haka5ik } = pukazXiix2qKa5ik(tltani);
	vop2 = {
		rc,
		tltani,
		xiix2q,
		haka5ik,
		c2h2: qoxaBsej2kuq(qoxa, pal6)
	};
	qoxaVepabok.set(ca3aq, vop2);
	return vop2;
}
function ka5ikH6kuni(qoxa, pal6, tafkaq) {
	if (qoxa === "c2q") return pal6;
	const ux = Math.cos(tafkaq), uz = Math.sin(tafkaq);
	const { rc, tltani, xiix2q, haka5ik, c2h2 } = vefalQoxaVop2(qoxa, pal6);
	let plosteq = 0;
	for (let i = 0; i < tltani.length; i++) {
		const a = tltani[i], b = tltani[(i + 1) % tltani.length];
		const dx = b[0] - a[0], dz = b[1] - a[1];
		const determinanto = ux * dz - uz * dx;
		if (Math.abs(determinanto) < 8 ** -10) continue;
		const t = (a[0] * dz - a[1] * dx) / determinanto;
		if (t > plosteq && pukazBsej2kuq(xiix2q, haka5ik, ux * t, uz * t)) plosteq = t;
	}
	const rc2 = rc * rc;
	for (let saxeni = 0; saxeni < c2h2.length; saxeni++) {
		const c2h2Vop2 = c2h2[saxeni];
		const phaka = ux * c2h2Vop2[0] + uz * c2h2Vop2[1];
		const c2w2q = phaka * phaka - (c2h2Vop2[0] * c2h2Vop2[0] + c2h2Vop2[1] * c2h2Vop2[1]) + rc2;
		if (c2w2q < 0) continue;
		const t = phaka + Math.sqrt(c2w2q);
		if (t > plosteq && pukazBsej2kuq(xiix2q, haka5ik, ux * t, uz * t)) plosteq = t;
	}
	return plosteq;
}
function h6kuniQoxa(qoxa, pal6, x, z) {
	const r = Math.hypot(x, z);
	if (r < 8 ** -10) return -ka5ikH6kuni(qoxa, pal6, 0);
	return r - ka5ikH6kuni(qoxa, pal6, Math.atan2(z, x));
}
function bsej2kuqQoxa(qoxa, pal6, x, z) {
	return h6kuniQoxa(qoxa, pal6, x, z) <= 0;
}
// kanta/mut6q-havop2/bal2.ts
const Habal2 = [{
	s2kanta: "geles",
	ksaka: "Geles bal2",
	kxe: true,
	qoxa: "t6hk2",
	pal6: 24576
}];
// kanta/mut6q-havop2/bal2-s2kanta.ts
function vefalQoxaSukf2q() {
	try {
		const ruva = new URLSearchParams(window.location.search).get("qoxa");
		if (ruva && QOXASUKF2QJ.some((sukf2q) => sukf2q.ruva === ruva)) return ruva;
	} catch {}
	return null;
}
function kxeBal2() {
	const kxeVop2 = Habal2.find((vop2) => vop2.kxe) ?? Habal2[0];
	const qoxa = vefalQoxaSukf2q();
	return qoxa ? {
		...kxeVop2,
		qoxa
	} : kxeVop2;
}
const HEKEBAR6Q = .0021403263718821107;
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
// caht2/vecax2l/vecaxl.ts
const bal2 = kxeBal2();
const NOMBRODAJXUROJ = 9;
let kamasumo = 0;
function kuri() {
	const mut6q = vepaqNalaKozu(342391, 272, 256, SKULPTAORIGINO, SKULPTAAKVANIVELO, (x, z) => bsej2kuqQoxa(bal2.qoxa, bal2.pal6, x, z));
	let tlunakani = 0;
	for (let i = 0; i < mut6q.tsasaMasko.length; i += 9) tlunakani += mut6q.tsasaMasko[i] + mut6q.habs2[i] * 3 + mut6q.hapaga[i] * 7;
	for (let i = 0; i < 64; i++) tlunakani += mut6q.l6da(SKULPTAORIGINO[0] + i * 192, SKULPTAORIGINO[1] + i * 320);
	return tlunakani;
}
kamasumo = kuri();
const tif = [];
for (let r = 0; r < NOMBRODAJXUROJ; r++) {
	const t0 = performance.now();
	kamasumo = kuri();
	tif.push(performance.now() - t0);
}
tif.sort((a, b) => a - b);
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ſɭc̗ᴜ ɭʃэ ſɭɔȝ ꞁȷ̀ᴜ }ʃw ｡ ſȷƽᴜ ɭʃᴜ }ʃw = ${knak2fecajasai(tbo(tif[tif.length >> 1]), 6)} He ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ = ${knak2fecajasai(tbo(tif[0]), 6)} He ȏoͩſ̀ȷᴜƽ ꞁȷ̀ᴜ }ʃꞇ = ${kamasumo.toFixed(4)}`);
export {};
