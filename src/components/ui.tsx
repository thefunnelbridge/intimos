import { X } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[1.45rem] border border-black/5 bg-white/80 p-5 shadow-card ${className}`}>{children}</div>;
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "coral" }) {
  const styles = {
    primary: "bg-gradient-to-r from-skybrand to-turquoise text-white shadow-soft hover:brightness-105",
    secondary: "border border-turquoise/30 bg-white text-turquoise hover:bg-mint/50",
    ghost: "bg-transparent text-navy hover:bg-sand/60",
    coral: "border border-coral/60 bg-coral/10 text-[#c76c71] hover:bg-coral/50",
  };
  return (
    <button
      className={`focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function MetricCard({ icon, label, value }: { icon: ReactNode; label: string; value: string | number }) {
  return (
    <Card className="flex min-h-28 items-center gap-4">
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mint/30 text-turquoise">{icon}</div>
      <div>
        <p className="text-sm text-ink/60">{label}</p>
        <p className="serif mt-1 text-3xl font-semibold text-navy">{value}</p>
      </div>
    </Card>
  );
}

export function StatusBadge({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "green" | "coral" | "sand" | "navy" }) {
  const tones = {
    blue: "bg-skybrand/10 text-skybrand",
    green: "bg-turquoise/20 text-turquoise",
    coral: "bg-coral/50 text-[#c76c71]",
    sand: "bg-sand text-ink/50",
    navy: "bg-navy text-white",
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function ProgressBar({ value, color = "bg-gradient-to-r from-skybrand to-turquoise" }: { value: number; color?: string }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-black/10">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-7 max-w-3xl">
      <h1 className="serif text-4xl font-semibold leading-tight text-navy md:text-5xl">{title}</h1>
      {subtitle && <p className="mt-3 text-base leading-7 text-ink/60 md:text-lg">{subtitle}</p>}
    </div>
  );
}

export function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-[1.5rem] border border-white/70 bg-white p-5 shadow-soft">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="serif text-2xl font-semibold text-navy">{title}</h2>
          <button className="focus-ring rounded-full p-2 text-ink/60 hover:bg-sand" onClick={onClose} aria-label="Cerrar">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function DemoNotice() {
  return (
    <p className="rounded-2xl border border-coral/50 bg-white/60 px-4 py-3 text-xs leading-5 text-ink/50">
      Demo funcional para visualización. No ingresar datos clínicos reales en esta versión.
    </p>
  );
}
