# trend-ledger

[![CI](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/ci.yml/badge.svg)](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/ci.yml)
[![Daily snapshot](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/snapshot.yml/badge.svg)](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/snapshot.yml)

A daily record of the fastest-growing GitHub repositories in the topics you choose. GitHub shows how many stars a repo has today. This project saves the numbers every day, so you can see what is taking off.

It runs on GitHub Actions, with no server, no personal token and no runtime dependencies.

> **The daily commits are automated.** Commits named `chore(data): automated snapshot …` are made by a scheduled workflow. Everything else is regular development.

## Fastest growing

<!-- trends:start -->
_Last updated: 2027-01-02 (UTC)_

### ai-agents

**1 day** (since 2027-01-01)

| # | Repo | Gained | Stars | Language | About |
|--:|---|--:|--:|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | +1,653 | 230,981 | TypeScript | Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy… |
| 2 | [colombo-77/Trapman](https://github.com/colombo-77/Trapman) | +1,163 | 3,014 | JavaScript | Endless honeypot maze for AI attack agents |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | +1,019 | 228,938 | TypeScript | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your a… |
| 4 | [DeadInternetStudios/wet-pixels](https://github.com/DeadInternetStudios/wet-pixels) | +1,004 | 5,846 | Python | Pixel art, solved. With dynamic lighting. An AI agent skill and Python toolkit for any ga… |
| 5 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | +874 | 62,363 | Go | Self-hosted autonomous penetration testing platform with replayable proof bundles, determ… |
| 6 | [hindsightai/flywheel](https://github.com/hindsightai/flywheel) | +694 | 2,445 | TypeScript | Hindsight Flywheel: A memory-first agentic operating system. |
| 7 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | +684 | 224,254 | JavaScript | Makes your AI agent think like the laziest senior dev in the room. The best code is the c… |
| 8 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | +641 | 118,623 | TypeScript | Open-source AI video editor: edit your footage, create and remake any video with Claude C… |
| 9 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | +630 | 44,102 | Rust | A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headle… |
| 10 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | +555 | 168,411 | Python | Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowle… |

**7 days:** not enough history yet.

### developer-tools

**1 day** (since 2027-01-01)

| # | Repo | Gained | Stars | Language | About |
|--:|---|--:|--:|---|---|
| 1 | [openindo/openindo.com](https://github.com/openindo/openindo.com) | +755 | 1,335 | JavaScript | Free developer domains (.indo.dev), Anycast DNS, Custom NS, RDAP/WHOIS, MCP for AI agents… |
| 2 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | +684 | 224,254 | JavaScript | Makes your AI agent think like the laziest senior dev in the room. The best code is the c… |
| 3 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | +555 | 168,411 | Python | Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowle… |
| 4 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | +505 | 117,086 | JavaScript | Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagr… |
| 5 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | +504 | 333,449 | JavaScript | The agent harness performance optimization system. Skills, instincts, memory, security, a… |
| 6 | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | +203 | 92,273 | Rust | CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rus… |
| 7 | [hashgraph-online/awesome-blood](https://github.com/hashgraph-online/awesome-blood) | +142 | 686 |  | The best Blood packages, libraries, tools, apps, and examples. A curated awesome list for… |
| 8 | [KettuAI/Kettu](https://github.com/KettuAI/Kettu) | +133 | 4,254 | TypeScript | Beauty is productivity. Claude Code, Codex, OpenCode, Pi and 40+ more coding agents, side… |
| 9 | [lusor-ai/blood-phone](https://github.com/lusor-ai/blood-phone) | +120 | 603 | Shell | Pure-Blood mobile phone CLI and stdio MCP server (1.5 MB single binary, \~1 ms cold start,… |
| 10 | [LeoBernazzoli/co-op](https://github.com/LeoBernazzoli/co-op) | +104 | 1,118 | JavaScript | Catch the merge conflict before your coding agent writes it. Plugin for teams on Claude C… |

**7 days:** not enough history yet.
<!-- trends:end -->

## Run your own

1. Click **Use this template → Create a new repository**. A template copy works better than a fork: commits in a fork don't normally count on your contribution graph.
2. Edit `trend-ledger.config.json` and list 1 to 5 [GitHub topics](https://github.com/topics).
3. Open **Actions → Daily snapshot → Run workflow**. Enable workflows first if GitHub asks.

The first run clears the history copied from this repo and starts yours. After that it runs daily at about 06:17 UTC. The 1-day table appears after the second day, and the 7-day table after about a week. The badges at the top of this README still point to this repo, so update or remove them.

### Config

| Key | Meaning |
|---|---|
| `topics` | GitHub topics to track, in lowercase, such as `"ai-agents"`. |
| `commitAuthor` | `null` commits as the repo owner, using their private GitHub `noreply` address. In an organization's repo, set `{ "name": "…", "email": "…" }` instead, with an email linked to your GitHub account. |

## How it works

For each topic, the workflow finds the 100 most-starred repos, plus the 100 most-starred repos created in the last 90 days. It saves them to `data/<topic>/<date>.json` and compares them with earlier snapshots.

- **Repos are matched by ID**, so a renamed repo keeps its history.
- **Bad data is not saved.** If a search fails, comes back incomplete or shrinks suspiciously, the run fails and commits nothing.
- **A missed day is tolerated.** Each table shows the date it is compared with.
- **Limits:** only tracked repos are compared, so a repo appears in a table once it has an earlier snapshot. GitHub may also start scheduled runs late or skip one.

## Use the data

```sh
curl https://raw.githubusercontent.com/tinyu1295-dev/trend-ledger/main/data/ai-agents/YYYY-MM-DD.json
```

```json
{ "date": "2026-12-28", "topic": "ai-agents", "repos": [{ "id": 1, "name": "owner/repo", "stars": 1234 }] }
```

## Development

Requires Node.js 24 or later, which runs the TypeScript directly.

```sh
npm install
npm test
npm run typecheck
npm run snapshot   # writes to data/ and README.md
```

## License

[MIT](LICENSE)
