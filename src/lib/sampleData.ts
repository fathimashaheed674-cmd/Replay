import type { StreamEntry } from "./types";

interface ArtistCatalogItem {
  artist: string;
  album: string;
  tracks: string[];
  /** Relative listening weight per year: [year0, year1, year2] */
  yearWeights: [number, number, number];
}

/**
 * 40 real artists with tracks and shifting popularity across 3 years
 * so each year has a distinct set of dominant artists.
 */
const ARTIST_CATALOG: ArtistCatalogItem[] = [
  // Year 1 (2023) heavyweights
  { artist: "Frank Ocean", album: "Blonde", tracks: ["Nights", "Pink + White", "Self Control", "Ivy"], yearWeights: [9, 4, 2] },
  { artist: "SZA", album: "SOS", tracks: ["Kill Bill", "Snooze", "Low", "Shirt"], yearWeights: [9, 5, 3] },
  { artist: "Kendrick Lamar", album: "good kid, m.A.A.d city", tracks: ["Money Trees", "Swimming Pools", "Bitch, Don't Kill My Vibe"], yearWeights: [8, 4, 6] },
  { artist: "Tyler, The Creator", album: "IGOR", tracks: ["EARFQUAKE", "NEW MAGIC WAND", "ARE WE STILL FRIENDS?"], yearWeights: [8, 3, 4] },
  { artist: "Phoebe Bridgers", album: "Punisher", tracks: ["Kyoto", "Motion Sickness", "I Know the End"], yearWeights: [8, 3, 2] },
  { artist: "Tame Impala", album: "Currents", tracks: ["The Less I Know The Better", "Let It Happen", "Eventually"], yearWeights: [7, 4, 2] },
  { artist: "Arctic Monkeys", album: "AM", tracks: ["Do I Wanna Know?", "505", "R U Mine?"], yearWeights: [7, 3, 2] },
  { artist: "Mac Miller", album: "Swimming", tracks: ["Self Care", "Ladders", "2009"], yearWeights: [7, 4, 3] },
  { artist: "Lana Del Rey", album: "Norman Fucking Rockwell!", tracks: ["Mariners Apartment Complex", "Venice Bitch", "Cinnamon Girl"], yearWeights: [7, 4, 3] },
  { artist: "boygenius", album: "the record", tracks: ["Not Strong Enough", "Cool About It", "$20"], yearWeights: [8, 2, 1] },
  { artist: "Steve Lacy", album: "Gemini Rights", tracks: ["Bad Habit", "Static", "Dark Red"], yearWeights: [7, 3, 2] },
  { artist: "Paramore", album: "This Is Why", tracks: ["This Is Why", "Running Out of Time", "Hard Times"], yearWeights: [6, 3, 2] },
  { artist: "The Strokes", album: "Is This It", tracks: ["Last Nite", "Someday", "The Adults Are Talking"], yearWeights: [6, 4, 3] },

  // Year 2 (2024) heavyweights
  { artist: "Charli xcx", album: "BRAT", tracks: ["360", "Von dutch", "Apple", "Sympathy is a knife"], yearWeights: [2, 10, 4] },
  { artist: "Chappell Roan", album: "The Rise and Fall of a Midwest Princess", tracks: ["Good Luck, Babe!", "HOT TO GO!", "Pink Pony Club"], yearWeights: [1, 10, 5] },
  { artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", tracks: ["BIRDS OF A FEATHER", "LUNCH", "CHIHIRO"], yearWeights: [3, 9, 5] },
  { artist: "Sabrina Carpenter", album: "Short n' Sweet", tracks: ["Espresso", "Please Please Please", "Taste"], yearWeights: [1, 9, 4] },
  { artist: "Vampire Weekend", album: "Only God Was Above Us", tracks: ["Capricorn", "Classical", "Harmony Hall"], yearWeights: [2, 8, 4] },
  { artist: "Fontaines D.C.", album: "Romance", tracks: ["Starburster", "Favourite", "Here's the Thing"], yearWeights: [1, 8, 5] },
  { artist: "Kaytranada", album: "TIMELESS", tracks: ["Witchy", "10%", "Snap My Finger"], yearWeights: [3, 8, 4] },
  { artist: "Clairo", album: "Charm", tracks: ["Sexy to Someone", "Juna", "Bags"], yearWeights: [3, 8, 5] },
  { artist: "Magdalena Bay", album: "Imaginal Disk", tracks: ["Image", "Death & Romance", "Killshot"], yearWeights: [1, 7, 5] },
  { artist: "Jamie xx", album: "In Waves", tracks: ["Treat Each Other Right", "Baddy On The Floor", "Loud Places"], yearWeights: [2, 7, 4] },
  { artist: "Fred again..", album: "Actual Life 3", tracks: ["Delilah (pull me out of this)", "leavemealone", "ten"], yearWeights: [4, 7, 3] },
  { artist: "Mitski", album: "The Land Is Inhospitable and So Are We", tracks: ["My Love Mine All Mine", "Washing Machine Heart", "Nobody"], yearWeights: [4, 7, 3] },
  { artist: "Khruangbin", album: "A LA SALA", tracks: ["A Love International", "Time (You and I)", "White Gloves"], yearWeights: [3, 7, 4] },

  // Year 3 (2025) heavyweights
  { artist: "Doechii", album: "Alligator Bites Never Heal", tracks: ["DENIAL IS A RIVER", "NISSAN ALTIMA", "CATFISH"], yearWeights: [1, 4, 10] },
  { artist: "Bad Bunny", album: "DeBÍ TiRAR MáS FOToS", tracks: ["DtMF", "BAILE INoLVIDABLE", "Tití Me Preguntó"], yearWeights: [3, 3, 10] },
  { artist: "FKA twigs", album: "EUSEXUA", tracks: ["Eusexua", "Perfect Stranger", "Cellophane"], yearWeights: [2, 3, 9] },
  { artist: "The Weeknd", album: "Hurry Up Tomorrow", tracks: ["São Paulo", "Blinding Lights", "After Hours"], yearWeights: [3, 3, 9] },
  { artist: "Radiohead", album: "In Rainbows", tracks: ["Weird Fishes / Arpeggi", "Nude", "Reckoner"], yearWeights: [4, 4, 8] },
  { artist: "Fleetwood Mac", album: "Rumours", tracks: ["Dreams", "The Chain", "Go Your Own Way"], yearWeights: [3, 4, 8] },
  { artist: "Stevie Wonder", album: "Songs in the Key of Life", tracks: ["Sir Duke", "As", "Isn't She Lovely"], yearWeights: [2, 3, 8] },
  { artist: "Marvin Gaye", album: "What's Going On", tracks: ["What's Going On", "Mercy Mercy Me", "Inner City Blues"], yearWeights: [2, 3, 7] },
  { artist: "Daft Punk", album: "Discovery", tracks: ["Digital Love", "Something About Us", "One More Time"], yearWeights: [3, 4, 7] },
  { artist: "Parcels", album: "Day/Night", tracks: ["Tieduprightnow", "Lightenup", "Overnight"], yearWeights: [2, 4, 7] },
  { artist: "Nujabes", album: "Modal Soul", tracks: ["Feather", "Luv(sic.) pt3", "Reflection Eternal"], yearWeights: [2, 3, 7] },
  { artist: "Little Simz", album: "NO THANK YOU", tracks: ["Gorilla", "Introvert", "Point and Kill"], yearWeights: [3, 4, 7] },
  { artist: "Solange", album: "A Seat at the Table", tracks: ["Cranes in the Sky", "Don't Touch My Hair", "Almeda"], yearWeights: [3, 3, 6] },
  { artist: "Anderson .Paak", album: "Malibu", tracks: ["Come Down", "Am I Wrong", "The Season / Carry Me"], yearWeights: [3, 4, 6] },
];

const PLATFORMS = ["ios", "osx", "android", "web_player"];

/**
 * Deterministic Mulberry32 PRNG so sample history is identical on every run.
 */
function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeightedArtist(
  rng: () => number,
  yearIndex: 0 | 1 | 2
): ArtistCatalogItem {
  let totalWeight = 0;
  for (const item of ARTIST_CATALOG) {
    totalWeight += item.yearWeights[yearIndex];
  }
  let target = rng() * totalWeight;
  for (const item of ARTIST_CATALOG) {
    target -= item.yearWeights[yearIndex];
    if (target <= 0) {
      return item;
    }
  }
  return ARTIST_CATALOG[ARTIST_CATALOG.length - 1];
}

function pickEveningHeavyHour(rng: () => number): number {
  const roll = rng();
  if (roll < 0.55) {
    // 18:00 - 23:59 (55% of plays in the evening)
    return 18 + Math.floor(rng() * 6);
  }
  if (roll < 0.85) {
    // 12:00 - 17:59 (30% in the afternoon)
    return 12 + Math.floor(rng() * 6);
  }
  if (roll < 0.95) {
    // 07:00 - 11:59 (10% in the morning)
    return 7 + Math.floor(rng() * 5);
  }
  // 00:00 - 06:59 (5% late night)
  return Math.floor(rng() * 7);
}

/**
 * Generates ~15,000 realistic Spotify Extended Streaming History entries
 * spanning 2023-2025 with seeded randomness, shifting yearly tastes,
 * evening/weekend listening bias, skipped plays, and podcast entries.
 */
export function generateSampleHistory(): StreamEntry[] {
  const TOTAL_ENTRIES = 15_000;
  const rng = createSeededRng(20250412);
  const startUtc = Date.UTC(2023, 0, 1, 0, 0, 0);
  const totalDays = 365 * 3; // 2023, 2024, 2025

  const entries: StreamEntry[] = new Array(TOTAL_ENTRIES);

  for (let i = 0; i < TOTAL_ENTRIES; i++) {
    // Pick a day, biasing toward weekends (Sat=6, Sun=0)
    let dayOffset = Math.floor(rng() * totalDays);
    let candidateDate = new Date(startUtc + dayOffset * 86_400_000);
    const dayOfWeek = candidateDate.getUTCDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6 && rng() < 0.35) {
      // Shift 35% of weekday picks onto the nearest Saturday/Sunday
      const shiftToWeekend = 6 - dayOfWeek;
      dayOffset = Math.min(totalDays - 1, dayOffset + shiftToWeekend);
      candidateDate = new Date(startUtc + dayOffset * 86_400_000);
    }

    const hour = pickEveningHeavyHour(rng);
    const minute = Math.floor(rng() * 60);
    const second = Math.floor(rng() * 60);
    candidateDate.setUTCHours(hour, minute, second, 0);

    const year = candidateDate.getUTCFullYear();
    const yearIndex: 0 | 1 | 2 = year <= 2023 ? 0 : year === 2024 ? 1 : 2;
    const platform = PLATFORMS[Math.floor(rng() * PLATFORMS.length)];
    const shuffle = rng() < 0.42;

    // ~1.8% podcast entries with null track metadata
    if (rng() < 0.018) {
      entries[i] = {
        ts: candidateDate.toISOString(),
        ms_played: 180_000 + Math.floor(rng() * 1_800_000),
        master_metadata_track_name: null,
        master_metadata_album_artist_name: null,
        master_metadata_album_album_name: null,
        skipped: false,
        shuffle: false,
        platform,
        reason_start: "clickrow",
        reason_end: "endplay",
      };
      continue;
    }

    const catalogItem = pickWeightedArtist(rng, yearIndex);
    const track =
      catalogItem.tracks[Math.floor(rng() * catalogItem.tracks.length)];

    // ~10% skipped plays (under 30 seconds)
    const isSkipped = rng() < 0.1;
    const msPlayed = isSkipped
      ? 2_000 + Math.floor(rng() * 24_000)
      : 135_000 + Math.floor(rng() * 145_000);

    entries[i] = {
      ts: candidateDate.toISOString(),
      ms_played: msPlayed,
      master_metadata_track_name: track,
      master_metadata_album_artist_name: catalogItem.artist,
      master_metadata_album_album_name: catalogItem.album,
      skipped: isSkipped,
      shuffle,
      platform,
      reason_start: shuffle ? "trackdone" : "clickrow",
      reason_end: isSkipped ? "fwdbtn" : "trackdone",
    };
  }

  return entries;
}
