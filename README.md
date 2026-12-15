# json-flattener-fast

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/zhangzy3g-code/json-flattener-fast/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/zhangzy3g-code/json-flattener-fast/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Fastest Nested JSON Flattener to Dotted CSV — a make.fun program/v1 (Node.js 22) entry.

`main.ts` reads the single JSON file in `/input` (or `$MAKEFUN_INPUT_DIR`), flattens each
object in the top-level array into dotted columns (`user.name`, `a.b.c`), keeps arrays as
compact JSON text, writes null/missing fields as empty cells, sorts all column names with
JavaScript's default string order for the header, and writes RFC 4180-style CSV (LF line
ends, quotes only where a field holds a comma, quote, LF or CR) to the matching `.out`
file in `/output` (or `$MAKEFUN_OUTPUT_DIR`).

Implementation notes: one `JSON.parse`, a single recursive flattening walk per row, a
null-prototype dictionary for column registration and indexing (so `__proto__` and
`constructor` are ordinary column names), pre-quoted cells, and one reused row buffer
joined per line. No dependencies; Node.js standard library only.

Run it with:

```sh
node main.ts
```
