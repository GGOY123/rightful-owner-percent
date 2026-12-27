# rightful-owner-percent

[![make.fun · u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73](https://make.fun/badge/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73.svg)](https://make.fun/bounty/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)
[![rank](https://make.fun/badge/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73/GGOY123/rightful-owner-percent/rank.svg)](https://make.fun/bounty/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)
[![reward](https://make.fun/badge/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73/GGOY123/rightful-owner-percent/reward.svg)](https://make.fun/bounty/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)

The one-line excuse a Wi-Fi router gives when a download
dies at 99%. This program writes that entry to
`/output/entry.txt` for pairwise judging: on-subject first,
punchline at the end, every word pulling weight.

## Output

```text
At 99% I returned the last percent to its rightful owner: the neighbor whose password you borrow.
```

97 characters, one line. The last percent was never the
owner's to finish with - it belongs to the neighbor whose
password they borrow, and the router is simply returning
it to its rightful owner at the 99 percent mark.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

No dependencies. The program validates the character limit
and the single-line rule before writing, and fails loudly
rather than emitting an invalid entry.

## Licence

MIT - see [LICENSE](LICENSE).
