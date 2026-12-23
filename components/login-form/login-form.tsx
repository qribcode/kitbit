"use client";

// @kitbit/login-form
// Plain React. No framework imports, no data fetching, no hardcoded colors.
// All colors, radius and spacing come from host theme tokens (shadcn names).

import { useState, type FormEvent } from "react";

export type LoginValues = {
  email: string;
  remember: boolean;
};

export type LoginFormProps = {
  /** Email address to start with. */
  email: string;
  /** Called with the values when the form is valid. */
  onSubmit: (values: LoginValues) => Promise<void>;
  showRemember?: boolean;
  variant?: "default" | "compact";
  size?: "sm" | "md";
  /** Extra classes for the root form element. Always allowed. */
  className?: string;
};

const sizes = {
  sm: { field: "h-8 px-2 text-sm", button: "h-8 px-3 text-sm", gap: "gap-2" },
  md: { field: "h-10 px-3 text-sm", button: "h-10 px-4 text-sm", gap: "gap-3" },
} as const;

export function LoginForm({
  email,
  onSubmit,
  showRemember = false,
  variant = "default",
  size = "md",
  className,
}: LoginFormProps) {
  const [value, setValue] = useState(email);
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const s = sizes[size];
  const compact = variant === "compact";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim()) {
      setError("Enter your email.");
      return;
    }
    setError(null);
    setBusy(true);
    try {
      await onSubmit({ email: value.trim(), remember });
    } catch {
      setError("Sign in failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={[
        "flex w-full flex-col rounded-xl border border-border bg-card text-card-foreground shadow-sm",
        compact ? "max-w-xs p-3" : "max-w-sm p-6",
        s.gap,
        className ?? "",
      ].join(" ")}
    >
      {!compact && (
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold text-card-foreground">Sign in</h2>
          <p className="text-sm text-muted-foreground">Use your email to continue.</p>
        </div>
      )}

      <label className="flex flex-col gap-1 text-sm font-medium text-foreground">
        {!compact && <span>Email</span>}
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-label="Email"
          aria-invalid={error ? true : undefined}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className={[
            "w-full rounded-md border border-input bg-background text-foreground",
            "placeholder:text-muted-foreground aria-invalid:border-destructive",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            s.field,
          ].join(" ")}
        />
      </label>

      {showRemember && (
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            name="remember"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className={[
              "size-4 rounded border border-input accent-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            ].join(" ")}
          />
          Remember me
        </label>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className={[
          "inline-flex items-center justify-center rounded-md bg-primary font-medium text-primary-foreground",
          "hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:pointer-events-none disabled:opacity-50",
          s.button,
        ].join(" ")}
      >
        {busy ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

export default LoginForm;
