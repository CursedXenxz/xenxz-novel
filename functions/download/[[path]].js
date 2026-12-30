// Serves APKs larger than the 25 MiB Pages asset limit by streaming
// two stored parts back as one exact file. Other paths fall through
// to the static assets.
//
// Download-manager friendly: real Content-Length (via FixedLengthStream —
// Cloudflare drops a manually set Content-Length on a plain streamed
// body, which left phone browsers with no size/progress), HEAD support,
// and single-range requests (206) so interrupted downloads can resume.
const SPLIT = {
  "Xenxz-Novel-Reader-v1.6.3.apk": {
    parts: ["/download/parts/v1.6.3.part1", "/download/parts/v1.6.3.part2"],
    size: 45993672,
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

// Parse a single Range header against the file size.
// Returns { start, end } inclusive, "unsatisfiable", or null to ignore
// the header (absent, malformed, or multi-range) and serve the full file.
function parseRange(header, size) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === "" && match[2] === "")) return null;
  let start;
  let end;
  if (match[1] === "") {
    // Suffix range: last N bytes.
    const suffix = parseInt(match[2], 10);
    if (suffix === 0) return "unsatisfiable";
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = parseInt(match[1], 10);
    end = match[2] === "" ? size - 1 : Math.min(parseInt(match[2], 10), size - 1);
    if (start >= size || start > end) return "unsatisfiable";
  }
  return { start, end };
}

// Stream bytes [start, end] inclusive out of the concatenated part bodies.
function sliceStream(responses, start, end) {
  return new ReadableStream({
    async start(controller) {
      try {
        let offset = 0; // offset of the next chunk in the joined file
        for (const res of responses) {
          const reader = res.body.getReader();
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunkStart = offset;
            const chunkEnd = offset + value.byteLength - 1;
            offset += value.byteLength;
            if (chunkEnd < start) continue;
            if (chunkStart > end) break;
            const from = Math.max(0, start - chunkStart);
            const to = Math.min(value.byteLength, end - chunkStart + 1);
            controller.enqueue(value.subarray(from, to));
            if (chunkEnd >= end) break;
          }
          if (offset > end) break;
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}

export async function onRequest(context) {
  const name = (context.params.path || []).join("/");
  const entry = SPLIT[name];
  if (!entry) return context.next();

  const method = context.request.method;
  if (method !== "GET" && method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { Allow: "GET, HEAD" },
    });
  }

  const range = parseRange(context.request.headers.get("Range"), entry.size);
  if (range === "unsatisfiable") {
    return new Response("Range Not Satisfiable", {
      status: 416,
      headers: {
        "Content-Range": `bytes */${entry.size}`,
        "Accept-Ranges": "bytes",
      },
    });
  }
  const start = range ? range.start : 0;
  const end = range ? range.end : entry.size - 1;
  const length = end - start + 1;

  const headers = {
    "Content-Type": "application/vnd.android.package-archive",
    "Content-Disposition": `attachment; filename="${name}"`,
    "Content-Length": String(length),
    "Accept-Ranges": "bytes",
  };
  if (range) headers["Content-Range"] = `bytes ${start}-${end}/${entry.size}`;
  const status = range ? 206 : 200;

  if (method === "HEAD") return new Response(null, { status, headers });

  const responses = [];
  for (const part of entry.parts) {
    const res = await context.env.ASSETS.fetch(new URL(part, context.request.url));
    if (!res.ok) return new Response("Download unavailable", { status: 502 });
    responses.push(res);
  }

  let body = sliceStream(responses, start, end);
  // FixedLengthStream is how Cloudflare emits a real Content-Length for a
  // streamed body; without it the header above is dropped and the response
  // goes out chunked with no size. Guarded so local Node tests still run.
  if (typeof FixedLengthStream !== "undefined") {
    body = body.pipeThrough(new FixedLengthStream(length));
  }
  return new Response(body, { status, headers });
}
