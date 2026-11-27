// Ramo com folhas, desenhado em SVG. A animação acontece em Motion.tsx.
export default function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 220 300" aria-hidden="true" data-sprig>
      <path data-stem d="M110 290 C 108 230, 120 190, 104 140 S 112 60, 118 18" />
      <path className="lf" d="M108 228 C 78 222, 62 200, 60 182 C 84 184, 104 202, 108 228Z" />
      <path className="lf b" d="M112 190 C 142 186, 160 166, 164 146 C 138 148, 118 166, 112 190Z" />
      <path className="lf r" d="M104 140 C 74 132, 62 110, 62 92 C 86 96, 102 116, 104 140Z" />
      <path className="lf" d="M112 98 C 138 92, 152 74, 154 56 C 132 60, 114 76, 112 98Z" />
      <path className="lf b" d="M117 30 C 104 22, 102 10, 106 2 C 118 8, 122 20, 117 30Z" />
    </svg>
  );
}
