import { BriefcaseBusiness, DollarSign, FileText, UsersRound } from "lucide-react";
import { useState } from "react";
import { Button, Card, MetricCard, Modal, PageTitle } from "../components/ui";

export function Saas() {
  const [open, setOpen] = useState(false);
  const plans = [
    ["Plan Individual", "Para profesionales independientes que inician su camino."],
    ["Plan Profesional", "Para profesionales que desean crecer y organizar su práctica."],
    ["Plan Centro", "Para centros y equipos que buscan escalar su impacto."],
  ];
  return (
    <>
      <PageTitle title="Íntimos App para profesionales" subtitle="Plataforma integral para profesionales en sexualidad, salud íntima y bienestar relacional." />
      <h2 className="serif mb-4 text-3xl font-semibold text-navy">El impacto que construimos juntos</h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={<UsersRound />} label="Profesionales activos" value="12" />
        <MetricCard icon={<UsersRound />} label="Consultantes gestionados" value="186" />
        <MetricCard icon={<FileText />} label="Recursos compartidos" value="840" />
        <MetricCard icon={<DollarSign />} label="Ingresos mensuales proyectados" value="$1.188.000 CLP" />
      </div>
      <h2 className="serif mb-4 mt-9 text-3xl font-semibold text-navy">Elige el plan ideal para ti</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map(([title, text]) => (
          <Card key={title}>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-skybrand/10 text-skybrand"><BriefcaseBusiness /></div>
            <h3 className="serif mt-4 text-2xl font-semibold text-navy">{title}</h3>
            <p className="mt-2 leading-6 text-ink/60">{text}</p>
          </Card>
        ))}
      </div>
      <Button className="mt-7" onClick={() => setOpen(true)}>Conocer planes</Button>
      <Modal open={open} title="Fase SaaS" onClose={() => setOpen(false)}>
        <p className="leading-7 text-ink/70">Esta sección se activará en la fase SaaS de Íntimos App.</p>
        <Button className="mt-5 w-full" onClick={() => setOpen(false)}>Entendido</Button>
      </Modal>
    </>
  );
}
