"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BuildingIcon,
  DashboardIcon,
  HomeIcon,
  UsersIcon,
  WalletIcon,
  CameraIcon,
  FileTextIcon,
  AlertIcon,
  BarChartIcon,
  SettingsIcon,
  LogOutIcon,
  MenuIcon,
  CloseIcon,
  BellIcon,
  HardHatIcon,
  LayersIcon,
  StarIcon,
  DollarIcon,
} from "./Icons";

type Role = "familia" | "constructora" | "admin";

const navByRole: Record<Role, { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[]> = {
  familia: [
    { href: "/portal/familia", label: "Dashboard", icon: DashboardIcon },
    { href: "/portal/familia#obra", label: "Mi Obra", icon: HomeIcon },
    { href: "/portal/familia#saldo", label: "Saldo Fideicomiso", icon: WalletIcon },
    { href: "/portal/familia#etapas", label: "Etapas del Proyecto", icon: LayersIcon },
    { href: "/portal/familia#fotos", label: "Fotos de Inspección", icon: CameraIcon },
    { href: "/portal/familia#informes", label: "Informes", icon: FileTextIcon },
  ],
  constructora: [
    { href: "/portal/constructora", label: "Dashboard", icon: DashboardIcon },
    { href: "/portal/constructora#obras", label: "Obras Activas", icon: HardHatIcon },
    { href: "/portal/constructora#etapas", label: "Etapas Aprobadas", icon: LayersIcon },
    { href: "/portal/constructora#pagos", label: "Pagos Recibidos", icon: DollarIcon },
    { href: "/portal/constructora#score", label: "Mi Score", icon: StarIcon },
  ],
  admin: [
    { href: "/portal/admin", label: "Dashboard", icon: DashboardIcon },
    { href: "/portal/admin#obras", label: "Todas las Obras", icon: BuildingIcon },
    { href: "/portal/admin#usuarios", label: "Gestión de Usuarios", icon: UsersIcon },
    { href: "/portal/admin#alertas", label: "Alertas", icon: AlertIcon },
    { href: "/portal/admin#reportes", label: "Reportes", icon: BarChartIcon },
    { href: "/portal/admin#configuracion", label: "Configuración", icon: SettingsIcon },
  ],
};

const roleLabels: Record<Role, string> = {
  familia: "Familia González",
  constructora: "Constructora Patagonia S.A.",
  admin: "CEO — Certia",
};

const roleBadge: Record<Role, string> = {
  familia: "Familia",
  constructora: "Constructora",
  admin: "Administrador",
};

export default function PortalLayout({
  children,
  role,
}: {
  children: React.ReactNode;
  role: Role;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const items = navByRole[role];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <Link href="/portal/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-certia flex items-center justify-center">
              <BuildingIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text leading-tight">Certia</h1>
              <p className="text-[10px] text-gray-400 -mt-0.5">Portal de Gestión</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md hover:bg-gray-100">
            <CloseIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <nav className="p-3 space-y-1 mt-2">
          {items.map((item) => {
            const isActive = pathname === item.href.split("#")[0];
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive && !item.href.includes("#")
                    ? "bg-gradient-certia text-white shadow-md shadow-certia-navy/20"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-certia flex items-center justify-center text-white text-xs font-bold">
              {role === "familia" ? "FG" : role === "constructora" ? "CP" : "CE"}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{roleLabels[role]}</p>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-certia-cyan/10 text-certia-cyan font-medium">
                {roleBadge[role]}
              </span>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors">
            <LogOutIcon className="w-4 h-4" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              <MenuIcon className="w-5 h-5 text-gray-600" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Sistema Activo
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <BellIcon className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>

        <footer className="bg-white border-t border-gray-200 px-6 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
            <p>&copy; 2026 Certia. Todos los derechos reservados.</p>
            <p>Plataforma PropTech v1.0</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
