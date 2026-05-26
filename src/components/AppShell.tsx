import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FilePlus2,
  FolderHeart,
  Home,
  LibraryBig,
  RefreshCcw,
  Sparkles,
  UserPlus,
  UsersRound,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { DemoNotice, Button } from "./ui";
import { Logo } from "./Logo";
import { useDemoStore } from "../hooks/useDemoStore";
import { useToast } from "./Toast";

const consultanteLinks = [
  { to: "/consultante", label: "Inicio", icon: Home },
  { to: "/consultante/recorrido", label: "Recorrido", icon: Sparkles },
  { to: "/consultante/programa", label: "Programa", icon: BookOpen },
  { to: "/consultante/recursos", label: "Recursos", icon: FolderHeart },
  { to: "/consultante/test", label: "Test", icon: ClipboardCheck },
  { to: "/consultante/sesion", label: "Sesión", icon: CalendarDays },
];

const professionalLinks = [
  { to: "/profesional", label: "Panel", icon: BarChart3 },
  { to: "/profesional/consultantes", label: "Consultantes", icon: UsersRound },
  { to: "/profesional/nuevo-consultante", label: "Nuevo", icon: UserPlus },
  { to: "/profesional/crear-test", label: "Crear test", icon: FilePlus2 },
  { to: "/profesional/recursos", label: "Recursos", icon: LibraryBig },
  { to: "/saas", label: "SaaS", icon: Sparkles },
];

function navClasses({ isActive }: { isActive: boolean }) {
  return `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition ${
    isActive ? "bg-skybrand/10 text-skybrand" : "text-ink/60 hover:bg-sand/70 hover:text-navy"
  }`;
}

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { resetDemo } = useDemoStore();
  const { showToast } = useToast();
  const role = location.pathname.startsWith("/profesional") || location.pathname.startsWith("/saas") ? "profesional" : "consultante";
  const links = role === "profesional" ? professionalLinks : consultanteLinks;

  const switchRole = () => navigate(role === "profesional" ? "/consultante" : "/profesional");

  return (
    <div className="app-bg min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-black/5 bg-white/80 p-5 backdrop-blur-xl lg:block">
        <Link to="/" className="mb-8 block">
          <Logo compact />
        </Link>
        <nav className="space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/consultante" || to === "/profesional"} className={navClasses}>
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 space-y-3">
          <Button variant="secondary" className="w-full" onClick={switchRole}>
            Cambiar a vista {role === "profesional" ? "consultante" : "profesional"}
          </Button>
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => {
              resetDemo();
              showToast("Demo reseteada con datos iniciales.");
            }}
          >
            <RefreshCcw className="h-4 w-4" /> Resetear demo
          </Button>
          <DemoNotice />
        </div>
      </aside>

      <main className="relative z-10 min-h-screen pb-28 lg:ml-72 lg:pb-8">
        <header className="sticky top-0 z-10 border-b border-black/5 bg-ivory/75 px-4 py-3 backdrop-blur-xl md:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <Link to="/" className="lg:hidden">
              <Logo compact />
            </Link>
            <p className="hidden text-sm font-medium text-ink/50 lg:block">Vista {role}</p>
            <div className="flex items-center gap-2">
              <Button variant="secondary" className="hidden sm:inline-flex" onClick={switchRole}>
                Vista {role === "profesional" ? "consultante" : "profesional"}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  resetDemo();
                  showToast("Demo reseteada con datos iniciales.");
                }}
                aria-label="Resetear demo"
              >
                <RefreshCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-4 py-7 md:px-8 md:py-10">
          <Outlet />
          <footer className="mt-10">
            <DemoNotice />
          </footer>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-black/5 bg-white/90 px-2 py-2 backdrop-blur-xl lg:hidden">
        {links.slice(0, 5).map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/consultante" || to === "/profesional"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] font-semibold ${
                isActive ? "text-skybrand" : "text-ink/50"
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
