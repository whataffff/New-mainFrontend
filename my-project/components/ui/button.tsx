import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
         "bg-gradient-to-r from-orange-300 to-yellow-600 py-3 px-4 rounded text-yellow-900 font-semibold cursor-pointer transition-colors duration-500 ease-in-out",
          nonactive:
         "py-[10px] px-[60px] text-[14px] font-medium text-[#f5f0f0] bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg cursor-pointer transition-all duration-200  hover:bg-opacity-15"

      },
      size: {
        default: "h-10 px-4 py-2 sm:h-9 has-[>svg]:px-3",
        xs: "h-6 gap-1  px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        main: "h-14  gap-1.5 px-5 has-[>svg]:px-2.5",
        section2: "h-11 px-20 has-[>svg]:px-4 max-[479px]:px-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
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
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
