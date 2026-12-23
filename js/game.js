const SRC = {
		idle: "assets/sprites/idle.webp",
		run: "assets/sprites/run.webp",
		quick: "assets/sprites/quick.webp",
		charge: "assets/sprites/charge.webp",
	},
	g = c.getContext("2d"),
	img = {};
g.scale(2, 2);
g.imageSmoothingQuality = "high";
for (const k in SRC) {
	img[k] = new Image();
	img[k].src = SRC[k];
}
const ART = {
	wall: "assets/map/wall.webp",
	floor: "assets/map/floor.webp",
	plat: "assets/map/plat.webp",
	arch: "assets/map/arch.webp",
	pillar: "assets/map/pillar.webp",
	ban1: "assets/map/ban1.webp",
	ban2: "assets/map/ban2.webp",
	shelf: "assets/map/shelf.webp",
	barrel: "assets/map/barrel.webp",
	chest: "assets/map/chest.webp",
	rock: "assets/map/rock.webp",
	portal: "assets/map/portal.webp",
	spikes: "assets/map/spikes.webp",
	slime: "assets/map/slime.webp",
	bat: "assets/map/bat.webp",
	eye: "assets/map/eye.webp",
	mine: "assets/map/mine.webp",
	slash: "assets/map/slash.webp",
	circle: "assets/map/circle.webp",
	burst: "assets/map/burst.webp",
	smoke: "assets/map/smoke.webp",
	heart: "assets/map/heart.webp",
	torch_brazier_flame: "assets/map/torch_brazier_flame.webp",
	torch_brazier_holder: "assets/map/torch_brazier_holder.webp",
	torch_sconce_flame: "assets/map/torch_sconce_flame.webp",
	torch_sconce_holder: "assets/map/torch_sconce_holder.webp",
	torch_stick_flame: "assets/map/torch_stick_flame.webp",
	torch_stick_holder: "assets/map/torch_stick_holder.webp",
	torch_light: "assets/map/torch_light.webp",
	tile: "assets/map/tile.webp",
	tile2: "assets/map/tile2.webp",
	crate: "assets/map/crate.webp",
	chain: "assets/map/chain.webp",
	door: "assets/map/door.webp",
	gate: "assets/map/gate.webp",
	web: "assets/map/web.webp",
	ui_panel: "assets/map/ui_panel.webp",
	ui_pink: "assets/map/ui_pink.webp",
	ui_purple: "assets/map/ui_purple.webp",
	ui_btn_dash_ditekan: "assets/map/ui_btn_dash_ditekan.webp",
	ui_btn_dash: "assets/map/ui_btn_dash.webp",
	ui_btn_jeda: "assets/map/ui_btn_jeda.webp",
	ui_btn_jeda_ditekan: "assets/map/ui_btn_jeda_ditekan.webp",
	ui_btn_kuat: "assets/map/ui_btn_kuat.webp",
	ui_btn_kuat_ditekan: "assets/map/ui_btn_kuat_ditekan.webp",
	ui_btn_lompat: "assets/map/ui_btn_lompat.webp",
	ui_btn_lompat_ditekan: "assets/map/ui_btn_lompat_ditekan.webp",
	ui_btn_panah: "assets/map/ui_btn_panah.webp",
	ui_btn_panah_ditekan: "assets/map/ui_btn_panah_ditekan.webp",
	ui_btn_tebas: "assets/map/ui_btn_tebas.webp",
	ui_btn_tebas_ditekan: "assets/map/ui_btn_tebas_ditekan.webp",
	ui_btn_tutorial: "assets/map/ui_btn_tutorial.webp",
	ui_btn_tutorial_ditekan: "assets/map/ui_btn_tutorial_ditekan.webp",
	ui_joystick_dasar: "assets/map/ui_joystick_dasar.webp",
	ui_joystick_knob: "assets/map/ui_joystick_knob.webp",
	logo: "assets/map/logo.webp",
};
const A = {};
for (const k in ART) {
	A[k] = new Image();
	A[k].src = ART[k];
}
function art(k, x, y, w, h) {
	if (A[k].complete && A[k].width)
		g.drawImage(A[k], x, y, w, h || (w * A[k].height) / A[k].width);
}
let portal,
	spike,
	chest,
	frozen = 0;
const S = {
	idle: [263, 0.49, 0.973, 112],
	run: [256, 0.54, 0.93, 110.5],
	quick: [512, 0.48, 0.9, 289],
	charge: [512, 0.48, 0.9, 289],
};
const FL = 470,
	K = {},
	O = {};
