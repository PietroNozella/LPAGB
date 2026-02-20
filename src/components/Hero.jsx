import { MessageCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="flex items-center justify-between px-6 lg:px-12 py-4 bg-slate-50 border-b border-slate-200">
        <span className="text-xl font-bold text-primary">FrotaTech</span>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-cta text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors">
          <MessageCircle className="w-4 h-4" />
          Falar com Especialista
        </button>
      </nav>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center px-6 lg:px-12 py-12 lg:py-0 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-primary leading-tight">
            Reduza o CPK da sua Frota com Inteligência e Suporte Técnico de Campo.
          </h1>
          <p className="text-lg text-secondary">
            Pare de apenas comprar produtos. Descubra como nossa coordenação de campo e implementação de novas tecnologias transformam sua operação e eliminam paradas.
          </p>
          <button className="w-fit px-8 py-4 bg-cta text-white font-bold rounded-lg text-lg shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all">
            Quero um Diagnóstico de Performance
          </button>
        </div>

        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div
            className="w-full max-w-md h-64 lg:h-80 xl:h-96 bg-slate-200 rounded-xl shadow-2xl flex items-center justify-center"
            aria-hidden
          >
            <span className="text-slate-500 text-sm font-medium">Painel de Dados / Frota</span>
          </div>
        </div>
      </div>
    </section>
  )
}
