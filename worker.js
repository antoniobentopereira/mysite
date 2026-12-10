// Cloudflare Worker for antoniobento.me (free plan).
//
// The site is static files in public/, served by Cloudflare. That file server
// ignores "Range" requests (it always sends the whole file), and Safari on
// iPhone refuses to play a video unless the server can send just a piece of it.
// So video requests (see run_worker_first in wrangler.jsonc) come through here
// first: the Worker fetches the file and sends back only the bytes asked for.
// Everything else is served by Cloudflare directly and never reaches this code.

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const range = request.headers.get("Range");
    if (request.method !== "GET" || response.status !== 200 || !range) {
      return withHeader(response, "Accept-Ranges", "bytes");
    }

    // The file's size is needed to answer. Cloudflare's file server says it;
    // if it ever does not (the local dev server does not), read the file to
    // measure it.
    let size = Number(response.headers.get("Content-Length"));
    let whole = null;
    if (!size) {
      whole = await response.arrayBuffer();
      size = whole.byteLength;
    }

    const bytes = parseRange(range, size);
    if (!bytes) {
      if (!whole) response.body.cancel();
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${size}`, "Accept-Ranges": "bytes" },
      });
    }

    const [start, end] = bytes;
    const length = end - start + 1;
    let body;
    if (whole) {
      body = new Uint8Array(whole, start, length);
    } else {
      const { readable, writable } = new FixedLengthStream(length);
      copyBytes(response.body, writable, start, end);
      body = readable;
    }

    const headers = new Headers(response.headers);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(length));
    return new Response(body, { status: 206, headers });
  },
};

// "bytes=100-199", "bytes=100-" or "bytes=-500" (the last 500 bytes).
// Returns [start, end] (end included), or null if it cannot be served.
function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === "" && match[2] === "")) return null;
  let start, end;
  if (match[1] === "") {
    start = Math.max(size - Number(match[2]), 0);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
  }
  return start <= end && start < size ? [start, end] : null;
}

// Streams bytes start..end (included) of source into writable, without
// holding the whole file in memory.
async function copyBytes(source, writable, start, end) {
  const reader = source.getReader();
  const writer = writable.getWriter();
  let position = 0;
  try {
    while (position <= end) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunkStart = position;
      position += value.byteLength;
      if (position <= start) continue;
      const from = Math.max(start - chunkStart, 0);
      const to = Math.min(end + 1 - chunkStart, value.byteLength);
      await writer.write(value.subarray(from, to));
    }
    await writer.close();
  } catch (error) {
    await writer.abort(error).catch(() => {});
  } finally {
    reader.cancel().catch(() => {});
  }
}

function withHeader(response, name, value) {
  const headers = new Headers(response.headers);
  headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
