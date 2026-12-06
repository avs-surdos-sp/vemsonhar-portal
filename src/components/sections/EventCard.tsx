'use client'

import { memo, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Clock, MapPin, Calendar, ChevronDown } from 'lucide-react'
import {
  getGoogleCalendarUrl,
  getOutlookCalendarUrl,
  getIcsContent,
  type CalendarEvent,
} from '@/lib/calendar-links.mjs'

export type Evento = CalendarEvent

const calendarItemClassName =
  'flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-[var(--avs-color-agenda-background)] transition-none'

const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

function parseDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return {
    dia: String(d).padStart(2, '0'),
    mes: MESES[(m ?? 1) - 1] ?? '',
    ano: y ?? 0,
    mesNumero: String(m ?? 1).padStart(2, '0'),
  }
}

function formatDateRange(inicio: string, fim?: string | null) {
  const a = parseDate(inicio)
  if (!fim || fim === inicio) return `${a.dia} de ${a.mes} de ${a.ano}`
  const b = parseDate(fim)
  if (a.ano === b.ano && a.mes === b.mes) {
    return `${a.dia} a ${b.dia} de ${a.mes} de ${a.ano}`
  }
  if (a.ano === b.ano) {
    return `${a.dia} de ${a.mes} a ${b.dia} de ${b.mes} de ${b.ano}`
  }
  return `${a.dia}/${a.mesNumero}/${a.ano} a ${b.dia}/${b.mesNumero}/${b.ano}`
}

