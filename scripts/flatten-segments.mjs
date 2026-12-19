// Next 16 static export writes segment prefetch payloads as nested folders
// (e.g. out/plans/__next.plans/__PAGE__.txt) but the client router requests the
// flattened name (out/plans/__next.plans.__PAGE__.txt). On a plain static host
// that 404s and every prefetch is wasted. This copies each nested file to the
// flattened path too. Runs automatically after `npm run build`.
import { cpSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function filesIn(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesIn(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory() || name === "_next") continue;
    if (name.startsWith("__next.")) {
      for (const file of filesIn(p)) {
        const flat = join(dir, `${name}.${relative(p, file).split(sep).join(".")}`);
        if (!existsSync(flat)) {
          cpSync(file, flat);
          copied++;
        }
      }
    }
    walk(p);
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`flatten-segments: ${copied} prefetch file(s) copied`);
}
