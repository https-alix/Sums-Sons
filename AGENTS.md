<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Game rules (question ranges, floors, items, prices) live in `src/lib/game.ts` as pure functions, tested in `src/test/game.test.ts`; components in `src/components/game/` only render. Why: rules stay testable without a browser.
- Item art is emoji drawn on a small canvas and hard-thresholded (`PixelEmoji`), the shopper is an SVG pixel grid; no image files. Why: keeps the pixel look consistent and adding an item is one line of data.
- A round's items come from `makeStock(rng)` in `src/lib/game.ts`, created when the round starts and passed down as a `stock` prop; never call it during render. Why: random stock at render breaks server rendering and would reshuffle mid-round.
- Past rounds are stored in the browser under one localStorage key, read in an effect in `Game.tsx`; shaping and validating them is pure code in `src/lib/game.ts`. Why: no accounts yet, and storage must not be read during server render.
