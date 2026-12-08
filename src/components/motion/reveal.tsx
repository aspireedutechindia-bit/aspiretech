/**
 * Scroll reveals without client JavaScript per element.
 *
 * These render plain elements tagged with `data-reveal`. A single <RevealObserver>
 * (mounted once in the root layout) hides the ones still below the fold after the page
 * loads, then fades/slides each in as it scrolls into view. Content is never hidden
 * before JavaScript runs, so first paint, no-JS visitors and crawlers see everything.
 * The animation is pure CSS (see globals.css) and is skipped for prefers-reduced-motion.
 */

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Fades + slides a block up the first time it scrolls into view. */
export function Reveal({ children, className }: Props) {
  return (
    <div data-reveal className={className}>
      {children}
    </div>
  );
}

/** Container whose <RevealItem> children animate in with a short stagger. */
export function RevealGroup({
  children,
  className,
  as: Comp = "div",
}: Props & { as?: "div" | "ul" | "ol" }) {
  return (
    <Comp data-reveal-group className={className}>
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as: Comp = "div",
}: Props & { as?: "div" | "li" | "article" }) {
  return (
    <Comp data-reveal className={className}>
      {children}
    </Comp>
  );
}
