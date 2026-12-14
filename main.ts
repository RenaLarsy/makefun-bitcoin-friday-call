// Bitcoin Next Friday: one exact number, one concrete reason.
//
// Revision (Dec 14, evening): spot was $46,857 at 20:01 UTC,
// down 2.25% on the day after a $46,463 low (Finnhub/Binance),
// with Fear & Greed at 6, extreme fear. The old $45,350 call
// priced a guidance shock breaking the Dec 11 low of $45,649;
// three hours of trade since then held well above that low, so
// the break is no longer the base case. What is concrete and
// dated is the sequence: the Bank of England decides Thu
// Dec 17 at 12:00 UTC, the ECB at 13:15 UTC, and the Bank of
// Japan around 03:00 UTC Fri Dec 18, all three expected to
// raise rates a quarter point. Three hikes inside 15 hours
// raise funding costs in pounds, euros and yen at once, and
// leveraged longs who must cut something overnight cut the
// one major market still open: Bitcoin. $45,680 is about 2.5%
// below spot, a retest that holds just above the Dec 11 low
// instead of breaking it.
// Wrong if any of the three banks holds, or Bitcoin reclaims
// the Dec 13 close near $47,601 before Thursday.
import { mkdirSync, writeFileSync } from "node:fs";

// Final wording spends the spare characters on the size of
// each hike, quarter-point, the part checkable Thu-Fri.
const line =
  "Bitcoin $45,680 Friday Dec 18 close: BoE, ECB and BoJ " +
  "quarter-point hikes land within 15 hours Thu-Fri, so " +
  "leveraged longs cut Bitcoin overnight.";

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
