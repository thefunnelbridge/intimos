import { ArrowRight, Check } from "lucide-react";
import { Button, Card, PageTitle, ProgressBar, StatusBadge } from "../components/ui";
import { useToast } from "../components/Toast";

const steps = [
  ["Bienvenida y diagnóstico inicial", "Completado", 100],
  ["Historia íntima y emocional", "Completado", 100],
  ["Comunicación, deseo y vínculo", "En curso", 40],
  ["Reconexión corporal", "Próximamente", 0],
  ["Integración y seguimiento", "Próximamente", 0],
] as const;

export function ConsultanteJourney() {
  const { showToast } = useToast();
  return (
    <>
      <PageTitle title="Mi recorrido" subtitle="Cada proceso tiene etapas. Aquí puedes ver dónde estás, qué has avanzado y cuál es tu próximo paso." />
      <div className="space-y-4">
        {steps.map(([title, status, progress], index) => (
          <Card key={title} className="flex items-center gap-4">
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-semibold ${progress ? "bg-turquoise text-white" : "bg-sand text-ink/40"}`}>
              {progress === 100 ? <Check className="h-5 w-5" /> : index + 1}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-navy">{title}</h3>
                <StatusBadge tone={status === "Completado" ? "green" : status === "En curso" ? "blue" : "sand"}>{status}</StatusBadge>
              </div>
              {status === "En curso" && <div className="mt-3"><ProgressBar value={progress} /></div>}
            </div>
          </Card>
        ))}
      </div>
      <Button className="mt-7" onClick={() => showToast("La próxima tarea se habilitará en la versión MVP.")}>
        Ver próxima tarea <ArrowRight className="h-4 w-4" />
      </Button>
    </>
  );
}
