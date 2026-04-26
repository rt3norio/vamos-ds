import type { HTMLAttributes, ReactNode, MouseEvent } from "react";
import styles from "./Pill.module.css";

export type PillVariant =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "outline";

export type PillSize = "sm" | "md" | "lg";

export interface PillProps extends Omit<HTMLAttributes<HTMLSpanElement>, "onClick"> {
  variant?: PillVariant;
  size?: PillSize;
  children: ReactNode;
  onDismiss?: (event: MouseEvent<HTMLButtonElement>) => void;
  dismissLabel?: string;
}

export function Pill({
  variant = "neutral",
  size = "md",
  children,
  onDismiss,
  dismissLabel = "Remove",
  className,
  ...rest
}: PillProps) {
  const classes = [styles.pill, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {children}
      {onDismiss && (
        <button
          type="button"
          className={styles.dismiss}
          aria-label={dismissLabel}
          onClick={onDismiss}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path
              d="M1 1L9 9M9 1L1 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}
