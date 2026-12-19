import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-sm border border-transparent bg-clip-padding font-sans text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors outline-none select-none focus-visible:border-[#ED1C24] focus-visible:ring-2 focus-visible:ring-[#ED1C24]/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#ED1C24] text-white border-[#ED1C24] hover:bg-[#FF454B] hover:border-[#FF454B]",
        outline:
          "border-white/25 bg-transparent text-white hover:border-white hover:bg-white/5",
        secondary:
          "bg-[#242424] text-white border-white/15 hover:bg-[#080808] hover:border-white/30",
        ghost:
          "text-white hover:bg-[#242424] hover:text-white",
        destructive:
          "bg-[#ED1C24]/15 text-[#FF454B] border-[#ED1C24]/40 hover:bg-[#ED1C24]/25",
        link: "border-transparent bg-transparent text-white underline-offset-4 hover:text-[#FF454B] hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-4",
        xs: "h-7 gap-1 px-2.5 text-[11px]",
        sm: "h-8 gap-1.5 px-3 text-[11px]",
        lg: "h-11 gap-2 px-6 text-xs",
        icon: "size-9",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
