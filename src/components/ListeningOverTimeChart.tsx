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
import type { MonthlyHoursPoint } from "@/lib/types";
import { useIsMounted } from "@/lib/useIsMounted";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatShortMonth(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split("-");
  const monthIdx = Number(monthStr) - 1;
  const label = MONTH_NAMES[monthIdx] ?? monthStr;
  const shortYear = yearStr ? yearStr.slice(-2) : "";
  return `${label} ${shortYear}`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}

function MonthlyTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0 || !label) {
    return null;
  }

  const hours = payload[0]?.value ?? 0;

  return (
    <div className="bg-paper border-2 border-ink rounded-[12px] shadow-hard px-3 py-2 text-ink">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/75">
        {formatShortMonth(label)}
      </p>
      <p className="font-serif font-bold text-lg leading-tight text-tomato">
        {hours.toLocaleString()} hrs
      </p>
    </div>
  );
}

interface ListeningOverTimeChartProps {
  data: MonthlyHoursPoint[];
}

export function ListeningOverTimeChart({ data }: ListeningOverTimeChartProps) {
  const mounted = useIsMounted();

  let busiest: MonthlyHoursPoint | null = null;
  for (const point of data) {
    if (!busiest || point.hours > busiest.hours) {
      busiest = point;
    }
  }

  const summaryText = busiest
    ? `Your busiest month was ${formatShortMonth(busiest.month)} with ${busiest.hours.toLocaleString()} hours.`
    : "No monthly listening data available yet.";

  if (!mounted) {
    return (
      <article
        aria-label="Loading Listening Over Time chart"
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

  const tickInterval = Math.max(0, Math.ceil(data.length / 8) - 1);
  const minChartWidth = Math.max(600, data.length * 20);

  return (
    <article className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-5 sm:p-7 flex flex-col gap-4 min-w-0">
      <div className="border-b-2 border-ink pb-3">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
          Monthly Listening
        </p>
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-ink">
          Listening Over Time
        </h2>
      </div>

      <div
        aria-label="Bar chart of listening hours per month"
        className="overflow-x-auto pb-2"
      >
        <div style={{ minWidth: `${minChartWidth}px` }} className="h-[280px]">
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
                dataKey="month"
                interval={tickInterval}
                tickFormatter={formatShortMonth}
                stroke="#2B1E16"
                axisLine={{ stroke: "#2B1E16", strokeWidth: 2 }}
                tickLine={{ stroke: "#2B1E16" }}
                tick={{
                  fill: "#2B1E16",
                  fontSize: 11,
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
                content={<MonthlyTooltip />}
              />
              <Bar
                dataKey="hours"
                fill="#D9482B"
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="font-sans text-sm text-ink/90">{summaryText}</p>
    </article>
  );
}
