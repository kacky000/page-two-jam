import { mkdirSync, writeFileSync } from "node:fs";

// An office printer apologises to the people who use it.
const LIMIT = 120;
const text = "Dear office, I'm sorry I jammed on page 2 of your proposal. I had already read page 1.";

if ([...text].length > LIMIT) throw new Error(`entry is ${[...text].length} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
