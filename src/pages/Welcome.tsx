import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo, ShellIcon } from "../components/Logo";

export function Welcome() {
  return (
    <main className="app-bg grid min-h-screen place-items-center px-4 py-10">
      <section className="relative z-10 w-full max-w-4xl text-center">
        <div className="mx-auto mb-10 flex justify-center">
          <Logo />
        </div>
        <ShellIcon className="mx-auto mb-6 h-16 w-16" />
        <h1 className="serif text-5xl font-semibold leading-tight text-navy md:text-7xl">Íntimos App</h1>
        <div className="mx-auto my-6 h-px w-36 bg-gradient-to-r from-transparent via-coral to-transparent" />
        <p className="mx-auto max-w-xl text-xl leading-8 text-ink/70">Tu espacio privado de acompañamiento, recursos y evolución íntima.</p>
        <div className="mx-auto mt-12 grid max-w-xl gap-4 sm:grid-cols-2">
          <Link
            to="/consultante"
            className="focus-ring flex min-h-16 items-center justify-between rounded-3xl bg-gradient-to-r from-skybrand to-turquoise px-6 font-semibold text-white shadow-soft transition hover:brightness-105"
          >
            Entrar como consultante <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/profesional"
            className="focus-ring flex min-h-16 items-center justify-between rounded-3xl border border-turquoise/30 bg-white/80 px-6 font-semibold text-turquoise shadow-card transition hover:bg-white"
          >
            Entrar como profesional <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <p className="mt-12 text-sm text-ink/50">Plataforma privada para sexualidad, salud íntima y bienestar relacional.</p>
      </section>
    </main>
  );
}
