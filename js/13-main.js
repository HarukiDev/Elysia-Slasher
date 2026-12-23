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
