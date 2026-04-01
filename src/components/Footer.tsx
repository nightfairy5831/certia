import { BuildingIcon, MailIcon, PhoneIcon, MapPinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-certia-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <BuildingIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Certia</span>
            </div>
            <p className="text-sm text-gray-300 max-w-sm leading-relaxed">
              Plataforma SaaS líder en gestión de proyectos de construcción con fideicomiso.
              Transparencia, trazabilidad y control total para familias, constructoras y administradores.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#como-funciona" className="hover:text-white transition-colors">Cómo Funciona</a></li>
              <li><a href="#funcionalidades" className="hover:text-white transition-colors">Funcionalidades</a></li>
              <li><a href="#precios" className="hover:text-white transition-colors">Precios</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <MailIcon className="w-4 h-4" />
                info@certia.com.ar
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4" />
                +54 11 5555-0100
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4" />
                Buenos Aires, Argentina
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>&copy; 2026 Certia. Todos los derechos reservados.</p>
          <p>Plataforma PropTech de Gestión de Construcción v1.0</p>
        </div>
      </div>
    </footer>
  );
}
