import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/components/game/Game";

const title = "Sums & Sons — the mental arithmetic department store";
const description =
  "A pixel-art speed arithmetic game: answer sums to ride up a grand department store and fill your bag with ever finer things.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Game />;
}
