interface OauthActionsProps {
  disabled?: boolean;
  googleAuthUrl: string;
}

export function OauthActions({ disabled = false, googleAuthUrl }: OauthActionsProps) {
  if (!googleAuthUrl) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-on-surface-variant">
        <span className="h-px flex-1 bg-surface-container" />
        <span>o continuá con</span>
        <span className="h-px flex-1 bg-surface-container" />
      </div>

      <a
        aria-disabled={disabled}
        className="flex items-center justify-center rounded-pill border border-surface-container px-6 py-3 text-sm font-semibold text-on-surface transition hover:border-primary hover:text-primary aria-disabled:pointer-events-none aria-disabled:opacity-50"
        href={googleAuthUrl}
      >
        Google
      </a>
    </div>
  );
}
