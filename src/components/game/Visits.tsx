import { averageMs, formatMs, formatPrice, type RoundResult } from "@/lib/game";

const when = (ms: number) =>
  new Date(ms).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Past rounds, newest first; each opens to show the time taken on every sum. */
export function Visits({ history, openFirst }: { history: RoundResult[]; openFirst: boolean }) {
  return (
    <div className="pixel-frame min-w-0 bg-card p-4 text-left" data-testid="visits">
      <h2 className="font-pixel text-xs text-primary">PAST VISITS</h2>
      {history.length === 0 ? (
        <p className="mt-3 font-body text-xl text-muted-foreground">
          Your scores and answer times will be kept here.
        </p>
      ) : (
        <ul className="mt-3 flex max-h-96 flex-col gap-2 overflow-y-auto pr-1">
          {history.map((round, i) => (
            <li key={round.playedAt} className="border-2 border-gold bg-background">
              <details open={openFirst && i === 0}>
                <summary className="cursor-pointer px-3 py-2 font-body text-xl text-card-foreground">
                  <span className="text-muted-foreground">{when(round.playedAt)}</span> · Floor{" "}
                  <strong>{round.floor}</strong> · {formatPrice(round.haul)}
                  {round.answers.length > 0 && ` · avg ${formatMs(averageMs(round.answers))}`}
                </summary>
                {round.answers.length === 0 ? (
                  <p className="px-3 pb-2 font-body text-lg text-muted-foreground">
                    No sums answered.
                  </p>
                ) : (
                  <ol className="px-3 pb-2 font-body text-lg text-card-foreground">
                    {round.answers.map((a, n) => (
                      <li
                        key={n}
                        className="grid grid-cols-[2rem_minmax(0,1fr)_auto] gap-2 border-t border-muted py-0.5"
                      >
                        <span className="text-muted-foreground">{n + 1}</span>
                        <span className="min-w-0 truncate">
                          {a.text} <span className="text-muted-foreground">— {a.item}</span>
                        </span>
                        <span className="tabular-nums">{formatMs(a.ms)}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
