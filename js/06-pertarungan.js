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
