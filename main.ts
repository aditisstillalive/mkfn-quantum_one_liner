// Quantum One-Liner Sprint — make.fun entry.
// Writes one funny line spoken by a quantum computer (or about superposition,
// entanglement or Schrodinger's cat) to /output/entry.txt. Gate: 1 to 280
// characters. The judge wants wit over jargon and a voice curious about itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;
const TARGET_CHARS = 140;

// Pass 2: the chores draft echoes the familiar "messy room until mom looks"
// gag, and criterion 3 wants an idea the judge has not met. The pick turns
// decoherence into a personality trait, in the machine's own curious voice.
// Review fix: the many-worlds line gives the machine a sharper, fresher turn:
// the observer always lands in the branch that is still loading.
const DRAFTS: string[] = [
  "I'm a quantum computer: your job finished in 2^50 universes, and you checked the one where I'm at 3%.",
  "I'm a quantum computer: I can be in two places at once as long as nobody looks at me, which is also how I handle parties.",
  "I'm a quantum computer, and I'm not lazy: my chores are in superposition until my mom opens the door.",
  "I'm a quantum computer: I solved your problem every possible way at once, and you observed the one with the typo.",
  "Being a quantum computer is great: every answer I give is right until somebody checks.",
  "My entangled partner is three light-years away and still finishes my sentences, which is why our therapist says we need space.",
  "Schrodinger's cat was never in superposition; it was ignoring the box, the poison and the physicist equally, which is just being a cat.",
];
const PICK = 0;

const line = DRAFTS[PICK];
const chars = [...line].length;
if (chars < 1 || chars > TARGET_CHARS || chars > MAX_CHARS) {
  throw new Error(`line is ${chars} chars; aim for at most ${TARGET_CHARS}, gate allows ${MAX_CHARS}`);
}
if (/[\r\n]/.test(line) || line.trim() === "") throw new Error("line must be one non-blank line");
if (!/quantum|superposition|entangle|schr/i.test(line)) throw new Error("line must stay on the quantum subject");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
