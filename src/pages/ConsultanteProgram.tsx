import { ArrowRight, Bell, BookHeart, Lotus, MessageCircle, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card, PageTitle } from "../components/ui";

const modules: Array<[string, LucideIcon]> = [
  ["Mi historia íntima", BookHeart],
  ["Deseo, cuerpo y emociones", Lotus],
  ["Comunicación y vínculo", MessageCircle],
  ["Límites, seguridad y placer", ShieldCheck],
  ["Integración personal", Sparkles],
];

export function ConsultanteProgram() {
  return (
    <>
      <PageTitle title="Código Íntimo" subtitle="Un viaje de reconexión contigo misma, tu cuerpo, tu deseo y tu poder personal." />
      <div className="grid gap-4 md:grid-cols-2">
        {modules.map(([title, Icon]) => (
          <Card key={title as string} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-mint/30 text-turquoise"><Icon /></div>
              <h3 className="font-semibold text-navy">{title as string}</h3>
            </div>
            <ArrowRight className="h-5 w-5 text-ink/30" />
          </Card>
        ))}
      </div>
      <Card className="mt-6 flex items-center gap-4 border-turquoise/50 bg-mint/20">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-turquoise"><Bell /></div>
        <p className="text-navy">Tu profesional ha desbloqueado nuevos recursos para esta etapa.</p>
      </Card>
      <Link to="/consultante/recursos"><Button className="mt-6">Ver recursos del programa <ArrowRight className="h-4 w-4" /></Button></Link>
    </>
  );
}
