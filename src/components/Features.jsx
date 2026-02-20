import { Wrench, TrendingDown, GraduationCap, Handshake } from 'lucide-react'

const pillars = [
  {
    icon: Wrench,
    title: 'Suporte em Campo',
    description: 'Liderança técnica e diagnósticos de performance em tempo real onde sua frota está.',
  },
  {
    icon: TrendingDown,
    title: 'Redução de CPK',
    description: 'Implementação de novas tecnologias de compostos para otimizar seu custo por quilômetro.',
  },
  {
    icon: GraduationCap,
    title: 'Capacitação Técnica',
    description: 'Treinamentos sob medida para motoristas, visando a correta utilização dos produtos.',
  },
  {
    icon: Handshake,
    title: 'Parceria Estratégica',
    description: 'Atuamos como parceiros para transformar a venda de produto em solução técnica.',
  },
]

export default function Features() {
  return (
    <section className="bg-white py-20">
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-primary text-center mb-6">
          Você sabe o verdadeiro custo de um caminhão parado?
        </h2>
        <p className="max-w-3xl mx-auto text-center text-slate-600 text-lg">
          A falta de acompanhamento técnico e o uso inadequado de compostos drenam o lucro da sua operação. O segredo para uma frota de alta performance está na gestão e capacitação.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {pillars.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="bg-slate-50 border border-slate-200 p-6 rounded-xl hover:-translate-y-1 transition-all"
            >
              <Icon className="w-10 h-10 text-primary mb-4" strokeWidth={1.5} />
              <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
              <p className="text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
