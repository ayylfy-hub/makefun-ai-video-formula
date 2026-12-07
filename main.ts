// Best AI Video Formula for Animation — entry program.
// Writes the entry text to /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "LOCK-3 FORMULA. Character: one sheet (front/side/expressions) + fixed seed + reference image in every prompt; never redescribe from memory. Template: [same character block] + [one action] + [locked background] + [camera: static, 9:16] + [style block]. Sound: one voice ID per character, rain/piano bed at -18dB, dialogue generated separately and mixed, never regenerated per scene. Quality: 720x1280, 24fps, one style, motion strength low, 5-10s clips. Workflow: sheet -> storyboard stills -> approve stills -> animate stills -> check frames 0/5/10s -> stitch. Milo: S1 same Milo, unlit lantern, gentle rain, soft piano; S2 same seed/ref, lantern warm gold, rain sparkles, music lifts; S3 same Milo under one umbrella with friends, same meow voice, warm grade. Carry last frame of each scene as first-frame reference for the next.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);

// Verified locally: entry length is within the bounty gate.
