import { CalendarPlus, Clock, MessageCircle, Monitor, UserRound } from "lucide-react";
import { Button, Card, PageTitle } from "../components/ui";
import { useToast } from "../components/Toast";

export function ConsultanteSession() {
  const { showToast } = useToast();
  const items = [
    ["Jueves 30 de mayo", CalendarPlus],
    ["18:00 hrs", Clock],
    ["Modalidad online", Monitor],
    ["Con Pía Pavez", UserRound],
  ] as const;
  return (
    <>
      <PageTitle title="Mi próxima sesión" />
      <Card className="grid gap-4 md:grid-cols-2">
        {items.map(([text, Icon]) => (
          <div key={text} className="flex items-center gap-3 text-navy">
            <Icon className="h-5 w-5 text-turquoise" />
            <span>{text}</span>
          </div>
        ))}
      </Card>
      <Card className="mt-5 border-turquoise/50 bg-mint/50">
        <p className="font-semibold text-turquoise">Antes de tu sesión:</p>
        <p className="mt-2 leading-7 text-ink/60">Te recomendamos completar tu test pendiente y revisar la guía que tu profesional te asignó.</p>
      </Card>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {["Agendar próxima cita", "Reprogramar", "Enviar mensaje"].map((label) => (
          <Button key={label} variant={label === "Agendar próxima cita" ? "primary" : "secondary"} onClick={() => showToast(`${label} se habilitará en modo MVP.`)}>
            {label === "Enviar mensaje" && <MessageCircle className="h-4 w-4" />}
            {label}
          </Button>
        ))}
      </div>
      <Card className="mt-7">
        <h2 className="serif text-2xl font-semibold text-navy">Indicaciones para esta etapa</h2>
        <ul className="mt-4 space-y-3 text-ink/60">
          {["Reserva un momento tranquilo para ti.", "Prioriza tu bienestar y sé constante.", "Confía en tu proceso, paso a paso.", "Tu espacio es seguro, estás en buenas manos."].map((item) => (
            <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-coral" />{item}</li>
          ))}
        </ul>
      </Card>
    </>
  );
}
