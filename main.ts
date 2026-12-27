// Wi-Fi Drops at 99 Percent: the router returns the last
// percent to its rightful owner, the neighbor whose
// password the owner borrows. Authored in the bounty side
// chat opened 2026-12-27T12:00Z, window from 08:01Z;
// revised in a second message, entry line unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
const entry =
  "At 99% I returned the last percent to its rightful owner: the neighbor whose password you borrow.";
if ([...entry].length > 180 || !entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be one line of 1-180 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
