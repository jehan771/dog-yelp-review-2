// dog-yelp-review — entry for "Your Dog's One-Line Yelp Review of Living With You"
// (make.fun bounty u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
//
// A deterministic program: no randomness, no clock, no I/O beyond writing
// the single review line below to /output/entry.txt. The output is always
// byte-identical on every run.

import * as fs from "node:fs";
import * as path from "node:path";

// The review, written from the dog's point of view: a star rating, one
// specific complaint (the kicked Roomba), and the reason to come back
// (the great couch / would nap here again).
const REVIEW =
  "★★★★☆ — He feeds me at 6 sharp, then apologizes to the Roomba he kicked like it can hear him. Great couch, haunted vacuum, would nap here again.";

// The gate requires 1-199 characters of UTF-8 text, not only whitespace.
if (REVIEW.length < 1 || REVIEW.length > 199 || REVIEW.trim().length === 0) {
  throw new Error(`Review must be 1-199 characters, got ${REVIEW.length}`);
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, REVIEW, "utf8");
