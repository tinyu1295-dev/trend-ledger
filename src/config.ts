import type { Config } from "./types.ts";

const TOPIC = /^[a-z0-9][a-z0-9-]{0,49}$/;
const MAX_TOPICS = 5;
const MAX_WINDOW_DAYS = 36_500; // Keep date arithmetic within a century of the snapshot.

/** Topics become search terms and folder names, so they are validated strictly. */
export function parseConfig(text: string): Config {
  const raw = JSON.parse(text) as Partial<Config> | null;
  const topics = raw?.topics;
  if (!Array.isArray(topics) || topics.length === 0 || topics.length > MAX_TOPICS) {
    throw new Error(`Config: "topics" must list 1 to ${MAX_TOPICS} GitHub topics.`);
  }
  for (const topic of topics) {
    if (typeof topic !== "string" || !TOPIC.test(topic)) {
      throw new Error(`Config: ${JSON.stringify(topic)} is not a valid GitHub topic (use lowercase letters, numbers and hyphens).`);
    }
  }
  if (new Set(topics).size !== topics.length) {
    throw new Error("Config: each topic may only be listed once.");
  }
  const author = raw?.commitAuthor ?? null;
  if (author !== null && !(isLine(author.name) && isLine(author.email) && author.email.includes("@"))) {
    throw new Error('Config: "commitAuthor" must be null or have a "name" and an "email".');
  }
  const { tableSize = 10, windows = [1, 7] } = raw ?? {};
  if (!Number.isSafeInteger(tableSize) || tableSize < 1) {
    throw new Error('Config: "tableSize" must be a positive integer.');
  }
  if (!Array.isArray(windows) || windows.length === 0 ||
      windows.some((days) => !Number.isInteger(days) || days < 1 || days > MAX_WINDOW_DAYS)) {
    throw new Error(`Config: "windows" must list one or more whole numbers of days from 1 to ${MAX_WINDOW_DAYS}.`);
  }
  if (new Set(windows).size !== windows.length) {
    throw new Error('Config: each number of days in "windows" may only be listed once.');
  }
  return { topics, commitAuthor: author, tableSize, windows };
}

function isLine(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "" && !/[\r\n]/.test(value);
}
