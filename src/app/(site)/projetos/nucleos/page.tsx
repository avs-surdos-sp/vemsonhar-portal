import PageBanner from '@/components/layout/PageBanner'
import { Metadata } from 'next'
import { Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Núcleos e Projetos | ASESP',
  description: 'Conheça os projetos e núcleos da ASESP — ações voltadas à comunidade surda.',
}

export default function NucleosPage() {
  return (
    <main>
      {/* Page Header */}
      <PageBanner
        title="Núcleos e Projetos"
        description="Ações concretas da ASESP voltadas à comunidade surda — em todas as fases da vida e em múltiplas dimensões sociais."
        titleId="nucleos-titulo"
        parents={[{ label: 'Projetos', href: '/projetos' }]}
      />

      {/* Em breve */}
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6"
          style={{ background: '#F7931E18' }}>
          <Clock size={28} className="text-[#F7931E]" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#14387F] mb-3">Conteúdo em breve</h2>
        <p className="text-gray-500 text-lg leading-relaxed max-w-md mx-auto">
          Estamos preparando as informações sobre os núcleos e projetos da ASESP. Em breve tudo estará disponível aqui.
        </p>
      </div>
    </main>
  )
}
