import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card, PageTitle, StatusBadge } from "../components/ui";
import { useDemoStore } from "../hooks/useDemoStore";

export function PatientsList() {
  const { patients } = useDemoStore();
  const [search, setSearch] = useState("");
  const [program, setProgram] = useState("Todos");
  const filtered = useMemo(
    () =>
      patients.filter((patient) => {
        const matchSearch = patient.name.toLowerCase().includes(search.toLowerCase());
        const matchProgram = program === "Todos" || patient.program === program;
        return matchSearch && matchProgram;
      }),
    [patients, search, program],
  );
  const programs = ["Todos", ...Array.from(new Set(patients.map((p) => p.program)))];
  return (
    <>
      <PageTitle title="Consultantes" subtitle="Lista demo con búsqueda, filtro y acceso a ficha profesional." />
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_240px]">
        <label className="relative">
          <Search className="absolute left-4 top-1/5 h-5 w-5 -translate-y-1/5 text-ink/30" />
          <input className="focus-ring h-12 w-full rounded-2xl border border-black/10 bg-white/80 pl-12 pr-4 text-navy" placeholder="Buscar por nombre" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <select className="focus-ring h-12 rounded-2xl border border-black/10 bg-white/80 px-4 text-navy" value={program} onChange={(event) => setProgram(event.target.value)}>
          {programs.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((patient) => (
          <Card key={patient.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="serif text-2xl font-semibold text-navy">{patient.name}</h3>
                <p className="mt-1 text-sm text-ink/60">{patient.email}</p>
              </div>
              <StatusBadge tone={patient.status === "Activo" ? "green" : patient.status === "Nuevo" ? "blue" : "sand"}>{patient.status}</StatusBadge>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-ink/70">
              <p><span className="font-semibold text-navy">Programa:</span> {patient.program}</p>
              <p><span className="font-semibold text-navy">Etapa:</span> {patient.stage}</p>
              <p><span className="font-semibold text-navy">Próxima sesión:</span> {patient.nextSession}</p>
            </div>
            <Link to={`/profesional/consultante/${patient.id}`}><Button className="mt-5 w-full">Ver ficha</Button></Link>
          </Card>
        ))}
      </div>
    </>
  );
}
