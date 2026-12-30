export interface Repo {
  id: number;
  name: string;
  stars: number;
  language: string | null;
  description: string | null;
}

/** History files keep only what growth calculations need, so the repo stays small. */
export type SnapshotRepo = Pick<Repo, "id" | "name" | "stars">;

export interface Snapshot {
  date: string;
  topic: string;
  repos: SnapshotRepo[];
}

export interface CommitAuthor {
  name: string;
  email: string;
}

export interface Config {
  topics: string[];
  commitAuthor: CommitAuthor | null;
  tableSize: number;
  windows: number[];
}
