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
