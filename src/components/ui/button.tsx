import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-display font-semibold tracking-wide transition-all duration-200 ease-out focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "btn-shine bg-gold-500 text-navy-950 shadow-soft hover:bg-gold-400 hover:shadow-lift hover:-translate-y-0.5",
        secondary:
          "btn-shine bg-navy-800 text-white hover:bg-navy-700 hover:-translate-y-0.5 dark:bg-aqua-400 dark:text-navy-950 dark:hover:bg-aqua-300",
        outline:
          "border-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white dark:border-aqua-300 dark:text-aqua-200 dark:hover:bg-aqua-300 dark:hover:text-navy-950",
        ghost:
          "text-navy-800 hover:bg-navy-800/10 dark:text-aqua-100 dark:hover:bg-white/10",
        whatsapp:
          "btn-shine bg-[#25D366] text-white hover:bg-[#1fb959] hover:-translate-y-0.5 shadow-soft hover:shadow-lift",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type CommonProps = VariantProps<typeof buttonStyles> & { className?: string };

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { className, variant, size, ...rest } = props;

  if ("href" in props && props.href) {
    const { href, external, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
      external?: boolean;
    };
    if (external || href.startsWith("http") || href.startsWith("https://wa.me")) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonStyles({ variant, size }), className)}
          {...anchorRest}
        >
          {props.children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cn(buttonStyles({ variant, size }), className)}
        {...anchorRest}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      className={cn(buttonStyles({ variant, size }), className)}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {props.children}
    </button>
  );
}
