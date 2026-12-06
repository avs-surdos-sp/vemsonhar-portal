import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getGoogleCalendarUrl, getIcsContent, getOutlookCalendarUrl } from '../src/lib/calendar-links.mjs'

const event = { _id: 'atividade-1', titulo: 'Reunião, ação; inclusão', data: '2026-12-24', local: 'São Paulo' }

function links(activity) {
  return {
    google: new URL(getGoogleCalendarUrl(activity)).searchParams,
    outlook: new URL(getOutlookCalendarUrl(activity)).searchParams,
    ics: getIcsContent(activity),
  }
}

test('exporta eventos de dia inteiro com término exclusivo', () => {
  const { google, outlook, ics } = links(event)
  assert.equal(google.get('dates'), '20261224/20261225')
  assert.equal(outlook.get('allday'), 'true')
  assert.equal(outlook.get('startdt'), '2026-12-24')
  assert.equal(outlook.get('enddt'), '2026-12-25')
  assert.match(ics, /DTSTART;VALUE=DATE:20261224\r\nDTEND;VALUE=DATE:20261225/)
})

test('inclui o último dia de um evento de vários dias', () => {
  const { google, outlook, ics } = links({ ...event, data: '2026-12-31', dataFim: '2027-01-02' })
  assert.equal(google.get('dates'), '20261231/20270103')
  assert.equal(outlook.get('enddt'), '2027-01-03')
  assert.match(ics, /DTEND;VALUE=DATE:20270103/)
})

test('preserva horários de São Paulo nos três formatos', () => {
  const { google, outlook, ics } = links({ ...event, horaInicio: '12:30 a 18:30' })
  assert.equal(google.get('dates'), '20261224T153000Z/20261224T213000Z')
  assert.equal(google.get('ctz'), 'America/Sao_Paulo')
  assert.equal(outlook.get('startdt'), '2026-12-24T15:30:00.000Z')
  assert.equal(outlook.get('enddt'), '2026-12-24T21:30:00.000Z')
  assert.match(ics, /DTSTART:20261224T153000Z\r\nDTEND:20261224T213000Z/)
})

test('trata intervalos pela meia-noite e eventos sem horário de término', () => {
  assert.equal(links({ ...event, horaInicio: '23:45' }).google.get('dates'), '20261225T024500Z/20261225T034500Z')
  assert.equal(links({ ...event, horaInicio: '23:45 a 01:00' }).google.get('dates'), '20261225T024500Z/20261225T040000Z')
})

test('gera ICS estável com português, pontuação e linhas dobradas', () => {
  const descricao = 'Informação em Libras, São Paulo;\r\n' + 'á'.repeat(80)
  const activity = { ...event, descricao }
  const { google, outlook, ics } = links(activity)
  assert.equal(google.get('details'), descricao)
  assert.equal(outlook.get('location'), event.local)
  assert.match(ics, /UID:atividade-1@avemsonhar\.org\.br/)
  assert.match(ics, /SUMMARY:Reunião\\, ação\\; inclusão/)
  assert.ok(ics.includes('\r\n '))
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'))
  assert.ok(ics.split('\r\n').every((line) => Buffer.byteLength(line) <= 75))
  assert.ok(ics.replace(/\r\n /g, '').includes('Informação em Libras\\, São Paulo\\;\\n' + 'á'.repeat(80)))
})
