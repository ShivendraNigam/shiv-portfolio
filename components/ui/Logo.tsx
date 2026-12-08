export function Logo({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d="M20 2.5 37.5 20 20 37.5 2.5 20Z" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M14.5 14.5 9 20l5.5 5.5M25.5 14.5 31 20l-5.5 5.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22.2 12.5 17.8 27.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
