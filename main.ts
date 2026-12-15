// The Fridge Texts at 3AM.
// Gate: /output/entry.txt, UTF-8, 1-160 characters.
// Judge order: is a fridge texting its owner at 3am > funny > relatable
// (own kitchen recognised) > fresh angle > tight, no self-explanation.
// Best entries: dry, slightly needy, oddly observant after midnight.
//
// Candidates weighed:
//  A. "3:07am. You opened me, stared at the yoghurt, and closed me like it
//     owed you money. It expires tomorrow, by the way."
//     DECENT: the stare-into-fridge ritual is universal, but yoghurt
//     expiry is a second, smaller joke trailing the first.
//  B. "You put warm soup in me again. I am a fridge, not a sauna with
//     shelves."
//     REJECTED: neat line, but it reads like a slogan, not a 3am text,
//     and warm soup is a thinner shared habit than ancient leftovers.
//  C. Draft winner: the leftover rice everyone is pretending not to
//     notice. Lowercase texting voice, dry and needy, and the fridge as
//     the only one in the house willing to say it out loud.
//
// Revision (draft -> final):
//  - Draft ended on the observation; it needed the fridge's character to
//    land last. Added the sting: "but i notice. i always notice." —
//    slightly needy, oddly observant, and it turns a leftover joke into
//    a relationship, which is what makes it quotable.
//  - "and we're both pretending" -> comma splice "we're both pretending":
//    looser, more like a real 3am text, and it saves characters for the
//    sting while staying well under the 160 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hey, it's 3am. that rice from sunday is still in here, we're both pretending not to notice, but i notice. i always notice.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
