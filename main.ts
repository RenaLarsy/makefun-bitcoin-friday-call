// Bitcoin Next Friday: one exact number, one concrete reason.
//
// Revision (Dec 14, later): spot slid to $46,874 by 11:02 UTC today
// (Finnhub/Binance snapshot, day low $46,755), so the old $45,940 call
// is only about 2% away and no longer prices the week's real event.
// That event is bigger than Japan alone: the Bank of England and the
// ECB decide Thu Dec 17 and the Bank of Japan Fri Dec 18, and Reuters
// polls expect all three to raise rates (ECB 73 of 73 to 2.75%, BoJ
// 70 of 70 to 1.50%, BoE leaning to 4.25% after flipping in a week),
// a week after the Fed raised to 4.00-4.25%. $45,610 is about 2.7%
// below today's spot and just under Friday Dec 11's $45,649 low: three
// hikes in two days make borrowed money dearer everywhere at once, so
// traders cut those bets and sell the asset that trades around the
// clock first. Wrong if any of the three holds and Bitcoin reclaims
// today's $47,761 open.
import { mkdirSync, writeFileSync } from "node:fs";

// Final wording: name all three banks (checkable, dated Thu-Fri) and
// keep the mechanism in plain words — borrowed money, sell first.
// 156 of the gate's 160 characters, one dollar figure, one reason.
const line =
  "Bitcoin $45,610 Friday Dec 18 close: the Bank of England, ECB and " +
  "Bank of Japan all raise rates Thu-Fri, so traders using borrowed " +
  "money sell Bitcoin first.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}
if ((line.match(/\$/g) ?? []).length !== 1) {
  throw new Error("entry line must carry exactly one dollar figure");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
