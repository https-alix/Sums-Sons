import { useEffect, useRef } from "react";

const RES = 20;

/** Draws an emoji on a tiny canvas with hard edges, then scales it up so it reads as pixel art. */
export function PixelEmoji({
  emoji,
  size = 48,
  label,
  hue,
}: {
  emoji: string;
  size?: number;
  label?: string;
  hue?: number | undefined;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = ref.current?.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.clearRect(0, 0, RES, RES);
    ctx.font = `${RES - 4}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, RES / 2, RES / 2 + 1);
    const img = ctx.getImageData(0, 0, RES, RES);
    for (let i = 3; i < img.data.length; i += 4) {
      img.data[i] = (img.data[i] ?? 0) > 110 ? 255 : 0;
    }
    ctx.putImageData(img, 0, 0);
  }, [emoji]);

  return (
    <canvas
      ref={ref}
      width={RES}
      height={RES}
      role="img"
      aria-label={label ?? emoji}
      className="pixelated shrink-0"
      style={{
        width: size,
        height: size,
        ...(hue === undefined ? {} : { filter: `hue-rotate(${hue}deg)` }),
      }}
    />
  );
}
