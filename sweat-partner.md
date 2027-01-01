# Sweat Partner

Sweat Partner helps people find a training partner, hire a trainer or buy a gym membership.

**React Native · TypeScript · Redux Toolkit**

<picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/sigshah/sigshah/main/sweat-partner.png"><img width="100%" alt="Sweat Partner · Switch from trainers to gyms without losing the city." src="Sweat-Partner.gif"></picture>

_This concept uses fictional listings to illustrate the search flow._

## One city, two searches

Start with strength trainers in London. Switch to gyms and the specialty filter disappears. Select **Open late** to narrow the results, then return to trainers. The city stays selected, and opening hours no longer affect the results.

[Explore the TypeScript example and its five tests →](filters.md)

## What should the first search ask?

A person looking for a training partner wants to know who is available and when. Someone buying a gym membership needs location and price. I’d ask what they’re looking for first and show only the filters that fit their choice.

## A test I’d run

Switch from a trainer search to a gym search. Check that the location carries over and that trainer-specific filters no longer hide gyms.

[← Profile](https://github.com/sigshah) · [The Keto Pet →](the-keto-pet.md)
