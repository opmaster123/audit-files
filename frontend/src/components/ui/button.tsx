import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        emerald: "bg-emerald-500/15 text-emerald-950 border border-emerald-500/35 hover:bg-emerald-500/25 hover:border-emerald-500/50 shadow-xs font-bold",
        blue: "bg-blue-500/15 text-blue-950 border border-blue-500/35 hover:bg-blue-500/25 hover:border-blue-500/50 shadow-xs font-bold",
        amber: "bg-amber-500/15 text-amber-950 border border-amber-500/35 hover:bg-amber-500/25 hover:border-amber-500/50 shadow-xs font-bold",
        rose: "bg-rose-500/15 text-rose-950 border border-rose-500/35 hover:bg-rose-500/25 hover:border-rose-500/50 shadow-xs font-bold",
        purple: "bg-purple-500/15 text-purple-950 border border-purple-500/35 hover:bg-purple-500/25 hover:border-purple-500/50 shadow-xs font-bold",
        teal: "bg-teal-500/15 text-teal-950 border border-teal-500/35 hover:bg-teal-500/25 hover:border-teal-500/50 shadow-xs font-bold",
        cyan: "bg-cyan-500/15 text-cyan-950 border border-cyan-500/35 hover:bg-cyan-500/25 hover:border-cyan-500/50 shadow-xs font-bold",
        indigo: "bg-indigo-500/15 text-indigo-950 border border-indigo-500/35 hover:bg-indigo-500/25 hover:border-indigo-500/50 shadow-xs font-bold",
        orange: "bg-orange-500/15 text-orange-950 border border-orange-500/35 hover:bg-orange-500/25 hover:border-orange-500/50 shadow-xs font-bold",
        sky: "bg-sky-500/15 text-sky-950 border border-sky-500/35 hover:bg-sky-500/25 hover:border-sky-500/50 shadow-xs font-bold",
        fuchsia: "bg-fuchsia-500/15 text-fuchsia-950 border border-fuchsia-500/35 hover:bg-fuchsia-500/25 hover:border-fuchsia-500/50 shadow-xs font-bold",
        lime: "bg-lime-500/20 text-lime-950 border border-lime-500/40 hover:bg-lime-500/30 hover:border-lime-500/60 shadow-xs font-bold",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
