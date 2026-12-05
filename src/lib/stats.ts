import type {
  ArtistsByYearResult,
  MonthlyHoursPoint,
  OverviewStats,
  RankMetric,
  StreamEntry,
  TopArtist,
  TopTrack,
  YearlyArtistRow,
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

/**
 * Returns total hours listened for every month from the first play to the last
 * play (UTC), including months with 0 hours.
 */
export function getMonthlyHours(entries: StreamEntry[]): MonthlyHoursPoint[] {
  if (entries.length === 0) return [];

  const monthMs = new Map<string, number>();
  let minTime = Infinity;
  let maxTime = -Infinity;

  for (const entry of entries) {
    const time = Date.parse(entry.ts);
    if (Number.isNaN(time)) continue;

    if (time < minTime) minTime = time;
    if (time > maxTime) maxTime = time;

    const d = new Date(time);
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
    monthMs.set(key, (monthMs.get(key) ?? 0) + entry.ms_played);
  }

  if (!Number.isFinite(minTime) || !Number.isFinite(maxTime)) return [];

  const start = new Date(minTime);
  const end = new Date(maxTime);
  let curYear = start.getUTCFullYear();
  let curMonth = start.getUTCMonth();
  const endYear = end.getUTCFullYear();
  const endMonth = end.getUTCMonth();

  const result: MonthlyHoursPoint[] = [];
  while (curYear < endYear || (curYear === endYear && curMonth <= endMonth)) {
    const key = `${curYear}-${String(curMonth + 1).padStart(2, "0")}`;
    result.push({
      month: key,
      hours: roundHours(monthMs.get(key) ?? 0),
    });

    curMonth += 1;
    if (curMonth > 11) {
      curMonth = 0;
      curYear += 1;
    }
  }

  return result;
}

/**
 * Returns yearly listening hours broken down by the overall top N artists
 * plus an "Other" bucket so each year's stacked bar is comparable.
 */
export function getArtistsByYear(
  entries: StreamEntry[],
  topN = 5
): ArtistsByYearResult {
  if (entries.length === 0) {
    return { artists: [], data: [] };
  }

  const overallTop = getTopArtists(entries, "all", topN, "hours");
  const topArtistNames = overallTop.map((item) => item.artist);
  const topSet = new Set(topArtistNames);

  const years = getYears(entries);
  const yearMap = new Map<number, Map<string, number>>();
  const otherMap = new Map<number, number>();

  for (const y of years) {
    yearMap.set(y, new Map<string, number>());
    otherMap.set(y, 0);
  }

  for (const entry of entries) {
    const year = getEntryYear(entry.ts);
    const artist = entry.master_metadata_album_artist_name;
    if (year === null || !artist) continue;

    if (topSet.has(artist)) {
      const artistHoursMap = yearMap.get(year);
      if (artistHoursMap) {
        artistHoursMap.set(
          artist,
          (artistHoursMap.get(artist) ?? 0) + entry.ms_played
        );
      }
    } else {
      otherMap.set(year, (otherMap.get(year) ?? 0) + entry.ms_played);
    }
  }

  const data: YearlyArtistRow[] = years.map((y) => {
    const artistHoursMap = yearMap.get(y);
    const row: YearlyArtistRow = {
      year: String(y),
      Other: roundHours(otherMap.get(y) ?? 0),
    };
    for (const name of topArtistNames) {
      row[name] = roundHours(artistHoursMap?.get(name) ?? 0);
    }
    return row;
  });

  return { artists: topArtistNames, data };
}
