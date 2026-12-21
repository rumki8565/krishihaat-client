interface FarmIllustrationProps {
  className?: string;
}

export function FarmIllustration({
  className,
}: FarmIllustrationProps): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* sun */}
      <circle cx="300" cy="72" r="50" className="fill-accent/20" />
      <circle cx="300" cy="72" r="34" className="fill-accent" />

      {/* clouds */}
      <g className="fill-muted">
        <ellipse cx="92" cy="64" rx="34" ry="12" />
        <ellipse cx="116" cy="55" rx="24" ry="12" />
        <ellipse cx="190" cy="38" rx="26" ry="9" />
      </g>

      {/* hills */}
      <path
        d="M0 188 Q96 118 206 170 T400 150 V260 H0 Z"
        className="fill-secondary"
      />
      <path
        d="M0 222 Q124 166 252 208 T400 198 V260 H0 Z"
        className="fill-primary/80"
      />

      {/* wheat */}
      <g strokeLinecap="round">
        {[46, 72, 98].map((x: number, index: number) => {
          const top: number = 172 - index * 8;
          return (
            <g key={x}>
              <path
                d={`M${x} 238 V${top}`}
                className="stroke-accent"
                strokeWidth="3"
              />
              <ellipse
                cx={x}
                cy={top - 4}
                rx="5"
                ry="12"
                className="fill-accent"
              />
              <ellipse
                cx={x - 7}
                cy={top + 10}
                rx="4"
                ry="9"
                transform={`rotate(-25 ${x - 7} ${top + 10})`}
                className="fill-accent"
              />
              <ellipse
                cx={x + 7}
                cy={top + 10}
                rx="4"
                ry="9"
                transform={`rotate(25 ${x + 7} ${top + 10})`}
                className="fill-accent"
              />
            </g>
          );
        })}
      </g>

      {/* harvest basket */}
      <circle cx="316" cy="204" r="11" className="fill-red-500" />
      <circle cx="342" cy="203" r="11" className="fill-amber-400" />
      <circle cx="329" cy="194" r="11" className="fill-orange-400" />
      <path d="M296 208 H364 L354 246 H306 Z" className="fill-amber-700" />
      <path
        d="M296 208 H364"
        className="stroke-amber-900"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M312 220 V240 M330 220 V242 M348 220 V240"
        className="stroke-amber-900/60"
        strokeWidth="2"
      />
    </svg>
  );
}
