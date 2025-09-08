"use client";
import { useState } from "react";

export default function Header(){
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/logoJR.png" alt="JR Industrial" className="h-10"/>
            <div className="leading-tight">
              <p className="text-sm font-semibold">JR Montagem e Manutenção Industrial</p>
              <p className="text-xs text-neutral-500">Qualidade, segurança e produtividade</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#servicos" className="hover:text-neutral-900 text-neutral-600">Serviços</a>
            <a href="#setores" className="hover:text-neutral-900 text-neutral-600">Setores</a>
            <a href="#cases" className="hover:text-neutral-900 text-neutral-600">Cases</a>
            <a href="#contato" className="hover:text-neutral-900 text-neutral-600">Contato</a>
            <a href="#contato" className="button-primary">Solicitar orçamento</a>
          </nav>
          <button className="md:hidden p-2" aria-label="Abrir menu" onClick={()=>setOpen(!open)}>
            <div className="w-6 h-0.5 bg-neutral-900 mb-1" />
            <div className="w-6 h-0.5 bg-neutral-900 mb-1" />
            <div className="w-6 h-0.5 bg-neutral-900" />
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4 grid gap-3 text-sm">
            <a href="#servicos" className="text-neutral-700">Serviços</a>
            <a href="#setores" className="text-neutral-700">Setores</a>
            <a href="#cases" className="text-neutral-700">Cases</a>
            <a href="#contato" className="text-neutral-700">Contato</a>
            <a href="#contato" className="button-primary text-center">Solicitar orçamento</a>
          </div>
        )}
      </div>
    </header>
  );
}
