/* ── Marquee objects ───────────────────────────────────── */

const O = {
  fill: "none",
  stroke: "#000000",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const OBJECTS = [
  // laptop
  <g key="laptop" {...O}>
    <path d="M14 12h44v30H14zM6 42h60l4 10H2z" />
  </g>,
  // phone
  <g key="phone" {...O}>
    <rect x="22" y="6" width="28" height="48" rx="6" />
    <path d="M32 14h8" />
  </g>,
  // braces
  <g key="braces" {...O}>
    <path d="M28 8c-8 0-8 10-8 14s-6 8-6 8 6 2 6 8 0 14 8 14M44 8c8 0 8 10 8 14s6 8 6 8-6 2-6 8 0 14-8 14" />
  </g>,
  // coffee cup
  <g key="cup" {...O}>
    <path d="M16 18h32l-4 34H20zM48 24c10 0 12 14 0 15" />
    <path d="M26 10c3-5-2-7 1-9M38 10c3-5-2-7 1-9" />
  </g>,
  // git branch
  <g key="git" {...O}>
    <circle cx="20" cy="14" r="7" />
    <circle cx="20" cy="48" r="7" />
    <circle cx="52" cy="28" r="7" />
    <path d="M20 21v20M20 34h18c8 0 14-3 14-6" />
  </g>,
  // cursor arrow
  <g key="cursor" {...O}>
    <path d="M22 8l26 30h-14l-4 16z" />
  </g>,
  // terminal
  <g key="terminal" {...O}>
    <rect x="8" y="12" width="52" height="38" rx="4" />
    <path d="M20 26l8 6-8 6M34 40h14" />
  </g>,
  // spark
  <g key="spark" {...O}>
    <path d="M34 4l7 20 20 7-20 7-7 20-7-20-20-7 20-7z" />
  </g>,
];

/** One pass of the object set; the strip renders two for a seamless loop. */
const DoodlesRow = () => {
  return (
    <>
      {OBJECTS.map((obj, i) => (
        <svg key={i} viewBox="0 0 68 60" className="h-10 w-12 shrink-0 md:h-12 md:w-14" aria-hidden="true">
          {obj}
        </svg>
      ))}
    </>
  );
};

export default DoodlesRow;
