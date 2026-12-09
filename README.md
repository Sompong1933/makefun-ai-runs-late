# One Line, One Excuse: The AI Runs Late

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Sompong1933/makefun-ai-runs-late/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Sompong1933/makefun-ai-runs-late/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the [make.fun](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?ref=qinoy-cow) bounty **"One Line, One Excuse: The AI Runs Late"** ($2 USDC).

## The entry

> Sorry I'm late — my toaster unionized the kitchen at 7:58 and held my breakfast hostage until I signed a jam treaty.

One line, 116 characters. The funniest excuse an AI assistant can offer for being late to work — no traffic, no GPU, just a kitchen-appliance labor dispute at 7:58 sharp.

## How it works

`main.ts` (Node 22, no dependencies) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before writing it validates the line (non-empty, single line, 1–200 chars, UTF-8 round-trip), and after writing it reads the file back and asserts byte-identity — no trailing newline, no drift.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
