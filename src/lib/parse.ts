import type { CleanStreamEntry, StreamEntry } from "./types";

const MIN_LISTEN_MS = 30_000;

/**
 * Filters out podcast/null entries and plays under 30 seconds,
 * returning valid music listens sorted chronologically by timestamp.
 */
export function cleanHistory(entries: StreamEntry[]): CleanStreamEntry[] {
  const cleaned: CleanStreamEntry[] = [];

  for (const entry of entries) {
    if (
      !entry.master_metadata_track_name ||
      !entry.master_metadata_album_artist_name ||
      entry.ms_played < MIN_LISTEN_MS
    ) {
      continue;
    }

    cleaned.push(entry as CleanStreamEntry);
  }

  cleaned.sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
  return cleaned;
}
