import { departmentForFloor, itemForFloor } from "@/lib/game";
import { PixelEmoji } from "./PixelEmoji";
import { Shopper } from "./Shopper";

const FLOOR_H = 120;
const STEPS = 8;

/** Where the shopper stands on a floor, as a percentage across the store. */
const standX = (floor: number) => (floor % 2 === 0 ? 24 : 70);

function Escalator({ floor, color }: { floor: number; color: string }) {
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
      <polygon points={`${pts.join(" ")} ${x1},100`} fill={color} opacity={0.35} />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={4}
        vectorEffect="non-scaling-stroke"
        shapeRendering="crispEdges"
      />
    </svg>
  );
}

function Floor({ floor, collected }: { floor: number; collected: boolean }) {
  const dept = departmentForFloor(floor);
  const item = itemForFloor(floor);
  const x = standX(floor);
  const signOnRight = x < 50;
  return (
    <div
      className="absolute inset-x-0 overflow-hidden"
      style={{ bottom: floor * FLOOR_H, height: FLOOR_H, backgroundColor: dept.wall }}
    >
      <div className="store-wallpaper absolute inset-0" />
      <Escalator floor={floor} color={dept.trim} />
      <div
        className="absolute top-2 px-2 py-1 font-pixel text-[8px] leading-tight"
        style={{
          backgroundColor: dept.trim,
          color: dept.wall,
          ...(signOnRight ? { right: 8 } : { left: 8 }),
        }}
      >
        <div>{floor === 0 ? "G" : floor}F</div>
        <div className="mt-1">{dept.name.toUpperCase()}</div>
      </div>
      {item && (
        <div
          className="absolute bottom-2 flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${x + (signOnRight ? -13 : 13)}%` }}
        >
          <div className={collected ? "opacity-0" : "item-bob"}>
            <PixelEmoji emoji={item.emoji} size={40} label={item.name} />
          </div>
          <div className="h-3 w-12" style={{ backgroundColor: dept.trim }} />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-2" style={{ backgroundColor: dept.trim }} />
    </div>
  );
}

export function StoreView({ floor }: { floor: number }) {
  const first = Math.max(0, floor - 3);
  const floors = Array.from({ length: 12 }, (_, i) => first + i);
  const picked = itemForFloor(floor);

  return (
    <div
      className="pixel-frame relative h-[300px] w-full overflow-hidden bg-store-night sm:h-[420px] lg:h-[640px]"
      data-testid="store"
    >
      <div
        className="absolute inset-x-0 bottom-0 transition-transform duration-300 ease-out"
        style={{ transform: `translateY(${floor * FLOOR_H - FLOOR_H * 0.35}px)` }}
      >
        <div
          className="store-wallpaper absolute inset-x-0 bg-muted"
          style={{ bottom: -FLOOR_H, height: FLOOR_H }}
        />
        {floors.map((n) => (
          <Floor key={n} floor={n} collected={n <= floor} />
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
              <PixelEmoji emoji={picked.emoji} size={40} label={picked.name} />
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
