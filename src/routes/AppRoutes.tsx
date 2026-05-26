import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { ConsultanteDashboard } from "../pages/ConsultanteDashboard";
import { ConsultanteJourney } from "../pages/ConsultanteJourney";
import { ConsultanteProgram } from "../pages/ConsultanteProgram";
import { ConsultanteResources } from "../pages/ConsultanteResources";
import { ConsultanteSession } from "../pages/ConsultanteSession";
import { ConsultanteTests } from "../pages/ConsultanteTests";
import { CreateTest } from "../pages/CreateTest";
import { NewPatient } from "../pages/NewPatient";
import { PatientDetail } from "../pages/PatientDetail";
import { PatientsList } from "../pages/PatientsList";
import { ProfessionalDashboard } from "../pages/ProfessionalDashboard";
import { ProfessionalResources } from "../pages/ProfessionalResources";
import { Saas } from "../pages/Saas";
import { Welcome } from "../pages/Welcome";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route element={<AppShell />}>
        <Route path="/consultante" element={<ConsultanteDashboard />} />
        <Route path="/consultante/recorrido" element={<ConsultanteJourney />} />
        <Route path="/consultante/programa" element={<ConsultanteProgram />} />
        <Route path="/consultante/recursos" element={<ConsultanteResources />} />
        <Route path="/consultante/test" element={<ConsultanteTests />} />
        <Route path="/consultante/sesion" element={<ConsultanteSession />} />
        <Route path="/profesional" element={<ProfessionalDashboard />} />
        <Route path="/profesional/consultantes" element={<PatientsList />} />
        <Route path="/profesional/consultante/:id" element={<PatientDetail />} />
        <Route path="/profesional/nuevo-consultante" element={<NewPatient />} />
        <Route path="/profesional/crear-test" element={<CreateTest />} />
        <Route path="/profesional/recursos" element={<ProfessionalResources />} />
        <Route path="/saas" element={<Saas />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
