import { Noto_Sans_Kannada } from "next/font/google";
import { districts, MAP_HEIGHT, MAP_WIDTH } from "./karnataka-map-data";

// Kannada font for the district names
const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["500"],
});

export default function KarnatakaMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={className}
      role="img"
      aria-labelledby="karnataka-map-title"
    >
      <title id="karnataka-map-title">Map of Karnataka&apos;s 31 districts</title>
      <defs>
        {/* One gradient for the whole state: golden yellow at the top, deep red at the bottom.
            userSpaceOnUse makes it flow across all districts instead of restarting in each one. */}
        <linearGradient
          id="karnataka-map-gradient"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={MAP_HEIGHT}
        >
          <stop offset="0%" stopColor="#ffcd00" />
          <stop offset="100%" stopColor="#c8102e" />
        </linearGradient>
      </defs>

      {/* District shapes with thin white borders */}
      <g
        fill="url(#karnataka-map-gradient)"
        stroke="#ffffff"
        strokeWidth={1}
        strokeLinejoin="round"
      >
        {districts.map((district) => (
          <path key={district.en} d={district.d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>

      {/* Kannada district names, small and white. A faint dark outline
          (drawn behind the letters) keeps them readable on the yellow part. */}
      <g
        className={notoKannada.className}
        fill="#ffffff"
        stroke="rgba(110, 10, 25, 0.35)"
        strokeWidth={2.5}
        paintOrder="stroke"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {districts.map((district) => (
          <text key={district.en} x={district.x} y={district.y} fontSize={district.fontSize}>
            {district.kn}
          </text>
        ))}
      </g>
    </svg>
  );
}
