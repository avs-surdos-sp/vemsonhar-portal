import PageBanner from '@/components/layout/PageBanner'
import { sanityClient } from '@/lib/sanity'
import { newsListQuery } from '@/lib/sanity-queries.mjs'
import NewsClient, { type Noticia } from './NewsClient'

export const revalidate = 60

export default async function NoticiasPage() {
  const noticias: Noticia[] = await sanityClient.fetch(newsListQuery)

  return (
    <main>
      {/* Page Header */}
      <PageBanner
        title="Notícias"
        description="Acompanhe as novidades da ASESP e da comunidade surda."
        titleId="noticias-titulo"
      />

      <NewsClient noticias={noticias} />
    </main>
  )
}
