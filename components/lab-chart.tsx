'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { measurementSeries } from '@/lib/measurements';
import { cn } from '@/lib/utils';

const W = 640;
const H = 260;
const PAD = { top: 20, right: 20, bottom: 34, left: 48 };

function formatTick(val: number): string {
  return val >= 100 ? val.toFixed(0) : val.toFixed(1);
}

export function LabChart() {
  const [seriesId, setSeriesId] = useState(measurementSeries[0].id);
  const [count, setCount] = useState(measurementSeries[0].points.length);
  const [selected, setSelected] = useState(8);

  const series = measurementSeries.find((s) => s.id === seriesId) ?? measurementSeries[0];
  const strokeColor = series.id === 'lm35' ? 'var(--chart-1)' : 'var(--chart-2)';
  const points = series.points.slice(0, count);
  const times = series.timestamps.slice(0, count);
  const safeSelected = Math.min(selected, points.length - 1);

  const min = Math.min(...points);
  const max = Math.max(...points);
  const mid = (min + max) / 2;
  const span = max - min || 1;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const coords = points.map((value, i) => ({
    x: PAD.left + (points.length === 1 ? 0 : (i / (points.length - 1)) * innerW),
    y: PAD.top + innerH - ((value - min) / span) * innerH,
    value,
    time: times[i] ?? '',
  }));

  const line = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const area = `${PAD.left},${PAD.top + innerH} ${line} ${coords[coords.length - 1].x.toFixed(1)},${PAD.top + innerH}`;
  const current = coords[safeSelected];
  const avg = points.reduce((sum, v) => sum + v, 0) / points.length;

  const yTicks = [
    { val: max, y: PAD.top },
    { val: mid, y: PAD.top + innerH / 2 },
    { val: min, y: PAD.top + innerH },
  ];

  const xTickIndices =
    coords.length >= 5
      ? [0, Math.floor((coords.length - 1) / 2), coords.length - 1]
      : [0, coords.length - 1];

  return (
    <Card className="rounded-none border bg-card p-5 shadow-none ring-0 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Chọn cảm biến" className="flex flex-wrap gap-2">
          {measurementSeries.map((s) => {
            const active = s.id === seriesId;
            const channelColor = s.id === 'lm35' ? 'var(--chart-1)' : 'var(--chart-2)';
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSeriesId(s.id)}
                style={
                  active
                    ? {
                        backgroundColor: channelColor,
                        borderColor: channelColor,
                        color: 'var(--primary-foreground)',
                      }
                    : undefined
                }
                className={cn(
                  'cursor-pointer rounded-sm border px-3.5 py-1.5 text-[15px] font-semibold transition-colors',
                  !active && 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        <span className="text-[13px] text-muted-foreground">
          <span className="font-mono">{series.channel}</span> ·{' '}
          <span className="font-mono">{points.length}</span> mẫu
        </span>
      </div>

      <p className="text-[13px] text-muted-foreground">{series.note}</p>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Biểu đồ ${series.label}, ${points.length} điểm đo từ ${times[0]} đến ${times[times.length - 1]}`}
        className="w-full"
      >
        <defs>
          <linearGradient id="lab-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.24" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {yTicks.map((tick, idx) => (
          <g key={idx}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={tick.y}
              y2={tick.y}
              stroke="var(--border)"
              strokeDasharray={idx === 2 ? undefined : '3 3'}
            />
            <text
              x={PAD.left - 8}
              y={tick.y + 4}
              textAnchor="end"
              fontSize="12"
              className="font-mono"
              fill="var(--muted-foreground)"
            >
              {formatTick(tick.val)}
            </text>
          </g>
        ))}

        {xTickIndices.map((idx) => (
          <text
            key={idx}
            x={coords[idx].x}
            y={H - 8}
            textAnchor={idx === 0 ? 'start' : idx === coords.length - 1 ? 'end' : 'middle'}
            fontSize="12"
            className="font-mono"
            fill="var(--muted-foreground)"
          >
            {coords[idx].time}
          </text>
        ))}

        <polygon points={area} fill="url(#lab-fill)" />
        <polyline
          points={line}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <line
          x1={current.x}
          x2={current.x}
          y1={PAD.top}
          y2={PAD.top + innerH}
          stroke="var(--muted-foreground)"
          strokeDasharray="4 4"
        />
        {coords.map((c, i) => (
          <circle
            key={i}
            cx={c.x}
            cy={c.y}
            r={i === safeSelected ? 6 : 4}
            fill={i === safeSelected ? strokeColor : 'var(--background)'}
            stroke={strokeColor}
            strokeWidth="2"
            tabIndex={0}
            role="button"
            aria-label={`Lúc ${c.time}: ${c.value} ${series.unit}`}
            className="cursor-pointer outline-none focus-visible:stroke-foreground"
            onClick={() => setSelected(i)}
            onFocus={() => setSelected(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(i);
              }
            }}
          />
        ))}
      </svg>

      <dl className="grid grid-cols-2 gap-4 border-y py-4 text-[15px] sm:grid-cols-4">
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">
            Đang chọn (<span className="font-mono">{current.time}</span>)
          </dt>
          <dd
            className="mt-1 font-mono text-lg font-bold tabular-nums"
            style={{ color: strokeColor }}
            aria-live="polite"
          >
            {current.value} {series.unit}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">Trung bình</dt>
          <dd className="mt-1 font-mono text-lg tabular-nums">
            {avg.toFixed(1)} {series.unit}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">Cao nhất</dt>
          <dd className="mt-1 font-mono text-lg tabular-nums">
            {max} {series.unit}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">Thấp nhất</dt>
          <dd className="mt-1 font-mono text-lg tabular-nums">
            {min} {series.unit}
          </dd>
        </div>
      </dl>

      <label className="flex flex-col gap-2 text-[15px]">
        <span className="flex items-center justify-between gap-2">
          <span>
            Khoảng quan sát:{' '}
            <strong className="font-mono tabular-nums">
              {times[0]} – {times[times.length - 1]}
            </strong>
          </span>
          <span className="text-[13px] text-muted-foreground tabular-nums">
            <span className="font-mono">{count}</span> mẫu
          </span>
        </span>
        <input
          type="range"
          min={3}
          max={series.points.length}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          style={{ accentColor: strokeColor }}
        />
      </label>
    </Card>
  );
}