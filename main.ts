import { mkdirSync, writeFileSync } from "node:fs";

// Revised: the router confesses it played dead for the only holiday it gets.
const excuse =
  "I didn't drop you. I played dead: 47 devices, a microwave screaming on my channel, and the only holiday a router gets is being unplugged.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
