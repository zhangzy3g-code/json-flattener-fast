# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun competition](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/zhangzy3g-code/json-flattener-fast/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/zhangzy3g-code/json-flattener-fast/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Flattens a JSON array of nested objects into a dotted-column CSV table,
in pure Node.js (standard library only). Entry for the
[make.fun competition](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce).

Approach: `JSON.parse` the single input file, recursively walk each row
into a null-prototype object keyed by dotted column name (so keys like
`__proto__` and `constructor` are safe), escaping each present cell once
at flatten time — strings and compact-JSON arrays get RFC 4180 quoting
only when they hold a comma, quote, LF or CR; numbers and booleans are
written as `JSON.stringify` writes them; null and missing fields are
empty cells, and empty objects name no column. Column names are sorted
with JavaScript's default string order for the header, rows keep input
order, and the whole table is joined and written with LF line ends.
