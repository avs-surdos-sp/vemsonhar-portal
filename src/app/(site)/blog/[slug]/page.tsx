import PageBanner from '@/components/layout/PageBanner'
import { sanityClient, urlFor } from '@/lib/sanity'
import { articleSlugsQuery, articleMetadataQuery, articleBySlugQuery } from '@/lib/sanity-queries.mjs'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react'
import type { Metadata } from 'next'

interface Artigo {
  _id: string
  titulo: string
  slug: { current: string }
  categoria: string
  autor?: string
  dataPublicacao: string
  resumo: string
  imagemCapa?: { asset: { _ref: string }; alt?: string }
  conteudo?: unknown[]
}

const categoriaColors: Record<string, string> = {
  artigo:     '#14387F',
  reflexao:   '#0069B4',
  entrevista: '#F7931E',
  tutorial:   '#1565C0',
}

const categoriaLabels: Record<string, string> = {
  artigo:     'Artigo',
  reflexao:   'Reflexão',
  entrevista: 'Entrevista',
  tutorial:   'Tutorial / Formação',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs: { slug: { current: string } }[] = await sanityClient.fetch(
    articleSlugsQuery
  )
  return slugs.map((a) => ({ slug: a.slug.current }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artigo: Artigo | null = await sanityClient.fetch(
    articleMetadataQuery, { slug }
  )
  if (!artigo) return {}
  return { title: `${artigo.titulo} — ASESP`, description: artigo.resumo }
}

export const revalidate = 60

// Componentes PortableText customizados
const ptComponents = {
  types: {
    image: ({ value }: { value: { asset: { _ref: string }; alt?: string; legenda?: string } }) => (
      <figure className="my-8">
        <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <Image
            src={urlFor(value).width(900).url()}
            alt={value.alt ?? ''}
            fill
            className="object-cover"
          />
        </div>
        {value.legenda && (
          <figcaption className="text-center text-sm text-gray-400 mt-2 italic">
            {value.legenda}
          </figcaption>
        )}
      </figure>
    ),
  },
  marks: {
    link: ({ value, children }: { value?: { href: string; blank?: boolean }; children: React.ReactNode }) => (
      <a
        href={value?.href}
        target={value?.blank ? '_blank' : undefined}
        rel={value?.blank ? 'noopener noreferrer' : undefined}
        className="text-[#F7931E] underline underline-offset-2 hover:text-[#C27215] transition-colors"
      >
        {children}
      </a>
    ),
  },
  block: {
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-[#F7931E] pl-5 italic text-gray-500 my-6">
        {children}
      </blockquote>
    ),
  },
}

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params
  const artigo: Artigo | null = await sanityClient.fetch(
    articleBySlugQuery,
    { slug }
  )

  if (!artigo) notFound()

  const cor   = categoriaColors[artigo.categoria] ?? '#14387F'
  const label = categoriaLabels[artigo.categoria] ?? artigo.categoria

  return (
    <main>
      {/* Hero */}
      <PageBanner
        title={artigo.titulo}
        description={artigo.resumo}
        titleId="artigo-titulo"
        parents={[{ label: 'Blog / Artigos', href: '/blog' }]}
      >
        <div className="avs-editorial-meta">
          <span><Tag size={14} aria-hidden="true" /> {label}</span>
          {artigo.autor && (
            <span><User size={14} aria-hidden="true" /> {artigo.autor}</span>
          )}
          <span>
            <Calendar size={14} aria-hidden="true" />
            <time dateTime={artigo.dataPublicacao}>{formatDate(artigo.dataPublicacao)}</time>
          </span>
          <Link href="/blog" className="underline underline-offset-2">Voltar ao Blog</Link>
        </div>
      </PageBanner>

      {artigo.imagemCapa && (
        <figure className="avs-editorial-cover">
          <Image
            src={urlFor(artigo.imagemCapa).width(1200).height(500).url()}
            alt={artigo.imagemCapa.alt ?? artigo.titulo}
            width={1200}
            height={500}
            sizes="(max-width: 768px) 95vw, 768px"
            priority
          />
        </figure>
      )}

      {/* Conteúdo */}
      <article className="max-w-3xl mx-auto px-4 py-14">
        {artigo.conteudo && artigo.conteudo.length > 0 ? (
          <div className="prose prose-lg prose-headings:text-[#14387F] prose-a:text-[#F7931E] prose-blockquote:border-[#F7931E] max-w-none">
            <PortableText
              value={artigo.conteudo as Parameters<typeof PortableText>[0]['value']}
              components={ptComponents}
            />
          </div>
        ) : (
          <p className="text-gray-400 text-center py-10">Conteúdo completo ainda não publicado.</p>
        )}

        <div className="mt-14 pt-8 border-t border-[#eef2f8]">
          <Link href="/blog"
            className="inline-flex items-center gap-2 font-semibold transition-colors"
            style={{ color: cor }}>
            <ArrowLeft size={16} /> Ver todos os artigos
          </Link>
        </div>
      </article>
    </main>
  )
}
