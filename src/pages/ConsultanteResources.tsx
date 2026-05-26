import { ArrowRight, Download, FileText, Headphones, ShoppingBag } from "lucide-react";
import { Button, Card, PageTitle, StatusBadge } from "../components/ui";
import { useToast } from "../components/Toast";

const icons = [FileText, FileText, Headphones, ShoppingBag];

export function ConsultanteResources() {
  const { showToast } = useToast();
  const resources = [
    ["Guía de comunicación íntima en pareja", "PDF", ""],
    ["Ejercicio de conexión corporal consciente", "PDF", ""],
    ["Audio de reconexión con el cuerpo", "Audio", "Nuevo"],
    ["Lista de productos recomendados", "Recurso", ""],
  ];
  return (
    <>
      <PageTitle title="Mis recursos" subtitle="Herramientas y ejercicios para tu bienestar íntimo y relacional." />
      <div className="space-y-4">
        {resources.map(([title, type, status], index) => {
          const Icon = icons[index];
          return (
            <Card key={title} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-skybrand/10 text-skybrand"><Icon /></div>
                <div>
                  <h3 className="font-semibold text-navy">{title}</h3>
                  <p className="mt-1 text-sm text-turquoise">{type}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {status && <StatusBadge tone="green">{status}</StatusBadge>}
                <ArrowRight className="h-5 w-5 text-ink/30" />
              </div>
            </Card>
          );
        })}
      </div>
      <Button className="mt-7" onClick={() => showToast("Este recurso se habilitará en la versión MVP.")}>
        Descargar recurso <Download className="h-4 w-4" />
      </Button>
    </>
  );
}
