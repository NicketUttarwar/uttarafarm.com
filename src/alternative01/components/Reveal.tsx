import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Lightweight section wrapper — keeps content immediately readable without
 * risking stuck opacity-0 states on jump-scrolls or background tabs.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
