"use client";

import { useState } from "react";
import Link from "next/link";
import { BuildingIcon, MenuIcon, CloseIcon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-certia flex items-center justify-center">
              <BuildingIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Certia</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#como-funciona" className="text-sm text-gray-600 hover:text-certia-navy transition-colors font-medium">
              Cómo Funciona
            </a>
            <a href="#funcionalidades" className="text-sm text-gray-600 hover:text-certia-navy transition-colors font-medium">
              Funcionalidades
            </a>
            <a href="#precios" className="text-sm text-gray-600 hover:text-certia-navy transition-colors font-medium">
              Precios
            </a>
            <a href="#contacto" className="text-sm text-gray-600 hover:text-certia-navy transition-colors font-medium">
              Contacto
            </a>
            <Link
              href="/login"
              className="btn-gradient px-5 py-2 rounded-lg text-sm font-medium"
            >
              Ingresar
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            {open ? <CloseIcon className="w-5 h-5 text-gray-600" /> : <MenuIcon className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <a href="#como-funciona" onClick={() => setOpen(false)} className="block text-sm text-gray-600 py-2 font-medium">Cómo Funciona</a>
          <a href="#funcionalidades" onClick={() => setOpen(false)} className="block text-sm text-gray-600 py-2 font-medium">Funcionalidades</a>
          <a href="#precios" onClick={() => setOpen(false)} className="block text-sm text-gray-600 py-2 font-medium">Precios</a>
          <a href="#contacto" onClick={() => setOpen(false)} className="block text-sm text-gray-600 py-2 font-medium">Contacto</a>
          <Link href="/login" className="block btn-gradient px-5 py-2.5 rounded-lg text-sm font-medium text-center">
            Ingresar
          </Link>
        </div>
      )}
    </nav>
  );
}
