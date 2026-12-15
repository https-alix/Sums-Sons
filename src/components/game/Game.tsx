import { useCallback, useEffect, useRef, useState } from "react";
import {
  ROUND_SECONDS,
  departmentForFloor,
  formatPrice,
  itemForFloor,
  makeQuestion,
  type Question,
  type StoreItem,
} from "@/lib/game";
import { PixelEmoji } from "./PixelEmoji";
import { StoreView } from "./StoreView";

type Phase = "ready" | "playing" | "over";

export function Game() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [floor, setFloor] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [value, setValue] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [best, setBest] = useState(0);
  const endsAt = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const start = useCallback(() => {
    endsAt.current = Date.now() + ROUND_SECONDS * 1000;
    setFloor(0);
    setValue("");
    setSecondsLeft(ROUND_SECONDS);
    setQuestion(makeQuestion());
    setPhase("playing");
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    inputRef.current?.focus();
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) setPhase("over");
    }, 200);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "over") setBest((b) => Math.max(b, floor));
  }, [phase, floor]);

  const onType = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 5);
    if (question && digits !== "" && Number(digits) === question.answer) {
      setFloor((f) => f + 1);
      setQuestion(makeQuestion());
      setValue("");
    } else {
      setValue(digits);
    }
  };

  const bag: { floor: number; item: StoreItem }[] = [];
  for (let n = floor; n >= 1; n--) {
    const item = itemForFloor(n);
    if (item) bag.push({ floor: n, item });
  }
  const haul = bag.reduce((sum, b) => sum + b.item.price, 0);
  const latest = bag[0]?.item;
  const dept = departmentForFloor(floor);
  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:py-10">
      <section className="contents lg:order-2 lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
        <div className="order-1 flex min-w-0 flex-col gap-4">
          <header>
            <h1 className="font-pixel text-lg leading-relaxed text-primary sm:text-2xl">
              SUMS &amp; SONS
            </h1>
            <p className="font-body text-xl text-muted-foreground">
              The department store where every right answer takes you up a floor.
            </p>
          </header>

          <div className="grid grid-cols-3 gap-3">
            <Stat label="TIME" value={`${mins}:${secs}`} testId="time" />
            <Stat label="FLOOR" value={String(floor)} testId="floor" />
            <Stat
              label="BEST"
              value={String(Math.max(best, phase === "over" ? floor : 0))}
              testId="best"
            />
          </div>

          <div className="pixel-frame bg-card p-5 text-center">
            {phase === "playing" && question && (
              <>
                <p className="font-body text-xl text-muted-foreground">{dept.name}</p>
                <p
                  className="my-4 font-pixel text-2xl text-card-foreground sm:text-4xl"
                  data-testid="question"
                >
                  {question.text}
                </p>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => onType(e.target.value)}
                  inputMode="numeric"
                  autoComplete="off"
                  aria-label="Your answer"
                  className="w-full border-4 border-primary bg-background px-3 py-3 text-center font-pixel text-2xl text-foreground outline-hidden focus:border-accent"
                />
                <p className="mt-3 min-h-7 font-body text-xl text-accent" aria-live="polite">
                  {latest
                    ? `Picked up: ${latest.name} (${formatPrice(latest.price)})`
                    : "No need to press Enter — just type."}
                </p>
              </>
            )}

            {phase === "ready" && (
              <>
                <p className="font-body text-2xl leading-snug text-card-foreground">
                  You have {ROUND_SECONDS / 60} minutes. Type the answer to each sum and you ride up
                  one floor and pick up whatever is on display. The higher you climb, the finer the
                  goods.
                </p>
                <button onClick={start} className="pixel-button mt-5">
                  START SHOPPING
                </button>
              </>
            )}

            {phase === "over" && (
              <>
                <p className="font-pixel text-base text-primary">CLOSING TIME</p>
                <p className="mt-4 font-body text-2xl text-card-foreground">
                  You reached floor <strong data-testid="final-floor">{floor}</strong> ({dept.name})
                  {floor > 0 ? ` with a haul worth ${formatPrice(haul)}.` : "."}
                </p>
                <button onClick={start} className="pixel-button mt-5">
                  SHOP AGAIN
                </button>
              </>
            )}
          </div>
        </div>

        <div className="pixel-frame order-3 min-w-0 bg-card p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-pixel text-xs text-primary">SHOPPING BAG</h2>
            <p className="font-body text-xl text-card-foreground" data-testid="haul">
              {formatPrice(haul)}
            </p>
          </div>
          {bag.length === 0 ? (
            <p className="mt-3 font-body text-xl text-muted-foreground">Empty, for now.</p>
          ) : (
            <ul className="mt-3 flex max-h-44 flex-wrap gap-2 overflow-y-auto" data-testid="bag">
              {bag.map(({ floor: n, item }) => (
                <li
                  key={n}
                  title={`${item.name} — ${formatPrice(item.price)}`}
                  className="bg-background p-1"
                >
                  <PixelEmoji emoji={item.emoji} size={32} label={item.name} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="order-2 min-w-0 lg:order-1">
        <StoreView floor={floor} />
      </section>
    </main>
  );
}

function Stat({ label, value, testId }: { label: string; value: string; testId: string }) {
  return (
    <div className="pixel-frame bg-card px-2 py-3 text-center">
      <p className="font-pixel text-[8px] text-muted-foreground">{label}</p>
      <p className="mt-2 font-pixel text-base text-card-foreground sm:text-xl" data-testid={testId}>
        {value}
      </p>
    </div>
  );
}
