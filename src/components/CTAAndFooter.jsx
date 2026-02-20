import { Mail, MessageCircle } from 'lucide-react'

export default function CTAAndFooter() {
  return (
    <>
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-24">
        <div className="px-6 lg:px-12 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white">
            Pronto para transformar sua operação rodoviária?
          </h2>
          <p className="text-orange-100 mt-4 text-lg">
            Agende uma conversa com nossa Coordenação de Campo e descubra o potencial oculto de economia da sua frota.
          </p>
          <button className="mt-8 bg-white text-orange-600 font-bold px-8 py-4 rounded-full hover:bg-slate-100 transition-colors">
            Agendar Reunião Estratégica
          </button>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <span className="text-xl font-bold text-white">FrotaTech</span>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Links Rápidos</h3>
              <nav className="flex flex-col gap-2">
                <a href="#home" className="hover:text-white transition-colors">Home</a>
                <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
                <a href="#contato" className="hover:text-white transition-colors">Contato</a>
              </nav>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Contato</h3>
              <div className="flex flex-col gap-2">
                <a href="mailto:contato@frotatech.com.br" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                  contato@frotatech.com.br
                </a>
                <a href="https://wa.me/5511999999999" className="flex items-center gap-2 hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp: (11) 99999-9999
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 text-center text-sm">
            © {new Date().getFullYear()} FrotaTech. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </>
  )
}
