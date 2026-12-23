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
