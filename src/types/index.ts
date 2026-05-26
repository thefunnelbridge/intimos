export type Role = "consultante" | "profesional";

export type Patient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  program: string;
  stage: string;
  nextSession: string;
  sessionDate?: string;
  sessionTime?: string;
  modality: "Online" | "Presencial";
  progress: number;
  status: "Activo" | "Nuevo" | "Seguimiento";
  testsCompleted: string;
  resourcesAssigned: number;
  tasksPending: number;
  privateNotes: string;
  notes: Note[];
  pendingTests: string[];
  assignedResources: string[];
};

export type Note = {
  id: string;
  date: string;
  text: string;
};

export type Resource = {
  id: string;
  title: string;
  type: string;
  category: string;
  description: string;
  isNew?: boolean;
};

export type DemoTest = {
  id: string;
  title: string;
  description: string;
  question: string;
  responseType: string;
  options: string;
  suggestedResult: string;
};
