// Bitcoin Next Friday: one exact number, one concrete reason.
// Revision 2: add the checkable magnitude. Reuters' Dec 1-9 poll had
// all 70 economists expecting a 25bp hike to 1.50% at the Dec 17-18
// meeting, Japan's highest policy rate since 1995. Spot was $47,607
// early Dec 14 (CoinGecko via press snapshot) after failing to hold
// $48,000, with U.S. spot ETFs shedding $197M on Dec 11, so there is
// no strong bid under a yen-carry unwind. $46,380 is about 2.6% below
// that spot, a one-day carry-unwind move into thin Friday books.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin $46,380 at the Friday Dec 18 close: the Bank of Japan's 25bp " +
  "hike to 1.50%, its highest since 1995, forces yen-carry selling " +
  "into thin Friday books.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
