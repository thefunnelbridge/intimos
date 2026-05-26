import { FormEvent, useState } from "react";
import { Button, Card, PageTitle } from "../components/ui";
import { useDemoStore } from "../hooks/useDemoStore";
import { useToast } from "../components/Toast";

export function CreateTest() {
  const { createTest } = useDemoStore();
  const { showToast } = useToast();
  const [form, setForm] = useState({ title: "", description: "", question: "", responseType: "Escala", options: "", suggestedResult: "" });
  const update = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    createTest(form);
    setForm({ title: "", description: "", question: "", responseType: "Escala", options: "", suggestedResult: "" });
    showToast("Test demo guardado correctamente.");
  };
  return (
    <>
      <PageTitle title="Crear nuevo test" subtitle="Configura una evaluación demo para asignarla a consultantes ficticios." />
      <Card>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={submit}>
          {[
            ["Nombre del test", "title"],
            ["Descripción", "description"],
            ["Pregunta 1", "question"],
            ["Tipo de respuesta", "responseType"],
            ["Opciones", "options"],
            ["Resultado sugerido", "suggestedResult"],
          ].map(([label, key]) => (
            <label key={key} className="text-sm font-semibold text-navy">
              {label}
              <input required={key === "title"} className="focus-ring mt-2 h-12 w-full rounded-2xl border border-black/10 bg-white px-4 font-normal" value={form[key as keyof typeof form]} onChange={(event) => update(key, event.target.value)} />
            </label>
          ))}
          <Button className="md:col-span-2">Guardar test demo</Button>
        </form>
      </Card>
    </>
  );
}
