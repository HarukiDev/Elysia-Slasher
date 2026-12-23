function draw() {
	g.save();
	g.translate(R(-shake, shake), R(-shake, shake));
	rect(-30, -30, 1020, 600, "#1c1030");
	backdrop();
	for (const s of plats) art(mp.plat, s.x - 4, s.y - 4, s.w + 8, 34);
	drawChest();
	if (spike) art("spikes", spike.x, FL - 28, 120, 32);
	if (portal) {
		gate();
		txt("Masuk portal", 880, FL - 148 + Math.sin(t / 10) * 4, 16, "#ffd9e7");
	}
	for (const e of foes) {
		const x = e.x + e.w / 2,
			b = e.y + e.h;
		if (e.born > 0) {
			g.globalAlpha = 0.6 + Math.sin(t / 3) * 0.3;
			art("circle", x - e.w, b - e.w * 0.35, e.w * 2, e.w * 0.7);
			g.globalAlpha = 1;
			continue;
		}
		const w = Math.sin(e.t / 7) * 0.08;
		oval(x, FL + 3, e.w * 0.5, 5, "#0006");
		const k = { slime: "slime", boss: "slime", bat: "bat", mage: "eye" }[e.k];
		const W = e.w * (e.k == "bat" ? 1.8 : 1.2) * (1 + (k == "slime" ? w : 0)),
			H =
				e.h *
				(e.k == "bat" ? 1.3 + Math.sin(e.t / 3) * 0.35 : 1.1) *
				(1 - (k == "slime" ? w : 0));
		const dy =
			k == "slime"
				? b - H + 3
				: e.y + e.h / 2 - H / 2 + (e.k == "mage" ? w * 40 : 0);
		art(k, x - W / 2, dy, W, H);
		if (e.hurt > 5) {
			g.globalCompositeOperation = "lighter";
			art(k, x - W / 2, dy, W, H);
			art(k, x - W / 2, dy, W, H);
			g.globalCompositeOperation = "source-over";
		}
		if (e.hp < e.max && e.k != "boss") {
			rect(e.x, e.y - 12, e.w, 5, "#000a");
			rect(e.x, e.y - 12, (e.w * e.hp) / e.max, 5, "#ff4d6a");
		}
	}
	for (const q of fx)
		if (q.type == 4) {
			g.globalAlpha = (q.l / q.m) * 0.45;
			sprite("run", 3, q.x, q.y, q.d);
			g.globalAlpha = 1;
		}
	let n = "idle",
		f = ((t / 6) | 0) % 48;
	if (f > 24) f = 48 - f;
	if (p.a) {
		n = p.a;
		f = p.f | 0;
	} else if (p.jumps || p.dash) {
		n = "run";
		f = 3;
	} else if (Math.abs(p.vx) > 1) {
		n = "run";
		f = 10 + (((t / 4) | 0) % 14);
	}
	{
		let sy = FL;
		for (const s of plats)
			if (p.x + p.w > s.x && p.x < s.x + s.w && p.y + p.h <= s.y + 1)
				sy = Math.min(sy, s.y);
		const q = Math.max(0.45, 1 - (sy - p.y - p.h) / 300);
		oval(p.x + 15, sy + 2, 24 * q, 6 * q, "#0007");
	}
	glow(p.x + 15, p.y + 35, 85, "#ff5fa233");
	if (state != "dead" && !(p.inv && t % 8 < 3))
		sprite(n, f, p.x + 15, p.y + p.h, p.d);
	if (p.shield) {
		g.strokeStyle = "#7de3ffaa";
		g.lineWidth = p.shield * 2;
		g.beginPath();
		g.ellipse(p.x + 15, p.y + 30, 42, 52, 0, 0, 6.29);
		g.stroke();
	}
	if (frozen) {
		rect(0, 0, 960, 540, "#7de3ff22");
		txt("Waktu beku " + Math.ceil(frozen / 60), 480, 100, 18, "#bff3ff");
	}
	if (p.sl > 6) {
		const k = (18 - p.sl) / 12,
			r = 100 * p.reach;
		g.save();
		g.translate(p.x + 15, p.y + 30);
		g.scale(-p.d, 1);
		g.rotate(0.7 - k * 1.4);
		g.globalAlpha = 1 - k * 0.6;
		art("slash", -r, -r * 0.8, r * 1.1, r * 1.6);
		g.restore();
	}
	for (const a of arrows) {
		glow(a.x, a.y, a.big ? 45 : 20, p.multi > 1 ? "#ff4d9a44" : "#ff4d9a99");
		g.strokeStyle = "#ffc2dd";
		g.lineWidth = a.big ? 6 : 3;
		g.lineCap = "round";
		g.beginPath();
		g.moveTo(a.x - a.vx * (a.big ? 3 : 2), a.y - a.vy * 2);
		g.lineTo(a.x, a.y);
		g.stroke();
		heart(a.x, a.y, a.big ? 15 : 6, "#ff2f7d");
	}
	for (const o of orbs) {
		const x = o.x + o.w / 2,
			y = o.y + o.h / 2;
		glow(x, y, o.w * 1.8, "#c04dffcc");
		g.save();
		g.translate(x, y);
		g.rotate(t / 5);
		art("mine", -o.w * 0.8, -o.h, o.w * 1.6, o.h * 2);
		g.restore();
	}
	for (const q of fx) {
		const k = q.l / q.m;
		if (q.type == 4) continue;
		g.globalAlpha = k;
		if (q.type == 5) {
			const z = q.sz * (1.4 - k * 0.6);
			art("smoke", q.x - z / 2, q.y - z / 2, z, z);
		} else if (q.type == 6) {
			art(
				"burst",
				q.x - q.sz * 0.3,
				q.y - q.sz * 1.6 * k,
				q.sz * 0.6,
				q.sz * 1.6 * k,
			);
		} else if (q.type == 1) {
			g.strokeStyle = q.col;
			g.lineWidth = 8 * k;
			g.beginPath();
			g.arc(q.x, q.y, q.sz * (1 - k * k), 0, 6.29);
			g.stroke();
		} else if (q.type == 2) {
			g.strokeStyle = q.col;
			g.lineWidth = 3;
			g.beginPath();
			g.moveTo(q.x, q.y);
			g.lineTo(q.x - q.vx * 3, q.y - q.vy * 3);
			g.stroke();
		} else if (q.type == 3) heart(q.x, q.y, q.sz * k + 2, q.col);
		else oval(q.x, q.y, q.sz * k, q.sz * k, q.col);
		g.globalAlpha = 1;
	}
	for (const q of texts) {
		g.globalAlpha = Math.min(1, q.l / 20);
		txt(q.s, q.x, q.y, q.sz, q.col);
		g.globalAlpha = 1;
	}
	g.restore();
	rect(20, 18, 244, 22, "#000a");
	rect(22, 20, (240 * p.hp) / p.max, 18, "#ff3d7f");
	txt(Math.ceil(p.hp) + " / " + p.max, 142, 35, 15, "#fff");
	rect(20, 44, 120 * (1 - p.cd / p.dcd), 6, "#7de3ff");
	txt("Ruang " + room + "   Kill " + kills, 850, 36, 20, "#fff");
	if (combo > 1) txt(combo + " combo!", 850, 76, 24 + comboT / 15, "#ffe14d");
	const boss = foes.find((e) => e.k == "boss");
	if (boss) {
		rect(280, 62, 400, 12, "#000a");
		rect(280, 62, (400 * Math.max(0, boss.hp)) / boss.max, 12, "#c04dff");
		txt("Raja Slime", 480, 54, 18, "#fff");
	}
	if (flash) rect(0, 0, 960, 540, "rgba(255,220,240," + flash / 28 + ")");
	if (state == "pick") {
		rect(0, 0, 960, 540, "#12061ecc");
		txt("Pilih satu kekuatan", 480, 130, 36, "#ffd9e7");
		choice.forEach((u, i) => {
			const x = 90 + i * 265,
				hv = mx > x && mx < x + 250 && my > 180 && my < 350;
			g.save();
			if (hv) {
				glow(x + 125, 265, 175, "#ff5fa277");
				g.translate(0, -9 + Math.sin(t / 8) * 3);
			}
			rect(x, 180, 250, 170, "#e83e83");
			rect(x + 4, 184, 242, 162, "#2d1540");
			art("heart", x + 107, 203, 36, 36);
			txt(u[0], x + 125, 275, 23, "#fff");
			txt(u[1], x + 125, 308, 15, "#ffc2dd");
			txt(i + 1, x + 125, 338, 16, "#ffe14d");
			g.restore();
		});
	}
	if (state == "dead") {
		rect(0, 0, 960, 540, "#2a0412bb");
		txt("Kamu gugur", 480, 240, 56, "#ff8fb8");
		txt(
			"Sampai ruang " +
				room +
				", " +
				kills +
				" musuh. Tekan R atau sentuh layar.",
			480,
			295,
			22,
			"#fff",
		);
	}
	if (splash) splashScreen();
	else if (tut >= 0) popup(tutorial);
	else if (paused) popup(pauseMenu);
	else controls();
	fxDraw();
}
