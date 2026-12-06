import { Calendar, Clock } from 'lucide-react'
import { sanityClient } from '@/lib/sanity'
import { upcomingEventsQuery } from '@/lib/sanity-queries.mjs'
import EventsList from './EventsList'
import { type Evento } from './EventCard'

export default async function EventsSection() {
  const today = new Date().toISOString().split('T')[0]

  const eventos = await sanityClient
    .fetch<Evento[]>(upcomingEventsQuery, { today }, { next: { revalidate: 60 } })
    .catch(() => [] as Evento[])

  return (
    <section className="avs-agenda-timeline py-20 px-4 bg-[var(--avs-color-agenda-background)]" aria-labelledby="eventos-titulo">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Calendar size={16} className="text-[var(--avs-color-orange)]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--avs-color-orange)]">
              Agenda
            </span>
          </div>
          <h2
            id="eventos-titulo"
            className="text-2xl sm:text-3xl font-extrabold text-[var(--avs-color-navy)] tracking-tight"
          >
            Próximas atividades
          </h2>
        </div>

        {/* Timeline */}
        {eventos.length > 0 ? (
          <EventsList eventos={eventos} />
        ) : (
          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white px-6 py-8 shadow-sm">
            <Clock size={22} className="text-[var(--avs-color-orange)] shrink-0" aria-hidden="true" />
            <p className="text-gray-600 text-base">Em breve divulgaremos as próximas atividades da ASESP.</p>
          </div>
        )}

      </div>
    </section>
  )
}
