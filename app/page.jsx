"use client";
import { useMemo } from "react";
import { Check, Phone, Mail, MapPin, Hammer, Wrench, Factory, Flame } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Page(){
  const setores = ["Alimentício","Sucroalcooleiro","Siderúrgica","Mineração","Hidrelétrica","Petroquímico"];
  const servicos = [
    {icon: <Hammer className="w-6 h-6"/>, title:"Fabricação e Montagem", desc:"Tanques, estruturas metálicas, tubulações e suportes – em aço carbono e inox."},
    {icon: <Wrench className="w-6 h-6"/>, title:"Manutenção Industrial", desc:"Paradas, ajustes, alinhamentos, furações, vedações e fixações conforme necessidade."},
    {icon: <Flame className="w-6 h-6"/>, title:"Prevenção de Incêndio", desc:"Montagem e instalações de hidrantes e redes preventivas (KOCH, SUZANO e outras obras)."},
    {icon: <Factory className="w-6 h-6"/>, title:"Pintura Industrial", desc:"Tratamento, retoque e aplicação com fornecimento de materiais e insumos de pintura."},
  ];
  const cases = [
    {title:"Fabricação e montagem de tanques para combustível", local:"OBRA CBL – Paranaguá/PR", img:"/assets/image46.jpg"},
    {title:"Fabricação e montagem do ginásio de esporte", local:"Paranaguá/PR", img:"/assets/image44.jpeg"},
    {title:"Montagem em usina", local:"Ituiutaba/MG", img:"/assets/image43.jpeg"},
    {title:"Montagem de hidrantes", local:"Navegantes/SC", img:"/assets/image42.jpeg"},
    {title:"Tubulações preventivas de incêndio", local:"OBRA KOCH – Tijucas/SC", img:"/assets/image40.jpeg"},
    {title:"Tubulações preventivas de incêndio", local:"OBRA SUZANO – Aracruz/ES", img:"/assets/image41.jpeg"},
    {title:"Montagem da caldeira HPB – Fábrica de Papel Clingeli", local:"Nova Campina/SP", img:"/assets/image39.jpeg"},
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white text-neutral-900">
      <Header/>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                Soluções completas em <span style={{color:"var(--primary)"}}>fabricação</span> e <span style={{color:"var(--primary)"}}>montagem</span> industrial
              </h1>
              <p className="mt-6 text-neutral-600 text-lg max-w-[52ch]">
                Especialistas em manutenção, fabricação e montagem de equipamentos industriais, redes de incêndio, estruturas metálicas e tubulações. Atuação com aço carbono e inox, alto padrão de qualidade e produtividade.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contato" className="button-primary">Fale com especialista</a>
                <a href="#cases" className="button-outline">Ver cases</a>
              </div>
              <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-sm text-neutral-700">
                {["Equipe qualificada e ART de execução","Torqueamento controlado em uniões flangeadas","Equipamentos conformes NR-12","Fornecimento completo de insumos de pintura"].map(i=> (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 mt-0.5 icon-primary"/> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img src="/assets/image46.jpg" alt="Hero JR" className="w-full h-full object-cover aspect-[4/3]"/>
              </div>
              <p className="text-xs text-neutral-500 mt-3">*Imagens extraídas da apresentação e preparadas em /public/assets.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="py-16 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold">Serviços</h2>
            <p className="text-neutral-600 mt-2 max-w-[60ch]">Do planejamento à execução em campo, entregamos obras com segurança, prazo e qualidade.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicos.map(s => (
              <div key={s.title} className="rounded-2xl shadow-sm border bg-white">
                <div className="p-5 border-b">
                  <div className="flex items-center gap-3 text-base">
                    <span className="badge-primary">{s.icon}</span> {s.title}
                  </div>
                </div>
                <div className="p-5 text-sm text-neutral-600">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="setores" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold">Setores de atuação</h2>
            <p className="text-neutral-600 mt-2">Atendemos diferentes segmentos industriais com alta capacidade produtiva.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {setores.map(s => (
              <div key={s} className="rounded-2xl border bg-white p-4 text-center text-sm shadow-sm" style={{borderColor:"var(--primary)"}}>{s}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="cases" className="py-16 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold">Cases e obras</h2>
            <p className="text-neutral-600 mt-2">Alguns exemplos recentes de fabricação, montagem e instalações.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.map(c => (
              <div key={c.title} className="rounded-2xl overflow-hidden shadow-sm border bg-white">
                <img src={c.img} alt={c.title} className="aspect-video w-full object-cover"/>
                <div className="p-4">
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-sm text-neutral-600">{c.local}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl text-white p-8 grid lg:grid-cols-2 gap-6 items-center" style={{background:"var(--primary)"}}>
            <div>
              <h3 className="text-2xl font-bold">Precisa de suporte em campo ou uma proposta completa?</h3>
              <p className="text-neutral-900 mt-2 max-w-[60ch]">Enviamos orçamento com escopo, cronograma e mobilização. Atuação em todo o Brasil.</p>
            </div>
            <div className="flex gap-3 lg:justify-end">
              <a href="#contato" className="rounded-2xl bg-white text-neutral-900 px-4 py-2">Solicitar orçamento</a>
              <a href="tel:+5541991678331" className="rounded-2xl bg-white text-neutral-900 px-4 py-2">Ligar agora</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold">Fale com a JR</h2>
              <p className="text-neutral-600 mt-2 max-w-[60ch]">Conte um pouco da sua necessidade e retornamos com um orçamento objetivo.</p>
              <div className="mt-6 grid gap-3 text-sm">
                <p className="flex items-center gap-3"><Phone className="w-4 h-4 icon-primary"/> (41) 99167-8331 • (41) 99961-7572 • (41) 99722-3233</p>
                <p className="flex items-center gap-3"><Phone className="w-4 h-4 icon-primary"/> (16) 98196-7275 • (16) 99234-6728</p>
                <p className="flex items-center gap-3"><Mail className="w-4 h-4 icon-primary"/> comercial@jrmindustriais.com.br</p>
                <p className="flex items-center gap-3"><MapPin className="w-4 h-4 icon-primary"/> Rua Delhi, 1152 – Parque Agari, CEP 83.215-230 – Paranaguá/PR</p>
              </div>
              <div className="mt-6 text-sm">
                <p><span className="font-semibold">Razão Social:</span> J.J Montagem e Manutenção Industrial Ltda</p>
                <p><span className="font-semibold">Direção:</span> José Aparecido (Diretor/ADM), Tiago Rodrigues (Diretor/Técnico)</p>
              </div>
            </div>
            <div className="rounded-2xl shadow-sm border bg-white p-6">
              <h3 className="font-semibold text-lg">Envie sua mensagem</h3>
              <form className="grid gap-4 mt-4" action="https://formspree.io/f/xblddzkr" method="POST">
                <div>
                  <label className="text-sm">Nome</label>
                  <input type="text" name="nome" className="mt-1 w-full rounded-xl border p-2" placeholder="Seu nome" required/>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm">E-mail</label>
                    <input type="email" name="email" className="mt-1 w-full rounded-xl border p-2" placeholder="voce@empresa.com" required/>
                  </div>
                  <div>
                    <label className="text-sm">Telefone</label>
                    <input type="tel" name="telefone" className="mt-1 w-full rounded-xl border p-2" placeholder="(00) 00000-0000"/>
                  </div>
                </div>
                <div>
                  <label className="text-sm">Mensagem</label>
                  <textarea name="mensagem" className="mt-1 w-full rounded-xl border p-2 min-h-[120px]" placeholder="Descreva o escopo, prazos e local da obra…" required/>
                </div>
                <button className="button-primary" type="submit">Enviar</button>
                <p className="text-xs text-neutral-500">*Formulário integrado ao Formspree. Substitua a URL pelo seu endpoint.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}
