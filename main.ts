// Output contract: /output/entry.txt receives exactly this one 123-character review line, byte-for-byte, with no trailing newline.
// Cat Hotel Review: One Line, No Mercy.
//
// The entry is a single hotel review written by a cat about its human.
// It opens like a genuine guest rating — food and bed both five stars —
// then turns on the staff: the cat did leave feedback, in the one place
// a cat writes anything, and the humans threw it out without reading it.
// The joke is the mismatch between a formal review and a litter tray,
// and the punch lands on the last three words.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// It reads no input and makes no choice at run time: the line itself is
// the entry, fixed here in this file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Food five stars, bed five stars, staff illiterate: I left a detailed review in the litter tray and they just threw it away.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
