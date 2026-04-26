import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./Input.module.css";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  errorText?: string;
  size?: InputSize;
  leadingAdornment?: ReactNode;
  trailingAdornment?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    helperText,
    errorText,
    size = "md",
    leadingAdornment,
    trailingAdornment,
    required,
    className,
    ...rest
  },
  ref
) {
  const reactId = useId();
  const inputId = id ?? `vds-input-${reactId}`;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = errorText ? `${inputId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;
  const invalid = Boolean(errorText);

  const inputClasses = [
    styles.input,
    styles[size],
    invalid ? styles.invalid : "",
    leadingAdornment ? styles.withLeading : "",
    trailingAdornment ? styles.withTrailing : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className={styles.inputWrapper}>
        {leadingAdornment && (
          <span className={`${styles.adornment} ${styles.leading}`}>
            {leadingAdornment}
          </span>
        )}
        <input
          id={inputId}
          ref={ref}
          className={inputClasses}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          required={required}
          {...rest}
        />
        {trailingAdornment && (
          <span className={`${styles.adornment} ${styles.trailing}`}>
            {trailingAdornment}
          </span>
        )}
      </div>
      {errorText ? (
        <span id={errorId} className={styles.error}>
          {errorText}
        </span>
      ) : helperText ? (
        <span id={helperId} className={styles.helper}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
});
