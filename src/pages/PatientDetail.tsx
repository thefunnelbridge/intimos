import { CalendarDays, CheckCircle2, ClipboardCheck, FileText, FolderHeart, PencilLine, Plus, ScrollText } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button, Card, MetricCard, Modal, PageTitle } from "../components/ui";
import { useDemoStore } from "../hooks/useDemoStore";
import { useToast } from "../components/Toast";

export function PatientDetail() {
  const { id } = useParams();
  const { patients, addNote, assignResource, assignTest, resources, tests } = useDemoStore();
  const { showToast } = useToast();
  const patient = patients.find((item) => item.id === id);
  const [modal, setModal] = useState<"note" | "resource" | "test" | null>(null);
  const [note, setNote] = useState("");

  if (!patient) {
    return (
      <Card>
        <p className="text-navy">No encontramos este consultante demo.</p>
        <Link to="/profesional/consultantes"><Button className="mt-4">Volver al listado</Button></Link>
      </Card>
    );
  }

  const saveNote = (event: FormEvent) => {
    event.preventDefault();
    addNote(patient.id, note);
    setNote("");
    setModal(null);
    showToast("Nota guardada en modo demo.");
  };

  return (
    <>
      <PageTitle title={patient.name} subtitle="Íntimos App · Vista profesional" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard icon={<FileText />} label="Programa activo" value={patient.program} />
        <MetricCard icon={<CheckCircle2 />} label="Etapa actual" value={patient.stage} />
        <MetricCard icon={<CalendarDays />} label="Próxima sesión" value={patient.nextSession} />
        <MetricCard icon={<ClipboardCheck />} label="Test completados" value={patient.testsCompleted} />
        <MetricCard icon={<FolderHeart />} label="Recursos asignados" value={patient.resourcesAssigned} />
        <MetricCard icon={<ScrollText />} label="Tareas pendientes" value={patient.tasksPending} />
      </div>
      <section className="mt-8">
        <h2 className="serif mb-4 text-3xl font-semibold text-navy">Historial breve</h2>
        <Card className="divide-y divide-black/5">
          {["16 may 2024 — Sesión realizada · Explorando el diálogo íntimo", "02 may 2024 — Recurso asignado · Conexión emocional", "18 abr 2024 — Test completado · Lenguajes del amor"].map((item) => (
            <p key={item} className="py-3 text-ink/70">{item}</p>
          ))}
          {patient.notes.map((item) => <p key={item.id} className="py-3 text-ink/70">{item.date} — Nota agregada · {item.text}</p>)}
        </Card>
      </section>
      <section className="mt-8">
        <h2 className="serif mb-4 text-3xl font-semibold text-navy">Notas privadas</h2>
        <Card className="border-coral/50 bg-sand/40">
          <p className="leading-7 text-ink/70">{patient.privateNotes}</p>
          {patient.notes.map((item) => <p key={item.id} className="mt-4 border-t border-black/5 pt-4 leading-7 text-ink/70">{item.text}</p>)}
        </Card>
      </section>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => setModal("note")}><PencilLine className="h-4 w-4" /> Agregar nota</Button>
        <Button variant="secondary" onClick={() => setModal("resource")}><FolderHeart className="h-4 w-4" /> Asignar recurso</Button>
        <Button variant="coral" onClick={() => setModal("test")}><ClipboardCheck className="h-4 w-4" /> Asignar test</Button>
        <Button onClick={() => showToast("Historial completo se habilitará en la versión MVP.")}>Ver historial completo</Button>
      </div>

      <Modal open={modal === "note"} title="Agregar nota" onClose={() => setModal(null)}>
        <form onSubmit={saveNote}>
          <textarea className="focus-ring min-h-36 w-full rounded-2xl border border-black/10 p-4" value={note} onChange={(event) => setNote(event.target.value)} required />
          <Button className="mt-4 w-full">Guardar nota</Button>
        </form>
      </Modal>
      <Modal open={modal === "resource"} title="Asignar recurso" onClose={() => setModal(null)}>
        <div className="space-y-3">
          {resources.map((resource) => (
            <button key={resource.id} className="focus-ring flex w-full items-center justify-between rounded-2xl border border-black/10 p-4 text-left text-navy hover:bg-sand/50" onClick={() => {
              assignResource(patient.id, resource.title);
              setModal(null);
              showToast("Recurso asignado en modo demo.");
            }}>
              {resource.title}<Plus className="h-4 w-4" />
            </button>
          ))}
        </div>
      </Modal>
      <Modal open={modal === "test"} title="Asignar test" onClose={() => setModal(null)}>
        <div className="space-y-3">
          {tests.map((test) => (
            <button key={test.id} className="focus-ring flex w-full items-center justify-between rounded-2xl border border-black/10 p-4 text-left text-navy hover:bg-sand/50" onClick={() => {
              assignTest(patient.id, test.title);
              setModal(null);
              showToast("Test asignado en modo demo.");
            }}>
              {test.title}<Plus className="h-4 w-4" />
            </button>
          ))}
        </div>
      </Modal>
    </>
  );
}
