# The World in One Day — 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/ehsanef/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/ehsanef/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A newspaper front page summing up Sunday 29 November 2026's world news in
one 1024×1024 image, entered in [make.fun's `news-image-20261129` bounty](https://make.fun/bounty/news-image-20261129).

**Lead:** Spain's election — Pedro Sánchez concedes after eight years as the
People's Party (132 seats) and the far-right Vox (52) win a combined
absolute majority of 184 seats, putting the far right in government for the
first time since Franco, on a record ~79% turnout. **Also:** Pakistan sends
troops to Saudi Arabia as Houthi missiles target Riyadh; a 5.0 earthquake
shakes Los Angeles and sets a refinery on fire; Taiwan's ruling party wins
local elections and China urges reunification; Switzerland votes to ease arms
exports; Netanyahu offers rival Eisenkot the first turn as prime minister;
an airstrike on a wedding kills 20 in Myanmar; plus the day's ticker.

## How it was made

`main.ts` (Node 22, standard library only) copies the `entry.png` beside it
to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png` outside the
grader). The image was rendered in the building session from
`frontpage.html` (kept in the working notes, not the repo) with headless
Chromium, and verified: 1024×1024 PNG, 291,923 bytes, deterministic.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=qzcjfqr9&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
