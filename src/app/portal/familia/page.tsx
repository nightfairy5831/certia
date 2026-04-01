"use client";

import { useState } from "react";
import Image from "next/image";
import PortalLayout from "@/components/PortalLayout";
import {
  WalletIcon,
  HomeIcon,
  CheckCircleIcon,
  ClockIcon,
  CameraIcon,
  FileTextIcon,
  MapPinIcon,
  ArrowUpIcon,
  DownloadIcon,
  EyeIcon,
  LayersIcon,
} from "@/components/Icons";
import { projects } from "@/data/mockData";

const project = projects[0]; // González family project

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

function StageTimeline() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-700 mb-5 flex items-center gap-2">
        <LayersIcon className="w-4 h-4 text-certia-cyan" />
        Etapas del Proyecto
      </h3>
      <div className="space-y-4">
        {project.stages.map((stage) => {
          const isCompleted = stage.status === "completed" || stage.status === "approved";
          const isActive = stage.status === "in_progress";
          return (
            <div key={stage.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isCompleted ? "bg-gradient-certia" :
                  isActive ? "bg-certia-cyan" :
                  "bg-gray-200"
                }`}>
                  {isCompleted ? (
                    <CheckCircleIcon className="w-4 h-4 text-white" />
                  ) : isActive ? (
                    <ClockIcon className="w-4 h-4 text-white" />
                  ) : (
                    <span className="text-xs text-gray-500 font-bold">{stage.order}</span>
                  )}
                </div>
                {stage.order < project.stages.length && (
                  <div className={`w-0.5 flex-1 mt-1 ${isCompleted ? "bg-certia-cyan" : "bg-gray-200"}`} />
                )}
              </div>
              <div className="pb-4 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm font-semibold ${isCompleted ? "text-gray-800" : isActive ? "text-certia-navy" : "text-gray-400"}`}>
                    {stage.name}
                  </h4>
                  {isCompleted && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 text-green-700">
                      Aprobada
                    </span>
                  )}
                  {isActive && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-100 text-blue-700">
                      En Progreso
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{stage.description}</p>
                {(isCompleted || isActive) && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
                      <span>Avance</span>
                      <span>{stage.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${isCompleted ? "bg-green-500" : "bg-certia-cyan"}`}
                        style={{ width: `${stage.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1.5 text-[10px] text-gray-400">
                      <span>Presupuesto: ${(stage.budget / 1000).toFixed(0)}k</span>
                      <span>Gastado: ${(stage.spent / 1000).toFixed(0)}k</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof project.photos)[0] | null>(null);

  return (
    <>
      <div id="fotos" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-5 flex items-center gap-2">
          <CameraIcon className="w-4 h-4 text-certia-cyan" />
          Fotos de Inspección
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {project.photos.map((photo) => (
            <div
              key={photo.id}
              className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
              onClick={() => setSelectedPhoto(photo)}
            >
              <Image src={photo.url} alt={photo.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] text-white font-medium truncate">{photo.description}</p>
                <p className="text-[9px] text-white/70">{photo.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-64 sm:h-80">
              <Image src={selectedPhoto.url} alt={selectedPhoto.description} fill className="object-cover" />
            </div>
            <div className="p-5 space-y-3">
              <h4 className="text-sm font-semibold text-gray-800">{selectedPhoto.description}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-400">Fecha</p>
                  <p className="text-sm text-gray-700">{selectedPhoto.date}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Etapa</p>
                  <p className="text-sm text-gray-700">{selectedPhoto.stage}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Geolocalización</p>
                  <div className="flex items-center gap-1">
                    <MapPinIcon className="w-3.5 h-3.5 text-certia-cyan" />
                    <p className="text-sm text-gray-700">{selectedPhoto.lat.toFixed(4)}, {selectedPhoto.lng.toFixed(4)}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Subida por</p>
                  <p className="text-sm text-gray-700">{selectedPhoto.uploadedBy}</p>
                </div>
              </div>
              <button onClick={() => setSelectedPhoto(null)} className="w-full mt-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 border border-gray-200 hover:bg-gray-50">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function FamiliaDashboard() {
  const balancePercent = ((project.totalBudget - project.spent) / project.totalBudget) * 100;

  return (
    <PortalLayout role="familia">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mi Obra</h1>
          <p className="text-sm text-gray-500 mt-1">{project.name}</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Saldo Fideicomiso"
            value={`$${(project.trustBalance / 1000000).toFixed(2)}M`}
            subtitle={`${balancePercent.toFixed(0)}% del presupuesto disponible`}
            icon={WalletIcon}
            gradient="bg-gradient-certia"
          />
          <KPICard
            title="Avance General"
            value={`${project.progress}%`}
            subtitle="de la obra completada"
            icon={HomeIcon}
            gradient="bg-gradient-cyan"
          />
          <KPICard
            title="Etapas Completadas"
            value={`${project.stages.filter((s) => s.status === "completed" || s.status === "approved").length}/${project.stages.length}`}
            subtitle="etapas aprobadas"
            icon={CheckCircleIcon}
            gradient="bg-gradient-navy"
          />
          <KPICard
            title="Fotos de Inspección"
            value={`${project.photos.length}`}
            subtitle="con geolocalización"
            icon={CameraIcon}
            gradient="bg-gradient-amber"
          />
        </div>

        {/* Trust Balance Card */}
        <div id="saldo" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <WalletIcon className="w-4 h-4 text-certia-cyan" />
            Detalle del Fideicomiso
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center sm:text-left">
              <p className="text-xs text-gray-400">Presupuesto Total</p>
              <p className="text-2xl font-bold text-gray-900">${(project.totalBudget / 1000000).toFixed(2)}M</p>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xs text-gray-400">Ejecutado</p>
              <p className="text-2xl font-bold text-certia-navy">${(project.spent / 1000000).toFixed(2)}M</p>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xs text-gray-400">Saldo Disponible</p>
              <p className="text-2xl font-bold gradient-text">${(project.trustBalance / 1000000).toFixed(2)}M</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
              <span>Ejecución presupuestaria</span>
              <span>{((project.spent / project.totalBudget) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-gradient-certia"
                style={{ width: `${(project.spent / project.totalBudget) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stages + Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div id="etapas">
            <StageTimeline />
          </div>
          <PhotoGallery />
        </div>

        {/* Reports Section */}
        <div id="informes" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FileTextIcon className="w-4 h-4 text-certia-cyan" />
            Informes Disponibles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Estado de Obra — Marzo 2026", date: "2026-03-31", size: "1.8 MB" },
              { name: "Detalle Financiero Q1 2026", date: "2026-03-31", size: "2.1 MB" },
              { name: "Certificado Etapa 2 Aprobada", date: "2026-02-12", size: "890 KB" },
              { name: "Fotos de Inspección — Febrero", date: "2026-02-28", size: "12.4 MB" },
              { name: "Cronograma Actualizado", date: "2026-03-15", size: "540 KB" },
              { name: "Presupuesto vs Ejecución Real", date: "2026-03-31", size: "1.2 MB" },
            ].map((report) => (
              <div key={report.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">{report.name}</p>
                  <p className="text-[10px] text-gray-400">{report.date} — {report.size}</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-gray-500 flex-shrink-0">
                  <DownloadIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
