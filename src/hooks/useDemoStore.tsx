import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { initialPatients, initialResources, initialTests } from "../data/mockData";
import type { DemoTest, Note, Patient, Resource } from "../types";
import { clearDemoStorage, loadValue, saveValue, slugify } from "../utils/storage";

type Store = {
  patients: Patient[];
  resources: Resource[];
  tests: DemoTest[];
  createPatient: (patient: Omit<Patient, "id" | "notes" | "progress" | "status" | "testsCompleted" | "resourcesAssigned" | "tasksPending">) => Patient;
  addNote: (patientId: string, text: string) => void;
  assignResource: (patientId: string, title: string) => void;
  assignTest: (patientId: string, title: string) => void;
  createResource: (resource: Omit<Resource, "id">) => void;
  createTest: (test: Omit<DemoTest, "id">) => void;
  resetDemo: () => void;
};

const DemoContext = createContext<Store | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState(() => loadValue("patients", initialPatients));
  const [resources, setResources] = useState(() => loadValue("resources", initialResources));
  const [tests, setTests] = useState(() => loadValue("tests", initialTests));

  const persistPatients = (next: Patient[]) => {
    setPatients(next);
    saveValue("patients", next);
  };

  const value = useMemo<Store>(
    () => ({
      patients,
      resources,
      tests,
      createPatient(input) {
        const patient: Patient = {
          ...input,
          id: `${slugify(input.name)}-${Date.now().toString(36)}`,
          notes: [],
          progress: 8,
          status: "Nuevo",
          testsCompleted: "0 de 4",
          resourcesAssigned: input.assignedResources.length,
          tasksPending: input.pendingTests.length || 1,
        };
        persistPatients([patient, ...patients]);
        return patient;
      },
      addNote(patientId, text) {
        const note: Note = {
          id: Date.now().toString(36),
          date: new Intl.DateTimeFormat("es-CL", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()),
          text,
        };
        persistPatients(
          patients.map((patient) =>
            patient.id === patientId ? { ...patient, notes: [note, ...patient.notes] } : patient,
          ),
        );
      },
      assignResource(patientId, title) {
        persistPatients(
          patients.map((patient) =>
            patient.id === patientId
              ? {
                  ...patient,
                  assignedResources: Array.from(new Set([title, ...patient.assignedResources])),
                  resourcesAssigned: Array.from(new Set([title, ...patient.assignedResources])).length,
                }
              : patient,
          ),
        );
      },
      assignTest(patientId, title) {
        persistPatients(
          patients.map((patient) =>
            patient.id === patientId
              ? { ...patient, pendingTests: Array.from(new Set([title, ...patient.pendingTests])), tasksPending: patient.tasksPending + 1 }
              : patient,
          ),
        );
      },
      createResource(resource) {
        const next = [{ ...resource, id: `${slugify(resource.title)}-${Date.now().toString(36)}` }, ...resources];
        setResources(next);
        saveValue("resources", next);
      },
      createTest(test) {
        const next = [{ ...test, id: `${slugify(test.title)}-${Date.now().toString(36)}` }, ...tests];
        setTests(next);
        saveValue("tests", next);
      },
      resetDemo() {
        clearDemoStorage();
        setPatients(initialPatients);
        setResources(initialResources);
        setTests(initialTests);
      },
    }),
    [patients, resources, tests],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemoStore() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemoStore must be used within DemoProvider");
  return context;
}
