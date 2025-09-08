export default function Footer(){
  return (
    <footer className="border-t py-10 text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        <div>
          <p className="font-semibold">JR Montagem e Manutenção Industrial</p>
          <p className="text-neutral-600 mt-1 max-w-[48ch]">
            Excelência em fabricação, montagem e manutenção de equipamentos e redes industriais.
          </p>
        </div>
        <div>
          <p className="font-semibold mb-2">Navegação</p>
          <ul className="grid gap-1 text-neutral-600">
            <li><a href="#servicos" className="hover:text-neutral-900">Serviços</a></li>
            <li><a href="#setores" className="hover:text-neutral-900">Setores</a></li>
            <li><a href="#cases" className="hover:text-neutral-900">Cases</a></li>
            <li><a href="#contato" className="hover:text-neutral-900">Contato</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold mb-2">Contato</p>
          <ul className="grid gap-1 text-neutral-600">
            <li>comercial@jrmindustriais.com.br</li>
            <li>Paranaguá/PR</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6 text-neutral-400">© {new Date().getFullYear()} JR Montagem e Manutenção Industrial</div>
    </footer>
  );
}
