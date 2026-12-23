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
