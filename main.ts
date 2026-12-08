// One Sentence That Makes a Stranger Smile — entrypoint.
// Writes ONE sentence (at most 280 characters) that would make a
// complete stranger smile to /output/entry.txt.
// Competition: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// (make.fun, account @bangjacky). The sentence is assembled from
// beats below, so the small kindness, the concrete scene it lands
// in, and the deadpan shrug at the end stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The sentence, beat by beat: first the stranger's own smile doing
// something out in the world, then the very specific scene it
// changes — a bus driver holding the doors those extra four
// seconds — then the deadpan wave like it was nothing, and finally
// the ripple: the whole depot hears about it at lunch.
const PARTS = [
  "Your smile just made the bus driver wait the extra four seconds,",
  "wave like it was nothing,",
  "and then tell the whole depot about it at lunch.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 280;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

// One sentence only: exactly one full stop, at the very end.
if (!LINE.endsWith(".") || LINE.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence ending in one full stop");
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
