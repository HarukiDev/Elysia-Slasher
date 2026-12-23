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
