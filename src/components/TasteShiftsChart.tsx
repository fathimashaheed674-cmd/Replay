"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { YearlyArtistRow } from "@/lib/types";
import { useIsMounted } from "@/lib/useIsMounted";

/**
 * DESIGN.md chart palette order: tomato, mustard, teal, olive, clay, ink
 */
const PALETTE = ["#D9482B", "#E3A72F", "#3F6B5E", "#6B7A3A", "#A8654A", "#2B1E16"];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
  }>;
  label?: string;
}

function YearlyTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0 || !label) {
    return null;
  }

  return (
    <div className="bg-paper border-2 border-ink rounded-[12px] shadow-hard px-3 py-2.5 text-ink min-w-[160px]">
      <p className="font-serif font-bold text-base text-ink border-b border-ink/30 pb-1 mb-1.5">
        {label}
      </p>
      <ul className="space-y-1">
        {payload
          .slice()
          .reverse()
          .map((entry) => (
            <li
              key={entry.name}
              className="flex items-center justify-between gap-3 font-mono text-[11px]"
            >
              <span className="flex items-center gap-1.5 truncate">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-xs border border-ink shrink-0"
                  style={{
                    backgroundColor:
                      entry.name === "Other" ? "#E8DBC2" : entry.color,
                  }}
                />
                <span className="truncate">{entry.name}</span>
              </span>
              <span className="font-medium shrink-0">
                {(entry.value ?? 0).toLocaleString()} hrs
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}

interface TasteShiftsChartProps {
  artists: string[];
  data: YearlyArtistRow[];
}

export function TasteShiftsChart({ artists, data }: TasteShiftsChartProps) {
  const mounted = useIsMounted();

  let summaryText = "No yearly artist breakdown available yet.";
  if (data.length > 0 && artists.length > 0) {
    const latestRow = data[data.length - 1];
    let leader = artists[0];
    let leaderHours = -1;
    for (const artist of artists) {
      const val = Number(latestRow[artist] ?? 0);
      if (val > leaderHours) {
        leaderHours = val;
        leader = artist;
      }
    }
    summaryText = `${leader} led ${latestRow.year} among your top artists with ${leaderHours.toLocaleString()} hours.`;
  }

  if (!mounted) {
    return (
      <article
        aria-label="Loading Taste Shifts by Year chart"
        className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-5 sm:p-7 flex flex-col gap-4"
      >
        <div className="space-y-2">
          <div className="h-3 w-28 bg-ink/15 rounded" />
          <div className="h-8 w-56 bg-ink/15 rounded" />
        </div>
        <div className="h-[280px] w-full bg-paper border-2 border-ink rounded-[12px]" />
        <div className="h-4 w-64 bg-ink/15 rounded" />
      </article>
    );
  }

  return (
    <article className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-5 sm:p-7 flex flex-col gap-4 min-w-0">
      <div className="border-b-2 border-ink pb-3">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
          Yearly Breakdown
        </p>
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-ink">
          Taste Shifts by Year
        </h2>
      </div>

      {/* DM Mono Legend */}
      <ul
        aria-label="Chart legend"
        className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink"
      >
        {artists.map((artist, idx) => (
          <li key={artist} className="flex items-center gap-1.5">
            <span
              className="inline-block w-3 h-3 rounded-xs border border-ink shrink-0"
              style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
            />
            <span>{artist}</span>
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-xs border border-ink bg-paper-dark shrink-0" />
          <span>Other</span>
        </li>
      </ul>

      <div
        aria-label="Stacked bar chart of yearly listening hours by top artists"
        className="h-[280px] w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 12, left: -8, bottom: 4 }}
          >
            <CartesianGrid
              stroke="#2B1E16"
              strokeOpacity={0.14}
              vertical={false}
            />
            <XAxis
              dataKey="year"
              stroke="#2B1E16"
              axisLine={{ stroke: "#2B1E16", strokeWidth: 2 }}
              tickLine={{ stroke: "#2B1E16" }}
              tick={{
                fill: "#2B1E16",
                fontSize: 12,
                fontFamily: "var(--font-dm-mono)",
              }}
            />
            <YAxis
              stroke="#2B1E16"
              axisLine={{ stroke: "#2B1E16", strokeWidth: 2 }}
              tickLine={{ stroke: "#2B1E16" }}
              tick={{
                fill: "#2B1E16",
                fontSize: 11,
                fontFamily: "var(--font-dm-mono)",
              }}
              tickFormatter={(value: number) => `${value}h`}
            />
            <Tooltip
              cursor={{ fill: "#2B1E16", fillOpacity: 0.08 }}
              content={<YearlyTooltip />}
            />
            {artists.map((artist, idx) => (
              <Bar
                key={artist}
                dataKey={artist}
                stackId="yearly"
                fill={PALETTE[idx % PALETTE.length]}
                isAnimationActive={false}
              />
            ))}
            <Bar
              dataKey="Other"
              stackId="yearly"
              fill="#E8DBC2"
              stroke="#2B1E16"
              strokeWidth={1.5}
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="font-sans text-sm text-ink/90">{summaryText}</p>
    </article>
  );
}
