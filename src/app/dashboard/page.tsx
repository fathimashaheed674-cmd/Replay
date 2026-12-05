"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ListeningOverTimeChart } from "@/components/ListeningOverTimeChart";
import { TasteShiftsChart } from "@/components/TasteShiftsChart";
import { VinylLogo } from "@/components/VinylLogo";
import { useReplay } from "@/context/ReplayContext";
import {
  getArtistsByYear,
  getMonthlyHours,
  getOverview,
  getTopArtists,
  getTopTracks,
  getYears,
} from "@/lib/stats";
import type { RankMetric } from "@/lib/types";

function formatShortDate(iso: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatYearRange(firstIso: string | null, lastIso: string | null): string {
  if (!firstIso || !lastIso) return "—";
  const startYear = new Date(firstIso).getUTCFullYear();
  const endYear = new Date(lastIso).getUTCFullYear();
  if (Number.isNaN(startYear) || Number.isNaN(endYear)) return "—";
  return startYear === endYear ? `${startYear}` : `${startYear}–${endYear}`;
}

function getBarWidthPercent(value: number, maxValue: number): number {
  if (maxValue <= 0) return 0;
  return Math.max(4, Math.round((value / maxValue) * 100));
}

export default function DashboardPage() {
  const router = useRouter();
  const { entries } = useReplay();

  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [rankBy, setRankBy] = useState<RankMetric>("plays");

  useEffect(() => {
    if (entries.length === 0) {
      router.replace("/");
    }
  }, [entries.length, router]);

  const overview = useMemo(() => getOverview(entries), [entries]);
  const years = useMemo(() => getYears(entries), [entries]);

  const topArtists = useMemo(
    () => getTopArtists(entries, selectedYear, 10, rankBy),
    [entries, selectedYear, rankBy]
  );

  const topTracks = useMemo(
    () => getTopTracks(entries, selectedYear, 10, rankBy),
    [entries, selectedYear, rankBy]
  );

  const monthlyHours = useMemo(() => getMonthlyHours(entries), [entries]);
  const artistsByYear = useMemo(() => getArtistsByYear(entries, 5), [entries]);

  if (entries.length === 0) {
    return null;
  }

  const maxArtistValue =
    topArtists.length > 0
      ? rankBy === "hours"
        ? topArtists[0].hours
        : topArtists[0].plays
      : 0;

  const maxTrackValue =
    topTracks.length > 0
      ? rankBy === "hours"
        ? topTracks[0].hours
        : topTracks[0].plays
      : 0;

  return (
    <main className="flex-1 px-4 py-8 sm:px-8 sm:py-12">
      <div className="w-full max-w-[1100px] mx-auto flex flex-col gap-10">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-3">
            <VinylLogo size={36} />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink font-medium">
              Replay · Overview
            </span>
          </div>

          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.14em] bg-paper-dark text-ink px-4 py-2 rounded-[12px] border-2 border-ink shadow-hard transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Back
          </Link>
        </header>

        {/* Section heading */}
        <section className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
            Listening Summary
          </p>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl leading-[1.02] tracking-tight text-ink">
            Your Record Crate
          </h1>
        </section>

        {/* Four overview record-sleeve cards */}
        <section
          aria-label="Overview statistics"
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
        >
          <article className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-6 sm:p-8 flex flex-col justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
              Total Hours Listened
            </span>
            <p className="font-serif font-bold text-5xl sm:text-6xl leading-none tracking-tight text-tomato break-words">
              {overview.totalHours.toLocaleString()}
            </p>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
              {entries.length.toLocaleString()} plays over 30s
            </span>
          </article>

          <article className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-6 sm:p-8 flex flex-col justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
              Unique Artists
            </span>
            <p className="font-serif font-bold text-5xl sm:text-6xl leading-none tracking-tight text-ink break-words">
              {overview.uniqueArtists.toLocaleString()}
            </p>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
              Distinct voices in rotation
            </span>
          </article>

          <article className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-6 sm:p-8 flex flex-col justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
              Unique Tracks
            </span>
            <p className="font-serif font-bold text-5xl sm:text-6xl leading-none tracking-tight text-ink break-words">
              {overview.uniqueTracks.toLocaleString()}
            </p>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
              Songs played 30s or longer
            </span>
          </article>

          <article className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-6 sm:p-8 flex flex-col justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
              Date Range
            </span>
            <p className="font-serif font-bold text-5xl sm:text-6xl leading-none tracking-tight text-ink break-words">
              {formatYearRange(overview.firstPlayDate, overview.lastPlayDate)}
            </p>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
              {formatShortDate(overview.firstPlayDate)} –{" "}
              {formatShortDate(overview.lastPlayDate)}
            </span>
          </article>
        </section>

        {/* Year filter pills + Plays/Hours toggle */}
        <section
          aria-label="Filter and ranking controls"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t-2 border-ink pt-6"
        >
          <div
            role="group"
            aria-label="Filter by year"
            className="flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            <button
              type="button"
              aria-pressed={selectedYear === "all"}
              onClick={() => setSelectedYear("all")}
              className={`shrink-0 cursor-pointer font-mono text-xs uppercase tracking-[0.14em] px-4 py-2 rounded-full border-2 border-ink transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                selectedYear === "all"
                  ? "bg-tomato text-paper shadow-hard"
                  : "bg-paper text-ink hover:-translate-x-0.5 hover:-translate-y-0.5"
              }`}
            >
              All time
            </button>

            {years.map((year) => {
              const isSelected = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedYear(year)}
                  className={`shrink-0 cursor-pointer font-mono text-xs uppercase tracking-[0.14em] px-4 py-2 rounded-full border-2 border-ink transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    isSelected
                      ? "bg-tomato text-paper shadow-hard"
                      : "bg-paper text-ink hover:-translate-x-0.5 hover:-translate-y-0.5"
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>

          {/* Rank by Plays / Hours toggle */}
          <div
            role="group"
            aria-label="Rank by metric"
            className="self-start sm:self-auto inline-flex items-center bg-paper-dark border-2 border-ink rounded-full p-1 shrink-0"
          >
            <button
              type="button"
              aria-pressed={rankBy === "plays"}
              onClick={() => setRankBy("plays")}
              className={`cursor-pointer font-mono text-xs uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                rankBy === "plays"
                  ? "bg-ink text-paper"
                  : "text-ink hover:bg-paper"
              }`}
            >
              Plays
            </button>
            <button
              type="button"
              aria-pressed={rankBy === "hours"}
              onClick={() => setRankBy("hours")}
              className={`cursor-pointer font-mono text-xs uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                rankBy === "hours"
                  ? "bg-ink text-paper"
                  : "text-ink hover:bg-paper"
              }`}
            >
              Hours
            </button>
          </div>
        </section>

        {/* Top Artists & Top Tracks two-column crate */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Artists */}
          <div className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-5 sm:p-7 flex flex-col gap-5 min-w-0">
            <div className="border-b-2 border-ink pb-3 flex items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
                  {selectedYear === "all" ? "All Time" : selectedYear} · By{" "}
                  {rankBy}
                </p>
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-ink">
                  Top Artists
                </h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink/75">
                Top 10
              </span>
            </div>

            {topArtists.length === 0 ? (
              <div
                role="status"
                className="bg-mustard border-2 border-ink rounded-[12px] shadow-hard p-4 text-ink text-sm font-medium"
              >
                No artist plays found for{" "}
                {selectedYear === "all" ? "this history" : selectedYear}. Try
                selecting another year.
              </div>
            ) : (
              <ol className="flex flex-col gap-4">
                {topArtists.map((item, idx) => {
                  const metricValue =
                    rankBy === "hours" ? item.hours : item.plays;
                  const widthPct = getBarWidthPercent(
                    metricValue,
                    maxArtistValue
                  );

                  return (
                    <li key={item.artist} className="space-y-1.5 min-w-0">
                      <div className="flex items-baseline justify-between gap-3 min-w-0">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-serif font-bold text-2xl sm:text-3xl leading-none text-ink tabular-nums shrink-0 w-8">
                            {idx + 1}
                          </span>
                          <span className="font-sans font-bold text-base text-ink truncate">
                            {item.artist}
                          </span>
                        </div>
                        <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink/80 shrink-0">
                          {item.plays.toLocaleString()} plays ·{" "}
                          {item.hours.toLocaleString()} hrs
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-paper border border-ink rounded-full overflow-hidden">
                        <div
                          className="h-full bg-tomato"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Top Tracks */}
          <div className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-5 sm:p-7 flex flex-col gap-5 min-w-0">
            <div className="border-b-2 border-ink pb-3 flex items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
                  {selectedYear === "all" ? "All Time" : selectedYear} · By{" "}
                  {rankBy}
                </p>
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-ink">
                  Top Tracks
                </h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink/75">
                Top 10
              </span>
            </div>

            {topTracks.length === 0 ? (
              <div
                role="status"
                className="bg-mustard border-2 border-ink rounded-[12px] shadow-hard p-4 text-ink text-sm font-medium"
              >
                No track plays found for{" "}
                {selectedYear === "all" ? "this history" : selectedYear}. Try
                selecting another year.
              </div>
            ) : (
              <ol className="flex flex-col gap-4">
                {topTracks.map((item, idx) => {
                  const metricValue =
                    rankBy === "hours" ? item.hours : item.plays;
                  const widthPct = getBarWidthPercent(
                    metricValue,
                    maxTrackValue
                  );

                  return (
                    <li
                      key={`${item.artist}:::${item.track}`}
                      className="space-y-1.5 min-w-0"
                    >
                      <div className="flex items-baseline justify-between gap-3 min-w-0">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-serif font-bold text-2xl sm:text-3xl leading-none text-ink tabular-nums shrink-0 w-8">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="font-sans font-bold text-base text-ink truncate">
                              {item.track}
                            </p>
                            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/75 truncate">
                              {item.artist}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink/80 shrink-0">
                          {item.plays.toLocaleString()} plays ·{" "}
                          {item.hours.toLocaleString()} hrs
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-paper border border-ink rounded-full overflow-hidden">
                        <div
                          className="h-full bg-mustard"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </section>

        {/* Taste over time charts */}
        <section
          aria-label="Taste over time"
          className="flex flex-col gap-6 border-t-2 border-ink pt-6"
        >
          <ListeningOverTimeChart data={monthlyHours} />
          <TasteShiftsChart
            artists={artistsByYear.artists}
            data={artistsByYear.data}
          />
        </section>
      </div>
    </main>
  );
}
