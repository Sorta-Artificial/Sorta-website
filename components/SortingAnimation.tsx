"use client";

import { useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

// Server render and reduced-motion users get the static illustration.
const getMotionAllowed = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

// The infeed path splits after the AI scanner, mirroring the Sorta logo.
const LEFT = "M200 -10 L200 230 C200 300 110 320 100 470";
const RIGHT = "M200 -10 L200 230 C200 300 290 320 300 470";

const pieces = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  target: i % 3 === 0 ? "right" : "left",
  r: 5 + ((i * 7) % 5),
  begin: (i * 0.55).toFixed(2),
}));

// Positions used when motion is off: a frozen moment of the sort.
const staticPieces = [
  { cx: 200, cy: 40, r: 7, color: "ember" },
  { cx: 200, cy: 95, r: 6, color: "paper" },
  { cx: 200, cy: 150, r: 8, color: "ember" },
  { cx: 168, cy: 300, r: 6, color: "ember" },
  { cx: 128, cy: 370, r: 8, color: "ember" },
  { cx: 106, cy: 440, r: 7, color: "ember" },
  { cx: 238, cy: 310, r: 6, color: "paper" },
  { cx: 290, cy: 420, r: 7, color: "paper" },
];

export default function SortingAnimation() {
  const motionAllowed = useSyncExternalStore(subscribe, getMotionAllowed, getServerSnapshot);
  const [paused, setPaused] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const toggle = () => {
    const svg = svgRef.current;
    if (!svg) return;
    if (paused) svg.unpauseAnimations();
    else svg.pauseAnimations();
    setPaused(!paused);
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <svg
        ref={svgRef}
        viewBox="0 0 400 500"
        className="h-auto w-full"
        role="img"
        aria-label="Illustration: mixed plastic pieces travel down a line, pass an AI scanner and split into two sorted streams."
      >
        <defs>
          <linearGradient id="scan" x1="0" x2="1">
            <stop offset="0" stopColor="#d97757" stopOpacity="0" />
            <stop offset="0.5" stopColor="#d97757" stopOpacity="0.9" />
            <stop offset="1" stopColor="#d97757" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Conveyor paths */}
        <path d={LEFT} fill="none" stroke="#faf9f5" strokeOpacity="0.12" strokeWidth="34" strokeLinecap="round" />
        <path d={RIGHT} fill="none" stroke="#faf9f5" strokeOpacity="0.12" strokeWidth="34" strokeLinecap="round" />

        {/* AI scanner gate */}
        <rect x="140" y="196" width="120" height="44" rx="10" fill="#1f1f1d" stroke="#faf9f5" strokeOpacity="0.25" />
        <rect x="120" y="216" width="160" height="3" fill="url(#scan)" />
        <text x="200" y="190" textAnchor="middle" fill="#faf9f5" fillOpacity="0.7" fontSize="12" letterSpacing="2">
          AI VISION
        </text>

        {/* Bins */}
        <text x="100" y="496" textAnchor="middle" fill="#d97757" fontSize="12" letterSpacing="1.5">STREAM A</text>
        <text x="300" y="496" textAnchor="middle" fill="#faf9f5" fillOpacity="0.7" fontSize="12" letterSpacing="1.5">STREAM B</text>

        {motionAllowed
          ? pieces.map((p) => (
              <circle key={p.id} r={p.r} fill={p.target === "left" ? "#d97757" : "#faf9f5"} opacity="0">
                <animateMotion
                  dur="6s"
                  begin={`${p.begin}s`}
                  repeatCount="indefinite"
                  path={p.target === "left" ? LEFT : RIGHT}
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="linear"
                />
                <animate
                  attributeName="opacity"
                  dur="6s"
                  begin={`${p.begin}s`}
                  repeatCount="indefinite"
                  values="0;1;1;0"
                  keyTimes="0;0.08;0.9;1"
                />
              </circle>
            ))
          : staticPieces.map((p, i) => (
              <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={p.color === "ember" ? "#d97757" : "#faf9f5"} />
            ))}
      </svg>

      {motionAllowed && (
        <button
          type="button"
          onClick={toggle}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 bg-ink/70 px-4 text-sm text-paper/80 hover:text-paper"
        >
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
          </svg>
          {paused ? "Play animation" : "Pause animation"}
        </button>
      )}
    </div>
  );
}
