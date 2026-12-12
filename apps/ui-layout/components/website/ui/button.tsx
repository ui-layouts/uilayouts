import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-(--site-control-radius) text-sm font-medium ring-offset-background transition-colors duration-150 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        solid: 'bg-foreground text-background hover:bg-foreground/85',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-input bg-background hover:bg-(--site-control-surface)',
        secondary: 'bg-(--site-control-surface) text-foreground hover:bg-(--site-control-hover)',
        ghost: 'hover:bg-(--site-control-surface) hover:text-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        uilayouts:
          'border border-border bg-card text-card-foreground hover:bg-(--site-control-surface)',
      },
      size: {
        default: 'h-(--site-control-size) px-4',
        sm: 'h-8 px-3',
        lg: 'h-11 px-6',
        icon: 'size-(--site-control-size)',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
