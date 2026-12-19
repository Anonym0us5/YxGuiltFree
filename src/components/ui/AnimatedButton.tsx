"use client";
import type { ReactNode, MouseEventHandler } from "react";
import { ArrowUpRight } from "lucide-react";
import { cx } from "@/lib/utilities";

type Variant = "solid" | "ghost" | "dark" | "cream";
interface Props {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  external?: boolean;
  onClick?: MouseEventHandler;
  icon?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function AnimatedButton({ children, variant = "solid", href, external, onClick, icon = true, className, type = "button", disabled }: Props) {
  const inner = (
    <>
      <span className="btn-fill" aria-hidden />
      <span className="btn-label">
        <span className="btn-text" data-text={typeof children === "string" ? children : undefined}>{children}</span>
        {icon && <ArrowUpRight className="btn-icon" aria-hidden size={18} strokeWidth={2.2} />}
      </span>
    </>
  );
  const cls = cx("btn", `btn-${variant}`, className);
  if (href)
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={onClick}>
        {inner}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  return (
    <button className={cls} type={type} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}
