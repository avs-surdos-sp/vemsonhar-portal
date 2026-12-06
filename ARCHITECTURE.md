# Arquitetura do AVS

## Linha de base

O AVS é um portal institucional baseado em rotas e componentes, com Next.js 16.5.0 App Router, React 19.2.3 e TypeScript em modo estrito. A documentação começou na `main` local em `ff3d94a` e acompanha as alterações registradas nas specs.

| Área | Responsabilidade |
| --- | --- |
| [`src/app`](src/app) | Rotas em português, layouts, metadados e estilos globais. Páginas usam componentes de servidor por padrão. |
| [`src/app/(site)`](<src/app/(site)>) | Grupo das rotas públicas. O nome do grupo fica fora das URLs. |
| [`src/components/layout`](src/components/layout) | Barra de acessibilidade, cabeçalho global, rodapé, `SiteChrome` e `PageBanner` para os títulos das páginas. |
| [`src/components/sections`](src/components/sections) | Seções da home, incluindo destaques, agenda, notícias, doação e parceiros. |
| [`src/components/shared`](src/components/shared) e [`src/components/ui`](src/components/ui) | Componentes reutilizáveis do portal e primitivas de interface shadcn/ui. |
| [`src/sanity`](src/sanity) e [`src/lib/sanity.ts`](src/lib/sanity.ts) | Configuração do Studio, schemas, cliente de leitura e URLs de imagens. |
| [`public`](public) | Marca, fotos e demais ativos públicos. |

O layout raiz aplica o idioma `pt-BR`, carrega a Inter com `next/font`, importa o CSS global e inclui Vercel Speed Insights. O layout de `(site)` usa o `SiteChrome` para renderizar a barra de acessibilidade, o cabeçalho e o rodapé. A página 404 raiz também usa essa estrutura. Interações como menu, carrossel, galeria e cópia da chave Pix usam componentes de cliente. O Studio tem layout próprio e monta sua interface no cliente.

## Rotas

| Grupo | Rotas atuais |
| --- | --- |
| Institucional | `/`, `/sobre`, `/diretoria` |
| Projetos | `/projetos`, `/projetos/nucleos`, `/projetos/parceiros` |
| Editorial | `/noticias`, `/noticias/[slug]`, `/blog`, `/blog/[slug]` |
| Transparência | `/transparencia/relatorios`, `/transparencia/editais`, `/transparencia/projetos` |
| Participação e canais | `/doacoes`, `/contato` |
| CMS | `/studio/[[...tool]]` |

## Conteúdo, cache e entrega

- A home consulta notícias e eventos no Sanity. As páginas de notícias e blog consultam listagens e detalhes via GROQ e renderizam conteúdo rico com Portable Text. As [consultas compartilhadas](src/lib/sanity-queries.mjs) são usadas também pela simulação local. Esses fluxos configuram revalidação de 60 segundos. Os detalhes por slug geram parâmetros estáticos a partir do CMS e retornam a página 404 quando o documento solicitado não é encontrado.
- A Agenda fica na home e recebe até dez atividades ativas, ordenadas pela data de início. O componente de servidor consulta o Sanity e envia os dados à [linha do tempo](src/components/sections/EventsList.tsx), que usa Embla quando há mais de três atividades. O [cartão de atividade](src/components/sections/EventCard.tsx) controla a descrição e o menu. O [gerador de calendário](src/lib/calendar-links.mjs) monta os links e gera o arquivo `.ics`, considerando o horário de São Paulo e a data final opcional.
- O cliente usa o CDN do Sanity e fixa a configuração de projeto, dataset e versão da API. O site e o Studio apontam para o dataset `production`. Use o Studio somente para as operações editoriais autorizadas.
- As páginas públicas de transparência exibem avisos de publicação futura. Os schemas de relatório, edital, projeto aprovado e demonstrativo seguem registrados no Studio. A rota pública de demonstrativo foi removida no commit `cc9520e`.
- O site usa Pix com cópia de chave e canais externos de contato. [next.config.ts](next.config.ts) configura redirecionamentos legados, imagens remotas do Sanity e cabeçalhos nas rotas públicas, com tratamento separado para o Studio. O destino de entrega documentado é Vercel.

## Pendências observadas

- As rotas `/privacidade` e `/termos-de-uso` aparecem no rodapé sem página correspondente neste checkout. Entre os destinos de redirecionamentos legados, também faltam páginas para `/como-se-associar`, `/transparencia` e `/parceiros`.

## Validação dos pull requests

O [workflow de CI](.github/workflows/ci.yml) define um job Linux em PRs para `dev` e `main`, com instalação pelo lockfile, ESLint, checagem de tokens contra a base do PR, simulação local das consultas do Sanity, testes das exportações de calendário e build. Use o resultado das primeiras execuções no GitHub para estabelecer a linha de base antes de tornar o job obrigatório no merge.
