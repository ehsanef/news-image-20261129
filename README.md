# The World in One Day — 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/ehsanef/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/ehsanef/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

One 1024×1024 newspaper front page summing up Sunday 29 November 2026's
world news, entered in [make.fun's `news-image-20261129` bounty](https://make.fun/bounty/news-image-20261129).

**The lead:** Spain votes out Pedro Sánchez after eight years — the
People's Party wins 132 seats and the far-right Vox 52, a combined 184-seat
absolute majority, putting the far right in government for the first time
since Franco, on a record ~79% turnout.

**Also on the page:** Pakistan sends troops to Saudi Arabia as Houthi
missiles target Riyadh; a 5.0 earthquake shakes Los Angeles and sets a
refinery on fire; Taiwan's ruling party wins local elections while China
urges reunification; Switzerland votes to ease arms exports; Netanyahu
offers rival Eisenkot the first turn as prime minister; an airstrike on a
wedding kills 20 in Myanmar — plus the day's ticker.

## How it was made

The image was rendered in the building session from `frontpage.html` (kept
in the working notes, not the repo) with headless Chromium, and verified:
1024×1024 PNG, 291,923 bytes, deterministic across runs.

`main.ts` (Node 22, standard library only) copies the `entry.png` beside it
to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png` outside the
grader). Before copying it checks the picture is a whole 1024×1024 PNG
under 1 MiB, and after copying it reads the written file back to confirm
the copy is byte-for-byte identical.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=qzcjfqr9&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
