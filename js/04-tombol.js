// ===== efek tombol =====
let mx = -99,
	my = -99,
	openT = 0,
	splash = 1;
const uf = [],
	pressT = {};
function burst(x, y, r, col = "#ff93b8") {
	uf.push({ x, y, r, col, l: 22 });
}
function press(k) {
	const b = BT[k] || TOP[k];
	pressT[k] = t;
	burst(b[0], b[1], b[2]);
	if (touch) navigator.vibrate?.(14);
}
function ring2(x, y, r, a, b, col, w) {
	g.strokeStyle = col;
	g.lineWidth = w;
	g.lineCap = "round";
	g.beginPath();
	g.arc(x, y, r, a, b);
	g.stroke();
}
function fxDraw() {
	for (let i = uf.length - 1; i >= 0; i--) {
		const q = uf[i],
			k = 1 - q.l / 22;
		g.globalAlpha = 1 - k;
		ring2(q.x, q.y, q.r * (1 + k * 0.8), 0, 6.29, q.col, 5 * (1 - k) + 1);
		for (let j = 0; j < 10; j++) {
			const an = j * 0.628 + q.x,
				d = q.r * (0.8 + k * 1.2);
			if (j % 2)
				heart(
					q.x + Math.cos(an) * d,
					q.y + Math.sin(an) * d,
					6 * (1 - k) + 1,
					"#ff5fa2",
				);
			else
				oval(
					q.x + Math.cos(an) * d,
					q.y + Math.sin(an) * d,
					3.5 * (1 - k),
					3.5 * (1 - k),
					"#fff",
				);
		}
		g.globalAlpha = 1;
		if (--q.l <= 0) uf.splice(i, 1);
	}
}
function drawBtn(k, n, x, y, r, on, alpha) {
	const age = t - (pressT[k] ?? -99),
		pop = age < 18 ? Math.sin((age / 18) * 9.4) * 0.18 * (1 - age / 18) : 0,
		z = r * ((on ? 0.9 : 1) + pop + Math.sin(t / 22 + x) * 0.025);
	g.globalAlpha = 1;
	if (on) {
		glow(x, y, r * 1.8, "#ff5fa2aa");
		for (let j = 0; j < 6; j++) {
			const an = t / 9 + j * 1.047;
			oval(
				x + Math.cos(an) * (r + 9),
				y + Math.sin(an) * (r + 9),
				3,
				3,
				j % 2 ? "#fff" : "#ff93b8",
			);
		}
	}
	g.globalAlpha = on || age < 18 ? 1 : alpha;
	art(
		"ui_btn_" + n + (on || age < 10 ? "_ditekan" : ""),
		x - z,
		y - z,
		z * 2,
		z * 2,
	);
	ring2(x, y, z + 4, t / 30 + x, t / 30 + x + 1.1, "#ffd0e4", 2);
	g.globalAlpha = 1;
}
function uibtn(img, s, x, y, w, h, fs) {
	const hv = mx > x && mx < x + w && my > y && my < y + h,
		z = hv ? 1.07 + Math.sin(t / 7) * 0.015 : 1;
	g.save();
	g.translate(x + w / 2, y + h / 2);
	g.scale(z, z);
	if (hv) glow(0, 0, w * 0.62, "#ff5fa277");
	art(img, -w / 2, -h / 2, w, h);
	const q = (t * 4 + y * 3) % (w * 3);
	if ((hv || img == "ui_pink") && q < w) {
		g.beginPath();
		g.rect(-w / 2 + 9, -h / 2 + 6, w - 18, h - 14);
		g.clip();
		g.fillStyle = "#ffffff55";
		g.beginPath();
		g.moveTo(-w / 2 + q, -h / 2);
		g.lineTo(-w / 2 + q + 22, -h / 2);
		g.lineTo(-w / 2 + q + 4, h / 2);
		g.lineTo(-w / 2 + q - 18, h / 2);
		g.fill();
	}
	g.restore();
	txt(s, x + w / 2, y + h / 2 + fs * 0.34, fs, "#fff");
}
function popup(fn) {
	const k = Math.min(1, (t - openT) / 14),
		z = 0.82 + 0.18 * k + Math.sin(k * 3.14) * 0.06;
	g.save();
	g.translate(480, 270);
	g.scale(z, z);
	g.translate(-480, -270);
	fn();
	g.restore();
}
function start() {
	splash = 0;
	tutGo(0);
	burst(480, 476, 60);
	if (touch)
		try {
			document.documentElement
				.requestFullscreen()
				.then(() => screen.orientation.lock("landscape"))
				.catch(() => {});
		} catch (_) {}
}
function splashScreen() {
	rect(0, 0, 960, 540, "#12061ef2");
	glow(480, 200, 270 + Math.sin(t / 25) * 25, "#c42a6877");
	for (let i = 0; i < 36; i++) {
		const q = (t * 0.003 + i / 36) % 1;
		g.globalAlpha = Math.sin(q * 3.14);
		heart(
			((i * 173) % 960) + Math.sin(t / 40 + i) * 20,
			560 - q * 600,
			3 + (i % 4),
			i % 3 ? "#ff5fa2" : "#d9a6ff",
		);
	}
	g.globalAlpha = 1;
	const m = A.logo;
	if (m.width) {
		const h = 320,
			w = (h * m.width) / m.height;
		art("logo", 480 - w / 2, 28 + Math.sin(t / 30) * 6, w, h);
	}
	txt("Elysia Slasher", 480, 412, 42, "#ffd9e7");
	uibtn("ui_pink", "Mulai", 380, 446, 200, 58, 24);
}
function controls() {
	for (const k in TOP) {
		const [x, y, r, n] = TOP[k];
		drawBtn(k, n, x, y, r, Math.hypot(mx - x, my - y) < r * 1.3, 0.85);
	}
	if (!touch || state) return;
	const held = new Set([...ptr.values()].map((o) => o.k));
	if (p.cd == 1) burst(BT.d[0], BT.d[1], BT.d[2], "#7de3ff");
	for (const k in BT) {
		const [x, y, r, n] = BT[k],
			on = held.has(k);
		drawBtn(
			k,
			n,
			x,
			y,
			r,
			on,
			Math.hypot(p.x + 15 - x, p.y + 35 - y) < r + 35 ? 0.28 : 0.66,
		);
		const cd = k == "d" ? p.cd / p.dcd : k == "x" ? p.sl / 18 : 0;
		if (cd > 0) {
			g.globalAlpha = 0.55;
			g.fillStyle = "#12061e";
			g.beginPath();
			g.moveTo(x, y);
			g.arc(x, y, r, -1.57, -1.57 + cd * 6.28);
			g.fill();
			g.globalAlpha = 1;
			ring2(x, y, r + 5, -1.57, -1.57 + (1 - cd) * 6.28, "#7de3ff", 4);
		}
		if (k == "c" && p.a == "charge" && p.f < 11) {
			const q = Math.min(1, p.f / 10);
			glow(x, y, r * (1.2 + q), "#ffd36b88");
			ring2(x, y, r + 8, -1.57, -1.57 + q * 6.28, "#ffe14d", 6);
		}
		const o = [...ptr.values()].find((v) => v.k == k);
		if (o && (k == "q" || k == "c") && aim) {
			g.strokeStyle = "#ff93b8";
			g.lineWidth = 3;
			g.setLineDash([8, 8]);
			g.lineDashOffset = -t;
			g.beginPath();
			g.moveTo(p.x + 15, p.y + 22);
			g.lineTo(aim.x, aim.y);
			g.stroke();
			g.setLineDash([]);
			ring2(
				aim.x,
				aim.y,
				16 + Math.sin(t / 5) * 3,
				t / 10,
				t / 10 + 4.5,
				"#ff93b8",
				3,
			);
		}
	}
	const o = [...ptr.values()].find((v) => v.k == "stick"),
		[x, y, r] = JOY;
	let dx = 0,
		dy = 0;
	if (o) {
		const d = Math.hypot(o.x - x, o.y - y),
			m = Math.min(1, 52 / (d || 1));
		dx = (o.x - x) * m;
		dy = (o.y - y) * m;
	}
	const dim = Math.hypot(p.x + 15 - x, p.y + 35 - y) < r + 35;
	g.globalAlpha = dim ? 0.25 : 0.55;
	art("ui_joystick_dasar", x - r, y - r, r * 2, r * 2);
	if (o) {
		glow(x + dx, y + dy, 70, "#ff5fa299");
		const an = Math.atan2(dy, dx);
		ring2(x, y, r + 4, an - 0.5, an + 0.5, "#ff93b8", 6);
	}
	g.globalAlpha = dim ? 0.4 : 0.9;
	art("ui_joystick_knob", x + dx - 36, y + dy - 36, 72, 72);
	g.globalAlpha = 1;
}
