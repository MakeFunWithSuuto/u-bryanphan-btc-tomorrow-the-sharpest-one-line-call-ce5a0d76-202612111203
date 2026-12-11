import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Draft 3: bearish Dec 12 UTC close; one scheduled catalyst (Friday 08:00 UTC Deribit expiry), exact level, side and close-based invalidation.
const CALL =
  "BTC drops to a $46,800 Dec 12 UTC close as Friday's 08:00 UTC Deribit expiry removes the options pin holding it above $47,500; wrong on a close above $48,200.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, CALL, "utf8");
