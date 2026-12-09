type Props = {
  idPrefix: string;
  size?: number;
};

const WAVE_OFFSETS = [-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const RING_RADII = [3.0, 6.2, 9.4, 12.6, 15.8, 19.0, 22.2, 25.4, 28.6];
const RAY_ANGLES = Array.from({ length: 36 }, (_, idx) => idx * 10);

export function OpticalMedallions({ idPrefix, size = 66 }: Props) {
  const swirlClipId = `${idPrefix}-swirl`;
  const ringClipId = `${idPrefix}-ring`;

  return (
    <div className="flex items-center gap-3.5 text-primary" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 64 64">
        <defs>
          <clipPath id={swirlClipId}>
            <circle cx="32" cy="32" r="30" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${swirlClipId})`}>
          {WAVE_OFFSETS.map((i) => {
            const y = Number((32 + i * 4.4).toFixed(1));
            return (
              <path
                key={i}
                d={`M 0 ${y} Q 18 ${Number((y - 12).toFixed(1))} 32 ${y} T 64 ${y}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            );
          })}
        </g>
      </svg>

      <svg width={size} height={size} viewBox="0 0 64 64">
        <defs>
          <clipPath id={ringClipId}>
            <circle cx="32" cy="32" r="30.5" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${ringClipId})`}>
          {RING_RADII.map((r) => (
            <circle
              key={r}
              cx={r > 15 ? 32 : 32.8}
              cy="32"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          ))}
        </g>
      </svg>

      <svg width={size} height={size} viewBox="0 0 64 64">
        {RAY_ANGLES.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = (32 + Math.cos(rad) * 5).toFixed(1);
          const y1 = (32 + Math.sin(rad) * 5).toFixed(1);
          const x2 = (32 + Math.cos(rad) * 30.5).toFixed(1);
          const y2 = (32 + Math.sin(rad) * 30.5).toFixed(1);
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1.2"
            />
          );
        })}
      </svg>
    </div>
  );
}