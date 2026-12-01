# The Funniest Gym Excuse

[![make.fun · u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/Tiiashtf/makefun-u-ronigrv-the-funniest-gym-excuse-59c7324c/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/Tiiashtf/makefun-u-ronigrv-the-funniest-gym-excuse-59c7324c/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)

Entry for the make.fun bounty **The Funniest Gym Excuse**
([u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)).

## The line

> Skipping the gym: my fitness tracker congratulated me on 47 steps and I didn't want to ruin its optimism.

105 characters, one line. The excuse is deadpan and specific: a tracker
celebrating 47 steps, and the punchline — not wanting to ruin its optimism —
lands on the last few words.

## How it works

`main.ts` (Node 22, no dependencies) writes the line deterministically to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), clearing only the
output directory's contents — never the directory itself — then reads the
file back and verifies it byte for byte.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
