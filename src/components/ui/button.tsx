import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform,color,border-color] duration-200 outline-none select-none focus-visible:ring-4 focus-visible:ring-brand-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        /** Saffron CTA — ink text keeps WCAG AA contrast (6.3:1). */
        primary:
          "bg-saffron-500 text-ink shadow-[0_1px_0_rgb(255_255_255/0.4)_inset] hover:bg-saffron-400 hover:shadow-glow",
        secondary: "bg-brand-500 text-white hover:bg-brand-600 hover:shadow-lift",
        outline:
          "border border-ink/15 bg-white/70 text-ink backdrop-blur hover:border-brand-500 hover:text-brand-600",
        ghost: "text-ink hover:bg-ink/5",
        inverse: "bg-white text-ink hover:bg-brand-50",
        "outline-inverse": "border border-white/30 text-white hover:border-white hover:bg-white/10",
        whatsapp: "bg-[#157a45] text-white hover:bg-[#116638] hover:shadow-lift",
        link: "h-auto! rounded-none px-0! text-brand-600 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-6 text-[0.95rem]",
        lg: "h-13 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
