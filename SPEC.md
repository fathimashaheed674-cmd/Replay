# Music Taste Dashboard: Project Spec

Working name: **Replay** (rename later; pick something memorable)

## 1. The problem
Spotify Wrapped is great but only comes once a year, shows shallow stats, and can't be explored. People want to dig into their own listening history any time, privately, without handing over their account.

## 2. The user
Someone who loves music, has Spotify, and is curious about their own habits. They want to upload one file and get a beautiful, shareable result in under 30 seconds.

## 3. Core promise
Upload your Spotify Extended Streaming History, and everything is processed **in your browser**. No data is uploaded to a server, no login, and nothing is stored. (This is a feature and a great line for the README.)

## 4. Must-have features (v1)
1. **Upload and parse:** drag and drop the Spotify `.zip` (or the JSON files inside). Parse in the browser, handle multiple files, and ignore podcasts and null tracks.
2. **Overview:** total hours listened, unique artists, unique tracks, first and last play date.
3. **Top lists:** top artists and tracks, filterable by year and all-time.
4. **Taste over time:** a chart of top artists per year, or listening hours per month.
5. **Habits:** a listening heatmap (hour of day x day of week) and a skip-rate stat.
6. **Shareable card:** a styled summary card exported as a PNG image.
7. **Demo mode:** a "Try with sample data" button, so anyone visiting the live site can see it working without uploading anything. This is essential for recruiters.

## 5. Later list (do NOT build in v1)
- Accounts and saved stats
- Compare with a friend
- Last.fm import
- Genre analysis (needs an extra API)
- Dark/light theme toggle

## 6. Tech stack (all free)
- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Recharts** for charts
- **JSZip** to read the Spotify zip in the browser
- **html-to-image** for the shareable card PNG
- **Vercel** for hosting, **GitHub** for code
- No database in v1

## 7. Data format (Spotify Extended Streaming History)
Request at: spotify.com/account/privacy -> "Extended streaming history". Can take days to weeks to arrive. Build with sample data meanwhile.

Files look like `Streaming_History_Audio_2021-2023_0.json`, each an array of entries:
- `ts`: timestamp (ISO string)
- `ms_played`: milliseconds played
- `master_metadata_track_name`
- `master_metadata_album_artist_name`
- `master_metadata_album_album_name`
- `skipped`, `shuffle`, `platform`, `reason_start`, `reason_end`
- Podcast entries have null track fields. Filter them out.

Tip: ignore plays under 30 seconds when counting "listens".

## 8. Screens
1. **Landing:** headline, one-line pitch, upload drop zone, "Try sample data" button, privacy note.
2. **Dashboard:** overview stats row, top artists/tracks, taste-over-time chart, habits heatmap.
3. **Share card:** preview and download button.

## 9. Design direction (decide before coding)
- Dark, bold, music-app feel with one strong accent color
- Big typography for numbers, generous spacing
- Mobile-first: every chart must work on a phone
- Smooth loading and empty states

## 10. Build order (one slice at a time, test each before moving on)
1. Create the Next.js project, deploy a blank page to Vercel on day one
2. Sample data generator (fake history file) so you can build without waiting for Spotify
3. File upload and parsing into a clean data structure
4. Overview stats
5. Top artists and tracks with year filter
6. Charts: taste over time
7. Heatmap and skip rate
8. Share card export
9. Landing page design and demo mode
10. Polish: errors (wrong file, empty file), loading states, mobile, accessibility
11. README, screenshots, 60-second demo video, case study

## 11. Definition of done
- Live URL works on phone and desktop
- Demo mode works with one click
- Wrong or empty file shows a friendly error
- README explains the problem, the privacy approach, your decisions, and what you learned
- At least 3 clean screenshots and one demo video

## 12. Portfolio story (write this at the end)
Problem -> why client-side processing -> biggest technical challenge -> what you'd build next.