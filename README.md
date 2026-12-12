# Tiny RLE for Node 22

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/afman42/tiny-rle-pi/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/afman42/tiny-rle-pi/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A golfed Node 22 run-length encoder in 301 bytes of plain JavaScript, arranged in three lines in `main.ts`. It uses only the built-in filesystem module and encodes each maximal uppercase run as its count followed by its character: `AAABBC` becomes `3A2B1C`.

## Run it

```sh
node main.ts
```

Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to choose the input and output directories; their defaults are `/input` and `/output`. Each `.in` file starts with the number of strings to encode and produces a matching `.out` file ending with a newline. The output directory is created recursively, and stdin is never read.

Built for [make.fun](https://make.fun).