function downloadIcs(evento: Evento) {
  const content = getIcsContent(evento)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  const nome = evento.titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-')
  link.download = `${nome.replace(/^-|-$/g, '').toLowerCase() || 'atividade-avs'}.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// ─── Ícones das plataformas de calendário ─────────────────────────────────────

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="var(--avs-color-calendar-google-blue)" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="var(--avs-color-calendar-google-green)" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="var(--avs-color-calendar-google-yellow)" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="var(--avs-color-calendar-google-red)" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

function OutlookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="var(--avs-color-calendar-outlook-blue)" d="M21.6 4H10.4c-.22 0-.4.18-.4.4V6H2.4c-.22 0-.4.18-.4.4v11.2c0 .22.18.4.4.4h7.6v1.6c0 .22.18.4.4.4h11.2c.22 0 .4-.18.4-.4V4.4c0-.22-.18-.4-.4-.4z" />
      <path fill="var(--avs-color-calendar-outlook-mark)" d="M6 8.5c-1.66 0-3 1.57-3 3.5s1.34 3.5 3 3.5 3-1.57 3-3.5-1.34-3.5-3-3.5zm0 5.5c-.83 0-1.5-.9-1.5-2s.67-2 1.5-2 1.5.9 1.5 2-.67 2-1.5 2z" />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

// ─── Componente ───────────────────────────────────────────────────────────────

type Props = {
  evento: Evento
  isLast?: boolean
}

function EventCard({ evento, isLast = false }: Props) {
  const [expandido, setExpandido] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)
  const [truncavel, setTruncavel] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const descricaoId = useId()
  const calendarioId = useId()

  const d = parseDate(evento.data)
  const temDescricao = !!(evento.descricao && evento.descricao.length > 0)

  /* Mede se a descrição está realmente cortada (altura real > altura visível na versão de 2 linhas) */
  useEffect(() => {
    const el = descRef.current
    if (!el) return
    const medir = () => {
      // só mede no estado colapsado (2 linhas); quando expandido mantém o valor
      if (expandido) return
      setTruncavel(el.scrollHeight > el.clientHeight + 1)
    }
    const raf = requestAnimationFrame(medir)
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [evento.descricao, expandido])

  const fecharCalendario = useCallback(() => {
    setShowCalendar(false)
    buttonRef.current?.focus({ preventScroll: true })
  }, [])

  /* Posiciona o painel junto ao botão, inclusive quando a página rola. */
  useLayoutEffect(() => {
    const botao = buttonRef.current
    const menu = menuRef.current
    if (!showCalendar || !botao || !menu) return

    const margem = 8
    const alturaPainel = menu.offsetHeight
    const alturaOpcao = menu.firstElementChild?.getBoundingClientRect().height ?? 0
    let acima: boolean | undefined

    const posicionar = () => {
      const rect = botao.getBoundingClientRect()
      const altura = window.innerHeight
      if (rect.bottom <= 0 || rect.top >= altura) {
        menu.style.visibility = 'hidden'
        setShowCalendar(false)
        return false
      }

      const espacoAcima = rect.top - 2 * margem
      const espacoAbaixo = altura - rect.bottom - 2 * margem
      acima ??= espacoAbaixo < alturaPainel && espacoAcima > espacoAbaixo
      const espacoAtual = acima ? espacoAcima : espacoAbaixo
      const espacoOposto = acima ? espacoAbaixo : espacoAcima
      if (espacoAtual < alturaOpcao && espacoOposto > espacoAtual) acima = !acima

      const limiteHorizontal = document.documentElement.clientWidth - menu.offsetWidth - margem
      menu.style.left = `${Math.max(margem, Math.min(rect.left, limiteHorizontal))}px`
      menu.style.top = acima ? 'auto' : `${rect.bottom + margem}px`
      menu.style.bottom = acima ? `${altura - rect.top + margem}px` : 'auto'
      menu.style.maxHeight = `${acima ? espacoAcima : espacoAbaixo}px`
      menu.style.visibility = 'visible'
      return true
    }

    function aoRolar(event: Event) {
      if (event.target instanceof Node && menu?.contains(event.target)) return
      posicionar()
    }

    if (posicionar()) menu.querySelector('a')?.focus({ preventScroll: true })
    window.addEventListener('scroll', aoRolar, { capture: true, passive: true })
    return () => window.removeEventListener('scroll', aoRolar, true)
  }, [showCalendar])

  /* Fecha ao clicar fora, pressionar Escape ou redimensionar a janela. */
  useEffect(() => {
    if (!showCalendar) return
    function onPointerDown(e: MouseEvent) {
      const alvo = e.target as Node
      if (
        !buttonRef.current?.contains(alvo) &&
        !menuRef.current?.contains(alvo)
      ) {
        setShowCalendar(false)
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') fecharCalendario()
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', fecharCalendario)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', fecharCalendario)
    }
  }, [showCalendar, fecharCalendario])

  return (
    <div className={`flex gap-4 sm:gap-6 group ${isLast ? '' : 'pb-6'}`}>
      {/* ─── Rail vertical: cápsula de data + conector ─── */}
      <div className="flex flex-col items-center shrink-0">
        <time className="sr-only" dateTime={evento.data}>{d.dia} de {d.mes} de {d.ano}</time>
        {/* Cápsula de data */}
        <div
          className="relative z-10 w-20 sm:w-24 shrink-0 rounded-xl text-white flex flex-col items-center justify-center py-3.5 shadow-md"
          style={{ background: 'linear-gradient(135deg, var(--avs-color-agenda-date-start) 0%, var(--avs-color-agenda-date-end) 100%)' }}
          aria-hidden="true"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--avs-color-orange)] leading-none">
            {d.mes}
          </span>
          <span className="text-4xl sm:text-5xl font-extrabold leading-none mt-1.5">
            {d.dia}
          </span>
          <span className="text-xs text-white/70 mt-1.5 leading-none">{d.ano}</span>
        </div>

        {/* Conector: linha vertical + chevron indicando próximo evento */}
        {!isLast && (
          <div className="relative flex-1 w-full flex items-center justify-center min-h-[64px]">
            <div className="absolute top-0 bottom-0 w-px bg-gray-300" aria-hidden="true" />
            <ChevronDown
              size={36}
              strokeWidth={2.5}
              className="relative z-10 text-[var(--avs-color-blue)] bg-[var(--avs-color-agenda-background)] rounded-full p-1.5 shadow-sm"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {/* ─── Card do evento ─── */}
      <article className="flex-1 min-w-0 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:border-[var(--avs-color-orange)] transition-all duration-300 p-5 sm:p-6">
        {/* Título + chevron de expandir */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-extrabold text-[var(--avs-color-navy)] text-lg sm:text-xl leading-snug group-hover:text-[var(--avs-color-orange)] transition-colors flex-1">
            {evento.titulo}
          </h3>
          {truncavel && (
            <button
              type="button"
              onClick={() => setExpandido((v) => !v)}
              aria-expanded={expandido}
              aria-controls={descricaoId}
              aria-label={expandido ? 'Recolher detalhes' : 'Ver mais detalhes'}
              className="shrink-0 w-9 h-9 rounded-full bg-[var(--avs-color-agenda-control)] hover:bg-[var(--avs-color-blue)] hover:text-white text-[var(--avs-color-blue)] flex items-center justify-center transition-colors"
            >
              <ChevronDown
                size={20}
                aria-hidden="true"
                strokeWidth={2.5}
                className={`transition-transform duration-300 ${expandido ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </div>

        {/* Metadados (data range, hora, local) */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-700 mb-3">
          {evento.dataFim && evento.dataFim !== evento.data && (
            <div className="flex items-center gap-1.5">
              <Calendar size={15} className="text-[var(--avs-color-blue)] shrink-0" aria-hidden="true" />
              <span className="font-medium">{formatDateRange(evento.data, evento.dataFim)}</span>
            </div>
          )}
          {evento.horaInicio && (
            <div className="flex items-center gap-1.5">
              <Clock size={15} className="text-[var(--avs-color-blue)] shrink-0" aria-hidden="true" />
              <span>{evento.horaInicio}</span>
            </div>
          )}
          {evento.local && (
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin size={15} className="text-[var(--avs-color-blue)] shrink-0" aria-hidden="true" />
              <span className="break-words min-w-0">{evento.local}</span>
            </div>
          )}
        </div>

        {/* Descrição — colapsada (2 linhas) ou expandida */}
        {temDescricao && (
          <p
            id={descricaoId}
            ref={descRef}
            className={`text-sm sm:text-base text-gray-600 leading-relaxed mb-4 whitespace-pre-line ${
              expandido ? '' : 'line-clamp-2'
            }`}
          >
            {evento.descricao}
          </p>
        )}

        {/* Ações */}
        <div className="inline-block">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setShowCalendar(!showCalendar)}
            aria-expanded={showCalendar}
            aria-controls={showCalendar ? calendarioId : undefined}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--avs-color-orange)] hover:text-[var(--avs-color-navy)] transition-colors"
          >
            <Calendar size={14} aria-hidden="true" />
            Adicionar ao calendário
            <ChevronDown size={14} aria-hidden="true" className={showCalendar ? 'rotate-180' : undefined} />
          </button>
        </div>
      </article>

      {/* Menu de calendário — via portal, escapa do overflow do carrossel */}
      {showCalendar && createPortal(
        <div
          ref={menuRef}
          id={calendarioId}
          className="avs-agenda-calendar invisible fixed w-56 max-w-[calc(100%-1rem)] max-h-[calc(100dvh-1rem)] rounded-xl bg-white border border-gray-100 shadow-xl z-[100] overflow-auto"
        >
          <a
            href={getGoogleCalendarUrl(evento)}
            target="_blank"
            rel="noopener noreferrer"
            className={calendarItemClassName}
            onClick={fecharCalendario}
          >
            <GoogleIcon />
            Google Calendar
          </a>
          <a
            href={getOutlookCalendarUrl(evento)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${calendarItemClassName} border-t border-gray-100`}
            onClick={fecharCalendario}
          >
            <OutlookIcon />
            Outlook
          </a>
          <button
            type="button"
            onClick={() => {
              downloadIcs(evento)
              fecharCalendario()
            }}
            className={`${calendarItemClassName} w-full border-t border-gray-100`}
          >
            <AppleIcon />
            Apple Calendar
          </button>
        </div>,
        document.body
      )}
    </div>
  )
}

export default memo(EventCard)
