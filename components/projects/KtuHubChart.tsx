"use client";

import { useState } from "react";
import { cn } from "@/helpers/classname-helper";

interface WeekPoint {
  week: string;
  visitors: number;
  note?: string;
}

const weeklyData: WeekPoint[] = [
  { week: "W1", visitors: 420, note: "Launch" },
  { week: "W2", visitors: 610 },
  { week: "W3", visitors: 780 },
  { week: "W4", visitors: 940 },
  { week: "W5", visitors: 1120 },
  { week: "W6", visitors: 1260 },
  { week: "W7", visitors: 1310 },
  { week: "W8", visitors: 1580, note: "Series Exams" },
  { week: "W9", visitors: 1490 },
  { week: "W10", visitors: 1640, note: "Sem Exams" },
  { week: "W11", visitors: 1720, note: "Peak" },
  { week: "W12", visitors: 1410 },
];

const WIDTH = 520;
const HEIGHT = 180;
const PAD_X = 16;
const PAD_TOP = 20;
const PAD_BOTTOM = 28;
const MAX_VAL = 1900;

export function KtuHubChart() {
  const [activeIndex, setActiveIndex] = useState<number>(weeklyData.length - 2);

  const plotW = WIDTH - PAD_X * 2;
  const plotH = HEIGHT - PAD_TOP - PAD_BOTTOM;

  const points = weeklyData.map((d, i) => {
    const x = PAD_X + (i / (weeklyData.length - 1)) * plotW;
    const y = PAD_TOP + plotH - (d.visitors / MAX_VAL) * plotH;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(PAD_TOP + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(PAD_TOP + plotH).toFixed(1)} Z`;

  const avgY = PAD_TOP + plotH - (1300 / MAX_VAL) * plotH;
  const active = points[activeIndex];

  return (
    <div className="rounded-[16px] border border-grayscale-3 bg-grayscale-2 p-1.5">
      <div className="rounded-[13px] border border-grayscale-4 border-b-2 bg-white p-4 dark:bg-grayscale-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] text-grayscale-10 uppercase tracking-wider">
              Weekly Visitors
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-semibold text-2xl text-grayscale-12 tabular-nums">
                {active.visitors.toLocaleString()}
              </span>
              <span className="text-grayscale-10 text-xs">
                {active.week}
                {active.note ? ` · ${active.note}` : ""}
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-grayscale-4 bg-grayscale-2 px-2.5 py-0.5 font-mono text-[11px] text-grayscale-11">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              1.3k avg / week
            </span>
          </div>
        </div>

        <div className="relative mt-4">
          <svg
            aria-label="Interactive weekly visitors chart for KTU Hub averaging 1.3k weekly visitors"
            className="h-auto w-full touch-none select-none overflow-visible"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          >
            <defs>
              <linearGradient id="ktu-area-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* 1.3k average reference line */}
            <line
              className="text-grayscale-6"
              stroke="currentColor"
              strokeDasharray="4 4"
              strokeWidth="1"
              x1={PAD_X}
              x2={WIDTH - PAD_X}
              y1={avgY}
              y2={avgY}
            />
            <text
              className="fill-grayscale-9 font-mono text-[10px]"
              textAnchor="end"
              x={WIDTH - PAD_X}
              y={avgY - 5}
            >
              1.3k avg
            </text>

            {/* Area & Line */}
            <path
              className="text-grayscale-12"
              d={areaPath}
              fill="url(#ktu-area-grad)"
            />
            <path
              className="text-grayscale-12"
              d={linePath}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />

            {/* Active vertical guide */}
            <line
              className="text-grayscale-6"
              stroke="currentColor"
              strokeWidth="1"
              x1={active.x}
              x2={active.x}
              y1={PAD_TOP}
              y2={PAD_TOP + plotH}
            />

            {/* Data points & week labels */}
            {points.map((point, index) => {
              const isSelected = index === activeIndex;
              return (
                <g key={point.week}>
                  <circle
                    className={cn(
                      "transition-all duration-150",
                      isSelected
                        ? "fill-grayscale-12 stroke-white dark:stroke-grayscale-3"
                        : "fill-grayscale-8 opacity-60",
                    )}
                    cx={point.x}
                    cy={point.y}
                    r={isSelected ? 4.5 : 2.5}
                    strokeWidth={isSelected ? 2 : 0}
                  />
                  <text
                    className={cn(
                      "font-mono text-[10px]",
                      isSelected
                        ? "fill-grayscale-12 font-medium"
                        : "fill-grayscale-9",
                    )}
                    textAnchor="middle"
                    x={point.x}
                    y={HEIGHT - 6}
                  >
                    {point.week}
                  </text>
                </g>
              );
            })}
          </svg>

          <div
            className="absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${weeklyData.length}, minmax(0, 1fr))`,
            }}
          >
            {points.map((point, index) => (
              <button
                aria-label={`${point.week}: ${point.visitors.toLocaleString()} weekly visitors`}
                aria-pressed={index === activeIndex}
                className="h-full w-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grayscale-7 focus-visible:ring-inset"
                key={point.week}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
