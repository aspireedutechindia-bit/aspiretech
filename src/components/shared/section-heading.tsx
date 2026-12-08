import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
  invert?: boolean;
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
  invert,
  className,
  as: Tag = "h2",
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center [&_.eyebrow]:justify-center",
        className,
      )}
    >
      {eyebrow && <p className={cn("eyebrow", invert && "text-saffron-300")}>{eyebrow}</p>}
      <Tag id={id} className={cn("mt-4 text-h2", invert && "text-white")}>
        {title}
      </Tag>
      {intro && (
        <p className={cn("mt-5 text-lead", invert ? "text-white/75" : "text-ink-soft")}>{intro}</p>
      )}
    </div>
  );
}
