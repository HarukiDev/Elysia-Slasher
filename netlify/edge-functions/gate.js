const hash = async (s) =>
	[...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
		.map((b) => b.toString(16).padStart(2, "0"))
		.join("");

const page = (msg, status) =>
	new Response(
		`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Elysia Slasher</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#12061e;color:#ffd9e7;font-family:system-ui;text-align:center">
<form method="post"><h2>Masukkan kode akses</h2>
<input type="password" name="kode" required autofocus style="padding:12px;border-radius:10px;border:0">
<button style="padding:12px 18px;border-radius:10px;border:0;background:#ff3d7f;color:#fff">Masuk</button>
<p>${msg}</p></form>`,
		{ status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
	);

export default async (request, context) => {
	const kode = Netlify.env.get("KODE_AKSES");
	if (!kode) return page("KODE_AKSES belum diatur.", 503);
	const token = await hash("elysia:" + kode);
	const cookies = (request.headers.get("cookie") || "").split("; ");
	if (cookies.includes("akses=" + token)) return context.next();
	if (request.method !== "POST") return page("", 401);
	const form = await request.formData();
	if (form.get("kode") !== kode) return page("Kode salah.", 401);
	return new Response(null, {
		status: 303,
		headers: {
			location: new URL(request.url).pathname,
			"set-cookie": `akses=${token}; Path=/; Max-Age=604800; HttpOnly; Secure; SameSite=Lax`,
		},
	});
};

export const config = { path: "/*" };
