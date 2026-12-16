import { DEPARTMENTS, FLOORS_PER_DEPARTMENT, ROUND_SECONDS, type RoundResult } from "@/lib/game";
import { Visits } from "./Visits";

const UPPER_WINDOWS = Array.from({ length: 9 }, (_, i) => 15 + i * 15);
const LIGHTS = Array.from({ length: 28 }, (_, i) => 12 + i * 5);

/** The shop front, drawn as a pixel grid. */
function Facade() {
  const fill = (name: string) => ({ fill: `var(--${name})` });
  return (
    <svg
      viewBox="0 0 160 112"
      shapeRendering="crispEdges"
      role="img"
      aria-label="The Sums & Sons department store"
      className="w-full"
    >
      <rect x={79} y={0} width={2} height={6} style={fill("gold-deep")} />
      <rect x={81} y={0} width={6} height={3} style={fill("primary")} />
      <rect x={72} y={6} width={16} height={4} style={fill("primary")} />
      <rect x={66} y={10} width={28} height={4} style={fill("primary")} />
      <rect x={60} y={14} width={40} height={6} style={fill("primary")} />
      <rect x={8} y={20} width={144} height={84} style={fill("stone")} />
      <rect x={6} y={18} width={148} height={4} style={fill("gold")} />
      {LIGHTS.map((x) => (
        <rect key={x} x={x} y={23} width={1} height={1} style={fill("lamp")} />
      ))}
      {[30, 50].flatMap((y) =>
        UPPER_WINDOWS.map((x) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={10} height={13} style={fill("glass")} />
            <rect x={x + 4} y={y} width={1} height={13} style={fill("marble")} />
            <rect x={x - 1} y={y - 3} width={12} height={3} style={fill("primary")} />
            <rect x={x - 1} y={y + 13} width={12} height={1} style={fill("gold")} />
          </g>
        )),
      )}
      <rect x={8} y={67} width={144} height={7} style={fill("primary")} />
      {LIGHTS.map((x) => (
        <rect key={x} x={x} y={70} width={1} height={1} style={fill("gold")} />
      ))}
      {[14, 40, 98, 124].map((x) => (
        <g key={x}>
          <rect x={x} y={79} width={22} height={19} style={fill("lamp")} />
          <rect x={x} y={79} width={22} height={1} style={fill("gold-deep")} />
          <rect x={x + 6} y={90} width={3} height={8} style={fill("primary")} />
          <rect x={x + 13} y={87} width={4} height={11} style={fill("gold-deep")} />
        </g>
      ))}
      <rect x={64} y={74} width={32} height={4} style={fill("primary")} />
      <rect x={68} y={78} width={24} height={26} style={fill("primary")} />
      <rect x={70} y={81} width={9} height={23} style={fill("glass")} />
      <rect x={81} y={81} width={9} height={23} style={fill("glass")} />
      <rect x={77} y={92} width={1} height={4} style={fill("gold")} />
      <rect x={82} y={92} width={1} height={4} style={fill("gold")} />
      <rect x={0} y={104} width={160} height={8} style={fill("marble-dark")} />
      <rect x={62} y={104} width={36} height={8} style={fill("gold")} />
    </svg>
  );
}

export function Entrance({
  onStart,
  history,
}: {
  onStart: () => void;
  history: RoundResult[];
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center gap-8 px-4 py-8 text-center lg:py-12">
      <div className="pixel-frame w-full max-w-2xl bg-card p-4 sm:p-6">
        <p className="font-pixel text-[8px] leading-relaxed text-gold-deep sm:text-[10px]">
          THE MENTAL ARITHMETIC DEPARTMENT STORE
        </p>
        <h1 className="mt-4 font-pixel text-2xl leading-relaxed text-primary sm:text-4xl">
          SUMS &amp; SONS
        </h1>
        <div className="mx-auto mt-4 max-w-lg">
          <Facade />
        </div>
        <p className="mx-auto mt-5 max-w-lg font-body text-2xl leading-snug text-card-foreground">
          The doors are open for {ROUND_SECONDS / 60} minutes. Every sum you answer takes you up one
          floor, and whatever is on display goes in your bag. The higher you climb, the finer the
          goods.
        </p>
        <button onClick={onStart} className="pixel-button mt-6">
          START SHOPPING
        </button>
      </div>

      <div className="grid w-full gap-6 lg:grid-cols-2 lg:items-start">
        <div className="pixel-frame min-w-0 bg-card p-4 text-left">
          <h2 className="font-pixel text-xs text-primary">STORE GUIDE</h2>
          <ol className="mt-3 font-body text-xl text-card-foreground">
            {DEPARTMENTS.map((d, i) => ({ d, i }))
              .reverse()
              .map(({ d, i }) => (
                <li
                  key={d.name}
                  className="grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-muted py-1"
                >
                  <span
                    className="h-4 w-4 border-2 border-gold"
                    style={{ backgroundColor: d.wall }}
                  />
                  <span className="min-w-0 truncate">{d.name}</span>
                  <span className="text-muted-foreground">
                    Floors {i * FLOORS_PER_DEPARTMENT + 1}–{(i + 1) * FLOORS_PER_DEPARTMENT}
                  </span>
                </li>
              ))}
          </ol>
        </div>
        <Visits history={history} openFirst={false} />
      </div>
    </main>
  );
}
