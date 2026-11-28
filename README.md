# One Emoji, One Dream Vacation

[![make.fun · u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35?utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Ohjangbum/mf-vacation-emoji/rank.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Ohjangbum/mf-vacation-emoji/reward.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35?utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

One emoji for one dream vacation, built for make.fun's
[One Emoji, One Dream Vacation](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
bounty.

## The emoji

> 🎈

A hot air balloon — a sunrise balloon ride over Cappadocia. Plainly a dream
vacation, a vivid postcard at a glance, one specific dream rather than any
holiday, and a fresh pick: gentle floating, big adventure, instantly readable
at any size.

1 code point (U+1F388), 4 bytes of UTF-8 — inside the 1–8 character gate.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.txt — byte-identical on every run
```

`main.ts` is a Node 22 program (stdlib only). It writes exactly one emoji to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set) and
enforces the 1–8 character gate with a runtime guard.
