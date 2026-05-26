import type { DemoTest, Patient, Resource } from "../types";

export const programs = [
  "Código Íntimo",
  "Consulta individual",
  "Terapia de pareja",
  "Educación sexual",
  "Acompañamiento hormonal",
];

export const stages = [
  "Bienvenida y diagnóstico inicial",
  "Historia íntima y emocional",
  "Comunicación, deseo y vínculo",
  "Reconexión corporal",
  "Integración y seguimiento",
];

export const initialPatients: Patient[] = [
  {
    id: "camila-torres",
    name: "Camila Torres",
    email: "camila.demo@email.com",
    phone: "+56 9 0000 0000",
    program: "Código Íntimo",
    stage: "Comunicación, deseo y vínculo",
    nextSession: "Jueves 30 de mayo · 18:00 hrs",
    sessionDate: "Jueves 30 de mayo",
    sessionTime: "18:00 hrs",
    modality: "Online",
    progress: 45,
    status: "Activo",
    testsCompleted: "1 de 4",
    resourcesAssigned: 3,
    tasksPending: 2,
    pendingTests: ["Test de comunicación de pareja", "Test de deseo y conexión corporal"],
    assignedResources: ["Guía de comunicación íntima en pareja", "Audio de reconexión con el cuerpo"],
    privateNotes:
      "Camila muestra apertura profunda al trabajo emocional. Enfocarnos en sostener su autoexploración.",
    notes: [],
  },
  {
    id: "daniela-rios",
    name: "Daniela Ríos",
    email: "daniela.demo@email.com",
    phone: "+56 9 1111 1111",
    program: "Consulta individual",
    stage: "Diagnóstico inicial",
    nextSession: "Viernes 31 de mayo · 11:00 hrs",
    sessionDate: "Viernes 31 de mayo",
    sessionTime: "11:00 hrs",
    modality: "Online",
    progress: 20,
    status: "Nuevo",
    testsCompleted: "0 de 4",
    resourcesAssigned: 1,
    tasksPending: 3,
    pendingTests: ["Test de bienestar íntimo"],
    assignedResources: ["Ejercicio de conexión corporal consciente"],
    privateNotes: "Proceso de ingreso demo. Revisar objetivos iniciales en la próxima sesión.",
    notes: [],
  },
  {
    id: "fernanda-munoz",
    name: "Fernanda Muñoz",
    email: "fernanda.demo@email.com",
    phone: "+56 9 2222 2222",
    program: "Terapia de pareja",
    stage: "Historia relacional",
    nextSession: "Viernes 31 de mayo · 17:30 hrs",
    sessionDate: "Viernes 31 de mayo",
    sessionTime: "17:30 hrs",
    modality: "Presencial",
    progress: 34,
    status: "Seguimiento",
    testsCompleted: "2 de 4",
    resourcesAssigned: 2,
    tasksPending: 1,
    pendingTests: ["Test de límites y seguridad emocional"],
    assignedResources: ["Guía de comunicación íntima en pareja"],
    privateNotes: "Acompañamiento relacional demo. Mantener foco en comunicación y acuerdos.",
    notes: [],
  },
];

export const initialResources: Resource[] = [
  {
    id: "guia-comunicacion",
    title: "Guía de comunicación íntima en pareja",
    type: "PDF",
    category: "Comunicación de pareja",
    description: "Preguntas y acuerdos para conversaciones íntimas cuidadas.",
  },
  {
    id: "conexion-corporal",
    title: "Ejercicio de conexión corporal consciente",
    type: "PDF",
    category: "Cuerpo",
    description: "Secuencia breve de atención corporal y respiración.",
  },
  {
    id: "audio-reconexion",
    title: "Audio de reconexión con el cuerpo",
    type: "Audio",
    category: "Deseo",
    description: "Práctica guiada para volver al cuerpo con calma.",
    isNew: true,
  },
  {
    id: "productos-recomendados",
    title: "Lista de productos recomendados",
    type: "Recurso",
    category: "Bienestar",
    description: "Curaduría demo de productos y referencias educativas.",
  },
];

export const initialTests: DemoTest[] = [
  {
    id: "bienestar-intimo",
    title: "Test de bienestar íntimo",
    description: "Screening demo de bienestar íntimo.",
    question: "¿Cómo describirías tu bienestar íntimo actual?",
    responseType: "Escala",
    options: "1, 2, 3, 4, 5",
    suggestedResult: "Revisar patrones con profesional.",
  },
];
