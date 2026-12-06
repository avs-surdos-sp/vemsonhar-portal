# VemSonhar — Portal da ASESP

Portal institucional da Associação de Surdos do Estado de São Paulo – Vem Sonhar (AVS), voltado à comunidade surda paulista. Reúne a história da associação, diretoria, núcleos e projetos, notícias, artigos, agenda, transparência, contato e doações via Pix.

## Desenvolvimento local

Use **Node.js 22.12 ou superior** e npm. O GitHub Actions usa Node.js 24. Instale as dependências e inicie o portal na raiz do repositório.

```bash
npm ci
npm run dev
```

- [Portal local](http://localhost:3000)
- [Sanity Studio local](http://localhost:3000/studio)

No VS Code, selecione **TypeScript: Select TypeScript Version → Use Workspace Version** para usar a mesma versão de TypeScript instalada no projeto.

## Estrutura de pastas

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml                 # Validação de pull requests
├── public/                        # Marca, fotos, ícones e outros arquivos públicos
├── scripts/
│   └── check-design-tokens.mjs     # Checagem de tokens em CSS e JSX/TSX
├── specs/                         # Especificações organizadas por mudança
├── src/
│   ├── app/
│   │   ├── (site)/                # Layout e rotas públicas
│   │   │   ├── page.tsx           # Página inicial
│   │   │   ├── blog/
│   │   │   ├── contato/
│   │   │   ├── diretoria/
│   │   │   ├── doacoes/
│   │   │   ├── noticias/
│   │   │   ├── projetos/
│   │   │   ├── sobre/
│   │   │   └── transparencia/
│   │   ├── studio/                # Sanity Studio com layout próprio
│   │   ├── globals.css            # Estilos globais e acessibilidade
│   │   └── layout.tsx             # Layout raiz e metadados
│   ├── components/
│   │   ├── layout/                # Cabeçalho, rodapé e barra de acessibilidade
│   │   ├── sections/              # Seções da página inicial
│   │   ├── shared/                # Componentes reutilizados pelo portal
│   │   └── ui/                    # Primitivas de interface do shadcn/ui
│   ├── lib/                       # Cliente Sanity, consultas GROQ e utilitários
│   ├── sanity/
│   │   ├── config.ts              # Configuração do Studio
│   │   └── schemas/               # Modelos de conteúdo
│   ├── styles/
│   │   └── tokens.css             # Tokens de design do AVS
│   └── types/                     # Declarações globais do TypeScript
└── tests/
    └── sanity-queries.test.mjs    # Simulação das consultas com dados fictícios
```

O grupo `(site)` reúne as páginas que usam o layout público. Seus caminhos continuam sendo `/`, `/noticias`, `/doacoes` e as demais [rotas do portal](ARCHITECTURE.md#rotas). O Studio abre em `/studio`.

## Tecnologias e conteúdo

O frontend usa Next.js App Router, React e TypeScript. A interface usa Tailwind CSS 4, shadcn/ui, Lucide e Embla. O Sanity fornece notícias, artigos e eventos. O portal lê os dados com GROQ e renderiza o conteúdo rico com Portable Text.

O [cliente Sanity](src/lib/sanity.ts) e o [Studio](src/sanity/config.ts) usam o dataset `production`, inclusive quando o portal roda em localhost. Operações editoriais com uma conta autorizada afetam esse dataset. Para experimentar filtros e projeções, use a simulação local.

## Comandos e verificações

| Comando | O que faz |
| --- | --- |
| `npm ci` | Instala as dependências do lockfile. |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Verifica o código com ESLint. |
| `npm run lint:tokens` | Verifica novos nomes de tokens e cores hexadecimais fora das definições de cor. Em um PR, o CI usa a base do PR para a comparação. |
| `npm run test:sanity` | Executa as consultas de notícias, blog e agenda com dados fictícios. |
| `npm run test:calendar` | Verifica os links de Google Calendar e Outlook e o conteúdo do arquivo `.ics` da Agenda. |
| `npm run build` | Gera a versão de produção. Precisa de acesso ao Sanity e ao Google Fonts. |
| `npm start` | Inicia o servidor com o build de produção já gerado. |
| `npm audit` | Consulta os avisos de segurança do npm para a árvore de dependências. |

A [simulação do Sanity](specs/004-testes-sanity/spec.md) usa as [mesmas consultas GROQ do portal](src/lib/sanity-queries.mjs). Ela verifica ordenação, filtros, limites, busca por slug, campos opcionais e resultados vazios sem rede, token ou conexão ao dataset. Login e publicação no Studio são verificações separadas.

O [workflow de CI](.github/workflows/ci.yml) roda ESLint, checagem de tokens, simulação do Sanity, testes de calendário e build em pull requests para `dev` e `main`.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Instruções de trabalho e fluxo de desenvolvimento orientado por especificações (SDD). |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack, rotas, componentes, CMS e entrega. |
| [constitution.md](constitution.md) | Princípios de preservação, acessibilidade e evolução do portal. |
| [DESIGN.md](DESIGN.md) | Identidade visual, acessibilidade, tokens e critérios de preservação. |

Para mudanças relevantes, as especificações ficam em `specs/<mudanca>/spec.md`. O [AGENTS.md](AGENTS.md) descreve quando abrir uma spec e como registrar seus critérios de aceite.

## Acessibilidade

O portal oferece barra de acessibilidade com alto contraste, ajuste de tamanho de texto, preferências persistidas e link para pular ao conteúdo. O [DESIGN.md](DESIGN.md) registra os recursos implementados e os critérios para verificar mudanças de interface e conteúdo, incluindo materiais em Libras.

## Repositório e publicação

- [Repositório no GitHub](https://github.com/avs-surdos-sp/vemsonhar-portal)
- `main` para produção e `dev` para desenvolvimento
- [Site AVS](https://avemsonhar.org.br), com deploy na Vercel
- [Licença MIT](LICENSE)
