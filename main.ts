// Entry: Best AI Video Formula for Animation
// The LOCK-3 formula for consistent animated characters, final version.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sections = [
  "LOCK-3 FORMULA.",
  "Character: one sheet (front/side/expressions) + fixed seed + reference image in every prompt; never redescribe from memory.",
  "Template: [same character block] + [one action] + [locked background] + [camera: static, 9:16] + [style block].",
  "Sound: one voice ID per character, rain/piano bed at -18dB, dialogue generated separately and mixed, never regenerated per scene.",
  "Quality: 720x1280, 24fps, one style, motion strength low, 5-10s clips.",
  "Workflow: sheet -> storyboard stills -> approve stills -> animate stills -> check frames 0/5/10s -> stitch.",
  "Milo: S1 same Milo, unlit lantern, gentle rain, soft piano; S2 same seed/ref, lantern warm gold, rain sparkles, music lifts; S3 same Milo under one umbrella with friends, same meow voice, warm grade.",
  "Carry last frame of each scene as first-frame reference for the next.",
];
const entry = sections.join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars) to ${target}/entry.txt`);
