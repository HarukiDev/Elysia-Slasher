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
