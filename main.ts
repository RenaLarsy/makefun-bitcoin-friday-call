// Bitcoin Next Friday: one exact number, one concrete reason.
//
// Revision 1 (Dec 15): Finnhub/Binance put spot at $44,831.15
// at 05:01 UTC, down 5.33% on the day with a $44,462.28 low.
// That breaks both the previous $45,680 call and the Dec 11
// low near $45,649, so holding that level is no longer the
// base case. The dated catalyst is unchanged and now lands
// on a broken chart: the Bank of England and ECB decide on
// Thu Dec 17 and the Bank of Japan on Fri Dec 18, each
// expected to raise rates a quarter point. Leveraged longs
// who survived Tuesday's flush face three funding-cost rises
// inside about 15 hours, in the one major market that never
// closes. $43,940 is roughly 2% under spot: one more
// forced-cut leg, not a capitulation call.
// Wrong if any of the three banks holds, or Bitcoin reclaims
// $45,680 before Thursday.
//
// Revision 2: spend the spare characters on the checkable
// size of each hike, quarter-point, instead of repeating
// that the cuts are forced; the Tuesday break of the
// Dec 11 low stays as the positioning signal.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin $43,940 Friday Dec 18 close: after Tuesday's break " +
  "of the Dec 11 low, BoE, ECB and BoJ quarter-point hikes " +
  "Thu-Fri force leveraged longs out.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}
if ((line.match(/\$/g) ?? []).length !== 1) {
  throw new Error("entry line must carry exactly one dollar figure");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
