import { ArrowRight, CalendarDays, ClipboardList, FolderOpen, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card, MetricCard, PageTitle } from "../components/ui";

export function ProfessionalDashboard() {
  const sessions = [
    ["Camila Torres", "Código Íntimo", "Jueves 18:00"],
    ["Daniela Ríos", "Consulta individual", "Viernes 11:00"],
    ["Fernanda Muñoz", "Terapia de pareja", "Viernes 17:30"],
  ];
  return (
    <>
      <PageTitle title="Panel profesional" subtitle="Gestiona tus consultantes, sesiones, recursos y notas en un solo lugar." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard icon={<UsersRound />} label="Consultantes activos" value="18" />
        <MetricCard icon={<CalendarDays />} label="Sesiones esta semana" value="7" />
        <MetricCard icon={<ClipboardList />} label="Test pendientes por revisar" value="5" />
        <MetricCard icon={<FolderOpen />} label="Recursos enviados" value="26" />
        <MetricCard icon={<Sparkles />} label="Programas activos" value="4" />
      </div>
      <Card className="mt-7">
        <h2 className="serif text-3xl font-semibold text-navy">Próximas sesiones</h2>
        <div className="mt-4 divide-y divide-black/5">
          {sessions.map(([name, program, time]) => (
            <div key={name} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="font-semibold text-navy">{name}</p>
                <p className="text-sm text-ink/50">{program}</p>
              </div>
              <p className="text-sm font-medium text-ink/50">{time}</p>
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/profesional/consultantes"><Button>Ver consultantes <ArrowRight className="h-4 w-4" /></Button></Link>
        <Link to="/profesional/nuevo-consultante"><Button variant="secondary">Agregar consultante demo</Button></Link>
      </div>
    </>
  );
}
