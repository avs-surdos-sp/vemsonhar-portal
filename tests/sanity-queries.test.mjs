import assert from 'node:assert/strict'
import { test } from 'node:test'
import { evaluate, parse } from 'groq-js'
import {
  articleBySlugQuery,
  articleListQuery,
  articleMetadataQuery,
  articleSlugsQuery,
  homeNewsQuery,
  newsBySlugQuery,
  newsListQuery,
  newsMetadataQuery,
  newsSlugsQuery,
  upcomingEventsQuery,
} from '../src/lib/sanity-queries.mjs'

const conteudo = [{
  _key: 'paragrafo',
  _type: 'block',
  style: 'normal',
  markDefs: [],
  children: [{ _key: 'texto', _type: 'span', text: 'Conteúdo editorial fictício.', marks: [] }],
}]

const foto = {
  _key: 'registro',
  _type: 'image',
  asset: { _type: 'reference', _ref: 'image-exemplo-800x600-jpg' },
  alt: 'Descrição da foto fictícia',
  legenda: 'Registro do encontro',
}

const noticiaCompleta = {
  _id: 'noticia-encontro', _type: 'noticia',
  titulo: 'Notícia sobre o encontro', slug: { current: 'encontro' },
  dataPublicacao: '2026-02-04', resumo: 'Resumo da notícia',
  conteudo, galeria: [foto],
}
const artigoCompleto = {
  _id: 'artigo-encontro', _type: 'artigo',
  titulo: 'Artigo sobre o encontro', slug: { current: 'encontro' },
  dataPublicacao: '2026-02-01', resumo: 'Resumo do artigo',
  ativo: true, destaque: true, conteudo,
}
const noticias = [
  { _id: 'noticia-01', slug: { current: 'primeira' }, dataPublicacao: '2026-02-01', _type: 'noticia' },
  noticiaCompleta,
  { _id: 'noticia-02', slug: { current: 'segunda' }, dataPublicacao: '2026-02-02', _type: 'noticia' },
  { _id: 'noticia-03', slug: { current: 'terceira' }, dataPublicacao: '2026-02-03', _type: 'noticia' },
]
const artigos = [
  { _id: 'artigo-inativo', slug: { current: 'inativo' }, dataPublicacao: '2026-02-05', _type: 'artigo', ativo: false, destaque: true },
  { _id: 'artigo-recente', slug: { current: 'recente' }, dataPublicacao: '2026-02-04', _type: 'artigo', ativo: true, destaque: false },
  artigoCompleto,
  { _id: 'artigo-destaque', slug: { current: 'destaque' }, dataPublicacao: '2026-02-03', _type: 'artigo', ativo: true, destaque: true },
  { _id: 'artigo-legado', slug: { current: 'legado' }, dataPublicacao: '2026-02-02', _type: 'artigo' },
]
const eventos = [
  { _id: 'evento-28', data: '2026-02-28', _type: 'evento', ativo: true },
  { _id: 'evento-10', data: '2026-02-10', _type: 'evento', ativo: true, local: 'Sede fictícia' },
  { _id: 'evento-11-inativo', data: '2026-02-11', _type: 'evento', ativo: false },
  { _id: 'evento-09', data: '2026-02-09', _type: 'evento', ativo: true },
  { _id: 'evento-13', data: '2026-02-13', dataFim: '2026-02-15', _type: 'evento', ativo: true, horaInicio: '14:00' },
  { _id: 'evento-12', data: '2026-02-12', _type: 'evento', ativo: true },
  { _id: 'evento-14', data: '2026-02-14', _type: 'evento', ativo: true },
  ...Array.from({ length: 8 }, (_, index) => {
    const day = 15 + index
    return { _id: `evento-${day}`, data: `2026-02-${day}`, _type: 'evento', ativo: true }
  }),
]
const amostras = [...noticias, ...artigos, ...eventos]

async function consultar(query, params = {}, dataset = amostras) {
  const result = await evaluate(parse(query), { dataset, params })
  return result.get()
}

test('notícias aparecem da mais recente para a mais antiga', async () => {
  const listagem = await consultar(newsListQuery)
  const slugs = await consultar(newsSlugsQuery)
  assert.deepEqual(listagem.map(({ _id }) => _id), [
    'noticia-encontro', 'noticia-03', 'noticia-02', 'noticia-01',
  ])
  assert.deepEqual(slugs.map(({ slug }) => slug.current).sort(), [
    'encontro', 'primeira', 'segunda', 'terceira',
  ])
})

test('a home limita as notícias a três e recebe o slug como texto', async () => {
  const destaques = await consultar(homeNewsQuery)
  assert.deepEqual(destaques.map(({ slug }) => slug), ['encontro', 'terceira', 'segunda'])
  assert.equal(destaques[0].imagemCapa, null)
})

test('detalhe e metadados de notícia selecionam pelo tipo e pelo slug', async () => {
  const params = { slug: 'encontro' }
  const noticia = await consultar(newsBySlugQuery, params)
  assert.equal(noticia._id, noticiaCompleta._id)
  assert.deepEqual(noticia.conteudo, conteudo)
  assert.deepEqual(noticia.galeria, [{
    _key: foto._key, asset: foto.asset, alt: foto.alt, legenda: foto.legenda,
  }])
  assert.deepEqual(await consultar(newsMetadataQuery, params), {
    titulo: noticiaCompleta.titulo, resumo: noticiaCompleta.resumo,
  })
})

test('o blog lista apenas artigos ativos e prioriza destaques', async () => {
  const listagem = await consultar(articleListQuery)
  const slugs = await consultar(articleSlugsQuery)
  assert.deepEqual(listagem.map(({ _id }) => _id), [
    'artigo-destaque', 'artigo-encontro', 'artigo-recente',
  ])
  assert.deepEqual(slugs.map(({ slug }) => slug.current).sort(), ['destaque', 'encontro', 'recente'])
})

test('o detalhe do artigo preserva Portable Text e aceita dados opcionais ausentes', async () => {
  const params = { slug: 'encontro' }
  const artigo = await consultar(articleBySlugQuery, params)
  assert.equal(artigo._id, artigoCompleto._id)
  assert.deepEqual(artigo.conteudo, conteudo)
  assert.equal(artigo.autor, null)
  assert.equal(artigo.imagemCapa, null)
  assert.deepEqual(await consultar(articleMetadataQuery, params), {
    titulo: artigoCompleto.titulo, resumo: artigoCompleto.resumo,
  })
})

test('a agenda exibe até dez eventos ativos a partir da data informada', async () => {
  const agenda = await consultar(upcomingEventsQuery, { today: '2026-02-10' })
  assert.deepEqual(agenda.map(({ _id }) => _id), [
    'evento-10', 'evento-12', 'evento-13', 'evento-14', 'evento-15',
    'evento-16', 'evento-17', 'evento-18', 'evento-19', 'evento-20',
  ])
  assert.equal(agenda[0].local, 'Sede fictícia')
  assert.equal(agenda[0].horaInicio, null)
  assert.equal(agenda[0].dataFim, null)
  assert.equal(agenda[2].dataFim, '2026-02-15')
  assert.equal(agenda[2].horaInicio, '14:00')
})

test('slugs inexistentes retornam null para os detalhes e metadados', async () => {
  for (const query of [newsBySlugQuery, newsMetadataQuery, articleBySlugQuery, articleMetadataQuery]) {
    assert.equal(await consultar(query, { slug: 'inexistente' }), null)
  }
})

test('um dataset vazio retorna listas vazias', async () => {
  for (const query of [newsListQuery, newsSlugsQuery, homeNewsQuery, articleListQuery, articleSlugsQuery]) {
    assert.deepEqual(await consultar(query, {}, []), [])
  }
  assert.deepEqual(await consultar(upcomingEventsQuery, { today: '2026-02-10' }, []), [])
})
