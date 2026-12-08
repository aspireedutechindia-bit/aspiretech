import type { Country } from "@/data/countries";
import { cn } from "@/lib/utils";

/**
 * Small simplified SVG flags (3:2). Emoji flags don't render on Windows,
 * so we draw them — recognisable at chip size, not heraldically exact.
 */
export function Flag({ code, className }: { code: Country["code"]; className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden
      className={cn("h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-ink/10", className)}
    >
      {FLAGS[code]}
    </svg>
  );
}

const unionJack = (
  <>
    <rect width="30" height="20" fill="#012169" />
    <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
    <path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" strokeWidth="1.6" />
    <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
    <path d="M15 0v20M0 10h30" stroke="#c8102e" strokeWidth="3.4" />
  </>
);

const FLAGS: Record<Country["code"], React.ReactNode> = {
  usa: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
      {[2.2, 5.2, 8.2].flatMap((y) =>
        [2.2, 5.2, 8.2, 11].map((x) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r=".6" fill="#fff" />
        )),
      )}
    </>
  ),
  uk: unionJack,
  canada: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="7.5" height="20" fill="#d80621" />
      <rect x="22.5" width="7.5" height="20" fill="#d80621" />
      <path
        d="M15 3.5l1 2.4 1.6-.8-.4 3 2-1.2-.5 1.6 1.5.8-2.6 2 .4 1-2.8-.4V16h-.4v-4.1l-2.8.4.4-1-2.6-2 1.5-.8-.5-1.6 2 1.2-.4-3 1.6.8z"
        fill="#d80621"
      />
    </>
  ),
  australia: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <svg width="15" height="10" viewBox="0 0 30 20">
        {unionJack}
      </svg>
      <circle cx="7.5" cy="15.5" r="1.6" fill="#fff" />
      {[
        [22.5, 4],
        [19, 9],
        [26, 8],
        [22.5, 16],
        [24.5, 11.5],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={x === 24.5 ? 0.6 : 1} fill="#fff" />
      ))}
    </>
  ),
  europe: (
    <>
      <rect width="30" height="20" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={15 + Math.cos(a) * 6}
            cy={10 + Math.sin(a) * 6}
            r=".85"
            fill="#ffcc00"
          />
        );
      })}
    </>
  ),
};
