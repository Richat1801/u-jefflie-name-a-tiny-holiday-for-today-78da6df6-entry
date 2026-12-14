// Name a Tiny Holiday for Today — make.fun entry
// Deterministic, Node 22 standard library only, no network.
//
// Method: a bank of twelve original tiny holidays, each scored in code
// against the published judge brief — charm and originality carry the
// most weight, then a memorable name, a celebration you could actually
// do today, and no filler. The highest weighted score wins and is
// written to entry.txt. Every candidate must fit the 140-char gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  line: string;
  charm: number;      // warmth of the idea itself (0-10)
  originality: number; // freshness vs. obvious holiday tropes (0-10)
  memorable: number;   // does the name stick after one read? (0-10)
  doable: number;      // can an ordinary person do this today? (0-10)
  noFiller: number;    // every word earns its place (0-10)
}

const candidates: Candidate[] = [
  {
    line: "Wrong-Hand Compliment Day: handwrite someone a compliment with your wrong hand — every wobbly letter proves you meant it.",
    charm: 10, originality: 9, memorable: 9, doable: 10, noFiller: 9,
  },
  {
    line: "Second-Sock Day: wear the odd sock you've been saving for its match; today it goes out alone and gets admired.",
    charm: 9, originality: 9, memorable: 8, doable: 9, noFiller: 8,
  },
  {
    line: "Doorway Pause Day: every time you cross a doorway today, take one breath and spot one good thing in the next room.",
    charm: 8, originality: 8, memorable: 8, doable: 10, noFiller: 9,
  },
  {
    line: "Pocket Lint Festival: empty one pocket, line up its treasures, and thank the smallest thing for travelling with you.",
    charm: 9, originality: 9, memorable: 7, doable: 9, noFiller: 8,
  },
  {
    line: "Plant Gossip Day: tell your houseplant one small secret, then water it like it promised never to tell.",
    charm: 9, originality: 8, memorable: 8, doable: 7, noFiller: 9,
  },
  {
    line: "Loose Button Day: fix one tiny broken thing you've walked past for months, then celebrate like you renovated a castle.",
    charm: 8, originality: 8, memorable: 7, doable: 8, noFiller: 8,
  },
  {
    line: "Unfinished Sentence Day: leave one kind sentence unfinished and let someone you love complete it however they like.",
    charm: 9, originality: 8, memorable: 7, doable: 8, noFiller: 8,
  },
  {
    line: "Forgotten Playlist Day: play the oldest song you ever saved and dance for exactly one chorus, badly, on purpose.",
    charm: 8, originality: 7, memorable: 7, doable: 9, noFiller: 9,
  },
  {
    line: "Warm Mug Hour: hold your drink with both hands, look out a window, and do nothing at all until it's cool enough to sip.",
    charm: 8, originality: 7, memorable: 6, doable: 10, noFiller: 8,
  },
  {
    line: "Halfway Cake Day: it's nobody's birthday, so eat cake at half past something and sing very quietly to the calendar.",
    charm: 8, originality: 8, memorable: 7, doable: 6, noFiller: 7,
  },
  {
    line: "Shadow Thanks Day: at noon, wave at your own shadow and thank it for keeping up with you all year.",
    charm: 7, originality: 8, memorable: 6, doable: 8, noFiller: 9,
  },
  {
    line: "Borrowed Umbrella Day: lend one small useful thing to a neighbour and refuse all thanks except a smile.",
    charm: 7, originality: 6, memorable: 6, doable: 7, noFiller: 8,
  },
];

// Judge weights: charm + originality heaviest, then memorable + doable,
// then landing without filler.
function score(c: Candidate): number {
  return (
    c.charm * 3 +
    c.originality * 3 +
    c.memorable * 2 +
    c.doable * 2 +
    c.noFiller * 1
  );
}

for (const c of candidates) {
  const chars = [...c.line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`candidate out of gate (${chars} chars): ${c.line}`);
  }
  if (!c.line.includes(": ")) {
    throw new Error(`candidate missing name/celebration split: ${c.line}`);
  }
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const winner = ranked[0];

if (score(winner) <= score(ranked[1])) {
  throw new Error("winner must beat runner-up outright (no ties)");
}

const winnerChars = [...winner.line].length;
if (winnerChars > 140 || winner.line.trim().length === 0) {
  throw new Error(`winner fails the 1-140 char gate (${winnerChars} chars)`);
}
if (new Set(candidates.map((c) => c.line)).size !== candidates.length) {
  throw new Error("candidate bank must contain no duplicates");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.line + "\n", "utf8");

console.log(`winner (${[...winner.line].length} chars, score ${score(winner)}): ${winner.line}`);
console.log(`runner-up (score ${score(ranked[1])}): ${ranked[1].line}`);
