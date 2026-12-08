export function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`label inline-flex items-center gap-2 rounded-full border border-accent/30 px-3 py-1 text-accent ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}
