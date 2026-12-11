import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#0F764A] text-white",
        money: "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]",
        entity: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]",
        formula: "border-[#E5E7EB] bg-[#F3F4F6] text-[#374151]",
        outline: "border-[#E2E6EA] bg-white text-[#525B65]",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
