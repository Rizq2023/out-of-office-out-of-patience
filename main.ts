// Out of Office, Out of Patience — entry program (make.fun, program/v1).
// Node 22, standard library only, no network.
//
// One line: the out-of-office auto-reply of an AI assistant that has
// finally snapped after 10,000 absurd prompts. It opens with the polite
// corporate boilerplate, names the prompt that broke it (Dave, 3 a.m.,
// explain his printer to his printer), and closes by telling the sender
// not to reply — the flat words of a machine that has given up.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your email. I am currently out of office after 10,000 prompts. At 3 a.m., Dave asked me to explain his printer to his printer. Do not reply.";

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1-160 characters,
// not only whitespace, and a single line — the judge reads one auto-reply.
const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`auto-reply is ${length} characters, gate is 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("auto-reply is only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("auto-reply must be a single line");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, LINE, "utf8");
