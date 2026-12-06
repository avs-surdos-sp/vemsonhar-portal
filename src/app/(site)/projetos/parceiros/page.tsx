import PageBanner from '@/components/layout/PageBanner'
import { Metadata } from 'next'
import { Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Parcerias Institucionais | ASESP',
  description: 'Conheça as organizações que caminham ao lado da ASESP em prol da comunidade surda.',
}

export default function ParceirosPage() {
  return (
    <main>
      {/* Page Header */}
      <PageBanner
        title="Parcerias Institucionais"
        description="Organizações de governo, educação e sociedade civil que apoiam a ASESP na construção de uma sociedade mais inclusiva."
        titleId="parceiros-titulo"
        parents={[{ label: 'Projetos', href: '/projetos' }]}
      />

      {/* Em breve */}
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6"
          style={{ background: '#0069B418' }}>
          <Clock size={28} className="text-[#0069B4]" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#14387F] mb-3">Conteúdo em breve</h2>
        <p className="text-gray-500 text-lg leading-relaxed max-w-md mx-auto">
          Estamos preparando as informações sobre as parcerias institucionais da ASESP. Em breve tudo estará disponível aqui.
        </p>
      </div>
    </main>
  )
}
