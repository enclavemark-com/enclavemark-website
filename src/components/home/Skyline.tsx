// [x, width, height] of each tower on a 1440 x 220 canvas
const TOWERS = [
  [0, 90, 110], [100, 70, 160], [180, 110, 90], [300, 80, 140], [390, 60, 100], [460, 100, 175], [570, 90, 80],
  [670, 70, 130], [750, 120, 100], [880, 70, 165], [960, 100, 120], [1070, 60, 150], [1140, 110, 95], [1260, 80, 180], [1350, 90, 115],
] as const;

/** Decorative apartment skyline; some windows slowly switch on and off. */
export function Skyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      {TOWERS.map(([x, w, h], t) => {
        const columns = Math.floor((w - 12) / 18);
        const rows = Math.floor((h - 16) / 22);
        return (
          <g key={x} className="hero-tower" style={{ animationDelay: `${t * 60}ms` }}>
            <rect x={x} y={220 - h} width={w} height={h} rx="6" className="fill-brand/[0.07]" />
            {Array.from({ length: rows * columns }, (_, i) => {
              // A fixed pattern (not random) so server and browser draw the same picture
              const n = (i * 7 + t * 13) % 17;
              const lit = n < 3;
              return (
                <rect
                  key={i}
                  x={x + 10 + (i % columns) * 18}
                  y={220 - h + 12 + Math.floor(i / columns) * 22}
                  width="8"
                  height="11"
                  rx="1.5"
                  className={lit ? "hero-window fill-amber" : "fill-brand/10"}
                  style={lit ? { animationDelay: `${((i * 3 + t * 5) % 23) * 0.4}s` } : undefined}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
