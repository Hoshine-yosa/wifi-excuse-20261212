import { mkdirSync, writeFileSync } from "node:fs";

// Revised: blinking red and a brief legal death sell the router's surrender.
const excuse =
  "I didn't drop you: 47 devices staged a coup, the microwave opened fire, so I blinked red, legally died for six minutes, and let the fridge win.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
