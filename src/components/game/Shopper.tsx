const ROWS = [
  "..hhhh....",
  ".hhhhhh...",
  ".hssssh...",
  ".skssks...",
  "..ssss....",
  ".cccccc...",
  "cccccccc..",
  "sccccccs..",
  "sccccccsgg",
  ".cccccc.gg",
  ".tttttt.gg",
  ".tt..tt...",
  ".tt..tt...",
  ".bb..bb...",
];

const COLORS: Record<string, string> = {
  h: "#5a3418",
  s: "#f2c79b",
  k: "#1d1410",
  c: "#b3202a",
  t: "#22315e",
  b: "#16110f",
  g: "#e2b23c",
};

export function Shopper({ scale = 4 }: { scale?: number }) {
  return (
    <svg
      width={10 * scale}
      height={ROWS.length * scale}
      viewBox={`0 0 10 ${ROWS.length}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Shopper"
    >
      {ROWS.flatMap((row, y) =>
        [...row].map((ch, x) => {
          const fill = COLORS[ch];
          return fill ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />
          ) : null;
        }),
      )}
    </svg>
  );
}
