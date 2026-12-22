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
	ShiftLeft: "d",
	ShiftRight: "d",
	KeyJ: "q",
	KeyK: "c",
	KeyL: "x",
};
addEventListener("keydown", (e) => {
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
for (const b of pad.children) {
	b.onpointerdown = (e) => {
		e.preventDefault();
		K[b.dataset.k] = 1;
		if (state == "dead") reset();
	};
	b.onpointerup =
		b.onpointercancel =
		b.onpointerleave =
			() => (K[b.dataset.k] = 0);
}
c.onpointerdown = (e) => {
	const r = c.getBoundingClientRect(),
		x = ((e.clientX - r.left) * 960) / r.width;
	if (state == "pick") pick(Math.max(0, Math.min(2, ((x - 90) / 265) | 0)));
	else if (state == "dead") reset();
};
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
	state = "";
	arrows = [];
	orbs = [];
	foes = [];
	wait = 0;
	p.x = 80;
	p.y = FL - 70;
	p.inv = 60;
	plats = [
		[R(150, 230), R(345, 375)],
		[R(420, 500), R(250, 285)],
		[R(690, 750), R(345, 375)],
	].map(([x, y]) => ({ x, y, w: 150, h: 16 }));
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
	const n = p.multi;
	for (let i = 0; i < n; i++) {
		const o = i - (n - 1) / 2,
			vy = o * 0.7;
		arrows.push({
			x: p.x + 15 + p.d * (30 - Math.abs(o) * 10),
			y: p.y + 22 + o * 18,
			vx: p.d * (big ? 18 : 13),
			vy,
			big,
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
	shake *= 0.86;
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
	if (dir && !p.a) p.d = dir;
	if (press("d") && !p.cd) {
		p.dash = 11;
		p.cd = p.dcd | 0;
		p.a = "";
		if (dir) p.d = dir;
		ring(p.x + 15, p.y + 40, "#ffb3d1", 40);
	}
	if (press("j") && p.jumps < 2) {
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
		orbs = orbs.filter(
			(o) => !hit(area, o) || (part(o.x, o.y, "#4de0c0", 10), 0),
		);
	}
	if (!p.a) {
		if (K.q) {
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
	for (const a of arrows) {
		a.x += a.vx;
		a.y += a.vy;
		a.life--;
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
				if (!a.big) a.life = 0;
			}
		if (a.x < -30 || a.x > 990) a.life = 0;
	}
	arrows = arrows.filter((a) => a.life > 0);
	for (const o of orbs) {
		o.x += o.vx;
		o.y += o.vy;
		if (hit(p, o)) {
			damage(12, o.x);
			if (p.inv) o.x = -99;
		}
	}
	orbs = orbs.filter((o) => o.x > -20 && o.x < 980 && o.y > -20 && o.y < FL);
	foes = foes.filter((e) => !e.dead);
	if (!foes.length && ++wait > 60) {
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
function draw() {
	g.save();
	g.translate(R(-shake, shake), R(-shake, shake));
	rect(-30, -30, 1020, 600, "#1c1030");
	for (let y = 0; y < FL; y += 48)
		for (let x = -96 + ((y / 48) % 2) * 48; x < 990; x += 96)
			rect(x + 2, y + 2, 92, 44, "#2a1a42");
	for (const x of [170, 480, 790]) {
		rect(x - 34, 120, 68, 160, "#120a22");
		oval(x, 120, 34, 34, "#120a22");
		glow(x, 150, 90, "#3b2a7a88");
		rect(x + 90, 200, 8, 26, "#6b4a35");
		glow(x + 94, 192, 70 + R(-6, 6), "#ff8a3d77");
		oval(x + 94, 192 + R(-2, 2), 6, 11 + R(-3, 3), "#ffd36b");
	}
	for (let i = 0; i < 35; i++)
		oval(
			(i * 137 + Math.sin(t / 50 + i) * 30) % 960,
			540 - ((t * (0.3 + (i % 4) * 0.2) + i * 71) % 540),
			1.5,
			1.5,
			"#ffb3d166",
		);
	rect(-30, FL, 1020, 100, "#3d2748");
	rect(-30, FL, 1020, 6, "#a06a9c");
	for (let x = 0; x < 960; x += 64) rect(x, FL + 6, 3, 70, "#2a1a35");
	for (const s of plats) {
		rect(s.x, s.y, s.w, s.h, "#5a3a68");
		rect(s.x, s.y, s.w, 4, "#d38cc0");
	}
	for (const e of foes) {
		const x = e.x + e.w / 2,
			b = e.y + e.h;
		if (e.born > 0) {
			g.strokeStyle = "#b98cff";
			g.lineWidth = 3;
			g.beginPath();
			g.ellipse(x, b, e.w * 0.7, 8, 0, 0, 6.29);
			g.stroke();
			glow(x, b, e.w, "#8a4dff55");
			continue;
		}
		const w = Math.sin(e.t / 7),
			white = e.hurt > 6;
		oval(x, FL + 3, e.w * 0.5, 5, "#0006");
		if (e.k == "bat") {
			const f = Math.sin(e.t / 3) * 16;
			g.fillStyle = white ? "#fff" : "#a3304f";
			for (const s of [-1, 1]) {
				g.beginPath();
				g.moveTo(x, e.y + 10);
				g.lineTo(x + s * 34, e.y - f);
				g.lineTo(x + s * 24, e.y + 18);
				g.fill();
			}
			oval(x, e.y + 13, 14, 13, white ? "#fff" : "#d9405f");
		} else if (e.k == "mage") {
			g.fillStyle = white ? "#fff" : "#1f8f86";
			g.beginPath();
			g.moveTo(x, e.y + w * 3);
			g.lineTo(x + 20, b);
			g.lineTo(x - 20, b);
			g.fill();
			glow(x, e.y + 18, 24, "#4de0c099");
		} else
			oval(
				x,
				b - e.h * 0.45,
				(e.w / 2) * (1 + w * 0.08),
				e.h * 0.55 * (1 - w * 0.08),
				white ? "#fff" : e.k == "boss" ? "#8b35c9" : "#7b5bd6",
			);
		for (const s of [-1, 1])
			oval(
				x + s * e.w * 0.16,
				e.y + e.h * 0.4,
				e.k == "boss" ? 8 : 3,
				e.k == "boss" ? 11 : 5,
				e.k == "slime" ? "#fff" : "#ffe14d",
			);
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
	oval(p.x + 15, FL + 3, 24, 6, "#0006");
	glow(p.x + 15, p.y + 35, 85, "#ff5fa233");
	if (state != "dead" && !(p.inv && t % 8 < 3))
		sprite(n, f, p.x + 15, p.y + p.h, p.d);
	if (p.sl > 6) {
		const k = (18 - p.sl) / 12,
			cx = p.x + 15,
			cy = p.y + 30,
			r = 95 * p.reach;
		g.save();
		g.translate(cx, cy);
		g.scale(p.d, 1);
		g.globalCompositeOperation = "lighter";
		for (const [wd, col] of [
			[22, "#ff3d8b88"],
			[9, "#ffc2dd"],
			[3, "#fff"],
		]) {
			g.strokeStyle = col;
			g.lineWidth = wd * (1 - k * 0.6);
			g.beginPath();
			g.arc(0, 0, r, -1.5 + k, -0.2 + k * 1.8);
			g.stroke();
		}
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
		glow(o.x + o.w / 2, o.y + o.h / 2, o.w * 1.8, "#4de0c0cc");
		oval(o.x + o.w / 2, o.y + o.h / 2, o.w / 3, o.h / 3, "#fff");
	}
	for (const q of fx) {
		const k = q.l / q.m;
		if (q.type == 4) continue;
		g.globalAlpha = k;
		if (q.type == 1) {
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
			const x = 90 + i * 265;
			rect(x, 180, 250, 170, "#e83e83");
			rect(x + 4, 184, 242, 162, "#2d1540");
			heart(x + 125, 222, 16, "#ff5fa2");
			txt(u[0], x + 125, 275, 23, "#fff");
			txt(u[1], x + 125, 308, 15, "#ffc2dd");
			txt(i + 1, x + 125, 338, 16, "#ffe14d");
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
