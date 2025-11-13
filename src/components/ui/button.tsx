import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useThrottle } from "@/utils/hooks/useThrottle";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "btn-primary",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "btn-primary-outline",
        secondary: "btn-secondary",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      },
      textSize: {
        default: "text-sm",
        sm: "text-xs",
        md: "text-base",
        lg: "text-lg",
        icon: "text-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      textSize: "default"
    }
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  disabled?: boolean;
  throttleTime?: number;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, textSize, asChild = false, throttleTime = 1000, loading, onClick, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = props.disabled;

    const [throttledClick, isThrottled] = useThrottle((e: React.MouseEvent<HTMLButtonElement>) => {
      if (onClick) {
        onClick(e);
      }
    }, throttleTime);

    const showLoader = loading || isThrottled;
    const isButtonDisabled = isDisabled || loading || isThrottled;

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, textSize, className }), isThrottled && "cursor-not-allowed opacity-50")}
        disabled={isButtonDisabled}
        ref={ref}
        onClick={throttledClick}
        {...props}
      >
        {showLoader ? (
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{loading ? "Loading..." : "Please wait..."}</span>
          </div>
        ) : (
          props.children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
