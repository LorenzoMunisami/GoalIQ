export type PlayerStats = {
  name: string;
  team: string;
  goals: number;
  assists: number;
  xG: number;
  xA: number;
};

type ApiPlayerResponse = {
  player?: {
    name?: string;
  };
  statistics?: Array<{
    team?: {
      name?: string;
    };
    goals?: {
      total?: number;
      assists?: number;
    };
    expected_goals?: number;
    expected_assists?: number;
  }>;
};

const FALLBACK_SCORERS: PlayerStats[] = [
  { name: 'Kylian Mbappé', team: 'France', goals: 8, assists: 2, xG: 6.7, xA: 1.6 },
  { name: 'Lionel Messi', team: 'Argentina', goals: 7, assists: 3, xG: 5.4, xA: 2.1 },
  { name: 'Julian Alvarez', team: 'Argentina', goals: 4, assists: 1, xG: 3.2, xA: 0.8 },
  { name: 'Ousmane Dembélé', team: 'France', goals: 3, assists: 0, xG: 2.9, xA: 0.6 },
];

const FALLBACK_ASSISTERS: PlayerStats[] = [
  { name: 'Lionel Messi', team: 'Argentina', goals: 7, assists: 3, xG: 5.4, xA: 2.1 },
  { name: 'Kylian Mbappé', team: 'France', goals: 8, assists: 2, xG: 6.7, xA: 1.6 },
  { name: 'Ángel Di María', team: 'Argentina', goals: 2, assists: 2, xG: 1.4, xA: 1.3 },
  { name: 'Theo Hernandez', team: 'France', goals: 0, assists: 2, xG: 0.3, xA: 1.4 },
];

function normalizePlayerStats(payload: ApiPlayerResponse[]): PlayerStats[] {
  return payload.map((entry) => {
    const stats = entry.statistics?.[0];
    const goals = stats?.goals?.total ?? 0;
    const assists = stats?.goals?.assists ?? 0;
    const xG = stats?.expected_goals ?? 0;
    const xA = stats?.expected_assists ?? 0;

    return {
      name: entry.player?.name ?? 'Unknown player',
      team: stats?.team?.name ?? 'Unknown team',
      goals,
      assists,
      xG,
      xA,
    };
  });
}

export async function fetchWorldCupStats() {
  const apiKey = import.meta.env.VITE_API_FOOTBALL_KEY;

  if (!apiKey) {
    return {
      scorers: FALLBACK_SCORERS,
      assisters: FALLBACK_ASSISTERS,
      source: 'fallback' as const,
      message: 'Add a VITE_API_FOOTBALL_KEY to load live data from API-Football.',
    };
  }

  try {
    const [scorersResponse, assistersResponse] = await Promise.all([
      fetch('https://v3.football.api-sports.io/players/topscorers?league=1&season=2022', {
        headers: {
          'x-apisports-key': apiKey,
        },
      }),
      fetch('https://v3.football.api-sports.io/players/topassists?league=1&season=2022', {
        headers: {
          'x-apisports-key': apiKey,
        },
      }),
    ]);

    if (!scorersResponse.ok || !assistersResponse.ok) {
      throw new Error('The API request failed.');
    }

    const [scorersData, assistersData] = await Promise.all([
      scorersResponse.json(),
      assistersResponse.json(),
    ]);

    const scorers = normalizePlayerStats(scorersData?.response ?? []);
    const assisters = normalizePlayerStats(assistersData?.response ?? []);

    if (!scorers.length || !assisters.length) {
      throw new Error('No tournament stats were available.');
    }

    return {
      scorers: scorers.slice(0, 4),
      assisters: assisters.slice(0, 4),
      source: 'api' as const,
      message: 'Live World Cup stats from API-Football.',
    };
  } catch {
    return {
      scorers: FALLBACK_SCORERS,
      assisters: FALLBACK_ASSISTERS,
      source: 'fallback' as const,
      message: 'Live data was unavailable, so the dashboard is showing sample World Cup stats.',
    };
  }
}

export async function searchPlayerStats(playerName: string) {
  const apiKey = import.meta.env.VITE_API_FOOTBALL_KEY;

  if (!apiKey || !playerName.trim()) {
    return null;
  }

  const response = await fetch(`https://v3.football.api-sports.io/players?search=${encodeURIComponent(playerName)}`, {
    headers: {
      'x-apisports-key': apiKey,
    },
  });

  if (!response.ok) {
    throw new Error('The player lookup failed.');
  }

  const data = await response.json();
  const player = data?.response?.[0];

  if (!player) {
    return null;
  }

  const stats = player.statistics?.[0];

  return {
    name: player.player?.name ?? 'Unknown player',
    team: stats?.team?.name ?? 'Unknown team',
    goals: stats?.goals?.total ?? 0,
    assists: stats?.goals?.assists ?? 0,
    xG: stats?.expected_goals ?? 0,
    xA: stats?.expected_assists ?? 0,
  };
}
