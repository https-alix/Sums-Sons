import { departmentForFloor, itemForFloor, type StoreItem } from "@/lib/game";
import { PixelEmoji } from "./PixelEmoji";
import { Shopper } from "./Shopper";

const FLOOR_H = 120;
const STEPS = 8;

/** Where the shopper stands on a floor, as a percentage across the store. */
const standX = (floor: number) => (floor % 2 === 0 ? 26 : 70);

function Escalator({ floor }: { floor: number }) {
  const x0 = standX(floor);
  const x1 = standX(floor + 1);
  const pts: string[] = [`${x0},100`];
  for (let i = 1; i <= STEPS; i++) {
    const x = x0 + ((x1 - x0) * i) / STEPS;
    pts.push(`${x},${100 - (100 * (i - 1)) / STEPS}`, `${x},${100 - (100 * i) / STEPS}`);
  }
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        points={`${pts.join(" ")} ${x1},100`}
        style={{ fill: "var(--marble)" }}
        opacity={0.75}
      />
      <polyline
        points={pts.join(" ")}
        fill="none"
        style={{ stroke: "var(--gold-deep)" }}
        strokeWidth={4}
        vectorEffect="non-scaling-stroke"
        shapeRendering="crispEdges"
      />
    </svg>
  );
}

const CHANDELIER = ["....g....", "....g....", "..ggggg..", ".g.g.g.g.", ".y.y.y.y.", "....y...."];

function Chandelier() {
  return (
    <svg
      width={36}
      height={24}
      viewBox="0 0 9 6"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="absolute top-1.5 left-1/2 -translate-x-1/2"
    >
      {CHANDELIER.flatMap((row, y) =>
        [...row].map((ch, x) =>
          ch === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              style={{ fill: ch === "g" ? "var(--gold-deep)" : "var(--lamp)" }}
            />
          ),
        ),
      )}
    </svg>
  );
}

function Column({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute inset-y-0 w-4 border-x-2 border-gold bg-marble ${side === "left" ? "left-0" : "right-0"}`}
    >
      <div className="absolute inset-x-[-4px] top-1.5 h-2 bg-gold" />
      <div className="absolute inset-x-[-4px] bottom-2 h-2 bg-gold" />
    </div>
  );
}

function Floor({
  floor,
  item,
  collected,
}: {
  floor: number;
  item: StoreItem | null;
  collected: boolean;
}) {
  const dept = departmentForFloor(floor);
  const x = standX(floor);
  const signOnRight = x < 50;
  return (
    <div
      className="absolute inset-x-0 overflow-hidden"
      style={{ bottom: floor * FLOOR_H, height: FLOOR_H, backgroundColor: dept.wall }}
    >
      <div className="store-wallpaper absolute inset-0" />
      <div
        className="absolute inset-x-0 bottom-2 h-8 border-t-2 opacity-30"
        style={{ backgroundColor: dept.trim, borderColor: dept.trim }}
      />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gold" />
      <Chandelier />
      <Escalator floor={floor} />
      <Column side="left" />
      <Column side="right" />
      <div
        className="absolute top-4 border-2 border-gold bg-card px-2 py-1 font-pixel text-[8px] leading-tight text-primary"
        style={signOnRight ? { right: 24 } : { left: 24 }}
      >
        <div style={{ color: dept.trim }}>{floor === 0 ? "G" : floor}F</div>
        <div className="mt-1">{dept.name.toUpperCase()}</div>
      </div>
      {item && (
        <div
          className="absolute bottom-2 flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${x + (signOnRight ? -13 : 13)}%` }}
        >
          <div className={collected ? "opacity-0" : "item-bob"}>
            <PixelEmoji emoji={item.emoji} size={40} label={item.name} hue={item.hue} />
          </div>
          <div className="h-1 w-14 bg-gold" />
          <div className="h-3 w-12 border-x-2 border-gold bg-marble" />
        </div>
      )}
      <div className="marble-floor absolute inset-x-0 bottom-0 h-2" />
    </div>
  );
}

export function StoreView({ floor, stock }: { floor: number; stock: readonly StoreItem[] }) {
  const first = Math.max(0, floor - 3);
  const floors = Array.from({ length: 12 }, (_, i) => first + i);
  const picked = itemForFloor(stock, floor);

  return (
    <div
      className="pixel-frame relative h-[300px] w-full overflow-hidden bg-muted sm:h-[420px] lg:h-[640px]"
      data-testid="store"
    >
      <div
        className="absolute inset-x-0 bottom-0 transition-transform duration-300 ease-out"
        style={{ transform: `translateY(${floor * FLOOR_H - FLOOR_H * 0.35}px)` }}
      >
        <div
          className="marble-floor absolute inset-x-0"
          style={{ bottom: -FLOOR_H, height: FLOOR_H }}
        />
        {floors.map((n) => (
          <Floor key={n} floor={n} item={itemForFloor(stock, n)} collected={n <= floor} />
        ))}
        <div
          className="absolute z-10 -translate-x-1/2 transition-all duration-300 ease-linear"
          style={{ left: `${standX(floor)}%`, bottom: floor * FLOOR_H + 8 }}
        >
          {picked && (
            <div
              key={floor}
              className="item-collect absolute bottom-full left-1/2 -translate-x-1/2"
            >
              <PixelEmoji emoji={picked.emoji} size={40} label={picked.name} hue={picked.hue} />
            </div>
          )}
          <div key={`walk-${floor}`} className="shopper-step">
            <Shopper />
          </div>
        </div>
      </div>
    </div>
  );
}
