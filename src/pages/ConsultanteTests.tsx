import { ClipboardCheck, Heart, LockKeyhole, MessageCircle, Send } from "lucide-react";
import { Button, Card, PageTitle, ProgressBar, StatusBadge } from "../components/ui";
import { useToast } from "../components/Toast";

export function ConsultanteTests() {
  const { showToast } = useToast();
  const tests = [
    ["Test de bienestar íntimo", "Completado", "green", ClipboardCheck],
    ["Test de comunicación de pareja", "Pendiente", "coral", MessageCircle],
    ["Test de deseo y conexión corporal", "Pendiente", "coral", Heart],
    ["Test de límites y seguridad emocional", "Disponible", "blue", LockKeyhole],
  ] as const;
  const results = [
    ["Comunicación íntima", 62, "bg-skybrand"],
    ["Seguridad emocional", 48, "bg-turquoise"],
    ["Deseo y conexión", 55, "bg-coral"],
    ["Claridad personal", 70, "bg-navy"],
  ] as const;
  return (
    <>
      <PageTitle title="Mis test" subtitle="Los test ayudan a tu profesional a comprender mejor tu proceso y acompañarte con mayor precisión." />
      <Card className="space-y-3">
        {tests.map(([title, status, tone, Icon]) => (
          <div key={title} className="flex items-center justify-between gap-3 border-b border-black/5 py-3 last:border-0">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-mint/30 text-turquoise"><Icon className="h-5 w-5" /></div>
              <p className="font-medium text-navy">{title}</p>
            </div>
            <StatusBadge tone={tone}>{status}</StatusBadge>
          </div>
        ))}
      </Card>
      <h2 className="serif mb-4 mt-8 text-3xl font-semibold text-navy">Resultado preliminar</h2>
      <Card className="space-y-5">
        {results.map(([label, value, color]) => (
          <div key={label} className="grid gap-3 sm:grid-cols-[180px_1fr_48px] sm:items-center">
            <p className="font-medium text-navy">{label}</p>
            <ProgressBar value={value} color={color} />
            <p className="font-semibold text-navy">{value}%</p>
          </div>
        ))}
      </Card>
      <p className="mt-5 rounded-2xl bg-coral/10 p-4 text-sm leading-6 text-ink/60">
        Este resultado es preliminar y no reemplaza la evaluación de un profesional de la salud.
      </p>
      <Button className="mt-5" onClick={() => showToast("Resultado enviado en modo demo.")}>
        Enviar resultado a mi profesional <Send className="h-4 w-4" />
      </Button>
    </>
  );
}