const map = {
	ArrowLeft: "l",
	KeyA: "l",
	ArrowRight: "r",
	KeyD: "r",
	Space: "j",
	KeyW: "j",
	ArrowUp: "j",
	KeyS: "s",
	ArrowDown: "s",
	ShiftLeft: "d",
	ShiftRight: "d",
	KeyJ: "q",
	KeyK: "c",
	KeyL: "x",
};
addEventListener("keydown", (e) => {
	if (splash) {
		if (e.code == "Enter" || e.code == "Space") {
			e.preventDefault();
			start();
		}
		return;
	}
	if (tut >= 0) {
		if (["Enter", "Space", "ArrowRight", "KeyD"].includes(e.code) && !e.repeat)
			tutGo(tut + 1);
		else if (e.code == "ArrowLeft" || e.code == "KeyA") tutGo(tut - 1);
		else if (e.code == "Escape") tutGo(99);
		e.preventDefault();
		return;
	}
	if (e.code == "Escape" || e.code == "KeyP") {
		if (!e.repeat) pause(!paused);
		e.preventDefault();
		return;
	}
	if (e.code == "KeyH") return tutGo(0);
	if (paused) return;
	if (map[e.code]) {
		K[map[e.code]] = 1;
		e.preventDefault();
	}
	if (e.code == "KeyR") reset();
	if (/^Digit[123]$/.test(e.code)) pick(+e.code[5] - 1);
});
addEventListener("keyup", (e) => {
	if (map[e.code]) K[map[e.code]] = 0;
});
addEventListener("blur", () => {
	for (const k in K) K[k] = 0;
});
let aim = null,
	clk = 0,
	touch = matchMedia("(pointer:coarse)").matches ? 1 : 0;
const ptr = new Map();
// tombol layar: [x,y,radius,gambar]
const BT = {
		q: [868, 445, 58, "panah"],
		j: [742, 466, 46, "lompat"],
		x: [762, 357, 44, "tebas"],
		d: [872, 314, 42, "dash"],
		c: [636, 474, 40, "kuat"],
	},
	TOP = { pz: [308, 32, 22, "jeda"], h: [360, 32, 22, "tutorial"] },
	JOY = [112, 442, 76];
const pos = (e) => {
	const r = c.getBoundingClientRect(),
		k = Math.min(r.width / 960, r.height / 540);
	return {
		x: (e.clientX - r.left - (r.width - 960 * k) / 2) / k,
		y: (e.clientY - r.top - (r.height - 540 * k) / 2) / k,
	};
};
const near = (q, b, m = 1.15) => Math.hypot(q.x - b[0], q.y - b[1]) < b[2] * m;
function stick(o) {
	const dx = o.x - JOY[0],
		dy = o.y - JOY[1];
	K.l = dx < -22 ? 1 : 0;
	K.r = dx > 22 ? 1 : 0;
	K.s = dy > 38 ? 1 : 0;
}
// panah di layar sentuh: geser tombol untuk membidik, tanpa geser = musuh terdekat
function autoAim(o) {
	const x = p.x + 15,
		y = p.y + 22,
		dx = o.x - o.sx,
		dy = o.y - o.sy;
	if (Math.hypot(dx, dy) > 22) {
		aim = { x: x + dx * 6, y: y + dy * 6 };
		return;
	}
	let best = null,
		bd = 1e9;
	for (const f of foes) {
		const d = Math.hypot(f.x + f.w / 2 - x, f.y + f.h / 2 - y);
		if (!f.dead && f.born <= 0 && d < bd) {
			bd = d;
			best = f;
		}
	}
	aim = best ? { x: best.x + best.w / 2, y: best.y + best.h / 2 } : null;
}
c.onpointerdown = (e) => {
	e.preventDefault();
	touch = e.pointerType == "mouse" ? 0 : 1;
	const q = pos(e);
	mx = q.x;
	my = q.y;
	if (splash) return start();
	if (tut >= 0 || paused || state) burst(q.x, q.y, 26);
	if (tut >= 0) return tutClick(q);
	if (paused) return pauseClick(q);
	if (near(q, TOP.pz, 1.3)) {
		press("pz");
		return pause(1);
	}
	if (near(q, TOP.h, 1.3)) {
		press("h");
		return tutGo(0);
	}
	if (state == "pick")
		return pick(Math.max(0, Math.min(2, ((q.x - 90) / 265) | 0)));
	if (state == "dead") return reset();
	try {
		c.setPointerCapture(e.pointerId);
	} catch (_) {}
	const o = { k: "tap", x: q.x, y: q.y, sx: q.x, sy: q.y };
	if (touch) {
		if (q.x < 320 && q.y > 270) {
			o.k = "stick";
			ptr.set(e.pointerId, o);
			return stick(q);
		}
		for (const k in BT)
			if (near(q, BT[k])) {
				o.k = k;
				ptr.set(e.pointerId, o);
				K[k] = 1;
				press(k);
				if (k == "q" || k == "c") autoAim(o);
				if (k == "q") clk = 1;
				return;
			}
		aim = q;
		K.q = clk = 1;
	} else {
		aim = q;
		o.k = e.button == 2 ? "c" : "q";
		K[o.k] = 1;
		if (o.k == "q") clk = 1;
	}
	ptr.set(e.pointerId, o);
};
c.onpointermove = (e) => {
	const q = pos(e),
		o = ptr.get(e.pointerId);
	mx = q.x;
	my = q.y;
	if (e.pointerType == "mouse") aim = q;
	if (!o) return;
	o.x = q.x;
	o.y = q.y;
	if (o.k == "stick") stick(q);
	else if (o.k == "tap") aim = q;
};
c.onpointerup = c.onpointercancel = (e) => {
	if (e.pointerType == "touch") mx = my = -99;
	const o = ptr.get(e.pointerId);
	if (!o) return;
	ptr.delete(e.pointerId);
	if (o.k == "stick") K.l = K.r = K.s = 0;
	else K[o.k == "tap" ? "q" : o.k] = 0;
	if (touch && !document.fullscreenElement)
		try {
			document.documentElement
				.requestFullscreen()
				.then(() => screen.orientation.lock("landscape"))
				.catch(() => {});
		} catch (_) {}
};
c.oncontextmenu = (e) => e.preventDefault();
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
const R = (a, b) => a + Math.random() * (b - a),
	cl = (v, a, b) => Math.max(a, Math.min(b, v));
