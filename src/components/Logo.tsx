import { Waves } from "lucide-react";

export function ShellIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <div className={`relative grid place-items-center text-turquoise ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="h-full w-full" fill="none">
        <path d="M24 7c6 5 9 12 9 20H15c0-8 3-15 9-20Z" stroke="currentColor" strokeWidth="2" />
        <path d="M24 7v20M16 12c3 5 5 10 5 15M32 12c-3 5-5 10-5 15" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="24" cy="27" r="4" fill="#f3eee6" stroke="#FFB6B9" strokeWidth="1.5" />
      </svg>
      <Waves className="absolute -bottom-2 h-5 w-7 text-turquoise" strokeWidth={1.6} />
    </div>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <ShellIcon className={compact ? "h-8 w-8" : "h-11 w-11"} />
      <div>
        <p className={`${compact ? "text-xl" : "text-3xl"} serif font-semibold leading-none text-navy`}>Íntimos App</p>
        {!compact && <p className="mt-1 text-xs uppercase tracking-[0.18em] text-turquoise">demo privado</p>}
      </div>
    </div>
  );
}
