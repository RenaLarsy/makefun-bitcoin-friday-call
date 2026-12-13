// Bitcoin Next Friday: one exact number, one concrete reason.
// Spot was about $47,868 on Sunday Dec 13, 2026 after a rejection
// near $48,000. The dated catalyst for Friday Dec 18 is the Bank of
// Japan decision that same day, with a hike to 1.50% widely expected.
// A higher yen funding rate pressures borrowed-yen carry trades to
// cut risk, and Friday books are thin, so forced selling can push
// Bitcoin a few percent below spot into the close.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin $46,420 at the Friday Dec 18 close: the Bank of Japan hikes " +
  "to 1.50% that day, forcing borrowed-yen trades to sell into thin books.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
