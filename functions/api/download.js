// Counts each Download-button click in KV, then redirects to the .apk file.
const APK_PATH = "/download/Xenxz-Novel-Reader-v1.6.2.apk";

export async function onRequestGet({ env, request }) {
  try {
    const current = parseInt((await env.DOWNLOADS.get("count")) || "0", 10);
    await env.DOWNLOADS.put("count", String(current + 1));
  } catch {
    // Never block the download if counting fails.
  }
  const url = new URL(APK_PATH, request.url);
  return Response.redirect(url.toString(), 302);
}

// HEAD must not count as a download: same redirect, no KV increment.
// Without this handler Pages answers HEAD with 404, which breaks some
// phone browsers/download managers that probe the link first.
export async function onRequestHead({ request }) {
  const url = new URL(APK_PATH, request.url);
  return Response.redirect(url.toString(), 302);
}
