export async function onRequestGet({ env }) {
  let count = 0;
  try {
    count = parseInt((await env.DOWNLOADS.get("count")) || "0", 10);
  } catch {
    count = 0;
  }
  return Response.json(
    { count },
    { headers: { "Cache-Control": "no-store" } },
  );
}
