import { CheckCircle2, Star } from 'lucide-react'

const benefits = [
  'Redução drástica do CPK com a tecnologia certa.',
  'Menos tempo de oficina e prevenção de paradas.',
  'Equipe de motoristas e mecânicos engajada.',
  'Previsibilidade financeira e retorno sobre o investimento.',
]

const testimonials = [
  {
    name: 'Ricardo Mendes',
    role: 'Diretor de Frota',
    company: 'TransNordeste Logística',
    quote: 'Após os treinamentos e a implementação técnica da FrotaTech, reduzimos 18% do custo por quilômetro em 6 meses. O suporte em campo fez toda a diferença.',
  },
  {
    name: 'Ana Paula Costa',
    role: 'Diretora de Operações',
    company: 'Frota Sul Transportes',
    quote: 'A capacitação dos motoristas e a adoção dos novos compostos eliminaram paradas imprevistas. Hoje temos previsibilidade que antes não existia.',
  },
  {
    name: 'Carlos Eduardo Lima',
    role: 'Diretor de Frota',
    company: 'Rodovia Centro-Oeste',
    quote: 'ROI comprovado em menos de 8 meses. A parceria estratégica transformou nossa operação. Recomendo para quem quer resultados reais.',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

export default function BenefitsAndSocialProof() {
  return (
    <>
      <section className="bg-slate-50 py-20">
        <div className="px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-10">
                O que muda na sua transportadora?
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div
                className="w-full max-w-md aspect-video bg-slate-200 rounded-2xl shadow-xl"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white">
        <div className="px-6 lg:px-12 max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            Quem já roda com mais eficiência
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ name, role, company, quote }) => (
              <article
                key={name}
                className="bg-slate-800 p-8 rounded-xl"
              >
                <Stars count={5} />
                <blockquote className="text-slate-300 mb-6 italic">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <div>
                  <p className="font-bold text-white">{name}</p>
                  <p className="text-slate-400 text-sm">{role}, {company}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
