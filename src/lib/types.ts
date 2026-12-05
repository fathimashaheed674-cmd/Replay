export interface StreamEntry {
  ts: string;
  ms_played: number;
  master_metadata_track_name: string | null;
  master_metadata_album_artist_name: string | null;
  master_metadata_album_album_name: string | null;
  skipped: boolean | null;
  shuffle: boolean;
  platform: string;
  reason_start: string;
  reason_end: string;
}

export interface CleanStreamEntry extends StreamEntry {
  master_metadata_track_name: string;
  master_metadata_album_artist_name: string;
}

export interface OverviewStats {
  totalHours: number;
  uniqueArtists: number;
  uniqueTracks: number;
  firstPlayDate: string | null;
  lastPlayDate: string | null;
}

export type RankMetric = "plays" | "hours";

export interface TopArtist {
  artist: string;
  plays: number;
  hours: number;
}

export interface TopTrack {
  track: string;
  artist: string;
  plays: number;
  hours: number;
}

export interface MonthlyHoursPoint {
  month: string;
  hours: number;
}

export interface YearlyArtistRow {
  year: string;
  Other: number;
  [artist: string]: string | number;
}

export interface ArtistsByYearResult {
  artists: string[];
  data: YearlyArtistRow[];
}
