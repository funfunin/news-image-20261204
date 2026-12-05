// Copies the pre-rendered front page to the grader output directory.
// Deterministic: same bytes every run, no network, no clock.
// Cleanup removes only the CONTENTS of /output, never the directory
// itself — the grader mounts it and runs the program twice.
import fs from'node:fs';
import path from'node:path';
const out=process.env.MAKEFUN_OUTPUT_DIR||'/output';
fs.mkdirSync(out,{recursive:true});
for(const f of fs.readdirSync(out)){
  fs.rmSync(path.join(out,f),{recursive:true,force:true});
}
fs.copyFileSync(new URL('./entry.png',import.meta.url),path.join(out,'entry.png'));
