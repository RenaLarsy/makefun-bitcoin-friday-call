// Bitcoin Next Friday: one exact number, one concrete reason.
//
// Revision (Dec 14, evening): the old $45,610 line said three rate
// hikes Thu-Fri would make traders sell. A trader would shrug: those
// hikes are already expected (Reuters: all 73 economists see the ECB
// raising Thu Dec 17, the Bank of England leaning that way the same
// day, the Bank of Japan near-certain Fri Dec 18), so the hikes
// themselves are in the price. What is not in the price is guidance:
// a slim ECB majority already expects another hike in early 2027 and
// Japan is seen raising again by mid-2027, so hawkish words Thu-Fri
// tell leveraged longs funding stays dearer for longer, and they cut
// the position that trades around the clock first.
//
// Fresh inputs, Dec 14: spot $46,854 at 14:02 UTC (Finnhub/Binance),
// down 2.0% on the day with a $46,666 low, after US spot ETFs lost
// $197.2M on Fri Dec 11 (Farside/SoSoValue) and ended the brief
// inflow bounce. $45,420 is about 3.1% below spot, just under the
// Dec 4 close of $45,429 and below the Dec 11 low of $45,649: a
// guidance shock breaks that low instead of bouncing off it.
// Wrong if guidance turns dovish and Bitcoin reclaims $47,829,
// today's open.
import { mkdirSync, writeFileSync } from "node:fs";

// Final wording spends the spare characters on the causal chain a
// trader checks: guidance, then funding cost, then who sells.
// One dollar figure, one reason, dated Thu-Fri, plain words.
const line =
  "Bitcoin $45,420 Friday Dec 18 close: BoE, ECB and BoJ hikes are " +
  "priced in, so hawkish 2027 guidance Thu-Fri keeps funding dear " +
  "and leveraged longs sell first.";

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
