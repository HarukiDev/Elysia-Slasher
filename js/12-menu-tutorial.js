let tut = 0,
	paused = 0;
function pause(v) {
	openT = t;
	ptr.clear();
	paused = v && state != "dead" ? 1 : 0;
	for (const k in K) K[k] = 0;
	clk = 0;
}
function pauseClick(q) {
	if (q.x < 360 || q.x > 600) return;
	if (q.y > 170 && q.y < 226) pause(0);
	else if (q.y > 242 && q.y < 298) tutGo(0);
	else if (q.y > 314 && q.y < 370) {
		reset();
		pause(0);
	}
}
function pauseMenu() {
	rect(0, 0, 960, 540, "#0a0414cc");
	art("ui_panel", 210, 30, 540, 480);
	g.globalAlpha = 0.09;
	art("logo", 355, 140, 250);
	g.globalAlpha = 1;
	txt("Jeda", 480, 103, 28, "#fff");
	[
		["ui_pink", "Lanjutkan"],
		["ui_purple", "Tutorial"],
		["ui_purple", "Ulang dari awal"],
	].forEach(([k, s], i) => uibtn(k, s, 360, 170 + i * 72, 240, 56, 20));
	txt("Ruang " + room + "  •  Kill " + kills, 480, 405, 18, "#ffc2dd");
	if (!touch) txt("Esc / P untuk melanjutkan", 480, 435, 14, "#b99ad6");
}
const STEPS = [
	[
		"Bergerak",
		[
			"A / D atau panah kiri-kanan untuk berlari.",
			"Shift untuk dash: meluncur cepat dan kebal sesaat.",
		],
		["A", "D", "Shift"],
	],
	[
		"Lompat & Turun",
		[
			"Spasi untuk lompat, tekan lagi untuk lompat ganda.",
			"Tahan S / panah bawah + Spasi untuk turun dari platform.",
		],
		["Spasi", "S + Spasi"],
	],
	[
		"Panah Cepat",
		[
			"Arahkan dengan mouse, lalu klik kiri atau tekan J.",
			"Di HP, sentuh titik yang mau ditembak.",
		],
		["Klik kiri", "J"],
	],
	[
		"Panah Kuat",
		[
			"Tahan klik kanan atau K sampai busur penuh.",
			"Panah lepas otomatis dan menembus musuh.",
		],
		["Klik kanan", "K"],
	],
	[
		"Tebas & Peti",
		[
			"Tekan L untuk menebas musuh dan peluru.",
			"Tebas peti untuk dapat bantuan sementara.",
		],
		["L"],
	],
	[
		"Portal & Kekuatan",
		[
			"Habisi semua musuh, lalu masuk ke portal.",
			"Pilih 1 dari 3 kekuatan (klik atau 1-3). R untuk ulang.",
		],
		["1", "2", "3", "R"],
	],
];
// teks tutorial untuk layar sentuh: [baris, ikon]
const TT = [
	[
		[
			"Geser joystick kiri-kanan untuk berlari.",
			"Tombol dash: meluncur cepat dan kebal sesaat.",
		],
		["dash"],
	],
	[
		[
			"Tombol sepatu untuk lompat, tekan lagi untuk lompat ganda.",
			"Tarik joystick ke bawah + lompat untuk turun.",
		],
		["lompat"],
	],
	[
		[
			"Tekan tombol panah: otomatis membidik musuh terdekat.",
			"Geser tombolnya untuk membidik sendiri.",
		],
		["panah"],
	],
	[
		[
			"Tahan tombol bintang sampai busur penuh.",
			"Panah lepas otomatis dan menembus musuh.",
		],
		["kuat"],
	],
	[
		[
			"Tombol pedang untuk menebas musuh dan peluru.",
			"Tebas peti untuk dapat bantuan sementara.",
		],
		["tebas"],
	],
	[
		[
			"Habisi semua musuh, lalu masuk ke portal.",
			"Sentuh 1 dari 3 kartu kekuatan.",
		],
		["jeda", "tutorial"],
	],
];
function tutGo(n) {
	if (tut < 0 || tut == n) openT = t;
	ptr.clear();
	tut = n < 0 ? 0 : n >= STEPS.length ? -1 : n;
	for (const k in K) K[k] = 0;
	clk = 0;
}
function tutClick(q) {
	if (q.y < 388 || q.y > 460) return;
	if (q.x > 290 && q.x < 465) tutGo(tut ? tut - 1 : 99);
	else if (q.x > 495 && q.x < 670) tutGo(tut + 1);
}
function demo() {
	const c = t % 120,
		G = 288;
	rect(285, 130, 390, 178, "#3a2160");
	rect(285, G, 390, 20, "#6b3f8f");
	if (tut == 0) {
		const d = c < 60 ? 1 : -1,
			x = c < 60 ? 340 + c * 4.6 : 616 - (c - 60) * 4.6,
			dash = c % 60 > 38 && c % 60 < 52;
		if (dash) {
			g.globalAlpha = 0.35;
			sprite("run", 3, x - d * 45, G, d);
			g.globalAlpha = 1;
		}
		sprite("run", 10 + (((t / 4) | 0) % 14), x, G, d);
	} else if (tut == 1) {
		art("plat", 390, 258, 180, 28);
		const k = c < 60 ? c / 60 : (c - 60) / 60,
			y =
				c < 60
					? G - Math.sin(k * 2.2) * 55
					: 262 + (k > 0.4 ? Math.min(26, (k - 0.4) * 200) : 0);
		const yy = c < 60 && k > 0.7 ? 262 : y;
		sprite(
			yy == G || yy == 262 ? "idle" : "run",
			yy == G || yy == 262 ? 0 : 3,
			480,
			yy,
			1,
		);
		if (c >= 60 && c < 85) txt("▼", 530, 285, 26, "#ffe14d");
	} else if (tut == 2 || tut == 3) {
		const big = tut == 3,
			fire = big ? 70 : 35,
			y = G - 52,
			tx = 630,
			ty = big ? y : 170 + Math.sin(t / 60) * 25;
		sprite(
			big ? "charge" : "quick",
			c < fire
				? ((c / fire) * (big ? 10 : 3)) | 0
				: Math.min(big ? 15 : 7, ((big ? 11 : 3) + (c - fire) / 5) | 0),
			350,
			G,
			1,
		);
		art("slime", tx - 25, ty - 22, 50, 44);
		if (c >= fire) {
			const k = (c - fire) / 25;
			if (k < 1) {
				const x = 380 + (tx - 380) * k,
					py = y + (ty - y) * k;
				glow(x, py, big ? 55 : 22, "#ff4d9acc");
				g.strokeStyle = "#ffc2dd";
				g.lineWidth = big ? 8 : 3;
				g.beginPath();
				g.moveTo(x - 40, py - ((ty - y) * 40) / 250);
				g.lineTo(x, py);
				g.stroke();
				heart(x, py, big ? 14 : 7, "#ff2f7d");
			} else if (k < 1.6) glow(tx, ty, 60, "#fff");
		} else if (!big) {
			g.strokeStyle = "#fff";
			g.lineWidth = 2;
			g.beginPath();
			g.arc(tx, ty, 30 + Math.sin(t / 6) * 3, 0, 6.29);
			g.stroke();
		} else {
			rect(320, 150, 90, 10, "#000a");
			rect(320, 150, (90 * c) / fire, 10, "#ff5fa2");
		}
	} else if (tut == 4) {
		const open = c > 55;
		sprite("idle", 0, 400, G, 1);
		if (c > 35 && c < 65) {
			g.save();
			g.translate(415, G - 40);
			g.scale(-1, 1);
			g.rotate(0.7 - ((c - 35) / 30) * 1.4);
			art("slash", -100, -80, 110, 160);
			g.restore();
		}
		if (!open) art("chest", 470, G - 54, 56, 54);
		else {
			glow(498, G - 40, 70, "#ffd36bcc");
			txt("Perisai!", 498, G - 40 - (c - 55) / 2, 22, "#ffe14d");
		}
	} else {
		glow(590, G - 60, 90 + Math.sin(t / 8) * 10, "#b14dff99");
		art("portal", 545, G - 120, 92, 123);
		const x = 330 + Math.min(1, c / 90) * 255;
		if (c < 95) sprite("run", 10 + (((t / 4) | 0) % 14), x, G, 1);
		else glow(590, G - 55, 60, "#fff");
	}
}
function tutorial() {
	const [judul, pc, tombol] = STEPS[tut],
		baris = touch ? TT[tut][0] : pc;
	rect(0, 0, 960, 540, "#0a0414cc");
	art("ui_panel", 210, 30, 540, 480);
	txt(judul, 480, 103, 26, "#fff");
	g.save();
	g.beginPath();
	g.rect(285, 130, 390, 178);
	g.clip();
	demo();
	g.restore();
	let w = tombol.map((k) => Math.max(30, k.length * 9 + 18)),
		x = 480 - w.reduce((p, q) => p + q + 8, -8) / 2;
	if (touch)
		TT[tut][1].forEach((n, i, l) =>
			art(
				"ui_btn_" + n + "_ditekan",
				480 - l.length * 22 + i * 44 + 2,
				134,
				40,
				40,
			),
		);
	else
		tombol.forEach((k, i) => {
			rect(x, 137, w[i], 28, "#fff");
			rect(x + 2, 139, w[i] - 4, 22, "#e9d7ff");
			g.font = "700 15px system-ui";
			g.textAlign = "center";
			g.fillStyle = "#2d1540";
			g.fillText(k, x + w[i] / 2, 156);
			x += w[i] + 8;
		});
	baris.forEach((b, i) => {
		g.font = "600 15px system-ui";
		g.textAlign = "center";
		g.fillStyle = "#ffe3f0";
		g.fillText(b, 480, 336 + i * 23, 390);
	});
	uibtn("ui_purple", tut ? "Kembali" : "Lewati", 290, 392, 175, 48, 18);
	uibtn(
		"ui_pink",
		tut == STEPS.length - 1 ? "Mulai!" : "Lanjut",
		495,
		392,
		175,
		48,
		18,
	);
	STEPS.forEach((_, i) =>
		oval(
			480 + (i - (STEPS.length - 1) / 2) * 16,
			465,
			4,
			4,
			i == tut ? "#ff5fa2" : "#6b4a8f",
		),
	);
}
