# 11. Deep Research — Football Data Provider Shortlist

**Status:** Desk research shortlist; no supplier selected or contracted.  
**Scope:** Fixture, score, result and statistics data for Fugo Arena. Regulatory analysis intentionally excluded.

## 11.1 What Fugo Arena actually needs

The first data contract should prioritise:
1. Accurate fixture identity and kickoff times.
2. Stable fixture IDs across updates.
3. Match status transitions (scheduled, live, halftime, finished, postponed, abandoned, cancelled).
4. Full-time result and score.
5. Corrections and historical result access.
6. Coverage for the competitions Fugo Arena will actually publish.
7. Documented API uptime, latency, support and incident process.
8. Rights to display team/competition names, logos and data in a commercial product.
9. Clear service limits, pricing and production support.

Live xG, player tracking and advanced statistics are not essential for the first prototype. Settlement correctness is more important than decorative match widgets.

## 11.2 Initial provider comparison

| Provider | Publicly stated offering | Public pricing signal | Research assessment |
|---|---|---|---|
| Sportmonks | Fixtures, livescores, events, lineups, statistics and broad competition coverage | Starter listed at €29/month for 5 selected leagues; Growth €99 for 30; Pro €249 for 120; Enterprise custom | Strong shortlist for a growing product with selectable leagues and published entry pricing. Verify NPFL event-level coverage, correction policy and commercial rights. |
| API-Football / API-Sports | Fixtures, results, events, lineups, standings and league coverage information | Pricing varies by plan; coverage page lists 1,254 leagues/cups in current published page | Useful candidate for a lean integration and broad competition catalogue. Must inspect each league's actual coverage flags; league presence does not guarantee every data field. |
| Goalserve | Live scores, fixtures/results, stats, historical data and odds feeds | Public page lists soccer live score from $150/month; packages vary | More betting-oriented feed breadth and published package prices. Confirm exact leagues, delivery latency, feed format, service levels and licensing. |
| Sportradar | Soccer API with 650+ competitions and live scores, team/player information and supplementary stats | Enterprise/custom commercial discussion | Enterprise-grade candidate where coverage, integrity and service support justify a negotiated contract. |
| Genius Sports | Official real-time sports data and integrity services; global league partnerships | Custom commercial discussion | Worth a later enterprise conversation if official data provenance and integrity services become important; confirm football competition coverage for target leagues. |

Sources:
- Sportmonks product and pricing: https://www.sportmonks.com/football-api/ and https://www.sportmonks.com/football-api/plans-pricing/
- Sportmonks coverage finder: https://www.sportmonks.com/football-api/coverage/
- API-Football coverage: https://www.api-football.com/coverage
- API-Football documentation: https://www.api-football.com/documentation-v3
- Goalserve football feeds and pricing: https://www.goalserve.com/en/sport-data-feeds/football-api/prices
- Sportradar Soccer API overview: https://developer.sportradar.com/soccer/reference/soccer-overview
- Genius Sports official sports data: https://www.geniussports.com/engage/official-sports-data-api/

## 11.3 Nigeria competition coverage

Public coverage pages from API-Football currently list Nigeria's NPFL and Federation Cup. This is a useful initial signal, but it does not prove that every fixture, live event, lineup, statistic or correction is available at the level required for settlement.

API-Football documentation says coverage is exposed per competition and may vary by season/fixture; some fields can be unavailable. This is a key reason to check the coverage matrix field by field rather than relying on a headline league count.

Sources:
- Nigeria NPFL and Federation Cup listing: https://www.api-football.com/coverage
- Per-competition coverage fields: https://www.api-football.com/documentation-v3

## 11.4 Recommended evaluation test

Before selecting a supplier, run a 2–4 week proof-of-coverage test using a representative fixture sample:
- English Premier League;
- UEFA Champions League;
- major European leagues;
- CAF competitions;
- NPFL and Nigeria Federation Cup.

For each sampled fixture, compare:
- fixture ID and kickoff;
- halftime and full-time scores;
- goal/card/substitution events if used;
- final status;
- corrections after initial publication;
- missing or delayed data;
- API downtime and request limits.

Maintain a discrepancy log. A provider should not be selected solely because it has the most leagues or the lowest advertised price.

## 11.5 Settlement source architecture

Recommended production design:
- One contracted primary provider for fixture and result data.
- A documented secondary verification source for exceptional cases.
- No automatic switch of settlement source without a recorded incident and review.
- Store raw provider payloads and timestamps for each relevant event.
- Store the exact source and data version used to settle each pool.
- If sources conflict, pause settlement and use a defined review procedure rather than guessing.

A secondary source is a verification control, not permission to choose whichever result produces a preferred financial outcome.

## 11.6 Supplier questions

1. Do you support commercial betting/pool settlement use, not merely media display?
2. What are the precise display, storage and redistribution rights?
3. What is your guaranteed uptime and support response?
4. What is the typical and worst-case live update delay?
5. How are result corrections communicated?
6. Are raw event messages and historical versions available?
7. What is the exact NPFL/Federation Cup coverage by field?
8. What are the API rate limits and overage charges?
9. Can the provider supply a sandbox or historical replay?
10. What happens during a provider outage or incorrect result?

## 11.7 Recommendation

Do not choose a supplier yet. Put Sportmonks and API-Football through the first detailed proof-of-coverage test; request a Goalserve quote and sample feed for comparison. Keep Sportradar and Genius Sports as enterprise benchmarks. The winning provider should be the one that demonstrates the best accuracy, correction handling, rights, support and cost for Fugo Arena's actual fixture list.

