
const ROWS = [
  ".....hhhhhhhh.....",
  "....hhhhhhhhhh....",
  "...hhhhhnnnnhh....",
  "...hhhhnnnnnnhh...",
  "..hhhhssssshhhh...",
  "..hhhssseessshhh..",
  "..hhhssseessshhh..",
  "...hhssppssppshh..",
  "....hhwwwwwwhh....",
  "...jjwwrrwwjj.....",
  "...jjwwrrwwjj.....",
  "...jjjjjjjjjj.aag.",
  "...jjjjjjjj..aag..",
  "...kkkkkkkk..aag..",
  "..kkkkkkkkkk.aag..",
  "..kkk.k.kkkk.aag..",
  "..kkk.k.kkkk..a...",
  "..kkk...kkkk..a...",
  "...kk...kk....a...",
  "...bb...bb....a...",
  "..bbbb..bbbb..a...",
  "..................",
  "..................",
  "..................",
];

const COLORS: Record<string, string> = {
  h: "#59351f", // Chocolate brown hair
  n: "#18213e", // Navy headband
  s: "#f2c79b", // Skin
  e: "#211510", // Eyes
  p: "#fff0dc", // Pearl earrings
  w: "#f6ead5", // Cream blouse
  r: "#29202b", // Black bow
  j: "#202b49", // Navy jacket
  k: "#202039", // Pleated skirt
  b: "#17131a", // Mary Janes
  a: "#17131a", // Handbag
  g: "#d9ad55", // Gold details
};

export function Shopper({ scale = 3 }: { scale?: number }) {
  return (
    <svg
      width={18 * scale}
      height={ROWS.length * scale}
      viewBox={`0 0 18 ${ROWS.length}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Luxury shopper character"
    >
      {ROWS.flatMap((row, y) =>
        [...row].map((ch, x) => {
          const fill = COLORS[ch];
          return fill ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={fill}
            />
          ) : null;
        }),
      )}
    </svg>
  );
}
