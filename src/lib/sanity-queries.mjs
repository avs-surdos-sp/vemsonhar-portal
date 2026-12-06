export const newsListQuery = `*[_type == "noticia"] | order(dataPublicacao desc) {
  _id,
  titulo,
  slug,
  categoria,
  dataPublicacao,
  resumo,
  imagemCapa
}`

export const newsSlugsQuery = `*[_type == "noticia"]{ slug }`

export const newsMetadataQuery = `*[_type == "noticia" && slug.current == $slug][0]{ titulo, resumo }`

export const newsBySlugQuery = `*[_type == "noticia" && slug.current == $slug][0]{
      _id, titulo, slug, categoria, dataPublicacao, resumo, imagemCapa, conteudo,
      galeria[]{ _key, asset, alt, legenda }
    }`

export const homeNewsQuery = `
  *[_type == "noticia"] | order(dataPublicacao desc) [0...3] {
    titulo,
    "slug": slug.current,
    categoria,
    dataPublicacao,
    resumo,
    imagemCapa
  }
`

export const articleListQuery = `*[_type == "artigo" && ativo == true] | order(destaque desc, dataPublicacao desc) {
  _id, titulo, slug, categoria, autor, dataPublicacao, resumo, imagemCapa, destaque
}`

export const articleSlugsQuery = `*[_type == "artigo" && ativo == true]{ slug }`

export const articleMetadataQuery = `*[_type == "artigo" && slug.current == $slug][0]{ titulo, resumo }`

export const articleBySlugQuery = `*[_type == "artigo" && slug.current == $slug][0]{
      _id, titulo, slug, categoria, autor, dataPublicacao, resumo, imagemCapa, conteudo
    }`

export const upcomingEventsQuery = `
  *[_type == "evento" && ativo == true && data >= $today] | order(data asc) [0...10] {
    _id, titulo, data, dataFim, horaInicio, local, descricao
  }
`
