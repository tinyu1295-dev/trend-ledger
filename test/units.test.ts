import assert from "node:assert/strict";
import { test } from "node:test";
import { parseConfig } from "../src/config.ts";
import { fetchTopic } from "../src/github.ts";
import { fastestGrowing, pickBaseline } from "../src/growth.ts";
import { clean, replaceReport } from "../src/readme.ts";
import { serialize } from "../src/store.ts";

test("config rejects unsafe or missing topics", () => {
  assert.deepEqual(parseConfig('{"topics":["ai-agents"]}'), {
    topics: ["ai-agents"], commitAuthor: null, tableSize: 10, windows: [1, 7],
  });
  for (const topics of [[], ["../x"], ["a b"], ["AI"], ["a", "a"], "ai", [1]]) {
    assert.throws(() => parseConfig(JSON.stringify({ topics })), /Config/);
  }
  assert.throws(() => parseConfig('{"topics":["ai"],"commitAuthor":{"name":"x"}}'), /commitAuthor/);
});

test("report options default independently and reject invalid values", () => {
  const config = (options: object) => parseConfig(JSON.stringify({ topics: ["tools"], ...options }));
  assert.deepEqual(config({ tableSize: 3 }).windows, [1, 7]);
  assert.equal(config({ windows: [14] }).tableSize, 10);
  for (const tableSize of [0, -1, 1.5, "2", null, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => config({ tableSize }), /tableSize/);
  }
  for (const windows of [null, 1, [], [0], [1, -7], [1.5], ["2"], [2, 2], [Number.MAX_SAFE_INTEGER]]) {
    assert.throws(() => config({ windows }), /windows/);
  }
});

test("baseline tolerates a missed run but not a long gap", () => {
  assert.equal(pickBaseline(["2026-01-01", "2026-01-09"], "2026-01-10", 1), "2026-01-09");
  assert.equal(pickBaseline(["2026-01-08"], "2026-01-10", 1), "2026-01-08");
  assert.equal(pickBaseline(["2026-01-01"], "2026-01-10", 1), undefined);
  assert.equal(pickBaseline(["2026-01-10"], "2026-01-10", 1), undefined);
});

test("growth follows renames and ignores new or shrinking repos", () => {
  const repo = (id: number, name: string, stars: number) => ({ id, name, stars, language: null, description: null });
  const baseline = { date: "2026-01-01", topic: "ai", repos: [{ id: 1, name: "a/old", stars: 5 }, { id: 2, name: "a/b", stars: 9 }] };
  const growth = fastestGrowing([repo(1, "a/new", 8), repo(2, "a/b", 7), repo(3, "a/c", 99)], baseline, 10);
  assert.deepEqual(growth.map((g) => [g.repo.name, g.gained]), [["a/new", 3]]);
});

test("descriptions become safe single-line text", () => {
  assert.equal(clean("a | b\n<img> [x](y)"), "a \\| b &lt;img&gt; \\[x\\](y)");
  assert.equal([...clean("🚀".repeat(200))].length, 90);
});

test("README without markers is rejected", () => {
  assert.throws(() => replaceReport("# hi", "x"), /must contain/);
});

test("snapshots are valid JSON", () => {
  const snapshot = { date: "2026-01-01", topic: "ai", repos: [{ id: 1, name: "a/b", stars: 2 }] };
  assert.deepEqual(JSON.parse(serialize(snapshot)), snapshot);
});

const item = { id: 1, full_name: "a/b", stargazers_count: 5, language: "Go", description: null };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

test("search retries temporary failures and removes duplicates", async () => {
  const replies = [reply({}, 502), reply({ incomplete_results: true, items: [] }), reply({ items: [item] }), reply({ items: [item] })];
  const urls: string[] = [];
  const fake = async (url: unknown) => (urls.push(String(url)), replies.shift()!);
  const repos = await fetchTopic("ai", "2026-04-01", { fetch: fake as typeof fetch, retryDelayMs: 0 });
  assert.equal(repos.length, 1);
  assert.match(urls.at(-1)!, /created%3A%3E%3D2026-01-01/);
});

test("search fails on permanent errors and malformed data", async () => {
  let calls = 0;
  const denied = async () => (calls++, reply({}, 422));
  await assert.rejects(fetchTopic("ai", "2026-04-01", { fetch: denied as typeof fetch }), /HTTP 422/);
  assert.equal(calls, 1);
  const odd = async () => reply({ items: [{ ...item, full_name: "a/b](evil)" }] });
  await assert.rejects(fetchTopic("ai", "2026-04-01", { fetch: odd as typeof fetch }), /unexpected format/);
});
