export function Shopper({ scale = 1.5
 }: { scale?: number }) {
  return (
    <img
      src="/shopper.png"
      alt="Luxury shopper"
      style={{
        width: 54 * scale,
        height: "auto",
        imageRendering: "pixelated",
        display: "block",
      }}
    />
  );
}
