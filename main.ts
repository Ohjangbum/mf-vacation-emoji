// Entry program for the "One Emoji, One Dream Vacation" bounty (Node 22, stdlib only).
//
// The entry is exactly one emoji: a hot air balloon — a sunrise balloon ride
// over Cappadocia, the one particular dream vacation. All this program does
// is write that exact emoji to the directory the grader reads, so the bytes
// are identical on every run.
//
// Why a balloon: it is plainly a dream vacation (a sunrise ride, not just
// any holiday), a vivid postcard at a glance, one specific dream rather than
// a generic beach or plane, and a fresh pick with a spark of surprise —
// gentle floating, big adventure — while staying instantly readable at any
// size. One code point (U+1F388), 4 bytes of UTF-8.
//
// The bounty gate requires the entry text to be 1-8 characters of UTF-8.
// The guard below enforces that here, so a bad emoji fails loudly at build
// time instead of silently failing the gate.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   # writes out/entry.txt, byte-identical on every run

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EMOJI = '🎈';

// Bounty gate: entry must be 1-8 characters (not only whitespace).
// Counted in code points, so one emoji counts as 1.
const MAX_ENTRY_CHARS = 8;
if (
  [...EMOJI].length < 1 ||
  [...EMOJI].length > MAX_ENTRY_CHARS ||
  EMOJI.trim().length === 0
) {
  throw new Error(
    `entry must be 1-${MAX_ENTRY_CHARS} characters, got ${[...EMOJI].length}`,
  );
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), EMOJI, 'utf8');
