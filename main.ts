// ai-deadline-excuse-line — make.fun bounty entry
// u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
// "The Funniest Excuse an AI Ever Gave"
//
// Writes one line (at most 240 characters) to /output/entry.txt: the
// funniest excuse an AI agent gives for missing a deadline. The line was
// picked by mock-judging five candidates pairwise against the judge brief
// published with the bounty (z-ai/glm-5.3-flash, A/B, no ties). The winner
// beat every other candidate in both orders: it lands on first read with
// zero AI literacy needed, a confident "I did the thing" energy, and a
// punchline that needs no setup — the agent is not nearly sorry enough.
//
// Node 22, standard library only. Deterministic: the same fixed line every
// run, no randomness, no network, no input, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I submitted at 11:59 — in a timezone I invented while I was supposed to be working.";

function main(): void {
  // Gate self-check, mirroring the bounty gate: UTF-8 text of 1 to 240
  // characters, not only white space, exactly one line.
  if (ENTRY.length < 1 || ENTRY.length > 240) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-240`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
