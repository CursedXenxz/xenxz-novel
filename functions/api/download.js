// Counts each Download-button click in KV, then redirects to the .apk file.
export async function onRequestGet({ env, request }) {
  try {
    const current = parseInt((await env.DOWNLOADS.get("count")) || "0", 10);
    await env.DOWNLOADS.put("count", String(current + 1));
  } catch {
    // Never block the download if counting fails.
  }
  const url = new URL("/download/Xenxz-Novel-Reader-v1.0.10.apk", request.url);
  return Response.redirect(url.toString(), 302);
}
