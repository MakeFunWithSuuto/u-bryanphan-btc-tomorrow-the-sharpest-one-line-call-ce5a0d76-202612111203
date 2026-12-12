import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Draft 5: bullish Dec 13 UTC close, 160 characters. Spot reference ($47,422), one scheduled catalyst
// (Sunday 08:00 UTC Deribit expiry settling 1,652 BTC of puts: the Dec 13 expiry's put open interest
// from Deribit's public book), the dealer-hedge mechanism, and an exact invalidation level.
const CALL =
  "BTC closes Dec 13 UTC at $48,250, up from $47,422: Sunday's 08:00 UTC Deribit expiry settles 1,652 BTC of puts, so dealers buy back hedges; wrong below $46,500.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, CALL, "utf8");
