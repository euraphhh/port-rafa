// Flor que fecha a caminhada, no contato.
export default function Flower({ className = "" }: { className?: string }) {
  const petals = [0, 72, 144, 216, 288];
  const fills = ["var(--color-rose)", "var(--color-butter)", "var(--color-rose)", "var(--color-sage)", "var(--color-butter)"];
  return (
    <svg className={className} viewBox="-60 -60 120 120" aria-hidden="true" data-flower>
      {petals.map((r, i) => (
        <ellipse key={r} data-petal cx="0" cy="-26" rx="15" ry="26" transform={`rotate(${r})`} fill={fills[i]} stroke="var(--color-leaf)" strokeWidth="1.4" />
      ))}
      <circle data-core r="11" fill="var(--color-leaf)" />
    </svg>
  );
}
