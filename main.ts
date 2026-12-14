// Bitcoin Next Friday: one exact number, one concrete reason.
//
// Revision 3 (Dec 14): spot already fell to $47,127 by 08:32 UTC today
// (-2.7% on the day, Finnhub/Binance snapshot), so the old $46,380 call
// is nearly reached four days early and no longer prices Friday's event.
// $45,940 is about 2.5% below that spot: it breaks this week's $46,428
// open but holds above Friday Dec 11's $45,649 low, the size of move a
// one-day forced-selling wave makes without a full capitulation.
//
// The single reason, in plain words instead of carry-trade jargon:
// all 70 economists in Reuters' Dec 1-9 poll expect the Bank of Japan
// to raise its policy rate 25bp to 1.50% on Dec 17-18, Japan's highest
// since 1995, with the yen near 161.6 per dollar, its weakest since
// late July. A higher Japanese rate makes borrowed-yen funding dearer
// and risks a fast yen rise; traders who borrowed yen to buy Bitcoin
// then sell Bitcoin to repay the loan. That forced selling, landing on
// the Friday itself, is the whole call. It is wrong if the yen stays
// calm after the decision and Bitcoin holds this week's open.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision 4: spend the last characters on checkability and motive —
// "close" names the print to check against, "cheap" says why the yen
// was borrowed in the first place. 159 of the gate's 160 characters.
const line =
  "Bitcoin $45,940 Friday Dec 18 close: the Bank of Japan lifts " +
  "rates to 1.50%, highest since 1995, forcing traders who borrowed " +
  "cheap yen to buy Bitcoin to sell.";

// Gate: 1-160 characters, and exactly one dollar figure so the call
// stays a single checkable number with one reason behind it.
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
