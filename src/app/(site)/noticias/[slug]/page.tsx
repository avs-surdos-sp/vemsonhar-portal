import PageBanner from '@/components/layout/PageBanner'
import { sanityClient, urlFor } from '@/lib/sanity'
import { newsSlugsQuery, newsMetadataQuery, newsBySlugQuery } from '@/lib/sanity-queries.mjs'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Tag } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'
import Lightbox from '@/components/shared/Lightbox'

interface GaleriaItem {
  _key: string
  asset: { _ref: string }
  alt?: string
  legenda?: string
}

interface Noticia {
  _id: string
  titulo: string
  slug: { current: string }
  categoria: string
  dataPublicacao: string
  resumo: string
  imagemCapa?: { asset: { _ref: string }; alt?: string }
  conteudo?: unknown[]
  galeria?: GaleriaItem[]
}

const categoriaLabels: Record<string, string> = {
  noticia: 'Notícia',
  evento: 'Evento',
  comunicado: 'Comunicado',
  projeto: 'Projeto',
}

const categoriaColors: Record<string, string> = {
  noticia: '#14387F',
  evento: '#F7931E',
  comunicado: '#0069B4',
  projeto: '#1565C0',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs: { slug: { current: string } }[] = await sanityClient.fetch(
    newsSlugsQuery
  )
  return slugs.map((n) => ({ slug: n.slug.current }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const noticia: Noticia | null = await sanityClient.fetch(
    newsMetadataQuery,
    { slug }
  )
  if (!noticia) return {}
  return { title: `${noticia.titulo} — ASESP`, description: noticia.resumo }
}

export const revalidate = 60

export default async function NoticiaPage({ params }: Props) {
  const { slug } = await params
  const noticia: Noticia | null = await sanityClient.fetch(
    newsBySlugQuery,
    { slug }
  )

  if (!noticia) notFound()

  const cor = categoriaColors[noticia.categoria] ?? '#14387F'
  const label = categoriaLabels[noticia.categoria] ?? noticia.categoria

  return (
    <main>
      <PageBanner
        title={noticia.titulo}
        description={noticia.resumo}
        titleId="noticia-titulo"
        parents={[{ label: 'Notícias', href: '/noticias' }]}
      >
        <div className="avs-editorial-meta">
          <span><Tag size={14} aria-hidden="true" /> {label}</span>
          <span>
            <Calendar size={14} aria-hidden="true" />
            <time dateTime={noticia.dataPublicacao}>{formatDate(noticia.dataPublicacao)}</time>
          </span>
          <Link href="/noticias" className="underline underline-offset-2">Voltar às notícias</Link>
        </div>
      </PageBanner>

      {noticia.imagemCapa && (
        <figure className="avs-editorial-cover">
          <Image
            src={urlFor(noticia.imagemCapa).width(1200).height(500).url()}
            alt={noticia.imagemCapa.alt ?? noticia.titulo}
            width={1200}
            height={500}
            sizes="(max-width: 768px) 95vw, 768px"
            priority
          />
        </figure>
      )}

      <article className="max-w-3xl mx-auto px-4 py-14">
        {noticia.conteudo && noticia.conteudo.length > 0 ? (
          <div className="prose prose-lg prose-headings:text-[#14387F] prose-a:text-[#F7931E] max-w-none">
            <PortableText value={noticia.conteudo as Parameters<typeof PortableText>[0]['value']} />
          </div>
        ) : (
          <p className="text-gray-400 text-center py-10">Conteúdo completo ainda não publicado.</p>
        )}

        {/* Galeria de fotos com Lightbox */}
        {noticia.galeria && noticia.galeria.length > 0 && (
          <section aria-labelledby="galeria-titulo" className="mt-14 pt-8 border-t border-[#eef2f8]">
            <h2 id="galeria-titulo" className="text-2xl font-extrabold text-[#14387F] mb-6 tracking-tight">
              Galeria de Fotos
            </h2>
            <Lightbox fotos={noticia.galeria} />
          </section>
        )}

        <div className="mt-14 pt-8 border-t border-[#eef2f8]">
          <Link
            href="/noticias"
            className="inline-flex items-center gap-2 font-semibold transition-colors"
            style={{ color: cor }}
          >
            <ArrowLeft size={16} /> Ver todas as notícias
          </Link>
        </div>
      </article>
    </main>
  )
}
