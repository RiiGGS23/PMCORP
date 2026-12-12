// Official DOHC logo (Gustavo sent the file Dec 10 2026). Trimmed from dohc-logo.png, white made
// transparent, colors unchanged. 533x96 file (about 3x the display size at h-7).
export function DohcLogo({ className = "h-7 w-auto shrink-0" }: { className?: string }) {
  return (
    <img
      src="/images/dohc-logo.png"
      alt="Desert Oasis Healthcare"
      width={533}
      height={96}
      className={className}
    />
  )
}
