'use client';

import { useState } from 'react';
import { measurementSeries } from '@/lib/measurements';
import { cn } from '@/lib/utils';

const W = 640;
const H = 240;
const PAD = { top: 16, right: 16, bottom: 28, left: 44 };

export function LabChart() {
  const [seriesId, setSeriesId] = useState(measurementSeries[0].id);
  const [count, setCount] = useState(measurementSeries[0].points.length);
  const [selected, setSelected] = useState(8);

  const series = measurementSeries.find((s) => s.id === seriesId) ?? measurementSeries[0];
  const points = series.points.slice(0, count);
  const safeSelected = Math.min(selected, points.length - 1);

  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const coords = points.map((value, i) => ({
    x: PAD.left + (points.length === 1 ? 0 : (i / (points.length - 1)) * innerW),
    y: PAD.top + innerH - ((value - min) / span) * innerH,
    value,
  }));
  const line = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const area = `${PAD.left},${PAD.top + innerH} ${line} ${coords[coords.length - 1].x.toFixed(1)},${PAD.top + innerH}`;
  const current = coords[safeSelected];
  const avg = points.reduce((sum, v) => sum + v, 0) / points.length;

  return (
    <div>
      <div role="group" aria-label="Chọn cảm biến" className="flex flex-wrap gap-2">
        {measurementSeries.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === seriesId}
            onClick={() => setSeriesId(s.id)}
            className={cn(
              'rounded-md border px-3 py-1.5 text-sm transition-colors',
              s.id === seriesId
                ? 'border-primary bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Biểu đồ ${series.label}, ${points.length} điểm đo`}
        className="mt-6 w-full"
      >
        <defs>
          <linearGradient id="lab-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={PAD.top + innerH}
          y2={PAD.top + innerH}
          stroke="var(--border)"
        />
        <text x={PAD.left - 8} y={PAD.top + 4} textAnchor="end" fontSize="11" fill="var(--muted-foreground)">
          {max.toFixed(0)}
        </text>
        <text x={PAD.left - 8} y={PAD.top + innerH} textAnchor="end" fontSize="11" fill="var(--muted-foreground)">
          {min.toFixed(0)}
        </text>
        <polygon points={area} fill="url(#lab-fill)" />
        <polyline
          points={line}
          fill="none"
          stroke="var(--primary)"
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
            fill={i === safeSelected ? 'var(--primary)' : 'var(--background)'}
            stroke="var(--primary)"
            strokeWidth="2"
            tabIndex={0}
            role="button"
            aria-label={`Điểm đo ${i + 1}: ${c.value} ${series.unit}`}
            className="cursor-pointer outline-none focus-visible:stroke-foreground"
            onClick={() => setSelected(i)}
            onFocus={() => setSelected(i)}
          />
        ))}
      </svg>

      <dl className="mt-4 grid grid-cols-3 gap-4 border-y py-4 text-sm">
        <div>
          <dt className="font-mono text-xs text-muted-foreground">Điểm đang chọn</dt>
          <dd className="mt-1 text-lg tabular-nums" aria-live="polite">
            {current.value} {series.unit}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-muted-foreground">Trung bình</dt>
          <dd className="mt-1 text-lg tabular-nums">
            {avg.toFixed(1)} {series.unit}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-muted-foreground">Cao nhất</dt>
          <dd className="mt-1 text-lg tabular-nums">
            {max} {series.unit}
          </dd>
        </div>
      </dl>

      <label className="mt-4 flex flex-col gap-2 text-sm">
        <span>
          Số điểm đo hiển thị: <strong className="tabular-nums">{count}</strong>
        </span>
        <input
          type="range"
          min={3}
          max={series.points.length}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className="accent-primary"
        />
      </label>
    </div>
  );
}