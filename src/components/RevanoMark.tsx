// Pasang di dalam tautan beranda yang sudah memiliki aria-label.
export default function RevanoMark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="36"
      height="36"
      viewBox="0 0 1000 1000"
      className="size-9 shrink-0 transition-transform group-hover:-rotate-6"
    >
      <path
        fill="var(--ink, currentColor)"
        d="M186 36H664C846 36 974 160 974 327C974 477 877 590 713 615L1000 964H735C692 964 665 947 641 917L415 634H223A108 108 0 0 1 223 418H635A83 83 0 0 0 635 252H0L79 101C101 58 137 36 186 36Z"
      />
      <circle fill="var(--accent, #ff5314)" cx="223" cy="838" r="126" />
    </svg>
  )
}
