// Shared styles so buttons and inputs look the same everywhere.

export const btnPrimary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-bold text-on-accent no-underline transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

export const btnSecondary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-line-strong bg-transparent px-4 text-sm font-semibold text-ink no-underline transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

export const btnDanger =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-concern-line bg-concern-soft px-4 text-sm font-semibold text-concern transition-colors hover:bg-concern-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-concern";

export const input =
  "min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-[15px] text-ink placeholder:text-subtle focus:border-accent focus:outline-2 focus:outline-accent/30 aria-[invalid=true]:border-concern";

export const label = "text-sm font-semibold text-ink";

export const card = "rounded-xl border border-line bg-surface";

export const eyebrow = "text-[13px] font-semibold tracking-[0.08em] text-accent uppercase";
