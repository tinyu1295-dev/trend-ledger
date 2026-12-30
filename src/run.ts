import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseConfig } from "./config.ts";
import { fastestGrowing, pickBaseline } from "./growth.ts";
import { renderReport, replaceReport, type TopicReport, type Window } from "./readme.ts";
import { Store } from "./store.ts";
import type { Repo, Snapshot } from "./types.ts";

export interface RunOptions {
  root: string;
  date: string;
  /** Set on GitHub Actions; leave out locally to keep the existing history. */
  repositoryId?: string | undefined;
  fetchTopic: (topic: string, date: string) => Promise<Repo[]>;
  log?: (message: string) => void;
}

/** Returns true when a new snapshot was written. */
export async function run({ root, date, repositoryId, fetchTopic, log = () => {} }: RunOptions): Promise<boolean> {
  const config = parseConfig(await readFile(join(root, "trend-ledger.config.json"), "utf8"));
  const readmePath = join(root, "README.md");
  const readme = await readFile(readmePath, "utf8");
  replaceReport(readme, ""); // Fail before fetching if the markers are missing.

  // Fetch everything first, so a failure never leaves a half-written snapshot.
  const fetched = new Map<string, Repo[]>();
  for (const topic of config.topics) {
    const repos = await fetchTopic(topic, date);
    if (repos.length === 0) throw new Error(`No repositories found for topic "${topic}". Check the spelling.`);
    fetched.set(topic, repos);
    log(`${topic}: ${repos.length} repos`);
  }

  const store = new Store(join(root, "data"));
  if (repositoryId && (await store.claim(repositoryId))) log("Started a new history for this repository.");

  const snapshots: Snapshot[] = [];
  let changed = false;
  for (const [topic, repos] of fetched) {
    const snapshot: Snapshot = { date, topic, repos: repos.map(({ id, name, stars }) => ({ id, name, stars })) };
    const latest = (await store.dates(topic)).at(-1);
    const previous = latest === undefined ? undefined : await store.read(topic, latest);
    if (previous && repos.length < previous.repos.length / 2) {
      throw new Error(`Topic "${topic}" returned ${repos.length} repos, down from ${previous.repos.length}. Not saving a suspicious snapshot.`);
    }
    if (JSON.stringify(previous?.repos) !== JSON.stringify(snapshot.repos)) changed = true;
    snapshots.push(snapshot);
  }
  if (!changed) {
    log("Nothing changed since the last snapshot.");
    return false;
  }

  for (const snapshot of snapshots) await store.write(snapshot);

  const reports: TopicReport[] = [];
  for (const [topic, repos] of fetched) {
    const dates = await store.dates(topic);
    const windows: Window[] = [];
    for (const days of config.windows) {
      const baseline = pickBaseline(dates, date, days);
      const growth = baseline ? fastestGrowing(repos, await store.read(topic, baseline), config.tableSize) : [];
      windows.push({ days, baseline, growth });
    }
    reports.push({ topic, windows });
  }
  await writeFile(readmePath, replaceReport(readme, renderReport(date, reports)));
  log(`Saved snapshot for ${date}.`);
  return true;
}
