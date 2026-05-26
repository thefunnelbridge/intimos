import { FormEvent, useState } from "react";
import { FileAudio, FileText, PackagePlus, Plus, Sparkles } from "lucide-react";
import { Button, Card, Modal, PageTitle, StatusBadge } from "../components/ui";
import { useDemoStore } from "../hooks/useDemoStore";
import { useToast } from "../components/Toast";

const categories = ["Sexualidad consciente", "Comunicación de pareja", "Deseo", "Límites", "Cuerpo", "Piso pélvico", "Educación sexual", "Hormonas y bienestar", "Recursos para parejas"];

export function ProfessionalResources() {
  const { resources, createResource } = useDemoStore();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", type: "Guía PDF", category: categories[0], description: "" });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    createResource(form);
    setForm({ title: "", type: "Guía PDF", category: categories[0], description: "" });
    setOpen(false);
    showToast("Recurso demo guardado correctamente.");
  };
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle title="Biblioteca de recursos" subtitle="Sube, organiza y asigna recursos a tus consultantes según su etapa." />
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Crear recurso demo</Button>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => <StatusBadge key={category} tone="sand">{category}</StatusBadge>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource) => (
          <Card key={resource.id}>
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-mint/30 text-turquoise">
              {resource.type.toLowerCase().includes("audio") ? <FileAudio /> : resource.type.toLowerCase().includes("producto") ? <PackagePlus /> : <FileText />}
            </div>
            <h3 className="serif text-2xl font-semibold text-navy">{resource.title}</h3>
            <p className="mt-2 text-sm text-turquoise">{resource.type} · {resource.category}</p>
            <p className="mt-3 leading-6 text-ink/60">{resource.description}</p>
          </Card>
        ))}
      </div>
      <Modal open={open} title="Crear recurso demo" onClose={() => setOpen(false)}>
        <form className="grid gap-4" onSubmit={submit}>
          <input required className="focus-ring h-12 rounded-2xl border border-black/10 px-4" placeholder="Título del recurso" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
          <select className="focus-ring h-12 rounded-2xl border border-black/10 px-4" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
            {["Guía PDF", "Audio", "Ejercicio", "Recomendación", "Producto sugerido"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select className="focus-ring h-12 rounded-2xl border border-black/10 px-4" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <textarea className="focus-ring min-h-28 rounded-2xl border border-black/10 p-4" placeholder="Descripción" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          <Button><Sparkles className="h-4 w-4" /> Guardar recurso</Button>
        </form>
      </Modal>
    </>
  );
}
