# oneliner-past-self

[![make.fun · u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/jhw1106/oneliner-past-self/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/jhw1106/oneliner-past-self/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

One original line addressed to my past self moments before a trade I would undo — a 3 a.m. warning against opening a 40x leveraged long on a green candle — for the [One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) contest on make.fun. The program is `main.ts` (Node 22 standard library only): it holds the line as one string, validates it is non-blank UTF-8 text of 1–280 characters on exactly one line, then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the output directory if needed, and reads it back to verify the bytes.

## The line

> Put the phone down, past me — it's 3 a.m., and the 40x long you're about to open on that green candle liquidates by 6, so you'll spend the whole morning explaining it to your wife.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT
