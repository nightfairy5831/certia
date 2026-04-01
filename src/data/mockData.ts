// ==================== TYPES ====================

export interface Project {
  id: string;
  name: string;
  familyName: string;
  constructoraName: string;
  address: string;
  city: string;
  province: string;
  status: "planning" | "in_progress" | "paused" | "completed";
  progress: number;
  trustBalance: number;
  totalBudget: number;
  spent: number;
  startDate: string;
  estimatedEnd: string;
  stages: Stage[];
  photos: InspectionPhoto[];
}

export interface Stage {
  id: string;
  name: string;
  order: number;
  status: "completed" | "in_progress" | "pending" | "approved";
  progress: number;
  startDate: string | null;
  endDate: string | null;
  budget: number;
  spent: number;
  approvedDate: string | null;
  description: string;
}

export interface InspectionPhoto {
  id: string;
  url: string;
  description: string;
  date: string;
  stage: string;
  lat: number;
  lng: number;
  uploadedBy: string;
}

export interface Constructora {
  id: string;
  name: string;
  cuit: string;
  contact: string;
  phone: string;
  email: string;
  activeProjects: number;
  completedProjects: number;
  score: number;
  totalReceived: number;
  pendingPayment: number;
  status: "active" | "inactive";
}

export interface Family {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectId: string;
  registeredDate: string;
}

export interface Payment {
  id: string;
  projectId: string;
  constructoraId: string;
  amount: number;
  date: string;
  concept: string;
  stage: string;
  status: "completed" | "pending" | "approved";
}

export interface AdminAlert {
  id: string;
  type: "warning" | "danger" | "info" | "success";
  title: string;
  message: string;
  date: string;
  projectId: string;
  read: boolean;
}

// ==================== DATA ====================

const stages1: Stage[] = [
  { id: "S1", name: "Cimientos y Fundaciones", order: 1, status: "completed", progress: 100, startDate: "2025-11-01", endDate: "2025-12-15", budget: 450000, spent: 438000, approvedDate: "2025-12-18", description: "Excavación, armado y hormigonado de cimientos" },
  { id: "S2", name: "Estructura y Mampostería", order: 2, status: "completed", progress: 100, startDate: "2025-12-20", endDate: "2026-02-10", budget: 680000, spent: 672000, approvedDate: "2026-02-12", description: "Levantamiento de paredes, columnas y vigas" },
  { id: "S3", name: "Techo y Cubierta", order: 3, status: "in_progress", progress: 65, startDate: "2026-02-15", endDate: null, budget: 520000, spent: 340000, approvedDate: null, description: "Instalación de estructura de techo y cubierta" },
  { id: "S4", name: "Instalaciones Eléctricas", order: 4, status: "pending", progress: 0, startDate: null, endDate: null, budget: 320000, spent: 0, approvedDate: null, description: "Cableado eléctrico, tableros y puntos de luz" },
  { id: "S5", name: "Instalaciones Sanitarias", order: 5, status: "pending", progress: 0, startDate: null, endDate: null, budget: 280000, spent: 0, approvedDate: null, description: "Red de agua fría/caliente, cloacas y desagüe" },
  { id: "S6", name: "Revestimientos y Pisos", order: 6, status: "pending", progress: 0, startDate: null, endDate: null, budget: 410000, spent: 0, approvedDate: null, description: "Colocación de cerámicos, porcelanato y pintura" },
  { id: "S7", name: "Terminaciones y Entrega", order: 7, status: "pending", progress: 0, startDate: null, endDate: null, budget: 340000, spent: 0, approvedDate: null, description: "Carpintería, herrería, detalles finales y entrega de llaves" },
];

