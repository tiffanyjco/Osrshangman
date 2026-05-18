const BASE = "/api";

function getToken(): string | null {
  return localStorage.getItem("osrs_token");
}

async function apiFetch(path: string, options: RequestInit = {}): Promise<unknown> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error((data as { error?: string }).error ?? "Request failed");
  return data;
}

export interface AuthResponse {
  token: string;
  user: { id: number; username: string };
  stats: PlayerStatsResponse;
  achievements: string[];
}

export interface PlayerStatsResponse {
  xp: number;
  coins: number;
  streak: number;
  bestStreak: number;
  perfects: number;
  totalWords: number;
  hintsUsed: number;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  level: number;
  xp: number;
  streak: number;
  bestStreak: number;
  perfects: number;
  coins: number;
}

export async function register(username: string, password: string): Promise<AuthResponse> {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  }) as Promise<AuthResponse>;
}

export async function login(username: string, password: string): Promise<AuthResponse> {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  }) as Promise<AuthResponse>;
}

export async function syncStats(stats: PlayerStatsResponse & { noHintWins: number }): Promise<void> {
  await apiFetch("/stats", {
    method: "PUT",
    body: JSON.stringify(stats),
  });
}

export async function syncAchievements(keys: string[]): Promise<void> {
  if (keys.length === 0) return;
  await apiFetch("/achievements", {
    method: "POST",
    body: JSON.stringify({ keys }),
  });
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  return apiFetch("/leaderboard") as Promise<LeaderboardEntry[]>;
}
