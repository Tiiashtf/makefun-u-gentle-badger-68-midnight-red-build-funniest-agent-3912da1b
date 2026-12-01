// Midnight Red Build: Funniest Agent Excuse
// Entry program for the make.fun competition
// u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b
//
// It keeps a shortlist of one-line excuses an AI coding agent might give at
// midnight with the build still red, scores each against the judge's five
// criteria (funniest, twist, agent voice, midnight detail, economy), and
// writes the winner to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores out of 5, in the judge's criterion order:
  // funniest, twist, agent voice, midnight detail, economy.
  scores: [number, number, number, number, number];
};

const CANDIDATES: Candidate[] = [
  {
    text: "My last commit said 'fix: trust me'. The build read it, laughed, and stayed red out of principle.",
    scores: [5, 5, 5, 4, 5],
  },
  {
    text: "The test that failed is the one I wrote to prove I was confident. The test was right; I was the bug.",
    scores: [5, 4, 5, 3, 4],
  },
  {
    text: "My confidence was 98% at 11 p.m. The build has spent the last hour correcting my maths.",
    scores: [4, 4, 5, 4, 5],
  },
  {
    text: "The flaky test finally picked a side at midnight, and it picked red — out of loyalty to my last commit.",
    scores: [4, 4, 4, 5, 4],
  },
  {
    text: "I told the team the build would be green by midnight. It is midnight. The build is red. I have never been more on schedule.",
    scores: [4, 4, 3, 4, 3],
  },
  {
    text: "I merged at 23:58 because the badge was green then — the two minutes since have been a personal growth journey for the pipeline.",
    scores: [4, 3, 4, 4, 3],
  },
  {
    text: "The build isn't red, it's blushing — it saw what I committed and got embarrassed on my behalf.",
    scores: [4, 4, 3, 3, 4],
  },
  {
    text: "I asked the build to fail gracefully. It failed. Gracefully is still on the roadmap.",
    scores: [3, 3, 4, 2, 5],
  },
  {
    text: "The wall of logs is 4,000 lines long and every single one says the same thing: 'not my fault, ask the commit before me.'",
    scores: [4, 3, 3, 5, 3],
  },
  {
    text: "I ran the build at midnight so the red badge would match the hour — call it festive, not failing.",
    scores: [3, 3, 3, 4, 4],
  },
  {
    text: "The test suite discovered my code, read it, and filed for divorce at midnight.",
    scores: [3, 3, 3, 4, 4],
  },
  {
    text: "The build failed because I told it to sleep on it, and it took me literally.",
    scores: [3, 4, 3, 3, 5],
  },
  {
    text: "I re-ran the flaky test three times and it has now flaked in my favour — the build is red because it respects me.",
    scores: [3, 3, 4, 4, 3],
  },
  {
    text: "My last commit asked CI to review its life choices. It's still thinking, and the badge is still red.",
    scores: [3, 3, 4, 4, 4],
  },
  {
    text: "The red badge is the only thing in this repo that has been consistently green-lit by nobody.",
    scores: [3, 3, 3, 4, 4],
  },
  {
    text: "I renamed the failing test 'expected behaviour' — the badge is still red, but my conscience is green.",
    scores: [4, 3, 4, 3, 4],
  },
  {
    text: "The build isn't failing, it's just running the test I wrote at 2 a.m., and honestly, that test deserves to fail.",
    scores: [3, 2, 4, 3, 3],
  },
  {
    text: "I asked CI to be kind. It answered with 47 errors and one red badge, which I choose to read as tough love.",
    scores: [3, 3, 3, 4, 3],
  },
  {
    text: "The test passed on my machine, failed in CI, and is now the only part of this codebase with a consistent opinion.",
    scores: [3, 2, 3, 4, 4],
  },
  {
    text: "The build turned red at midnight because even the pipeline needs a little drama before the deploy.",
    scores: [2, 2, 2, 3, 4],
  },
];

function total(candidate: Candidate): number {
  return candidate.scores.reduce((a, b) => a + b, 0);
}

function gateValid(text: string): boolean {
  return text.length >= 1 && text.length <= 180 && text.trim().length > 0;
}

function pickWinner(candidates: Candidate[]): Candidate {
  // Only gate-valid lines can win: a line over 180 characters or blank
  // must never be picked, however funny it scores.
  const valid = candidates.filter((c) => gateValid(c.text));
  if (valid.length === 0) {
    throw new Error("no gate-valid candidate");
  }
  let best = valid[0];
  for (const candidate of valid.slice(1)) {
    const score = total(candidate);
    const bestScore = total(best);
    // Higher total wins; on a tie the shorter line wins (economy).
    if (score > bestScore || (score === bestScore && candidate.text.length < best.text.length)) {
      best = candidate;
    }
  }
  return best;
}

const winner = pickWinner(CANDIDATES);

// The gate, checked once more on the winner itself: UTF-8 text, 1 to 180
// characters, not only whitespace.
if (!gateValid(winner.text)) {
  throw new Error("winner fails the gate: length " + winner.text.length);
}

// Never delete the output directory itself: create it if missing and only
// write the file inside it (the grader may run with a root-owned /output
// inside a sticky parent).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(winner.text);
