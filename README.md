# The World in One Day — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/funfunin/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/funfunin/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A single 1024×1024 front-page image summarising world news from
Friday 4 December 2026, built for the make.fun news-image bounty
(news-image-20261204).

## What's inside

- **65 verified stories** across **14 regions** (North America, South
  America, Europe, United Kingdom, Ukraine & Russia, Middle East,
  Africa, South Asia, East Asia, Southeast Asia, Oceania, Markets,
  Tech, Sport) and 39 countries — every story dated 4 Dec 2026.
- **4 illustrated hero scenes** (Agnes image generation): the Houthi
  strike on a Saudi base, the F-16 down over the Strait of Hormuz,
  the Sarov nuclear-centre blast, and the Papua unrest.
- **Dense region columns** with all 61 text headlines grouped by
  region, a **code-drawn world map** with 11 numbered region
  markers, a **6-number stat strip**, a **UTC timeline strip** and a
  **date-check footer**.
- All art is local; the image loads no network resources.

## Files

- `entry.png` — the front page (1024×1024)
- `sources.md` (build dir) — story → outlet + date for all 65 stories

## Build

`build.py` in the build directory renders `entry.png` with PIL from
the four generated hero scenes and the verified story list.
