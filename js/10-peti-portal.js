function openChest() {
	chest.open = 1;
	chest.t0 = t;
	const x = chest.x + 28,
		y = chest.y + 20,
		I = [
			["Perisai 2x", () => (p.shield = 2)],
			["Kebal 6 detik", () => (p.inv = 360)],
		];
	if (foes.length)
		I.push(
			["Waktu Beku", () => (frozen = 300)],
			[
				"Hujan Panah",
				() => {
					for (const e of foes)
						for (let i = 0; i < 3; i++)
							arrows.push({
								x: e.x + e.w / 2 + R(-20, 20),
								y: -20 - i * 60,
								vx: 0,
								vy: 18,
								big: 0,
								rain: 1,
								life: 70,
								seen: new Set(),
							});
				},
			],
			[
				"Bom Hati",
				() => {
					for (const e of foes) {
						ring(e.x + e.w / 2, e.y + e.h / 2, "#ff4d8d", 90);
						hurtFoe(e, 35, 0);
					}
				},
			],
		);
	const it = I[(Math.random() * I.length) | 0];
	it[1]();
	texts.push({ x, y: y - 25, s: it[0], col: "#ffe14d", sz: 26, l: 90 });
	fx.push(
		{ x, y, vx: 0, vy: -0.6, gr: 0, l: 30, m: 30, type: 5, sz: 90 },
		{ x, y: y + 30, vx: 0, vy: 0, gr: 0, l: 24, m: 24, type: 6, sz: 80 },
	);
	part(x, y, "#ffd36b", 30, 9, 7, 0.2);
	part(x, y, "#ff8fc0", 12, 6, 9, -0.05, 3);
	ring(x, y, "#ffe14d", 80);
	shake = 8;
	flash = 4;
}
function drawChest() {
	const m = A.chest,
		{ x, y, open } = chest;
	if (!m.complete || !m.width) return;
	if (!open) {
		glow(x + 28, y + 28, 45 + Math.sin(t / 12) * 6, "#ffd36b55");
		g.drawImage(m, x, y, 56, 54);
		if (Math.abs(p.x + 15 - x - 28) < 110)
			txt(
				touch ? "Tebas!" : "Tebas (L)",
				x + 28,
				y - 10 + Math.sin(t / 10) * 3,
				14,
				"#ffe14d",
			);
		return;
	}
	const k = (t - chest.t0) / 30;
	if (k >= 1) return;
	g.save();
	g.globalAlpha = 1 - k;
	g.translate(x + 28, y + 27 - k * 40);
	g.rotate(k * 1.2);
	const s = (1 + Math.sin(k * 3.14) * 0.5) * (1 - k);
	g.scale(s, s);
	g.drawImage(m, -28, -27, 56, 54);
	g.restore();
	glow(x + 28, y + 27 - k * 40, 70 * (1 - k) + 10, "#ffe9a0cc");
}
function gate() {
	const x = 880,
		y = FL - 64,
		k = Math.min(1, (t - portal.t0) / 24),
		s = k * (1 + Math.sin(k * 3.14) * 0.25);
	glow(x, y, (120 + Math.sin(t / 8) * 16) * k, "#b14dff99");
	g.globalAlpha = 0.8;
	art("circle", x - 85, FL - 22, 170, 40);
	g.globalAlpha = 1;
	g.save();
	g.translate(x, y);
	g.scale(s, s);
	art("portal", -50, -68, 100, 134);
	g.globalCompositeOperation = "lighter";
	g.lineCap = "round";
	for (let i = 0; i < 6; i++) {
		g.strokeStyle = i % 2 ? "#ff9ae6aa" : "#a56bffaa";
		g.lineWidth = 3;
		const a = t / 14 + i * 1.05,
			r = 8 + i * 3.6;
		g.beginPath();
		g.ellipse(0, 6, r * 0.75, r * 1.3, 0, a, a + 1.7);
		g.stroke();
	}
	g.restore();
	for (let i = 0; i < 22; i++) {
		const q = (t * 0.012 + i / 22) % 1,
			a = i * 2.4 + t / 30,
			r = (1 - q) * 95;
		g.globalAlpha = q * k;
		oval(
			x + Math.cos(a) * r,
			y + Math.sin(a) * r,
			3 * (1 - q) + 1,
			3 * (1 - q) + 1,
			i % 3 ? "#d9a6ff" : "#fff",
		);
	}
	g.globalAlpha = 1;
}
