// Reader reviews stored in the existing KV namespace (key "reviews").
const KEY = "reviews";
const MAX_REVIEWS = 200;

async function readReviews(env) {
  try {
    const raw = await env.DOWNLOADS.get(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function summarize(reviews) {
  const count = reviews.length;
  const average = count
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / count) * 10) / 10
    : 0;
  return { reviews: reviews.slice(0, 20), count, average };
}

export async function onRequestGet({ env }) {
  const reviews = await readReviews(env);
  return Response.json(summarize(reviews), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function onRequestPost({ env, request }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: bots fill the hidden field.
  if (body.website) return Response.json({ ok: true });

  const rating = Number(body.rating);
  const text = String(body.text || "").trim().replace(/\s+/g, " ");
  const name = String(body.name || "").trim().replace(/\s+/g, " ").slice(0, 40) || "Anonymous";
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Response.json({ error: "Pick a star rating." }, { status: 400 });
  }
  if (text.length < 3 || text.length > 500) {
    return Response.json({ error: "Review must be 3-500 characters." }, { status: 400 });
  }
  if (/https?:\/\/|www\./i.test(text) || /[<>]/.test(text + name)) {
    return Response.json({ error: "Links are not allowed in reviews." }, { status: 400 });
  }

  // One review per minute per visitor.
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  const ipHash = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const rlKey = `review-rl:${ipHash}`;
  if (await env.DOWNLOADS.get(rlKey)) {
    return Response.json({ error: "Please wait a minute before posting again." }, { status: 429 });
  }
  await env.DOWNLOADS.put(rlKey, "1", { expirationTtl: 60 });

  const reviews = await readReviews(env);
  reviews.unshift({ name, rating, text, date: new Date().toISOString().slice(0, 10) });
  await env.DOWNLOADS.put(KEY, JSON.stringify(reviews.slice(0, MAX_REVIEWS)));
  return Response.json({ ok: true, ...summarize(reviews) });
}
