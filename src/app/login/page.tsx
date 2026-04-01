"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BuildingIcon, HomeIcon, HardHatIcon, TargetIcon } from "@/components/Icons";

const roles = [
  { id: "familia", label: "Familia", desc: "Seguí tu obra y controlá tu fideicomiso", icon: HomeIcon, href: "/portal/familia", color: "from-emerald-500 to-teal-600" },
  { id: "constructora", label: "Constructora", desc: "Gestioná tus obras y cobros", icon: HardHatIcon, href: "/portal/constructora", color: "from-blue-500 to-cyan-600" },
  { id: "admin", label: "Administrador (CEO)", desc: "Control total de la plataforma", icon: TargetIcon, href: "/portal/admin", color: "from-certia-navy to-certia-cyan" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("familia");

  const selectedHref = roles.find((r) => r.id === selectedRole)?.href || "/portal/familia";

  return (
    <div className="min-h-screen flex">
      {/* Left - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80"
          alt="Construction project"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-certia-navy/90 to-certia-cyan/60" />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <h2 className="text-3xl font-bold text-white mb-3">
            Tu obra, bajo control total
          </h2>
          <p className="text-white/80 text-lg max-w-md leading-relaxed">
            Transparencia financiera, trazabilidad completa y reportes en tiempo real para cada etapa de tu proyecto.
          </p>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-10 h-10 rounded-lg bg-gradient-certia flex items-center justify-center">
              <BuildingIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">Certia</span>
          </Link>

          <h1 className="text-2xl font-bold text-gray-900">Iniciar Sesión</h1>
          <p className="text-sm text-gray-500 mt-1">Ingresá a tu portal personalizado</p>

          {/* Role Selection */}
          <div className="mt-6 space-y-2">
            <p className="text-sm font-medium text-gray-700">Tipo de cuenta</p>
            <div className="grid grid-cols-3 gap-2">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      selectedRole === role.id
                        ? "border-certia-cyan bg-certia-cyan/5"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <Icon className={`w-5 h-5 mx-auto mb-1.5 ${selectedRole === role.id ? "text-certia-cyan" : "text-gray-400"}`} />
                    <p className={`text-xs font-semibold ${selectedRole === role.id ? "text-certia-navy" : "text-gray-500"}`}>
                      {role.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tu contraseña"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" className="rounded border-gray-300" />
                Recordarme
              </label>
              <a href="#" className="text-sm text-certia-cyan hover:underline font-medium">¿Olvidaste tu contraseña?</a>
            </div>
            <Link href={selectedHref} className="block w-full btn-gradient py-3 rounded-lg text-sm font-semibold text-center">
              Ingresar como {roles.find((r) => r.id === selectedRole)?.label}
            </Link>
          </div>

          <p className="text-xs text-gray-400 mt-8 text-center">
            ¿No tenés cuenta?{" "}
            <a href="#" className="text-certia-cyan font-medium hover:underline">Contactanos para registrarte</a>
          </p>
        </div>
      </div>
    </div>
  );
}
