import type {
  OverviewStats,
  RankMetric,
  StreamEntry,
  TopArtist,
  TopTrack,
} from "./types";

const MS_PER_HOUR = 3_600_000;

function roundHours(ms: number): number {
  return Math.round((ms / MS_PER_HOUR) * 10) / 10;
}

function getEntryYear(ts: string): number | null {
  const time = Date.parse(ts);
  if (Number.isNaN(time)) return null;
  return new Date(time).getUTCFullYear();
}

function matchesYear(ts: string, year: number | "all"): boolean {
  if (year === "all") return true;
  return getEntryYear(ts) === year;
}

/**
 * Computes overview listening metrics from a list of stream entries.
 */
export function getOverview(entries: StreamEntry[]): OverviewStats {
  if (entries.length === 0) {
    return {
      totalHours: 0,
      uniqueArtists: 0,
      uniqueTracks: 0,
      firstPlayDate: null,
      lastPlayDate: null,
    };
  }

  let totalMs = 0;
  const artists = new Set<string>();
  const tracks = new Set<string>();

  let minTs = Infinity;
  let maxTs = -Infinity;
  let firstPlayDate: string | null = null;
  let lastPlayDate: string | null = null;

  for (const entry of entries) {
    totalMs += entry.ms_played;

    if (entry.master_metadata_album_artist_name) {
      artists.add(entry.master_metadata_album_artist_name);
    }

    if (
      entry.master_metadata_track_name &&
      entry.master_metadata_album_artist_name
    ) {
      tracks.add(
        `${entry.master_metadata_album_artist_name}:::${entry.master_metadata_track_name}`
      );
    }

    const time = Date.parse(entry.ts);
    if (!Number.isNaN(time)) {
      if (time < minTs) {
        minTs = time;
        firstPlayDate = entry.ts;
      }
      if (time > maxTs) {
        maxTs = time;
        lastPlayDate = entry.ts;
      }
    }
  }

  return {
    totalHours: roundHours(totalMs),
    uniqueArtists: artists.size,
    uniqueTracks: tracks.size,
    firstPlayDate,
    lastPlayDate,
  };
}

/**
 * Returns a sorted ascending list of unique years present in the entries.
 */
export function getYears(entries: StreamEntry[]): number[] {
  const years = new Set<number>();
  for (const entry of entries) {
    const year = getEntryYear(entry.ts);
    if (year !== null) {
      years.add(year);
    }
  }
  return Array.from(years).sort((a, b) => a - b);
}

/**
 * Returns the top artists for a given year (or "all"), ranked by plays or hours.
 * Ties are broken alphabetically by artist name.
 */
export function getTopArtists(
  entries: StreamEntry[],
  year: number | "all" = "all",
  limit = 10,
  rankBy: RankMetric = "plays"
): TopArtist[] {
  const map = new Map<string, { plays: number; totalMs: number }>();

  for (const entry of entries) {
    const artist = entry.master_metadata_album_artist_name;
    if (!artist || !matchesYear(entry.ts, year)) continue;

    const existing = map.get(artist);
    if (existing) {
      existing.plays += 1;
      existing.totalMs += entry.ms_played;
    } else {
      map.set(artist, { plays: 1, totalMs: entry.ms_played });
    }
  }

  const list: TopArtist[] = Array.from(map.entries()).map(([artist, agg]) => ({
    artist,
    plays: agg.plays,
    hours: roundHours(agg.totalMs),
  }));

  list.sort((a, b) => {
    const diff = rankBy === "hours" ? b.hours - a.hours : b.plays - a.plays;
    if (diff !== 0) return diff;
    return a.artist.localeCompare(b.artist);
  });

  return list.slice(0, limit);
}

/**
 * Returns the top tracks for a given year (or "all"), ranked by plays or hours.
 * Ties are broken alphabetically by track name, then artist name.
 */
export function getTopTracks(
  entries: StreamEntry[],
  year: number | "all" = "all",
  limit = 10,
  rankBy: RankMetric = "plays"
): TopTrack[] {
  const map = new Map<
    string,
    { track: string; artist: string; plays: number; totalMs: number }
  >();

  for (const entry of entries) {
    const track = entry.master_metadata_track_name;
    const artist = entry.master_metadata_album_artist_name;
    if (!track || !artist || !matchesYear(entry.ts, year)) continue;

    const key = `${artist}:::${track}`;
    const existing = map.get(key);
    if (existing) {
      existing.plays += 1;
      existing.totalMs += entry.ms_played;
    } else {
      map.set(key, { track, artist, plays: 1, totalMs: entry.ms_played });
    }
  }

  const list: TopTrack[] = Array.from(map.values()).map((agg) => ({
    track: agg.track,
    artist: agg.artist,
    plays: agg.plays,
    hours: roundHours(agg.totalMs),
  }));

  list.sort((a, b) => {
    const diff = rankBy === "hours" ? b.hours - a.hours : b.plays - a.plays;
    if (diff !== 0) return diff;
    const trackCmp = a.track.localeCompare(b.track);
    if (trackCmp !== 0) return trackCmp;
    return a.artist.localeCompare(b.artist);
  });

  return list.slice(0, limit);
}
