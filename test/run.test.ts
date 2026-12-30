import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { run } from "../src/run.ts";
import type { Repo } from "../src/types.ts";

let root: string;
const README = "# Mine\n<!-- trends:start -->\nold\n<!-- trends:end -->\nfooter\n";

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "trend-ledger-"));
  await writeFile(join(root, "README.md"), README);
  await writeFile(join(root, "trend-ledger.config.json"), JSON.stringify({ topics: ["ai", "tools"] }));
});
afterEach(() => rm(root, { recursive: true }));

const repo = (id: number, stars: number): Repo => ({ id, name: `o/r${id}`, stars, language: "Go", description: "d" });
const take = (date: string, repos: Repo[], repositoryId?: string) =>
  run({ root, date, repositoryId, fetchTopic: async () => repos });
const readme = () => readFile(join(root, "README.md"), "utf8");

test("saves snapshots and reports growth on the second day", async () => {
  assert.equal(await take("2026-01-01", [repo(1, 100), repo(2, 50)]), true);
  assert.match(await readme(), /not enough history yet/);
  await take("2026-01-02", [repo(1, 110), repo(2, 90)]);
  const text = await readme();
  assert.match(text, /\| 1 \| \[o\/r2\]\(https:\/\/github.com\/o\/r2\) \| \+40 \| 90 \|/);
  assert.match(text, /footer\n$/);
  assert.deepEqual(await readdir(join(root, "data/ai")), ["2026-01-01.json", "2026-01-02.json"]);
});

test("custom windows keep their order and limit each table after ranking", async () => {
  const config = { topics: ["tools"], tableSize: 1, windows: [4, 2] };
  await writeFile(join(root, "trend-ledger.config.json"), JSON.stringify(config));
  await take("2026-01-01", [repo(1, 10), repo(2, 10)]);
  await take("2026-01-03", [repo(1, 12), repo(2, 40)]);
  await take("2026-01-05", [repo(1, 30), repo(2, 45)]);
  const text = await readme();
  assert.deepEqual(text.match(/^\*\*.+$/gm), ["**4 days** (since 2026-01-01)", "**2 days** (since 2026-01-03)"]);
  assert.deepEqual(text.match(/\[o\/r\d\]/g), ["[o/r2]", "[o/r1]"]);
});

test("writes nothing when no data changed", async () => {
  await take("2026-01-01", [repo(1, 100)]);
  assert.equal(await take("2026-01-02", [repo(1, 100)]), false);
  assert.deepEqual(await readdir(join(root, "data/ai")), ["2026-01-01.json"]);
});

test("a failed topic leaves no partial data", async () => {
  const failing = run({
    root,
    date: "2026-01-01",
    repositoryId: "1",
    fetchTopic: async (topic) => {
      if (topic === "tools") throw new Error("down");
      return [repo(1, 1)];
    },
  });
  await assert.rejects(failing, /down/);
  await assert.rejects(readdir(join(root, "data")));
  assert.equal(await readme(), README);
});

test("rejects empty and suspiciously small results", async () => {
  await assert.rejects(take("2026-01-01", []), /No repositories found/);
  await take("2026-01-01", [repo(1, 9), repo(2, 8), repo(3, 7)]);
  await assert.rejects(take("2026-01-02", [repo(1, 10)]), /suspicious/);
  assert.deepEqual(await readdir(join(root, "data/ai")), ["2026-01-01.json"]);
});

test("a copy made from the template starts its own history", async () => {
  await take("2026-01-01", [repo(1, 1)], "100");
  await take("2026-01-02", [repo(1, 2)], "100");
  assert.equal((await readdir(join(root, "data/ai"))).length, 2);
  await take("2026-01-03", [repo(1, 3)], "200");
  assert.deepEqual(await readdir(join(root, "data/ai")), ["2026-01-03.json"]);
});
