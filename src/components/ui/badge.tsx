import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui Badge, themed for this site.
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[13px] font-medium leading-6",
  {
    variants: {
      variant: {
        default: "border-line bg-white/[0.03] text-mute",
        accent: "border-accent/40 bg-accent-soft text-[#b9cbff]",
        ok: "border-ok/30 bg-ok/10 text-ok",
        solid: "border-transparent bg-ink text-bg",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
