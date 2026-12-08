/**
 * Post-build fix for static exports built on Windows.
 *
 * Next.js writes the client router's segment-prefetch files as
 * `out/<route>/__next.<route>.__PAGE__.txt`, turning "/" into "." in the name.
 * On Windows the segment path uses "\" instead, so the file lands in a subfolder
 * (`__next.<route>/__PAGE__.txt`). The browser then gets a 404 on every prefetch.
 * This moves each nested file to the flat name the client requests.
 * It is a no-op on macOS/Linux builds.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");

async function walk(dir) {
  let moved = 0;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      moved += await flatten(full, dir, entry.name);
    } else if (entry.name !== "_next") {
      moved += await walk(full);
    }
  }
  return moved;
}

/** Move every file under `segDir` to `<parent>/<prefix>.<rel path with "." for "/">`. */
async function flatten(segDir, parent, prefix) {
  let moved = 0;
  const stack = [""];
  while (stack.length) {
    const rel = stack.pop();
    for (const entry of await fs.readdir(path.join(segDir, rel), { withFileTypes: true })) {
      const childRel = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        stack.push(childRel);
      } else {
        const target = path.join(parent, `${prefix}.${childRel.replaceAll("/", ".")}`);
        await fs.rename(path.join(segDir, childRel), target);
        moved++;
      }
    }
  }
  await fs.rm(segDir, { recursive: true, force: true });
  return moved;
}

try {
  await fs.access(OUT);
} catch {
  console.error("fix-export-segments: no out/ folder — run `next build` first.");
  process.exit(1);
}

const moved = await walk(OUT);
console.log(
  moved
    ? `fix-export-segments: flattened ${moved} prefetch file(s).`
    : "fix-export-segments: nothing to fix.",
);