const hit = (a, b) =>
	a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
let p,
	foes,
	arrows,
	orbs,
	fx,
	texts,
	plats,
	room,
	state,
	t = 0,
	shake = 0,
	stop = 0,
	flash = 0,
	combo = 0,
	comboT = 0,
	kills = 0,
	choice = [],
	wait = 0;
const UP = [
	[
		"Panah Ganda",
		"Tembak +1 panah",
		() => (p.multi = Math.min(5, p.multi + 1)),
	],
	["Hati Tajam", "Damage +30%", () => (p.dmg *= 1.3)],
	[
		"Jantung Kuat",
		"HP maks +25, pulih penuh",
		() => {
			p.max += 25;
			p.hp = p.max;
		},
	],
	[
		"Langkah Angin",
		"Gerak +12%, dash lebih sering",
		() => {
			p.spd *= 1.12;
			p.dcd *= 0.8;
		},
	],
	["Vampir Manis", "Pulih 3 HP tiap bunuh", () => (p.leech += 3)],
	["Ledakan Mawar", "Musuh mati meledak", () => p.boom++],
	["Tebasan Lebar", "Jangkauan tebas +30%", () => (p.reach *= 1.3)],
	["Panah Pantul", "Panah memantul +1 kali", () => p.bounce++],
];
function reset() {
	p = {
		x: 150,
		y: FL - 70,
		w: 30,
		h: 70,
		vx: 0,
		vy: 0,
		d: 1,
		hp: 100,
		max: 100,
		dmg: 1,
		multi: 1,
		spd: 5.5,
		dcd: 45,
		leech: 0,
		boom: 0,
		reach: 1,
		bounce: 0,
		a: "",
		f: 0,
		inv: 60,
		dash: 0,
		cd: 0,
		sl: 0,
		jumps: 0,
	};
	fx = [];
	texts = [];
	room = 0;
	kills = 0;
	combo = 0;
	next();
}
function next() {
	room++;
	mp = MAPS[(room - 1) % 5];
	mir = Math.random() < 0.5;
	say(480, 150, mp.name, "#ffd9e7", 34);
	state = "";
	arrows = [];
	orbs = [];
	foes = [];
	wait = 0;
	p.x = 80;
	p.y = FL - 70;
	p.inv = 60;
	portal = 0;
	frozen = 0;
	spike = room > 2 ? { x: R(330, 560), y: FL - 22, w: 120, h: 22 } : 0;
	plats = [
		[
			[180, 360, 150],
			[440, 265, 150],
			[710, 360, 150],
		],
		[
			[120, 290, 150],
			[400, 370, 180],
			[690, 290, 150],
		],
		[
			[200, 370, 120],
			[350, 290, 120],
			[500, 215, 120],
			[660, 310, 140],
		],
		[
			[90, 345, 200],
			[670, 345, 200],
		],
		[
			[220, 250, 150],
			[405, 360, 150],
			[590, 250, 150],
		],
	][(room - 1) % 5].map(([x, y, w]) => ({
		x: mir ? 960 - x - w : x,
		y,
		w,
		h: 16,
	}));
	{
		const s = plats[(Math.random() * plats.length) | 0];
		chest = { x: s.x + s.w / 2 - 28, y: s.y - 52, w: 56, h: 52, open: 0 };
	}
	if (room % 5 == 0) spawn("boss", 760);
	else
		for (let i = 0; i < Math.min(3 + room, 11); i++) {
			const r = Math.random();
			spawn(
				room > 2 && r < 0.2 ? "mage" : room > 1 && r < 0.5 ? "bat" : "slime",
				R(400, 920),
				i * 18,
			);
		}
}
function spawn(k, x, delay = 0) {
	const z = {
			slime: [40, 32, 30],
			bat: [34, 26, 22],
			mage: [34, 52, 36],
			boss: [130, 100, 420],
		}[k],
		m = 1 + (room - 1) * 0.15,
		hp = z[2] * m;
	foes.push({
		k,
		x,
		y: k == "bat" ? R(120, 300) : FL - z[1],
		w: z[0],
		h: z[1],
		hp,
		max: hp,
		vx: 0,
		vy: 0,
		t: R(0, 90) | 0,
		born: 40 + delay,
		hurt: 0,
	});
}
function part(x, y, col, n, sp = 6, sz = 5, gr = 0.25, type = 0) {
	for (let i = 0; i < n && fx.length < 450; i++) {
		const a = R(0, 6.28),
			v = R(1, sp),
			l = R(18, 40);
		fx.push({
			x,
			y,
			vx: Math.cos(a) * v,
			vy: Math.sin(a) * v,
			l,
			m: l,
			col,
			sz: R(2, sz),
			gr,
			type,
		});
	}
}
function ring(x, y, col, r) {
	fx.push({ x, y, vx: 0, vy: 0, gr: 0, l: 20, m: 20, col, sz: r, type: 1 });
}
function say(x, y, s, col, sz = 18) {
	texts.push({ x, y, s, col, sz, l: 45 });
}
function hurtFoe(e, dm, kx) {
	if (e.born > 0 || e.dead) return;
	const crit = Math.random() < 0.15;
	dm = Math.round(dm * p.dmg * (crit ? 2 : 1));
	e.hp -= dm;
	e.hurt = 10;
	if (e.k != "boss") {
		e.vx = kx;
		e.vy = -4;
	}
	const x = e.x + e.w / 2,
		y = e.y + e.h / 2;
	say(x + R(-12, 12), e.y, dm, crit ? "#ffe14d" : "#fff", crit ? 30 : 19);
	part(x, y, "#fff", 8, 9, 4, 0, 2);
	ring(x, y, "#ffd0e4", 30);
	shake = Math.max(shake, crit ? 9 : 4);
	stop = crit ? 5 : 2;
	if (e.hp <= 0) die(e, x, y);
}
function die(e, x, y) {
	e.dead = 1;
	kills++;
	combo++;
	comboT = 150;
	const big = e.k == "boss",
		col = {
			slime: "#9b7bff",
			bat: "#ff5d73",
			mage: "#4de0c0",
			boss: "#c04dff",
		}[e.k];
	fx.push(
		{ x, y, vx: 0, vy: -0.6, gr: 0, l: 30, m: 30, type: 5, sz: big ? 260 : 90 },
		{
			x,
			y: e.y + e.h,
			vx: 0,
			vy: 0,
			gr: 0,
			l: 22,
			m: 22,
			type: 6,
			sz: big ? 150 : 60,
		},
	);
	part(x, y, col, big ? 120 : 28, big ? 14 : 8, big ? 14 : 9, 0.3);
	part(x, y, "#ff6fa8", big ? 40 : 8, 6, 9, -0.05, 3);
	ring(x, y, col, big ? 240 : 70);
	ring(x, y, "#fff", big ? 150 : 40);
	shake = big ? 28 : 9;
	stop = big ? 18 : 4;
	flash = big ? 14 : 3;
	p.hp = Math.min(p.max, p.hp + p.leech);
	if (p.boom) {
		ring(x, y, "#ff4d8d", 110);
		for (const o of foes)
			if (o != e && Math.hypot(o.x + o.w / 2 - x, o.y + o.h / 2 - y) < 110)
				hurtFoe(o, 12 * p.boom, o.x > x ? 6 : -6);
	}
}
function damage(n, from) {
	if (p.inv || p.dash) return;
	if (p.shield) {
		p.shield--;
		p.inv = 55;
		ring(p.x + 15, p.y + 35, "#7de3ff", 80);
		say(p.x + 15, p.y - 20, "Tangkis!", "#7de3ff", 22);
		return;
	}
	p.hp -= n;
	p.inv = 55;
	combo = 0;
	p.vx = p.x < from ? -8 : 8;
	p.vy = -6;
	p.a = "";
	shake = 14;
	stop = 6;
	say(p.x, p.y - 20, "-" + n, "#ff4d6a", 24);
	part(p.x + 15, p.y + 30, "#ff4d6a", 18);
	if (p.hp <= 0) {
		p.hp = 0;
		state = "dead";
		part(p.x + 15, p.y + 30, "#ff8fc0", 90, 11, 10, 0.1, 3);
	}
}
function shoot(big) {
	const n = p.multi,
		ox = p.x + 15,
		oy = p.y + 22,
		sp = big ? 18 : 13;
	if (aim) p.d = aim.x < ox ? -1 : 1;
	const g0 = aim
			? Math.atan2(Math.min(aim.y, FL - 10) - oy, aim.x - ox)
			: p.d > 0
				? 0
				: Math.PI,
		cs = Math.cos(g0),
		sn = Math.sin(g0);
	for (let i = 0; i < n; i++) {
		const o = i - (n - 1) / 2,
			q = g0 + o * 0.07;
		arrows.push({
			x: ox + cs * 30 - sn * o * 14,
			y: Math.min(FL - 8, oy + sn * 30 + cs * o * 14),
			vx: Math.cos(q) * sp,
			vy: Math.sin(q) * sp,
			big,
			b: p.bounce,
			life: 80,
			seen: new Set(),
		});
	}
	ring(p.x + 15 + p.d * 45, p.y + 22, "#ffb3d1", big ? 60 : 24);
	part(p.x + 15 + p.d * 45, p.y + 22, "#ff8fc0", big ? 30 : 7, big ? 9 : 4);
	if (big) {
		shake = 12;
		flash = 5;
		p.vx = -p.d * 7;
	}
}
function pick(i) {
	if (state != "pick") return;
	choice[i][2]();
	ring(p.x + 15, p.y + 30, "#ffe14d", 150);
	next();
}
function update() {
	t++;
	if (splash || tut >= 0 || paused) return;
	shake *= 0.86;
	if (touch)
		for (const o of ptr.values()) if (o.k == "q" || o.k == "c") autoAim(o);
	if (flash) flash--;
	if (stop) {
		stop--;
		return;
	}
	for (const q of fx) {
		q.x += q.vx;
		q.y += q.vy;
		q.vy += q.gr;
		q.vx *= 0.93;
		q.l--;
	}
	fx = fx.filter((q) => q.l > 0);
	for (const q of texts) {
		q.y -= 1.1;
		q.l--;
	}
	texts = texts.filter((q) => q.l > 0);
	if (state) return;
	const press = (k) => K[k] && !O[k],
		dir = (K.r ? 1 : 0) - (K.l ? 1 : 0);
	if (p.inv) p.inv--;
	if (p.cd) p.cd--;
	if (p.sl) p.sl--;
	if (comboT && !--comboT) combo = 0;
	if (frozen) frozen--;
	if (dir && !p.a) p.d = dir;
	if (p.a && aim) p.d = aim.x < p.x + 15 ? -1 : 1;
	if (press("d") && !p.cd) {
		p.dash = 11;
		p.cd = p.dcd | 0;
		p.a = "";
		if (dir) p.d = dir;
		ring(p.x + 15, p.y + 40, "#ffb3d1", 40);
	}
	if (press("j") && K.s && p.jumps == 0 && p.y + p.h < FL - 1) {
		p.y += 3;
		p.vy = 2;
		p.jumps = 1;
	} else if (press("j") && p.jumps < 2) {
		p.vy = p.jumps ? -12 : -14.5;
		p.jumps++;
		part(p.x + 15, p.y + p.h, "#ffd9e7", 12, 4, 5, 0);
		if (p.a != "charge") p.a = "";
	}
	if (press("x") && !p.sl) {
		p.sl = 18;
		p.a = "";
		p.vx += p.d * 5;
		const r = 110 * p.reach,
			area = {
				x: p.d > 0 ? p.x : p.x + p.w - r,
				y: p.y - 30,
				w: r,
				h: p.h + 55,
			};
		for (const e of foes) if (hit(area, e)) hurtFoe(e, 18, p.d * 9);
		if (!chest.open && hit(area, chest)) openChest();
		orbs = orbs.filter(
			(o) => !hit(area, o) || (part(o.x, o.y, "#4de0c0", 10), 0),
		);
	}
	if (!p.a) {
		if (K.q || clk) {
			clk = 0;
			p.a = "quick";
			p.f = 0;
		} else if (press("c")) {
			p.a = "charge";
			p.f = 0;
		}
	}
	if (p.a == "quick") {
		const o = p.f;
		p.f += 0.45;
		if (o < 3 && p.f >= 3) shoot(0);
		if (p.f >= 7) p.a = "";
	} else if (p.a == "charge") {
		if (p.f < 11) {
			if (!K.c) p.a = "";
			else {
				p.f += 0.25;
				const a = R(0, 6.28);
				fx.push({
					x: p.x + 15 + p.d * 40 + Math.cos(a) * 50,
					y: p.y + 22 + Math.sin(a) * 50,
					vx: -Math.cos(a) * 4,
					vy: -Math.sin(a) * 4,
					gr: 0,
					l: 12,
					m: 12,
					col: "#ff8fc0",
					sz: 4,
					type: 0,
				});
				if (p.f >= 10) {
					p.f = 11;
					shoot(1);
				}
			}
		} else {
			p.f += 0.3;
			if (p.f >= 15) p.a = "";
		}
	}
	if (p.dash) {
		p.dash--;
		p.vx = p.d * 15;
		p.vy = 0;
		fx.push({
			x: p.x + 15,
			y: p.y + p.h,
			vx: 0,
			vy: 0,
			gr: 0,
			l: 14,
			m: 14,
			type: 4,
			d: p.d,
		});
	} else {
		p.vx += ((p.a ? 0 : dir * p.spd) - p.vx) * 0.3;
		p.vy = Math.min(p.vy + 0.7, 14);
	}
	const oy = p.y + p.h;
	p.x = cl(p.x + p.vx, 10, 920);
	p.y += p.vy;
	let floor = FL;
	for (const s of plats)
		if (p.x + p.w > s.x && p.x < s.x + s.w && oy <= s.y + 1)
			floor = Math.min(floor, s.y);
	if (p.y + p.h >= floor && p.vy >= 0) {
		if (p.vy > 6) part(p.x + 15, floor, "#bfa0b8", 12, 4, 5, 0);
		p.y = floor - p.h;
		p.vy = 0;
		p.jumps = 0;
	}
	if (dir && p.jumps == 0 && t % 7 == 0)
		part(p.x + 15 - p.d * 14, p.y + p.h, "#8d6f8f", 2, 2, 4, -0.05);
	for (const e of foes) {
		if (e.born > 0) {
			if (--e.born == 0) {
				ring(e.x + e.w / 2, e.y + e.h / 2, "#b98cff", 50);
				part(e.x + e.w / 2, e.y + e.h / 2, "#b98cff", 14);
			}
			continue;
		}
		if (frozen) {
			if (e.hurt) e.hurt--;
			continue;
		}
		e.t++;
		if (e.hurt) e.hurt--;
		const dx = p.x + 15 - e.x - e.w / 2,
			dy = p.y + 35 - e.y - e.h / 2,
			s = Math.sign(dx);
		if (e.k == "bat") {
			e.vx += (cl(dx * 0.02, -2.6, 2.6) - e.vx) * 0.06;
			e.vy += (cl(dy * 0.02, -2, 2) + Math.sin(e.t / 9) - e.vy) * 0.08;
		} else {
			e.vy += 0.6;
			const on = e.y + e.h >= FL;
			if (e.k == "slime") {
				if (on) {
					e.vx *= 0.7;
					if (e.t % 70 == 0) {
						e.vy = R(-12, -8);
						e.vx = s * R(2, 4.5);
					}
				}
			} else if (e.k == "mage") {
				e.vx *= 0.9;
				if (e.t % 110 == 0) {
					const a = Math.atan2(dy, dx);
					orbs.push({
						x: e.x + 17,
						y: e.y + 10,
						w: 14,
						h: 14,
						vx: Math.cos(a) * 4,
						vy: Math.sin(a) * 4,
					});
				}
			} else {
				if (on) {
					e.vx *= 0.8;
					if (e.t % 90 == 0) {
						e.vy = -14;
						e.vx = cl(dx / 45, -8, 8);
					}
					if (e.air) {
						shake = 20;
						e.air = 0;
						for (const v of [-6, 6])
							orbs.push({
								x: e.x + e.w / 2,
								y: FL - 18,
								w: 18,
								h: 18,
								vx: v,
								vy: 0,
							});
						part(e.x + e.w / 2, FL, "#c04dff", 30, 9);
					}
				} else e.air = 1;
			}
		}
		e.x = cl(e.x + e.vx, 0, 960 - e.w);
		e.y += e.vy;
		if (e.k != "bat" && e.y + e.h > FL) {
			e.y = FL - e.h;
			e.vy = 0;
		}
		if (hit(p, e)) damage(e.k == "boss" ? 22 : 10, e.x + e.w / 2);
	}
	if (spike && hit(p, spike)) damage(8, spike.x + 60);
	for (const a of arrows) {
		a.x += a.vx;
		a.y += a.vy;
		a.life--;
		let nx = (a.x < 4 && a.vx < 0) || (a.x > 956 && a.vx > 0),
			ny = (a.y < 4 && a.vy < 0 && !a.rain) || (a.y > FL - 4 && a.vy > 0);
		if (!a.rain)
			for (const z of plats)
				for (const h of [0, 0.5]) {
					const x = a.x - a.vx * h,
						y = a.y - a.vy * h;
					if (
						!nx &&
						!ny &&
						x > z.x &&
						x < z.x + z.w &&
						y > z.y &&
						y < z.y + z.h
					) {
						const px = a.x - a.vx;
						if (px <= z.x || px >= z.x + z.w) nx = true;
						else ny = true;
					}
				}
		if (nx || ny) {
			if (a.b > 0) {
				a.b--;
				a.x -= a.vx;
				a.y -= a.vy;
				if (nx) a.vx = -a.vx;
				if (ny) a.vy = -a.vy;
				a.seen.clear();
				a.life = Math.max(a.life, 50);
				ring(a.x, a.y, "#7de3ff", 34);
				part(a.x, a.y, "#7de3ff", 8, 7, 4, 0, 2);
			} else {
				a.life = 0;
				part(a.x, a.y, "#ffb3d1", 6, 4, 4);
			}
		}
		if (t % p.multi == 0)
			fx.push({
				x: a.x - a.vx / 2,
				y: a.y + R(-4, 4),
				vx: R(-1, 1),
				vy: R(-1, 1),
				gr: 0,
				l: 14,
				m: 14,
				col: a.big ? "#ff5fa2" : "#ffb3d1",
				sz: a.big ? 11 : 4,
				type: a.big && t % 3 == 0 ? 3 : 0,
			});
		const box = {
			x: a.x - 20,
			y: a.y - (a.big ? 25 : 6),
			w: 40,
			h: a.big ? 60 : 36,
		};
		for (const e of foes)
			if (
				a.life > 0 &&
				!e.dead &&
				e.born <= 0 &&
				!a.seen.has(e) &&
				hit(box, e)
			) {
				a.seen.add(e);
				hurtFoe(e, a.big ? 48 : 12, Math.sign(a.vx) * (a.big ? 12 : 5));
				if (!a.big) {
					if (a.b > 0) {
						a.b--;
						a.life = 50;
						let best,
							bd = 1e9;
						for (const o of foes) {
							const d = Math.hypot(o.x + o.w / 2 - a.x, o.y + o.h / 2 - a.y);
							if (o != e && !o.dead && o.born <= 0 && d < bd) {
								best = o;
								bd = d;
							}
						}
						const q = best
							? Math.atan2(best.y + best.h / 2 - a.y, best.x + best.w / 2 - a.x)
							: Math.atan2(a.vy, -a.vx);
						a.vx = Math.cos(q) * 13;
						a.vy = Math.sin(q) * 13;
						ring(a.x, a.y, "#7de3ff", 34);
					} else a.life = 0;
				}
			}
		if (a.x < -30 || a.x > 990) a.life = 0;
	}
	arrows = arrows.filter((a) => a.life > 0);
	for (const o of orbs) {
		if (frozen) continue;
		o.x += o.vx;
		o.y += o.vy;
		if (hit(p, o)) {
			damage(12, o.x);
			if (p.inv) o.x = -99;
		}
	}
	orbs = orbs.filter((o) => o.x > -20 && o.x < 980 && o.y > -20 && o.y < FL);
	foes = foes.filter((e) => !e.dead);
	if (!foes.length && ++wait > 40 && !portal) {
		portal = { x: 830, y: FL - 130, w: 100, h: 130, t0: t };
		shake = 10;
		ring(880, FL - 65, "#c04dff", 120);
		flash = 4;
	}
	if (portal && hit(p, portal)) {
		portal = 0;
		state = "pick";
		choice = [...UP].sort(() => Math.random() - 0.5).slice(0, 3);
		p.hp = Math.min(p.max, p.hp + 10);
	}
	Object.assign(O, K);
}
const rect = (x, y, w, h, col) => {
	g.fillStyle = col;
	g.fillRect(x, y, w, h);
};
const oval = (x, y, a, b, col) => {
	g.fillStyle = col;
	g.beginPath();
	g.ellipse(x, y, a, b, 0, 0, 6.29);
	g.fill();
};
function glow(x, y, r, col) {
	const q = g.createRadialGradient(x, y, 0, x, y, r);
	q.addColorStop(0, col);
	q.addColorStop(1, "transparent");
	g.globalCompositeOperation = "lighter";
	oval(x, y, r, r, q);
	g.globalCompositeOperation = "source-over";
}
function txt(s, x, y, sz, col) {
	g.font = "800 " + sz + "px system-ui";
	g.textAlign = "center";
	g.lineWidth = 4;
	g.strokeStyle = "#1a0613";
	g.strokeText(s, x, y);
	g.fillStyle = col;
	g.fillText(s, x, y);
}
function sprite(n, f, x, y, d) {
	const [z, ax, ay, s] = S[n];
	if (!img[n].complete) return;
	g.save();
	g.translate(x, y + 3);
	g.scale(d, 1);
	g.drawImage(
		img[n],
		(f % 5) * z,
		((f / 5) | 0) * z,
		z,
		z,
		-s * ax,
		-s * ay,
		s,
		s,
	);
	g.restore();
}
function banner(k, x, y, w) {
	const m = A[k];
	if (!m.complete || !m.width) return;
	const h = (w * m.height) / m.width,
		n = 24;
	for (let i = 0; i < n; i++) {
		const off = Math.sin(t / 16 - i * 0.3 + x) * i * 0.3;
		g.drawImage(
			m,
			0,
			(i * m.height) / n,
			m.width,
			m.height / n,
			x + off,
			y + (i * h) / n,
			w * (1 + Math.sin(t / 16 - i * 0.3) * 0.02),
			h / n + 0.7,
		);
	}
}
// obor = 3 objek terpisah: dudukan (holder), api (flame), cahaya (light)
const TORCH = { brazier: 58, sconce: 40, stick: 25 };
function torch(type, x, y) {
	const H = A["torch_" + type + "_holder"],
		F = A["torch_" + type + "_flame"];
	if (!H.width || !F.width) return;
	const w = TORCH[type],
		hh = (w * H.height) / H.width,
		fh = (w * F.height) / F.width,
		base = y - hh + 3,
		fx0 = type == "sconce" ? x + w * 0.18 : x;
	const n =
			Math.sin(t / 4.3 + x) * 0.5 +
			Math.sin(t / 2.1 + x * 2) * 0.3 +
			Math.sin(t / 11 + x) * 0.2,
		r = 105 + n * 14;
	g.globalCompositeOperation = "lighter";
	g.globalAlpha = 0.75 + n * 0.18;
	art("torch_light", fx0 - r, base - fh * 0.4 - r, r * 2, r * 2);
	g.globalAlpha = 1;
	g.globalCompositeOperation = "source-over";
	art("torch_" + type + "_holder", x - w / 2, y - hh, w, hh);
	const sx = 1 + Math.sin(t / 5 + x) * 0.06,
		sy = 1.08 + n * 0.13;
	g.save();
	g.translate(x, base);
	g.drawImage(F, (-w * sx) / 2, -fh * sy, w * sx, fh * sy);
	g.globalCompositeOperation = "lighter";
	g.globalAlpha = 0.3 + n * 0.2;
	g.drawImage(
		F,
		-w * 0.36,
		-fh * (0.8 - n * 0.12),
		w * 0.72,
		fh * (0.8 - n * 0.12),
	);
	g.restore();
	for (let i = 0; i < 10; i++) {
		const k = (t * 0.012 + i * 0.137 + x * 0.01) % 1;
		g.globalAlpha = 1 - k;
		oval(
			fx0 + Math.sin(i * 7 + t / 17) * (4 + k * 16),
			base - fh * 0.5 - k * 75,
			2.4 * (1 - k) + 0.4,
			2.4 * (1 - k) + 0.4,
			i % 3 ? "#ffd36b" : "#ff6a2a",
		);
	}
	g.globalAlpha = 1;
}
// tiap tema: dinding, warna, lantai, platform, dekorasi [aset,x,lebar,y bawah], obor [jenis,x,y bawah]
const MAPS = [
	{
		name: "Aula Mawar",
		wall: "wall",
		tint: "#0b041677",
		floor: "floor",
		plat: "plat",
		deco: [
			["arch", 135, 110, 310],
			["arch", 425, 110, 310],
			["arch", 715, 110, 310],
			["ban1", 290, 68, 230],
			["ban2", 600, 68, 230],
			["pillar", -20, 100, 470],
			["pillar", 880, 100, 470],
		],
		torch: [
			["brazier", 320, 474],
			["brazier", 640, 474],
		],
	},
	{
		name: "Perpustakaan Tua",
		wall: "tile2",
		tint: "#3a1a0888",
		floor: "plat",
		plat: "floor",
		deco: [
			["shelf", 60, 130, 473],
			["shelf", 190, 130, 473],
			["shelf", 620, 130, 473],
			["door", 420, 120, 473],
			["chain", 370, 14, 130],
			["chain", 575, 14, 130],
		],
		torch: [
			["sconce", 360, 300],
			["sconce", 590, 300],
			["stick", 890, 310],
		],
	},
	{
		name: "Gua Kristal",
		wall: "tile",
		tint: "#04163099",
		floor: "floor",
		plat: "floor",
		deco: [
			["rock", 0, 170, 476],
			["rock", 420, 110, 473],
			["rock", 800, 180, 478],
			["web", 0, 150, 135],
			["chain", 250, 18, 200],
			["chain", 700, 18, 240],
		],
		torch: [
			["stick", 190, 330],
			["stick", 480, 210],
			["stick", 770, 330],
		],
	},
	{
		name: "Gerbang Kerajaan",
		wall: "wall",
		tint: "#3d062877",
		floor: "plat",
		plat: "plat",
		deco: [
			["gate", 360, 240, 473],
			["ban2", 90, 90, 260],
			["ban2", 220, 90, 260],
			["ban1", 660, 80, 250],
			["ban1", 790, 80, 250],
		],
		torch: [
			["brazier", 150, 474],
			["brazier", 330, 474],
			["brazier", 630, 474],
			["brazier", 800, 474],
		],
	},
	{
		name: "Gudang Bawah Tanah",
		wall: "tile",
		tint: "#06251f99",
		floor: "floor",
		plat: "plat",
		deco: [
			["crate", 60, 75, 473],
			["crate", 130, 60, 473],
			["crate", 80, 60, 390],
			["barrel", 210, 55, 473],
			["barrel", 640, 55, 473],
			["barrel", 690, 55, 473],
			["crate", 760, 80, 473],
			["arch", 300, 100, 300],
			["arch", 560, 100, 300],
		],
		torch: [
			["sconce", 230, 260],
			["sconce", 480, 330],
			["sconce", 720, 260],
		],
	},
];
let mp,
	mir = 0;
