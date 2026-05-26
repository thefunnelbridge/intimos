import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, ClipboardCheck, FolderHeart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, Button, MetricCard, PageTitle, ProgressBar } from "../components/ui";

export function ConsultanteDashboard() {
  return (
    <>
      <PageTitle title="Hola, Camila" subtitle="Bienvenida a tu espacio íntimo." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard icon={<BookOpen />} label="Programa activo" value="Código Íntimo" />
        <MetricCard icon={<CalendarDays />} label="Próxima sesión" value="Jueves 30 · 18:00" />
        <MetricCard icon={<Sparkles />} label="Avance actual" value="45%" />
        <MetricCard icon={<ClipboardCheck />} label="Test pendientes" value="2" />
        <MetricCard icon={<FolderHeart />} label="Recursos nuevos" value="3" />
      </div>
      <div className="mt-7 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <h2 className="serif text-3xl font-semibold text-navy">Tu progreso</h2>
          <p className="mt-2 text-ink/60">Estás construyendo la relación más importante: contigo.</p>
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm font-semibold text-navy">
              <span>Proceso activo</span>
              <span>45%</span>
            </div>
            <ProgressBar value={45} />
          </div>
        </Card>
        <Card className="flex flex-col justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-skybrand/10 text-skybrand">
              <CheckCircle2 />
            </div>
            <div>
              <p className="text-sm text-ink/50">Próxima tarea</p>
              <h3 className="serif text-2xl font-semibold text-navy">Completar ejercicio de conexión</h3>
            </div>
          </div>
          <Link to="/consultante/recorrido">
            <Button className="w-full">
              Ver mi recorrido <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Card>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/consultante/recursos"><Button variant="secondary">Ver recursos</Button></Link>
        <Link to="/consultante/sesion"><Button variant="secondary">Ver próxima sesión</Button></Link>
      </div>
    </>
  );
}
