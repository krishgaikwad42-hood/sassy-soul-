// Brand SVG components — preserved exactly from Saffron template

export function RangoliSVG({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <defs>
        <path id="rp-a" d="M0-90C11-76 12-56 0-38C-12-56-11-76 0-90Z"/>
        <path id="rp-b" d="M0-68C7-60 7-50 0-43C-7-50-7-60 0-68Z"/>
        <path id="rp-c" d="M0-30C7-24 7-17 0-11C-7-17-7-24 0-30Z"/>
        <circle id="rp-d" cy="-80" r="2.8"/>
      </defs>
      <g style={{ fill: "var(--r1,#E2791B)" }}>
        {[0,30,60,90,120,150,180,210,240,270,300,330].map(r => (
          <use key={r} href="#rp-a" transform={`rotate(${r})`}/>
        ))}
      </g>
      <g style={{ fill: "var(--r2,#9C1D5E)" }}>
        {[15,45,75,105,135,165,195,225,255,285,315,345].map(r => (
          <use key={r} href="#rp-b" transform={`rotate(${r})`}/>
        ))}
      </g>
      <g style={{ fill: "var(--r3,#C49A3C)" }}>
        {[15,45,75,105,135,165,195,225,255,285,315,345].map(r => (
          <use key={r} href="#rp-d" transform={`rotate(${r})`}/>
        ))}
      </g>
      <g fill="none" strokeWidth="1.6" style={{ stroke: "var(--r3,#C49A3C)" }}>
        <circle r="96"/><circle r="35"/>
      </g>
      <g style={{ fill: "var(--r4,#0E6B53)" }}>
        {[0,45,90,135,180,225,270,315].map(r => (
          <use key={r} href="#rp-c" transform={`rotate(${r})`}/>
        ))}
      </g>
      <circle r="6" style={{ fill: "var(--r1,#E2791B)" }}/>
    </svg>
  );
}

export function OrnamentSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 20" aria-hidden="true" className={`orn ${className || ""}`}>
      <path d="M0 10h58M102 10h58" stroke="currentColor" strokeWidth="1.2" fill="none"/>
      <circle cx="64" cy="10" r="2" fill="currentColor"/>
      <circle cx="96" cy="10" r="2" fill="currentColor"/>
      <path d="M80 1l9 9-9 9-9-9z" fill="none" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M80 6l4 4-4 4-4-4z" fill="currentColor"/>
    </svg>
  );
}

export function ToranStrip({ small = false }: { small?: boolean }) {
  return <div className={small ? "toran-sm" : "toran"} aria-hidden="true" />;
}

/** Mughal cusped arch image wrapper — the most distinctive Saffron element */
export function ArchFrame({
  children,
  className,
  aspectRatio = "10/13",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  aspectRatio?: string;
  style?: React.CSSProperties;
}) {
  return (
    <figure
      className={`arch m-0 overflow-hidden ${className || ""}`}
      style={{ aspectRatio, ...style }}
    >
      {children}
    </figure>
  );
}

/** Spinning rangoli hero decoration */
export function HeroRangoli() {
  return (
    <RangoliSVG
      className="spin-slow absolute pointer-events-none"
      style={{
        width: "760px",
        height: "760px",
        right: "-220px",
        top: "-200px",
        opacity: 0.1,
        ["--r1" as string]: "var(--saffron)",
        ["--r2" as string]: "var(--magenta)",
        ["--r3" as string]: "var(--gold)",
        ["--r4" as string]: "var(--emerald)",
      } as React.CSSProperties}
    />
  );
}