function backdrop() {
	const W = { wall: [97, 123], tile: [87, 90], tile2: [110, 116] }[mp.wall];
	for (let y = -20; y < FL; y += W[1] - 1)
		for (let x = -30; x < 990; x += W[0] - 1) art(mp.wall, x, y, W[0], W[1]);
	rect(-30, -30, 1020, 600, mp.tint);
	for (const [k, x, w, b] of mp.deco) {
		const m = A[k];
		if (!m.width) continue;
		const h = (w * m.height) / m.width,
			X = mir ? 960 - x - w : x;
		if (k[0] == "b" && k[1] == "a" && k[2] == "n") banner(k, X, b - h, w);
		else art(k, X, b - h, w, h);
		if (k == "arch")
			glow(X + w / 2, b - h / 2, 75 + Math.sin(t / 25 + x) * 16, "#5a2fb055");
	}
	for (let i = 0; i < 35; i++)
		oval(
			(i * 137 + Math.sin(t / 50 + i) * 30) % 960,
			540 - ((t * (0.3 + (i % 4) * 0.2) + i * 71) % 540),
			1.5,
			1.5,
			"#e3b3ff66",
		);
	rect(-30, FL, 1020, 100, "#241038");
	for (let x = -30; x < 990; x += 316) art(mp.floor, x, FL - 6, 318, 76);
	for (const [k, x, y] of mp.torch) torch(k, mir ? 960 - x : x, y);
}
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
function heart(x, y, r, col) {
	g.fillStyle = col;
	g.beginPath();
	g.moveTo(x, y + r);
	g.bezierCurveTo(
		x - r * 2,
		y - r * 0.3,
		x - r * 0.7,
		y - r * 1.6,
		x,
		y - r * 0.5,
	);
	g.bezierCurveTo(x + r * 0.7, y - r * 1.6, x + r * 2, y - r * 0.3, x, y + r);
	g.fill();
}
let last = 0,
	acc = 0;
function loop(now) {
	acc += Math.min(100, now - last);
	last = now;
	while (acc > 16.6) {
		update();
		acc -= 16.6;
	}
	draw();
	requestAnimationFrame(loop);
}
reset();
requestAnimationFrame(loop);
