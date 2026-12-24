import { readFileSync, writeSync } from "node:fs";
const buf = readFileSync(process.argv[2]);
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i === buf.length || buf[i] === 10) {
    let end = i;
    if (end > start && buf[end-1] === 13) end--;
    const line = buf.subarray(start, end);
    const s = line.toString("utf8").trim();
    if (s.startsWith("{")) {
      try { const v = JSON.parse(s); if (v && typeof v === "object" && !Array.isArray(v)) { writeSync(1, line); writeSync(1, "\n"); } } catch {}
    }
    start = i + 1;
  }
}
