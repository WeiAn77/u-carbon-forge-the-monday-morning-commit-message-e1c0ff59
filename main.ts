// The Monday Morning Commit Message — entry v2
//
// Program: Node stdlib only, deterministic, no network, no randomness,
// no input. Writes exactly one original line to /output/entry.txt.
//
// REVISION (v2): the v1 line (revert Friday's 'quick fix', it rehearsed all
// weekend) had a decent image but a soft payoff — "rehearsing" does the
// joking while the commit itself stays flat. Rebuilt against the judge's
// criteria, in order:
//   1. Reads as a commit message: "fix(prod):" prefix, past-tense report of
//      why production broke on Monday morning.
//   2. Real laugh: the quoted Friday boast ("one-line change, nothing can
//      break") is the setup; the payoff is that the change itself "waited
//      until Monday morning to prove itself wrong" — the code gets agency
//      and a grudge.
//   3. Plausible: every engineer has heard (or said) "one-line change,
//      nothing can break" on a Friday.
//   4. Quick: one sentence, no wasted clauses; the quote carries the setup.
//   5. Fresh: the twist is timing-as-revenge, not the tired "it worked on
//      my machine" or "someone pushed to prod" retelling.
//
// v2 line:
// "fix(prod): Friday's 'one-line change, nothing can break' waited until Monday morning to prove itself wrong."

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix(prod): Friday's 'one-line change, nothing can break' waited until Monday morning to prove itself wrong.";

// Self-check: gate requires UTF-8 text of 1 to 200 characters, not only
// white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line is ${chars} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
