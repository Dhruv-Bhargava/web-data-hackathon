import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const buttonVariants = cva("ui-button", {
  variants: {
    variant: { primary: "ui-button-primary", secondary: "ui-button-secondary", ghost: "ui-button-ghost" },
    size: { default: "ui-button-default", compact: "ui-button-compact" },
  },
  defaultVariants: { variant: "primary", size: "default" },
});

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean;
};

export function Button({ asChild, variant, size, className, type, ...props }: ButtonProps) {
  const classes = buttonVariants({ variant, size, className });
  return asChild
    ? <Slot className={classes} {...props} />
    : <button type={type ?? "button"} className={classes} {...props} />;
}
