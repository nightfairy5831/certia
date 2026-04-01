"use client";

import PortalLayout from "@/components/PortalLayout";
import {
  BuildingIcon,
  UsersIcon,
  DollarIcon,
  AlertIcon,
  BarChartIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EyeIcon,
  DownloadIcon,
  StarIcon,
  HomeIcon,
  HardHatIcon,
} from "@/components/Icons";
import {
  projects,
  families,
  constructoras,
  adminAlerts,
  payments,
  adminKPIs,
} from "@/data/mockData";

function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  gradient,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down";
  trendValue?: string;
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
      {trend && trendValue && (
        <div className="flex items-center gap-1 mt-3">
          {trend === "up" ? (
            <ArrowUpIcon className="w-3.5 h-3.5 text-green-500" />
          ) : (
            <ArrowDownIcon className="w-3.5 h-3.5 text-red-500" />
          )}
          <span className={`text-xs font-medium ${trend === "up" ? "text-green-600" : "text-red-600"}`}>{trendValue}</span>
          <span className="text-xs text-gray-400">vs mes anterior</span>
        </div>
      )}
    </div>
  );
}

function MiniBarChart() {
  const data = [
    { month: "Oct", value: 620 },
    { month: "Nov", value: 890 },
    { month: "Dic", value: 1100 },
    { month: "Ene", value: 780 },
    { month: "Feb", value: 1250 },
    { month: "Mar", value: 1427 },
  ];
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex items-end gap-3 h-32">
      {data.map((d) => (
        <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full relative" style={{ height: "100px" }}>
            <div
              className="absolute bottom-0 w-full rounded-t-md bg-gradient-certia opacity-80 hover:opacity-100 transition-opacity"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={`$${d.value}k`}
            />
          </div>
          <span className="text-[10px] text-gray-400 font-medium">{d.month}</span>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const unreadAlerts = adminAlerts.filter((a) => !a.read);

  return (
    <PortalLayout role="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-sm text-gray-500 mt-1">Vista general — 1 de Abril, 2026</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Total Proyectos" value={String(adminKPIs.totalProjects)} subtitle={`${adminKPIs.activeProjects} activos, ${adminKPIs.completedProjects} completado`} icon={BuildingIcon} trend="up" trendValue="+1" gradient="bg-gradient-certia" />
          <KPICard title="Fondos en Fideicomiso" value={`$${(adminKPIs.trustFundsActive / 1000000).toFixed(1)}M`} subtitle="fondos activos gestionados" icon={DollarIcon} trend="up" trendValue="+15.2%" gradient="bg-gradient-cyan" />
          <KPICard title="Familias Registradas" value={String(adminKPIs.totalFamilies)} subtitle={`${adminKPIs.totalConstructoras} constructoras`} icon={UsersIcon} gradient="bg-gradient-navy" />
          <KPICard title="Alertas Pendientes" value={String(adminKPIs.unreadAlerts)} subtitle="requieren atención" icon={AlertIcon} gradient="bg-gradient-amber" />
        </div>

        {/* Financial Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Presupuesto Total</p>
            <p className="text-2xl font-bold gradient-text mt-1">${(adminKPIs.totalBudget / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-gray-400 mt-1">en todos los proyectos</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Total Ejecutado</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">${(adminKPIs.totalSpent / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-gray-400 mt-1">{((adminKPIs.totalSpent / adminKPIs.totalBudget) * 100).toFixed(1)}% del presupuesto</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Pagos del Mes</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">${(adminKPIs.monthlyPayments / 1000).toFixed(0)}k</p>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUpIcon className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-600 font-medium">+22% vs febrero</span>
            </div>
          </div>
        </div>

        {/* Charts + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Pagos Mensuales (ARS en miles)
            </h3>
            <MiniBarChart />
          </div>

          <div id="alertas" className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <AlertIcon className="w-4 h-4 text-certia-amber" />
              Alertas Recientes
              {unreadAlerts.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold">
                  {unreadAlerts.length}
                </span>
              )}
            </h3>
            <div className="space-y-3">
              {adminAlerts.slice(0, 5).map((alert) => {
                const colors: Record<string, { bg: string; border: string; icon: string }> = {
                  warning: { bg: "bg-amber-50", border: "border-amber-200", icon: "text-amber-500" },
                  danger: { bg: "bg-red-50", border: "border-red-200", icon: "text-red-500" },
                  info: { bg: "bg-blue-50", border: "border-blue-200", icon: "text-blue-500" },
                  success: { bg: "bg-green-50", border: "border-green-200", icon: "text-green-500" },
                };
                const c = colors[alert.type];
                return (
                  <div key={alert.id} className={`${c.bg} border ${c.border} rounded-lg p-3 ${!alert.read ? "ring-1 ring-offset-1 ring-gray-200" : ""}`}>
                    <div className="flex items-start gap-2">
                      <AlertIcon className={`w-4 h-4 ${c.icon} mt-0.5 flex-shrink-0`} />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-800">{alert.title}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-2">{alert.message}</p>
                        <p className="text-[9px] text-gray-400 mt-1">{alert.date}</p>
                      </div>
                      {!alert.read && <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-1" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* All Projects */}
        <div id="obras" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <BuildingIcon className="w-4 h-4 text-certia-cyan" />
            Todas las Obras
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-400 bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-3 font-medium">Proyecto</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Familia</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Constructora</th>
                  <th className="px-4 py-3 font-medium">Avance</th>
                  <th className="px-4 py-3 font-medium hidden lg:table-cell">Presupuesto</th>
                  <th className="px-4 py-3 font-medium hidden lg:table-cell">Fideicomiso</th>
                  <th className="px-4 py-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-700">{proj.name}</p>
                      <p className="text-xs text-gray-400">{proj.city}, {proj.province}</p>
                    </td>
                    <td className="px-4 py-4 text-gray-600 hidden sm:table-cell">{proj.familyName}</td>
                    <td className="px-4 py-4 text-gray-600 hidden md:table-cell text-xs">{proj.constructoraName}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-100 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-gradient-certia" style={{ width: `${proj.progress}%` }} />
                        </div>
                        <span className="text-xs font-medium text-gray-700">{proj.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-600 hidden lg:table-cell">${(proj.totalBudget / 1000000).toFixed(1)}M</td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className="font-medium text-gray-700">${(proj.trustBalance / 1000000).toFixed(2)}M</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        proj.status === "in_progress" ? "bg-blue-100 text-blue-700" :
                        proj.status === "completed" ? "bg-green-100 text-green-700" :
                        proj.status === "paused" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {proj.status === "in_progress" ? "En Progreso" :
                         proj.status === "completed" ? "Completado" :
                         proj.status === "paused" ? "Pausado" : "Planificación"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Management + Constructoras */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Families */}
          <div id="usuarios" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <HomeIcon className="w-4 h-4 text-certia-cyan" />
              Familias Registradas
            </h3>
            <div className="space-y-3">
              {families.map((fam) => {
                const proj = projects.find((p) => p.id === fam.projectId);
                return (
                  <div key={fam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-certia flex items-center justify-center text-white text-xs font-bold">
                        {fam.name.split(" ").pop()?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">{fam.name}</p>
                        <p className="text-xs text-gray-400">{fam.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{proj?.city || "—"}</p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        proj?.status === "completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {proj?.status === "completed" ? "Finalizado" : "Activo"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Constructoras */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <HardHatIcon className="w-4 h-4 text-certia-cyan" />
              Constructoras
            </h3>
            <div className="space-y-3">
              {constructoras.map((con) => (
                <div key={con.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-navy flex items-center justify-center text-white text-xs font-bold">
                      {con.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{con.name}</p>
                      <p className="text-xs text-gray-400">{con.contact}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <StarIcon className="w-3.5 h-3.5 text-certia-amber" />
                      <span className="text-sm font-semibold text-gray-700">{con.score}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      con.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                    }`}>
                      {con.activeProjects} obras activas
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reports */}
        <div id="reportes" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <BarChartIcon className="w-4 h-4 text-certia-cyan" />
            Reportes Disponibles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Resumen General de Obras", desc: "Estado de todos los proyectos activos" },
              { name: "Reporte Financiero Mensual", desc: "Ingresos, egresos y fondos en fideicomiso" },
              { name: "Score de Constructoras", desc: "Ranking y métricas de desempeño" },
              { name: "Estado de Fideicomisos", desc: "Balance detallado por proyecto" },
              { name: "Alertas y Seguimiento", desc: "Historial de alertas y resoluciones" },
              { name: "Avance por Etapas", desc: "Progreso detallado de cada obra" },
            ].map((report) => (
              <div key={report.name} className="border border-gray-100 rounded-xl p-4 card-hover">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">{report.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{report.desc}</p>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-certia-cyan">
                    <DownloadIcon className="w-4 h-4" />
                  </button>
                </div>
                <button className="w-full mt-3 btn-gradient px-3 py-1.5 rounded-lg text-xs font-medium">
                  Generar PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
