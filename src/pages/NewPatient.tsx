import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { programs, stages } from "../data/mockData";
import { Button, Card, DemoNotice, PageTitle } from "../components/ui";
import { useDemoStore } from "../hooks/useDemoStore";
import { useToast } from "../components/Toast";

export function NewPatient() {
  const { createPatient } = useDemoStore();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: programs[0],
    stage: stages[0],
    date: "",
    time: "",
    modality: "Online",
    privateNotes: "",
    assignedResources: "",
    pendingTests: "",
  });
  const update = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const patient = createPatient({
      name: form.name,
      email: form.email,
      phone: form.phone,
      program: form.program,
      stage: form.stage,
      sessionDate: form.date,
      sessionTime: form.time,
      modality: form.modality as "Online" | "Presencial",
      nextSession: `${form.date || "Sin fecha"} · ${form.time || "Sin hora"} hrs`,
      privateNotes: form.privateNotes || "Nota privada demo pendiente de completar.",
      pendingTests: form.pendingTests.split(",").map((item) => item.trim()).filter(Boolean),
      assignedResources: form.assignedResources.split(",").map((item) => item.trim()).filter(Boolean),
    });
    showToast("Consultante demo creado correctamente.");
    navigate(`/profesional/consultante/${patient.id}`);
  };
  return (
    <>
      <PageTitle title="Nuevo consultante demo" subtitle="Crea un perfil ficticio para probar la experiencia profesional." />
      <Card>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={submit}>
          {[
            ["Nombre completo", "name", "text"],
            ["Email", "email", "email"],
            ["Teléfono", "phone", "tel"],
            ["Próxima sesión: fecha", "date", "date"],
            ["Próxima sesión: hora", "time", "time"],
          ].map(([label, key, type]) => (
            <label key={key} className="text-sm font-semibold text-navy">
              {label}
              <input required={key === "name"} type={type} className="focus-ring mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 font-normal" value={form[key as keyof typeof form]} onChange={(event) => update(key, event.target.value)} />
            </label>
          ))}
          <Select label="Programa activo" value={form.program} onChange={(value) => update("program", value)} options={programs} />
          <Select label="Etapa actual" value={form.stage} onChange={(value) => update("stage", value)} options={stages} />
          <Select label="Modalidad" value={form.modality} onChange={(value) => update("modality", value)} options={["Online", "Presencial"]} />
          <label className="text-sm font-semibold text-navy md:col-span-2">
            Notas privadas
            <textarea className="focus-ring mt-2 min-h-28 w-full rounded-2xl border border-black/10 bg-white p-4 font-normal" value={form.privateNotes} onChange={(event) => update("privateNotes", event.target.value)} />
          </label>
          <label className="text-sm font-semibold text-navy">
            Recursos asignados
            <input className="focus-ring mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 font-normal" placeholder="Separar por comas" value={form.assignedResources} onChange={(event) => update("assignedResources", event.target.value)} />
          </label>
          <label className="text-sm font-semibold text-navy">
            Test pendientes
            <input className="focus-ring mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 font-normal" placeholder="Separar por comas" value={form.pendingTests} onChange={(event) => update("pendingTests", event.target.value)} />
          </label>
          <div className="md:col-span-2"><DemoNotice /></div>
          <Button className="md:col-span-2">Crear consultante demo</Button>
        </form>
      </Card>
    </>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="text-sm font-semibold text-navy">
      {label}
      <select className="focus-ring mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 font-normal" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
