import JSZip from "jszip";
import type { StreamEntry } from "./types";

const AUDIO_HISTORY_FILENAME = /^Streaming_History_Audio.*\.json$/i;

function getBaseName(path: string): string {
  const parts = path.split(/[/\\]/);
  return parts[parts.length - 1] ?? path;
}

function isValidStreamEntry(item: unknown): item is StreamEntry {
  if (typeof item !== "object" || item === null || Array.isArray(item)) {
    return false;
  }
  const record = item as Record<string, unknown>;
  return typeof record.ts === "string" && typeof record.ms_played === "number";
}

function parseSpotifyJson(rawText: string, fileName: string): StreamEntry[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error(
      `Could not read "${fileName}" — it isn't valid JSON.`
    );
  }

  if (!Array.isArray(parsed)) {
    throw new Error(
      `"${fileName}" doesn't match Spotify's streaming history format (expected a list of plays).`
    );
  }

  for (let i = 0; i < parsed.length; i++) {
    if (!isValidStreamEntry(parsed[i])) {
      throw new Error(
        `"${fileName}" is missing required Spotify fields ("ts" and "ms_played").`
      );
    }
  }

  return parsed;
}

/**
 * Reads a Spotify Extended Streaming History .zip or one or more .json files
 * entirely in the browser and returns the merged StreamEntry array.
 */
export async function readSpotifyFiles(files: File[]): Promise<StreamEntry[]> {
  if (!files || files.length === 0) {
    throw new Error("Please select a Spotify .zip or .json file first.");
  }

  const allEntries: StreamEntry[] = [];

  for (const file of files) {
    const lowerName = file.name.toLowerCase();

    if (lowerName.endsWith(".zip")) {
      let zip: JSZip;
      try {
        zip = await JSZip.loadAsync(file);
      } catch {
        throw new Error(
          `Could not open "${file.name}". Make sure it is a valid .zip archive.`
        );
      }

      const audioEntries = Object.values(zip.files).filter((zipEntry) => {
        if (zipEntry.dir) return false;
        if (zipEntry.name.startsWith("__MACOSX/")) return false;
        return AUDIO_HISTORY_FILENAME.test(getBaseName(zipEntry.name));
      });

      if (audioEntries.length === 0) {
        throw new Error(
          `No Streaming_History_Audio .json files were found inside "${file.name}".`
        );
      }

      for (const zipEntry of audioEntries) {
        const text = await zipEntry.async("string");
        const entries = parseSpotifyJson(text, getBaseName(zipEntry.name));
        allEntries.push(...entries);
      }
    } else if (lowerName.endsWith(".json")) {
      const text = await file.text();
      const entries = parseSpotifyJson(text, file.name);
      allEntries.push(...entries);
    } else {
      throw new Error(
        `"${file.name}" is not supported. Please upload a .zip or .json file.`
      );
    }
  }

  if (allEntries.length === 0) {
    throw new Error(
      "Your uploaded file contains no listening history entries."
    );
  }

  return allEntries;
}
