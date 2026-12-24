// Serves APKs larger than the 25 MiB Pages asset limit by streaming
// two stored parts back as one exact file. Other paths fall through
// to the static assets.
const SPLIT = {
  "Xenxz-Novel-Reader-v1.6.0.apk": {
    parts: ["/download/parts/v1.6.0.part1", "/download/parts/v1.6.0.part2"],
    size: 45978504,
  },
  "Xenxz-Novel-Reader-v1.5.8.apk": {
    parts: ["/download/parts/v1.5.8.part1", "/download/parts/v1.5.8.part2"],
    size: 45978084,
  },
  "Xenxz-Novel-Reader-v1.5.7.apk": {
    parts: ["/download/parts/v1.5.7.part1", "/download/parts/v1.5.7.part2"],
    size: 45966832,
  },
  "Xenxz-Novel-Reader-v1.4.5.apk": {
    parts: ["/download/parts/v1.4.5.part1", "/download/parts/v1.4.5.part2"],
    size: 31124364,
  },
  "Xenxz-Novel-Reader-v1.4.0.apk": {
    parts: ["/download/parts/v1.4.0.part1", "/download/parts/v1.4.0.part2"],
    size: 31058828,
  },
  "Xenxz-Novel-Reader-v1.3.9.apk": {
    parts: ["/download/parts/v1.3.9.part1", "/download/parts/v1.3.9.part2"],
    size: 31042444,
  },
  "Xenxz-Novel-Reader-v1.3.4.apk": {
    parts: ["/download/parts/v1.3.4.part1", "/download/parts/v1.3.4.part2"],
    size: 26467024,
  },
};

export async function onRequest(context) {
  const name = (context.params.path || []).join("/");
  const entry = SPLIT[name];
  if (!entry) return context.next();
  const responses = [];
  for (const part of entry.parts) {
    const res = await context.env.ASSETS.fetch(new URL(part, context.request.url));
    if (!res.ok) return new Response("Download unavailable", { status: 502 });
    responses.push(res);
  }
  const stream = new ReadableStream({
    async start(controller) {
      for (const res of responses) {
        const reader = res.body.getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          controller.enqueue(value);
        }
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Content-Length": String(entry.size),
    },
  });
}
