# trend-ledger

[![CI](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/ci.yml/badge.svg)](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/ci.yml)
[![Daily snapshot](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/snapshot.yml/badge.svg)](https://github.com/tinyu1295-dev/trend-ledger/actions/workflows/snapshot.yml)

A daily record of the fastest-growing GitHub repositories in the topics you choose. GitHub shows how many stars a repo has today. This project saves the numbers every day, so you can see what is taking off.

It runs on GitHub Actions, with no server, no personal token and no runtime dependencies.

> **The daily commits are automated.** Commits named `chore(data): automated snapshot …` are made by a scheduled workflow. Everything else is regular development.

## Fastest growing

<!-- trends:start -->
_Last updated: 2026-12-29 (UTC)_

### ai-agents

**1 day** (since 2026-12-28)

| # | Repo | Gained | Stars | Language | About |
|--:|---|--:|--:|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | +2,733 | 222,339 | TypeScript | Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy… |
| 2 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | +1,462 | 57,570 | Go | ARTEX: AI autonomous penetration testing system. Self-hosted, model-agnostic, evidence-ba… |
| 3 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | +632 | 41,709 | Rust | A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headle… |
| 4 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | +629 | 221,651 | JavaScript | Makes your AI agent think like the laziest senior dev in the room. The best code is the c… |
| 5 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | +626 | 331,493 | JavaScript | The agent harness performance optimization system. Skills, instincts, memory, security, a… |
| 6 | [PopostAI/popost](https://github.com/PopostAI/popost) | +597 | 12,982 | TypeScript | Remake viral videos and image posts with AI agents. Turn links from 10+ platforms, includ… |
| 7 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | +593 | 116,133 | TypeScript | Open-source AI video editor: edit your footage, create and remake any video with Claude C… |
| 8 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | +504 | 302,154 | TypeScript | DeepSeek Harness: Everything is a Plugin. |
| 9 | [future-agi/omega](https://github.com/future-agi/omega) | +436 | 7,616 | TypeScript | Next-generation open-source framework for long-running, self-improving autonomous AI agen… |
| 10 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | +426 | 225,352 | TypeScript | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your a… |

**7 days:** not enough history yet.

### developer-tools

**1 day** (since 2026-12-28)

| # | Repo | Gained | Stars | Language | About |
|--:|---|--:|--:|---|---|
| 1 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | +629 | 221,651 | JavaScript | Makes your AI agent think like the laziest senior dev in the room. The best code is the c… |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | +626 | 331,493 | JavaScript | The agent harness performance optimization system. Skills, instincts, memory, security, a… |
| 3 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | +398 | 166,300 | Python | Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowle… |
| 4 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | +337 | 115,280 | JavaScript | Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagr… |
| 5 | [l0ng-ai/openidea](https://github.com/l0ng-ai/openidea) | +286 | 17,849 | TypeScript | Open-source IDE with a workspace for running coding agents in parallel. Code intelligence… |
| 6 | [superplanehq/superplane](https://github.com/superplanehq/superplane) | +243 | 10,986 | Go | Open source workflow engine for building your software factory. |
| 7 | [KettuAI/Kettu](https://github.com/KettuAI/Kettu) | +216 | 3,366 | TypeScript | Beauty is productivity. Claude Code, Codex, OpenCode, Pi and 40+ more coding agents, side… |
| 8 | [superdesigndev/treg](https://github.com/superdesigndev/treg) | +195 | 11,687 | Python | OpenRouter for agent tools. Join community here: https://discord.gg/6mQYYfFMAn |
| 9 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | +190 | 55,890 | Python | 4,028+ reusable AI agent skills for Claude Code, Codex, Cursor and Gemini CLI. AAS Core a… |
| 10 | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | +149 | 91,657 | Rust | CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rus… |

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
| `tableSize` | Maximum rows per table. Optional positive integer, default `10`. |
| `windows` | Comparison periods in days, in display order. Optional, default `[1, 7]`. Use a non-empty list of distinct integers from 1 to 36,500. |
| `commitAuthor` | `null` commits as the repo owner, using their private GitHub `noreply` address. In an organization's repo, set `{ "name": "…", "email": "…" }` instead, with an email linked to your GitHub account. |

For example, to show up to five repositories per table over the last week and the last 30 days, use this `trend-ledger.config.json`:

```json
{ "topics": ["developer-tools"], "tableSize": 5, "windows": [7, 30] }
```

These settings take effect the next time a changed snapshot is saved. Each period needs its own baseline.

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
