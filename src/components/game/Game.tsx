import { useCallback, useEffect, useRef, useState } from "react";
import {
  ROUND_SECONDS,
  addToHistory,
  averageMs,
  departmentForFloor,
  formatMs,
  formatPrice,
  haulFor,
  itemForFloor,
  makeQuestion,
  makeStock,
  parseHistory,
  type Answer,
  type Question,
  type RoundResult,
  type StoreItem,
} from "@/lib/game";
import { Entrance } from "./Entrance";
import { PixelEmoji } from "./PixelEmoji";
import { StoreView } from "./StoreView";
import { Visits } from "./Visits";

type Phase = "entrance" | "playing" | "over";

const STORAGE_KEY = "sums-and-sons:visits";

export function Game() {
  const [phase, setPhase] = useState<Phase>("entrance");
  const [stock, setStock] = useState<StoreItem[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [question, setQuestion] = useState<Question | null>(null);
  const [value, setValue] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [history, setHistory] = useState<RoundResult[]>([]);
  const endsAt = useRef(0);
  const shownAt = useRef(0);
  const stockRef = useRef<StoreItem[]>([]);
  const answersRef = useRef<Answer[]>([]);
  const historyRef = useRef<RoundResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = parseHistory(window.localStorage.getItem(STORAGE_KEY));
      historyRef.current = saved;
      setHistory(saved);
    } catch {
      // Storage is unavailable: scores last only for this visit.
    }
  }, []);

  const start = useCallback(() => {
    const fresh = makeStock();
    stockRef.current = fresh;
    answersRef.current = [];
    endsAt.current = Date.now() + ROUND_SECONDS * 1000;
    shownAt.current = performance.now();
    setStock(fresh);
    setAnswers([]);
    setValue("");
    setSecondsLeft(ROUND_SECONDS);
    setQuestion(makeQuestion());
    setPhase("playing");
  }, []);

  const finish = useCallback(() => {
    const done = answersRef.current;
    const next = addToHistory(historyRef.current, {
      playedAt: Date.now(),
      floor: done.length,
      haul: haulFor(stockRef.current, done.length),
      answers: done,
    });
    historyRef.current = next;
    setHistory(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage is unavailable: scores last only for this visit.
    }
    setPhase("over");
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    inputRef.current?.focus();
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) {
        window.clearInterval(id);
        finish();
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, finish]);

  const onType = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 5);
    if (question && digits !== "" && Number(digits) === question.answer) {
      const now = performance.now();
      const item = itemForFloor(stockRef.current, answersRef.current.length + 1);
      const next = [
        ...answersRef.current,
        { text: question.text, ms: Math.round(now - shownAt.current), item: item?.name ?? "" },
      ];
      answersRef.current = next;
      shownAt.current = now;
      setAnswers(next);
      setQuestion(makeQuestion());
      setValue("");
    } else {
      setValue(digits);
    }
  };

  if (phase === "entrance") return <Entrance onStart={start} history={history} />;

  const floor = answers.length;
  const bag: { floor: number; item: StoreItem }[] = [];
  for (let n = floor; n >= 1; n--) {
    const item = itemForFloor(stock, n);
    if (item) bag.push({ floor: n, item });
  }
  const haul = haulFor(stock, floor);
  const latest = bag[0]?.item;
  const lastAnswer = answers[answers.length - 1];
  const dept = departmentForFloor(floor);
  const best = history.reduce((b, r) => Math.max(b, r.floor), 0);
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
            <Stat label="BEST" value={String(best)} testId="best" />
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
                  className="w-full border-4 border-gold bg-background px-3 py-3 text-center font-pixel text-2xl text-foreground outline-hidden focus:border-primary"
                />
                <p className="mt-3 min-h-7 font-body text-xl text-primary" aria-live="polite">
                  {latest && lastAnswer
                    ? `Picked up: ${latest.name} (${formatPrice(latest.price)}) in ${formatMs(lastAnswer.ms)}`
                    : "No need to press Enter — just type."}
                </p>
              </>
            )}

            {phase === "over" && (
              <>
                <p className="font-pixel text-base text-primary">CLOSING TIME</p>
                <p className="mt-4 font-body text-2xl text-card-foreground">
                  You reached floor <strong data-testid="final-floor">{floor}</strong> ({dept.name})
                  {floor > 0
                    ? ` with a haul worth ${formatPrice(haul)}, taking ${formatMs(averageMs(answers))} per sum on average.`
                    : "."}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-4">
                  <button onClick={start} className="pixel-button">
                    SHOP AGAIN
                  </button>
                  <button onClick={() => setPhase("entrance")} className="pixel-button">
                    LEAVE STORE
                  </button>
                </div>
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
                  className="border-2 border-gold bg-background p-1"
                >
                  <PixelEmoji emoji={item.emoji} size={32} label={item.name} hue={item.hue} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {phase === "over" && (
          <div className="order-4 min-w-0">
            <Visits history={history} openFirst />
          </div>
        )}
      </section>

      <section className="order-2 min-w-0 lg:order-1">
        <StoreView floor={floor} stock={stock} />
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
