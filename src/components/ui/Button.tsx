import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import type { ButtonSize, ButtonVariant } from "@/types";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-accent bg-accent text-white shadow-[0_2px_8px_-2px_rgba(255,81,0,0.3)] hover:border-accent-hover hover:bg-accent-hover hover:shadow-[0_6px_16px_-6px_rgba(255,81,0,0.42)]",
  brand:
    "border border-brand bg-brand text-white shadow-[0_2px_8px_-2px_rgba(0,32,96,0.26)] hover:border-[#0a2f78] hover:bg-[#0a2f78] hover:shadow-[0_6px_16px_-6px_rgba(0,32,96,0.38)]",
  outline:
    "border border-white/35 bg-transparent text-white hover:border-white/75 hover:bg-white/[0.08]",
  outlineLight:
    "border border-brand/28 bg-transparent text-brand hover:border-brand hover:bg-brand/[0.05] dark:border-white/32 dark:text-white dark:hover:border-white/75 dark:hover:bg-white/[0.08]",
  ghost:
    "border border-transparent bg-transparent text-brand hover:bg-brand/[0.06] dark:text-white dark:hover:bg-white/[0.08]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[12.5px] tracking-[0.01em]",
  md: "h-10 px-4.5 text-[13.5px] tracking-[0.01em]",
  lg: "h-[42px] px-5 text-[14px] tracking-[0.01em]",
};

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
    external?: never;
  };

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps | "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] font-button font-semibold leading-none transition-all duration-200 ease-out hover:-translate-y-[1.5px] active:translate-y-0",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {leftIcon ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center"
        >
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center"
        >
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (typeof props.href === "string") {
    const { href, external, ...anchorProps } = props;
    const isExternal = external ?? /^https?:\/\//.test(href);
    const isHashLink = href.startsWith("#");

    if (isExternal || isHashLink) {
      return (
        <a
          href={href}
          className={classes}
          target={isExternal ? "_blank" : anchorProps.target}
          rel={isExternal ? "noopener noreferrer" : anchorProps.rel}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
