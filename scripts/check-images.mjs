/**
 * Image path & integrity checker.
 *
 * Usage:  npm run check:images
 *         node scripts/check-images.mjs [--groove]
 *
 * Scans source files for static image references, verifies every referenced
 * file actually exists in /public (URL-decoded, case-sensitive), checks the
 * file signature of every image, and reports unused assets. It never deletes
 * or modifies any image file.
 */
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".css", ".scss", ".json", ".md", ".mjs"]);
const IMG_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif|ico)$/i;
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".twcheck"]);
const grooveOnly = process.argv.includes("--groove");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const codeFiles = walk(ROOT).filter((f) => CODE_EXT.has(path.extname(f)));
const realFiles = walk(PUB).map((f) => path.relative(PUB, f).split(path.sep).join("/"));
const imageFiles = realFiles.filter((f) => IMG_EXT_RE.test(f));

const exact = new Set(realFiles);
const byBasename = new Map();
const byFoldedPath = new Map();
const folded = (s) => s.normalize("NFD").toLowerCase();
for (const f of realFiles) {
  const base = f.split("/").pop().toLowerCase();
  if (!byBasename.has(base)) byBasename.set(base, []);
  byBasename.get(base).push(f);
  const key = folded(f);
  if (!byFoldedPath.has(key)) byFoldedPath.set(key, []);
  byFoldedPath.get(key).push(f);
}

const decode = (s) => {
  try { return decodeURIComponent(s); } catch { return s; }
};

// Extract string literals from source lines.
const STR_RE = /(["'`])((?:\\.|(?!\1)[^\\])*)\1/g;
const refs = [];
for (const file of codeFiles) {
  const relFile = path.relative(ROOT, file);
  fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((line, i) => {
    const re = new RegExp(STR_RE.source, STR_RE.flags);
    let m;
    while ((m = re.exec(line))) {
      const value = m[2];
      if (!IMG_EXT_RE.test(value.trim())) continue;
      if (relFile.endsWith(".d.ts") || value.trim().startsWith("*.")) continue; // type declarations, not assets
      refs.push({ file: relFile, line: i + 1, value, decoded: decode(value) });
    }
  });
}

const ok = [], wrongPath = [], missing = [], caseMismatch = [], builtPaths = [];
const referencedReal = new Set();

for (const r of refs) {
  const isStatic = r.decoded.startsWith("/");
  const rel = r.decoded.replace(/^\//, "");
  if (isStatic && exact.has(rel)) {
    ok.push(r);
    referencedReal.add(rel);
  } else if (isStatic && byFoldedPath.has(folded(rel)) && !byFoldedPath.get(folded(rel)).includes(rel)) {
    const actual = byFoldedPath.get(folded(rel));
    caseMismatch.push({ ...r, actual });
    actual.forEach((f) => referencedReal.add(f));
  } else {
    // A file with this exact name somewhere in /public means a wrong folder,
    // or a path assembled from a directory constant at runtime.
    const fileName = decode(rel.split("/").pop() || "").replace(/^.*\}/, "").toLowerCase();
    const candidates = byBasename.get(fileName) || [];
    if (candidates.length) {
      candidates.forEach((f) => referencedReal.add(f));
      (isStatic ? wrongPath : builtPaths).push({ ...r, actual: candidates });
    } else {
      missing.push(r);
    }
  }
}

// Fast signature check so corrupted/renamed files are caught too.
function signature(file) {
  const buf = Buffer.alloc(16);
  const fd = fs.openSync(path.join(PUB, file), "r");
  fs.readSync(fd, buf, 0, 16, 0);
  fs.closeSync(fd);
  if (buf.subarray(1, 4).toString() === "PNG") return "png";
  if (buf[0] === 0xff && buf[1] === 0xd8) return "jpeg";
  if (buf.subarray(0, 3).toString() === "GIF") return "gif";
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "webp";
  if (/^\s*<svg[\s>]/i.test(buf.toString("utf8"))) return "svg";
  if (buf[0] === 0x00 && buf[1] === 0x00 && buf[2] === 0x01 && buf[3] === 0x00) return "ico";
  return null;
}
const badSignature = [];
for (const f of imageFiles) {
  const ext = f.split(".").pop().toLowerCase();
  const sig = signature(f);
  const expected = ext === "jpg" ? "jpeg" : ext;
  if (sig && sig !== expected) badSignature.push({ file: f, found: sig, expected });
  if (!sig) badSignature.push({ file: f, found: "unknown", expected });
}

const unused = imageFiles.filter((f) => !referencedReal.has(f)).sort();
const uniquePaths = new Set(refs.map((r) => r.decoded)).size;
const selected = grooveOnly ? refs.filter((r) => /groove/i.test(r.decoded)) : null;

console.log("=== IMAGE PATH CHECK ===");
console.log(`Scanned ${codeFiles.length} source files | ${refs.length} image references (${uniquePaths} unique paths)`);
console.log(`Images in public/: ${imageFiles.length}`);
console.log(`OK: ${ok.length} | Wrong path: ${wrongPath.length} | Case mismatch: ${caseMismatch.length} | Missing: ${missing.length} | Built paths: ${builtPaths.length}`);

function groupPrint(title, items, format) {
  if (!items.length) return;
  console.log(`\n--- ${title} ---`);
  const groups = new Map();
  for (const item of items) {
    const key = format(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(`${item.file}:${item.line}`);
  }
  for (const [key, locs] of [...groups].sort()) console.log(`${key}\n   ${locs.join(", ")}`);
}

groupPrint("WRONG PATH (file exists elsewhere in public/)", wrongPath,
  (r) => `${r.decoded}  ->  ${r.actual.join(", ")}`);
groupPrint("CASE MISMATCH", caseMismatch, (r) => `${r.decoded}  ->  ${r.actual.join(", ")}`);
groupPrint("MISSING (no matching file anywhere in public/)", missing, (r) => r.decoded);
groupPrint("BAD FILE SIGNATURE", badSignature, (r) => `${r.file} (${r.found}, expected ${r.expected})`);
groupPrint("UNUSED IMAGES (informational - nothing is deleted)", unused.map((f) => ({ file: f, line: 0, decoded: f })),
  (r) => r.file);

if (selected) {
  console.log("\n--- GROOVE / GROOVEYPH REFERENCES ---");
  const grooveFiles = imageFiles.filter((f) => /groove/i.test(f)).sort();
  for (const f of grooveFiles) {
    const used = refs.filter((r) => folded(r.decoded) === folded("/" + f));
    console.log(`${used.length ? "OK     " : "UNUSED "} ${f}${used.length ? "  <- " + used.map((u) => `${u.file}:${u.line}`).join(", ") : ""}`);
  }
}

const failed = wrongPath.length + caseMismatch.length + missing.length + badSignature.length;
console.log(`\nRESULT: ${failed === 0 ? "PASS - all image paths resolve" : `FAIL - ${failed} problem(s) found`}`);
process.exit(failed === 0 ? 0 : 1);
