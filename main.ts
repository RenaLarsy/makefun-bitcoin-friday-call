// Bitcoin Next Friday: one exact number, one concrete reason.
//
// Revision (Dec 14, late): spot was $46,822 at 17:02 UTC, down
// 1.68% on the day with a $46,505 low (Finnhub/Binance), after US
// spot ETFs lost $197.2M on Fri Dec 11 and ended the brief inflow
// bounce. The BoE and ECB decide Thu Dec 17 and the BoJ Fri
// Dec 18, and their hikes are already expected, so the hikes
// themselves are in the price. What is not in the price is
// guidance: hawkish 2027 words Thu-Fri tell leveraged longs
// funding stays dearer for longer, and they cut the position
// that trades around the clock first, into Friday quad witching.
// $45,350 is about 3.1% below spot, just under the Dec 4 close
// and below the Dec 11 low: a guidance shock breaks that low
// instead of bouncing off it.
// Wrong if guidance turns dovish and Bitcoin reclaims $47,624,
// the Dec 14 open.
import { mkdirSync, writeFileSync } from "node:fs";

// Final wording spends the spare characters on the year the
// guidance is about: 2027, the part a trader can check Thu-Fri.
const line =
  "Bitcoin $45,350 Friday Dec 18 close: hawkish 2027 guidance " +
  "from the BoE, ECB and BoJ Thu-Fri keeps funding dear, so " +
  "leveraged longs sell into quad witching.";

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
