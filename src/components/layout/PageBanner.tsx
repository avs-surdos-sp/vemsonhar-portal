import type { ReactNode } from 'react'
import Link from 'next/link'
import { ChevronRight, House } from 'lucide-react'

type Breadcrumb = { label: string; href?: string }

export default function PageBanner({
  title, description, titleId = 'pagina-titulo', parents = [], children, className,
}: {
  title: string
  description?: string | null
  titleId?: string
  parents?: Breadcrumb[]
  children?: ReactNode
  className?: string
}) {
  return (
    <section className={className ? `avs-page-banner ${className}` : 'avs-page-banner'} aria-labelledby={titleId}>
      <div className="avs-editorial-container avs-page-banner-inner">
        <div className="avs-page-banner-copy">
          <nav aria-label="Caminho de navegação">
            <ol className="avs-breadcrumb">
              <li>
                <Link href="/" aria-label="Início"><House size={20} aria-hidden="true" /></Link>
              </li>
              {parents.map(({ label, href }) => (
                <li key={label}>
                  <ChevronRight size={15} aria-hidden="true" />
                  {href ? <Link href={href}>{label}</Link> : <span>{label}</span>}
                </li>
              ))}
              <li>
                <ChevronRight size={15} aria-hidden="true" />
                <span aria-current="page">{title}</span>
              </li>
            </ol>
          </nav>
          <h1 id={titleId}>{title}</h1>
          {description && <p className="avs-page-banner-description">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
