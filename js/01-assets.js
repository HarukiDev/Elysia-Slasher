const SRC = {
		idle: "assets/sprites/idle.webp",
		run: "assets/sprites/run.webp",
		quick: "assets/sprites/quick.webp?v=2",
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
