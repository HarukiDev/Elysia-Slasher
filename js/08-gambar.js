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
