import { z } from "zod";

export type LeaderboardEntry = {
    id: string;
    name: string;
    score: number;
    streak: number;
    createdAt: string;
};

export type NewLeaderboardEntry = Omit<LeaderboardEntry, "id" | "createdAt">;

export interface LeaderboardRepository {
    load: () => LeaderboardEntry[];
    save: (entries: LeaderboardEntry[]) => void;
    add: (entry: NewLeaderboardEntry) => LeaderboardEntry[];
}

const LeaderboardEntrySchema = z.object({
    id: z.string(),
    name: z.string(),
    score: z.number(),
    streak: z.number(),
    createdAt: z.string(),
});

const LeaderboardSchema = z.array(LeaderboardEntrySchema);

const LEADERBOARD_LIMIT = 5;
const DEFAULT_LEADERBOARD_KEY = "hand-betting-game-leaderboard";

export function createLocalStorageLeaderboardRepository(
    storage: Storage | undefined,
    key = DEFAULT_LEADERBOARD_KEY,
): LeaderboardRepository {
    const repository: LeaderboardRepository = {
        load: () => {
            if (!storage) {
                return [];
            }

            const rawValue = storage.getItem(key);

            if (!rawValue) {
                return [];
            }

            try {
                const parsedValue: unknown = JSON.parse(rawValue);
                const parsedEntries = LeaderboardSchema.safeParse(parsedValue);

                if (!parsedEntries.success) {
                    return [];
                }

                return sortAndLimitEntries(parsedEntries.data);
            } catch {
                return [];
            }
        },
        save: (entries) => {
            if (!storage) {
                return;
            }

            storage.setItem(key, JSON.stringify(sortAndLimitEntries(entries)));
        },
        add: (entry) => {
            const nextEntries = sortAndLimitEntries([
                ...repository.load(),
                {
                    ...entry,
                    name: normalizeName(entry.name),
                    id: crypto.randomUUID(),
                    createdAt: new Date().toISOString(),
                },
            ]);

            repository.save(nextEntries);
            return nextEntries;
        },
    };

    return repository;
}

function sortAndLimitEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
    return [...entries]
        .sort((first, second) => {
            if (second.score !== first.score) {
                return second.score - first.score;
            }

            return second.streak - first.streak;
        })
        .slice(0, LEADERBOARD_LIMIT);
}

function normalizeName(name: string): string {
    const normalizedName = name.trim();
    return normalizedName.length > 0 ? normalizedName.slice(0, 18) : "Player";
}
