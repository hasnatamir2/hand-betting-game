import { describe, expect, it } from "vitest";
import { createLocalStorageLeaderboardRepository } from "./storage";

describe("localStorage leaderboard repository", () => {
  it("persists only the top five scores", () => {
    const storage = new MemoryStorage();
    const repository = createLocalStorageLeaderboardRepository(storage);

    repository.add({ name: "A", score: 10, streak: 1 });
    repository.add({ name: "B", score: 60, streak: 1 });
    repository.add({ name: "C", score: 20, streak: 1 });
    repository.add({ name: "D", score: 30, streak: 1 });
    repository.add({ name: "E", score: 50, streak: 1 });
    const entries = repository.add({ name: "F", score: 40, streak: 1 });

    expect(entries).toHaveLength(5);
    expect(entries.map((entry) => entry.name)).toEqual([
      "B",
      "E",
      "F",
      "D",
      "C",
    ]);
    expect(repository.load().map((entry) => entry.score)).toEqual([
      60, 50, 40, 30, 20,
    ]);
  });

  it("uses streak as a tiebreaker and normalizes blank names", () => {
    const storage = new MemoryStorage();
    const repository = createLocalStorageLeaderboardRepository(storage);

    repository.add({ name: "Lower streak", score: 20, streak: 1 });
    const entries = repository.add({ name: "   ", score: 20, streak: 4 });

    expect(entries[0]?.name).toBe("Player");
    expect(entries[0]?.streak).toBe(4);
  });
});

class MemoryStorage implements Storage {
  private readonly values = new Map<string, string>();

  get length(): number {
    return this.values.size;
  }

  clear(): void {
    this.values.clear();
  }

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  key(index: number): string | null {
    return Array.from(this.values.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}