const photos1: InspectionPhoto[] = [
  { id: "PH1", url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800", description: "Cimientos completos — vista general", date: "2025-12-14", stage: "Cimientos y Fundaciones", lat: -34.6037, lng: -58.3816, uploadedBy: "Ing. Carlos Rodríguez" },
  { id: "PH2", url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800", description: "Estructura de hormigón armado", date: "2026-01-20", stage: "Estructura y Mampostería", lat: -34.6037, lng: -58.3816, uploadedBy: "Ing. Carlos Rodríguez" },
  { id: "PH3", url: "https://images.unsplash.com/photo-1590479773265-7464e5d48118?w=800", description: "Mampostería planta baja finalizada", date: "2026-02-08", stage: "Estructura y Mampostería", lat: -34.6037, lng: -58.3816, uploadedBy: "Arq. Lucía Fernández" },
  { id: "PH4", url: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800", description: "Inicio de estructura de techo", date: "2026-02-20", stage: "Techo y Cubierta", lat: -34.6037, lng: -58.3816, uploadedBy: "Ing. Carlos Rodríguez" },
  { id: "PH5", url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800", description: "Avance de cubierta — 60% completo", date: "2026-03-25", stage: "Techo y Cubierta", lat: -34.6037, lng: -58.3816, uploadedBy: "Arq. Lucía Fernández" },
];

export const projects: Project[] = [
  {
    id: "PRJ001", name: "Casa Familia González — Nordelta", familyName: "González", constructoraName: "Constructora Patagonia S.A.", address: "Lote 45, Barrio Los Álamos, Nordelta", city: "Tigre", province: "Buenos Aires", status: "in_progress", progress: 42, trustBalance: 1850000, totalBudget: 3000000, spent: 1450000, startDate: "2025-11-01", estimatedEnd: "2026-08-30", stages: stages1, photos: photos1,
  },
  {
    id: "PRJ002", name: "Casa Familia Martínez — Pilar", familyName: "Martínez", constructoraName: "Constructora Patagonia S.A.", address: "Manzana 12, Lote 8, Pilar del Este", city: "Pilar", province: "Buenos Aires", status: "in_progress", progress: 28, trustBalance: 2100000, totalBudget: 2800000, spent: 780000, startDate: "2026-01-10", estimatedEnd: "2026-10-15",
    stages: [
      { id: "S2-1", name: "Cimientos y Fundaciones", order: 1, status: "completed", progress: 100, startDate: "2026-01-10", endDate: "2026-02-20", budget: 380000, spent: 375000, approvedDate: "2026-02-22", description: "Excavación y hormigón" },
      { id: "S2-2", name: "Estructura y Mampostería", order: 2, status: "in_progress", progress: 55, startDate: "2026-02-25", endDate: null, budget: 580000, spent: 320000, approvedDate: null, description: "Levantamiento de estructura" },
      { id: "S2-3", name: "Techo y Cubierta", order: 3, status: "pending", progress: 0, startDate: null, endDate: null, budget: 440000, spent: 0, approvedDate: null, description: "Cubierta y aislación" },
      { id: "S2-4", name: "Instalaciones", order: 4, status: "pending", progress: 0, startDate: null, endDate: null, budget: 500000, spent: 0, approvedDate: null, description: "Electricidad y sanitarios" },
      { id: "S2-5", name: "Terminaciones", order: 5, status: "pending", progress: 0, startDate: null, endDate: null, budget: 900000, spent: 0, approvedDate: null, description: "Revestimientos y entrega" },
    ],
    photos: [
      { id: "PH6", url: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800", description: "Cimientos completos", date: "2026-02-18", stage: "Cimientos", lat: -34.4587, lng: -58.9140, uploadedBy: "Ing. Diego Ruiz" },
    ],
  },
  {
    id: "PRJ003", name: "Casa Familia López — Escobar", familyName: "López", constructoraName: "Obras del Sur S.R.L.", address: "Calle Los Robles 1540, Escobar", city: "Escobar", province: "Buenos Aires", status: "planning", progress: 5, trustBalance: 3200000, totalBudget: 3500000, spent: 120000, startDate: "2026-04-01", estimatedEnd: "2027-01-15",
    stages: [
      { id: "S3-1", name: "Proyecto y Permisos", order: 1, status: "in_progress", progress: 80, startDate: "2026-03-01", endDate: null, budget: 120000, spent: 95000, approvedDate: null, description: "Aprobación municipal y planos" },
      { id: "S3-2", name: "Cimientos", order: 2, status: "pending", progress: 0, startDate: null, endDate: null, budget: 420000, spent: 0, approvedDate: null, description: "Fundaciones" },
      { id: "S3-3", name: "Estructura Completa", order: 3, status: "pending", progress: 0, startDate: null, endDate: null, budget: 1200000, spent: 0, approvedDate: null, description: "Mampostería y techo" },
      { id: "S3-4", name: "Instalaciones y Terminaciones", order: 4, status: "pending", progress: 0, startDate: null, endDate: null, budget: 1760000, spent: 0, approvedDate: null, description: "Todo incluido" },
    ],
    photos: [],
  },
  {
    id: "PRJ004", name: "Refacción Familia Díaz — Belgrano", familyName: "Díaz", constructoraName: "Obras del Sur S.R.L.", address: "Av. Cabildo 2310 4°B, Belgrano", city: "CABA", province: "Buenos Aires", status: "completed", progress: 100, trustBalance: 0, totalBudget: 850000, spent: 830000, startDate: "2025-06-01", estimatedEnd: "2025-12-01",
    stages: [
      { id: "S4-1", name: "Demolición", order: 1, status: "completed", progress: 100, startDate: "2025-06-01", endDate: "2025-06-20", budget: 80000, spent: 78000, approvedDate: "2025-06-22", description: "Demolición de muros existentes" },
      { id: "S4-2", name: "Obra Civil", order: 2, status: "completed", progress: 100, startDate: "2025-06-25", endDate: "2025-09-30", budget: 450000, spent: 445000, approvedDate: "2025-10-02", description: "Construcción nueva" },
      { id: "S4-3", name: "Terminaciones", order: 3, status: "completed", progress: 100, startDate: "2025-10-05", endDate: "2025-11-28", budget: 320000, spent: 307000, approvedDate: "2025-12-01", description: "Pintura y detalles finales" },
    ],
    photos: [],
  },
];

export const constructoras: Constructora[] = [
  { id: "CON001", name: "Constructora Patagonia S.A.", cuit: "30-71234567-8", contact: "Ing. Martín Suárez", phone: "+54 11 4555-1200", email: "contacto@patagonia-construcciones.com.ar", activeProjects: 2, completedProjects: 8, score: 4.7, totalReceived: 4200000, pendingPayment: 680000, status: "active" },
  { id: "CON002", name: "Obras del Sur S.R.L.", cuit: "30-71567890-2", contact: "Arq. Victoria Paz", phone: "+54 11 4555-3400", email: "info@obrasdelsur.com.ar", activeProjects: 1, completedProjects: 5, score: 4.3, totalReceived: 1850000, pendingPayment: 95000, status: "active" },
  { id: "CON003", name: "Edificar Group", cuit: "30-71890123-6", contact: "Ing. Pablo Morales", phone: "+54 11 4555-5600", email: "hola@edificargroup.com.ar", activeProjects: 0, completedProjects: 12, score: 4.9, totalReceived: 8600000, pendingPayment: 0, status: "inactive" },
];

export const families: Family[] = [
  { id: "FAM001", name: "Familia González", email: "gonzalez@gmail.com", phone: "+54 11 6555-0001", projectId: "PRJ001", registeredDate: "2025-10-15" },
  { id: "FAM002", name: "Familia Martínez", email: "martinez@gmail.com", phone: "+54 11 6555-0002", projectId: "PRJ002", registeredDate: "2025-12-20" },
  { id: "FAM003", name: "Familia López", email: "lopez@gmail.com", phone: "+54 11 6555-0003", projectId: "PRJ003", registeredDate: "2026-02-10" },
  { id: "FAM004", name: "Familia Díaz", email: "diaz@gmail.com", phone: "+54 11 6555-0004", projectId: "PRJ004", registeredDate: "2025-05-20" },
];

export const payments: Payment[] = [
  { id: "PAY001", projectId: "PRJ001", constructoraId: "CON001", amount: 438000, date: "2025-12-18", concept: "Certificado Etapa 1 — Cimientos", stage: "Cimientos y Fundaciones", status: "completed" },
  { id: "PAY002", projectId: "PRJ001", constructoraId: "CON001", amount: 672000, date: "2026-02-12", concept: "Certificado Etapa 2 — Estructura", stage: "Estructura y Mampostería", status: "completed" },
  { id: "PAY003", projectId: "PRJ001", constructoraId: "CON001", amount: 340000, date: "2026-03-28", concept: "Adelanto Etapa 3 — Techo (parcial)", stage: "Techo y Cubierta", status: "approved" },
  { id: "PAY004", projectId: "PRJ002", constructoraId: "CON001", amount: 375000, date: "2026-02-22", concept: "Certificado Etapa 1 — Cimientos", stage: "Cimientos y Fundaciones", status: "completed" },
  { id: "PAY005", projectId: "PRJ002", constructoraId: "CON001", amount: 320000, date: "2026-03-20", concept: "Adelanto Etapa 2 — Estructura (parcial)", stage: "Estructura y Mampostería", status: "pending" },
  { id: "PAY006", projectId: "PRJ003", constructoraId: "CON002", amount: 95000, date: "2026-03-15", concept: "Proyecto y Permisos (parcial)", stage: "Proyecto y Permisos", status: "completed" },
  { id: "PAY007", projectId: "PRJ004", constructoraId: "CON002", amount: 830000, date: "2025-12-01", concept: "Pago final — Obra completada", stage: "Terminaciones", status: "completed" },
];

export const adminAlerts: AdminAlert[] = [
  { id: "A1", type: "warning", title: "Presupuesto superado en Etapa 2", message: "Proyecto González: el gasto en Estructura ($672.000) se acerca al presupuesto asignado ($680.000). Revisar antes de la próxima certificación.", date: "2026-03-29", projectId: "PRJ001", read: false },
  { id: "A2", type: "info", title: "Nueva foto de inspección cargada", message: "Arq. Lucía Fernández cargó foto de avance de cubierta en Proyecto González.", date: "2026-03-25", projectId: "PRJ001", read: true },
  { id: "A3", type: "danger", title: "Retraso detectado", message: "Proyecto Martínez: Etapa 2 (Estructura) muestra un avance del 55% contra el 75% esperado para esta fecha.", date: "2026-03-28", projectId: "PRJ002", read: false },
  { id: "A4", type: "success", title: "Obra completada", message: "Refacción Familia Díaz en Belgrano ha sido marcada como completada exitosamente.", date: "2026-03-01", projectId: "PRJ004", read: true },
  { id: "A5", type: "info", title: "Nuevo proyecto registrado", message: "Familia López — Escobar ha sido registrado. Inicio estimado: 1 de abril 2026.", date: "2026-02-10", projectId: "PRJ003", read: true },
];

// ==================== DASHBOARD KPIs ====================

export const adminKPIs = {
  totalProjects: 4,
  activeProjects: 2,
  completedProjects: 1,
  planningProjects: 1,
  totalFamilies: 4,
  totalConstructoras: 3,
  totalBudget: 10150000,
  totalSpent: 3180000,
  trustFundsActive: 7150000,
  unreadAlerts: 2,
  avgScore: 4.63,
  monthlyPayments: 1427000,
};
