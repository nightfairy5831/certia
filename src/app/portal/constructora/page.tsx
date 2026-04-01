"use client";

import PortalLayout from "@/components/PortalLayout";
import {
  HardHatIcon,
  DollarIcon,
  StarIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowUpIcon,
  LayersIcon,
  HomeIcon,
  EyeIcon,
} from "@/components/Icons";
import { projects, payments, constructoras } from "@/data/mockData";

const constructora = constructoras[0]; // Patagonia
const myProjects = projects.filter((p) => p.constructoraName === constructora.name);
const myPayments = payments.filter((p) => p.constructoraId === constructora.id);

function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  gradient,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
}) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 card-hover">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
        </div>
        <div className={`w-11 h-11 rounded-lg ${gradient} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function ConstructoraDashboard() {
  const totalApprovedStages = myProjects.reduce(
    (sum, p) => sum + p.stages.filter((s) => s.status === "completed" || s.status === "approved").length,
    0
  );
  const totalStages = myProjects.reduce((sum, p) => sum + p.stages.length, 0);

  return (
    <PortalLayout role="constructora">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Constructora</h1>
          <p className="text-sm text-gray-500 mt-1">{constructora.name}</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Obras Activas"
            value={String(constructora.activeProjects)}
            subtitle={`${constructora.completedProjects} completadas`}
            icon={HardHatIcon}
            gradient="bg-gradient-certia"
          />
          <KPICard
            title="Etapas Aprobadas"
            value={`${totalApprovedStages}/${totalStages}`}
            subtitle="en todas mis obras"
            icon={CheckCircleIcon}
            gradient="bg-gradient-cyan"
          />
          <KPICard
            title="Total Cobrado"
            value={`$${(constructora.totalReceived / 1000000).toFixed(2)}M`}
            subtitle={`$${(constructora.pendingPayment / 1000).toFixed(0)}k pendiente`}
            icon={DollarIcon}
            gradient="bg-gradient-navy"
          />
          <KPICard
            title="Mi Score"
            value={String(constructora.score)}
            subtitle="de 5.0 — Excelente"
            icon={StarIcon}
            gradient="bg-gradient-amber"
          />
        </div>

        {/* Active Projects */}
        <div id="obras" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-5 flex items-center gap-2">
            <HardHatIcon className="w-4 h-4 text-certia-cyan" />
            Mis Obras Activas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myProjects.filter((p) => p.status !== "completed").map((proj) => {
              const completed = proj.stages.filter((s) => s.status === "completed" || s.status === "approved").length;
              const active = proj.stages.find((s) => s.status === "in_progress");
              return (
                <div key={proj.id} className="border border-gray-100 rounded-xl p-5 card-hover">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-800">{proj.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{proj.address}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      proj.status === "in_progress" ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {proj.status === "in_progress" ? "En Progreso" : "Planificación"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Avance general</span>
                    <span>{proj.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="h-2 rounded-full bg-gradient-certia" style={{ width: `${proj.progress}%` }} />
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                    <div className="bg-gray-50 rounded-lg p-2">
                      <p className="text-xs text-gray-400">Etapas</p>
                      <p className="text-sm font-bold text-gray-700">{completed}/{proj.stages.length}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2">
                      <p className="text-xs text-gray-400">Presupuesto</p>
                      <p className="text-sm font-bold text-gray-700">${(proj.totalBudget / 1000000).toFixed(1)}M</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2">
                      <p className="text-xs text-gray-400">Cobrado</p>
                      <p className="text-sm font-bold text-gray-700">${(proj.spent / 1000000).toFixed(1)}M</p>
                    </div>
                  </div>

                  {active && (
                    <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                      <p className="text-[10px] text-blue-500 font-medium">ETAPA ACTUAL</p>
                      <p className="text-xs text-blue-800 font-semibold">{active.name} — {active.progress}%</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Approved Stages */}
        <div id="etapas" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <LayersIcon className="w-4 h-4 text-certia-cyan" />
            Etapas Aprobadas (Historial)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-400 bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-3 font-medium">Proyecto</th>
                  <th className="px-4 py-3 font-medium">Etapa</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Presupuesto</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Fecha Aprobación</th>
                  <th className="px-4 py-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {myProjects.flatMap((proj) =>
                  proj.stages
                    .filter((s) => s.status === "completed" || s.status === "approved")
                    .map((stage) => (
                      <tr key={`${proj.id}-${stage.id}`} className="border-b border-gray-50 last:border-0">
                        <td className="px-4 py-3 text-gray-700 font-medium">{proj.familyName}</td>
                        <td className="px-4 py-3 text-gray-600">{stage.name}</td>
                        <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">${stage.budget.toLocaleString()}</td>
                        <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{stage.approvedDate}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Aprobada</span>
                        </td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payments */}
        <div id="pagos" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <DollarIcon className="w-4 h-4 text-certia-cyan" />
            Pagos Recibidos
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-400 bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-3 font-medium">Concepto</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Fecha</th>
                  <th className="px-4 py-3 font-medium">Monto</th>
                  <th className="px-4 py-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {myPayments.map((payment) => (
                  <tr key={payment.id} className="border-b border-gray-50 last:border-0">
                    <td className="px-4 py-3">
                      <p className="text-gray-700 font-medium">{payment.concept}</p>
                      <p className="text-xs text-gray-400">{payment.stage}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{payment.date}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">${payment.amount.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        payment.status === "completed" ? "bg-green-100 text-green-700" :
                        payment.status === "approved" ? "bg-blue-100 text-blue-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {payment.status === "completed" ? "Pagado" : payment.status === "approved" ? "Aprobado" : "Pendiente"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Score Card */}
        <div id="score" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-5 flex items-center gap-2">
            <StarIcon className="w-4 h-4 text-certia-amber" />
            Mi Score de Reputación
          </h3>
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="text-center">
              <div className="w-28 h-28 rounded-full bg-gradient-certia flex items-center justify-center">
                <span className="text-4xl font-bold text-white">{constructora.score}</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">de 5.0</p>
            </div>
            <div className="flex-1 space-y-3">
              {[
                { label: "Cumplimiento de Plazos", value: 4.8 },
                { label: "Calidad de Obra", value: 4.9 },
                { label: "Comunicación", value: 4.5 },
                { label: "Gestión Presupuestaria", value: 4.6 },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">{metric.label}</span>
                    <span className="font-semibold text-gray-700">{metric.value}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-certia"
                      style={{ width: `${(metric.value / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
