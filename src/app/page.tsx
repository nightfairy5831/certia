"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShieldIcon,
  HomeIcon,
  BarChartIcon,
  CameraIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CheckIcon,
  BuildingIcon,
  UsersIcon,
  MapPinIcon,
  TargetIcon,
  HardHatIcon,
} from "@/components/Icons";

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
          alt="Modern construction"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-certia-navy/95 via-certia-navy/80 to-certia-navy/40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-2 h-2 rounded-full bg-certia-cyan animate-pulse" />
            <span className="text-xs text-white/90 font-medium">Plataforma PropTech para Argentina</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Gestión de <span className="text-certia-cyan">Construcción</span> con Fideicomiso Transparente
          </h1>
          <p className="text-lg text-gray-300 mt-6 leading-relaxed max-w-lg">
            Plataforma SaaS que conecta familias, constructoras y administradores para controlar
            cada etapa de tu obra con total trazabilidad y seguridad financiera.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link href="/login" className="btn-gradient px-6 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
              Ingresar al Portal
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <a href="#como-funciona" className="px-6 py-3 rounded-lg text-sm font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors text-center">
              Conocer Más
            </a>
          </div>
          <div className="flex items-center gap-8 mt-10">
            <div>
              <p className="text-2xl font-bold text-white">+50</p>
              <p className="text-xs text-gray-400">Proyectos Gestionados</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-2xl font-bold text-white">$2B+</p>
              <p className="text-xs text-gray-400">ARS en Fideicomiso</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-2xl font-bold text-white">4.8</p>
              <p className="text-xs text-gray-400">Score Promedio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { step: "01", title: "Registro y Configuración", desc: "La familia y la constructora se registran. El CEO configura el proyecto, el fideicomiso y asigna los roles.", icon: UsersIcon },
    { step: "02", title: "Seguimiento de Obra", desc: "Cada etapa se documenta con fotos geolocalizadas. La familia puede ver el avance en tiempo real desde su celular.", icon: CameraIcon },
    { step: "03", title: "Aprobación por Etapas", desc: "Al completar cada etapa, el CEO verifica y aprueba. Los fondos del fideicomiso se liberan automáticamente a la constructora.", icon: CheckCircleIcon },
    { step: "04", title: "Control y Reportes", desc: "Dashboard financiero completo con KPIs, alertas inteligentes y reportes descargables para total transparencia.", icon: BarChartIcon },
  ];

  return (
    <section id="como-funciona" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Cómo Funciona</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Un proceso simple y transparente para gestionar tu obra de principio a fin</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover relative">
                <span className="text-5xl font-bold text-certia-navy/5 absolute top-4 right-4">{s.step}</span>
                <div className="w-12 h-12 rounded-xl bg-gradient-certia flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      title: "Portal para Familias",
      desc: "Accedé a tu saldo de fideicomiso, seguí cada etapa de tu obra, visualizá fotos con geolocalización y descargá informes detallados.",
      icon: HomeIcon,
      items: ["Saldo en fideicomiso en tiempo real", "Estado de obra y etapas", "Fotos de inspección con GPS", "Informes descargables"],
    },
    {
      title: "Portal para Constructoras",
      desc: "Gestioná tus obras activas, controlá etapas aprobadas, registrá pagos recibidos y mejorá tu score de reputación.",
      icon: HardHatIcon,
      items: ["Vista de obras activas", "Etapas aprobadas y pendientes", "Registro de pagos", "Score de desempeño"],
    },
    {
      title: "Panel de Administrador",
      desc: "Visión 360° de todas las obras, gestión de usuarios, alertas inteligentes y generación de reportes financieros.",
      icon: TargetIcon,
      items: ["Dashboard con KPIs", "Gestión de usuarios y roles", "Sistema de alertas", "Reportes y analytics"],
    },
  ];

  return (
    <section id="funcionalidades" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Funcionalidades</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Tres portales diseñados para cada actor del proceso de construcción</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover">
                <div className="w-14 h-14 rounded-xl bg-gradient-certia flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 mb-5 leading-relaxed">{f.desc}</p>
                <ul className="space-y-2.5">
                  {f.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckIcon className="w-4 h-4 text-certia-cyan flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    { name: "Starter", price: "29.900", period: "/mes", desc: "Ideal para proyectos individuales", features: ["1 proyecto activo", "2 usuarios", "Fotos con geolocalización", "Dashboard básico", "Soporte por email"], highlight: false },
    { name: "Profesional", price: "69.900", period: "/mes", desc: "Para constructoras con múltiples obras", features: ["5 proyectos activos", "10 usuarios", "Fotos + inspecciones", "Dashboard completo con KPIs", "Reportes PDF", "API REST documentada", "Soporte prioritario"], highlight: true },
    { name: "Enterprise", price: "Custom", period: "", desc: "Solución a medida para grandes operaciones", features: ["Proyectos ilimitados", "Usuarios ilimitados", "Integraciones personalizadas", "API REST completa", "App móvil dedicada", "Gerente de cuenta", "SLA garantizado"], highlight: false },
  ];

  return (
    <section id="precios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Precios</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Planes flexibles para cada tamaño de operación</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 card-hover ${
                plan.highlight
                  ? "bg-gradient-certia text-white shadow-xl ring-2 ring-certia-cyan/30 scale-[1.03]"
                  : "bg-white border border-gray-100 shadow-sm"
              }`}
            >
              <h3 className={`text-lg font-bold ${plan.highlight ? "text-white" : "text-gray-800"}`}>{plan.name}</h3>
              <p className={`text-sm mt-1 ${plan.highlight ? "text-white/70" : "text-gray-400"}`}>{plan.desc}</p>
              <div className="mt-5">
                <span className={`text-3xl font-bold ${plan.highlight ? "text-white" : "gradient-text"}`}>
                  {plan.price === "Custom" ? "Custom" : `ARS $${plan.price}`}
                </span>
                {plan.period && (
                  <span className={`text-sm ${plan.highlight ? "text-white/70" : "text-gray-400"}`}>{plan.period}</span>
                )}
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-white/90" : "text-gray-600"}`}>
                    <CheckIcon className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? "text-certia-amber" : "text-certia-cyan"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full mt-8 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  plan.highlight
                    ? "bg-white text-certia-navy hover:bg-gray-100"
                    : "btn-gradient"
                }`}
              >
                {plan.price === "Custom" ? "Contactanos" : "Comenzar Ahora"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contacto" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Contactanos</h2>
            <p className="text-gray-500 mt-3 leading-relaxed">
              ¿Tenés un proyecto de construcción? Conversemos sobre cómo Certia puede ayudarte
              a gestionar tu obra con total transparencia y control.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-certia-cyan/10 flex items-center justify-center">
                  <MapPinIcon className="w-5 h-5 text-certia-cyan" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Ubicación</p>
                  <p className="text-sm text-gray-500">Buenos Aires, Argentina</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-certia-cyan/10 flex items-center justify-center">
                  <ShieldIcon className="w-5 h-5 text-certia-cyan" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Seguridad</p>
                  <p className="text-sm text-gray-500">Datos protegidos con encriptación end-to-end</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Nombre</label>
                  <input type="text" placeholder="Tu nombre" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Apellido</label>
                  <input type="text" placeholder="Tu apellido" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Email</label>
                <input type="email" placeholder="tu@email.com" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Tipo de Interesado</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan">
                  <option>Familia — Quiero construir mi casa</option>
                  <option>Constructora — Quiero ofrecer mis servicios</option>
                  <option>Desarrolladora — Gestiono múltiples obras</option>
                  <option>Otro</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Mensaje</label>
                <textarea rows={4} placeholder="Contanos sobre tu proyecto..." className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-certia-cyan/30 focus:border-certia-cyan resize-none" />
              </div>
              <button className="w-full btn-gradient py-3 rounded-lg text-sm font-semibold">
                Enviar Mensaje
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </>
  );
}
