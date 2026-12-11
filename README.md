# Dog Yelp Review

[![Competition](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/jehan771/dog-yelp-review-2/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/jehan771/dog-yelp-review-2/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Entry for the make.fun bounty
[Your Dog's One-Line Yelp Review of Living With You](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde).

## What this is

A tiny deterministic program (`main.ts`, Node 22, no dependencies) that writes
one line to `/output/entry.txt`: a Yelp-style review written from a dog's point
of view about living with its owner. It carries the Yelp shape — a star rating,
a specific complaint, and the thing that keeps the reviewer coming back:

> ★★★★☆ — He feeds me at 6 sharp, then apologizes to the Roomba he kicked like it can hear him. Great couch, haunted vacuum, would nap here again.

The joke is pinned to one household: the owner who feeds the dog at 6 sharp,
then apologizes to the Roomba he kicked as if it could hear him. The couch is
great, the vacuum is haunted, and the dog would nap here again.

## Run

```sh
node main.ts
```

The program creates `/output` if needed and writes the review (144 characters,
under the 199-character cap) to `/output/entry.txt`. No randomness, no clock —
every run produces byte-identical output.
