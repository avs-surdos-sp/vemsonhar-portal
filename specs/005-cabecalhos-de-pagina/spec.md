# Cabeçalhos das páginas públicas

## Objetivo

Os cabeçalhos de título e descrição usam uma composição clara e institucional. A revisão aprovada pelo usuário simplifica a versão ilustrada e preserva a geometria e a hierarquia do conteúdo.

## Escopo

| Área | Rotas |
| --- | --- |
| Institucional | `/sobre`, `/diretoria`, `/contato` |
| Projetos | `/projetos`, `/projetos/nucleos`, `/projetos/parceiros` |
| Notícias e blog | `/noticias`, `/blog`, `/noticias/[slug]`, `/blog/[slug]` |
| Transparência | `/transparencia/relatorios`, `/transparencia/editais`, `/transparencia/projetos` |

As páginas de detalhe entram porque seus cabeçalhos usam uma variação do gradiente escuro. O cabeçalho laranja de `/doacoes`, o carrossel da home, o Studio, o logotipo, a barra de acessibilidade, o menu, o rodapé e as seções abaixo dos cabeçalhos são referências a preservar.

## Requisitos

- Um componente reutilizável recebe o título, a descrição e os níveis de navegação. Permite exibir metadados editoriais quando a página os fornece.
- A composição usa fundo azul-claro uniforme. O breadcrumb, o título azul-marinho à esquerda, o traço laranja, a descrição, os alinhamentos e os espaçamentos mantêm a configuração da versão anterior. Retirar as ilustrações laterais e as ondas de fundo. Preservar a capa editorial abaixo da seção.
- As cores, a tipografia, os espaçamentos e os estados de foco reutilizam tokens do AVS e escalas existentes.
- O breadcrumb usa um único `nav` com rótulo acessível, link para a página inicial e `aria-current="page"` no item atual. Níveis intermediários apontam apenas para rotas que existem. O grupo Transparência pode aparecer como texto quando não houver página própria na raiz desse caminho. Os detalhes editoriais mantêm um caminho para suas listagens.
- Páginas editoriais preservam categoria, data, autoria, resumo e capa quando existirem. A capa pode aparecer abaixo do bloco de título, antes do conteúdo, com seu texto alternativo. O corpo editorial, a galeria, os metadados SEO e a navegação de retorno continuam disponíveis.

## Critérios de aceite

| ID | Critério | Evidência |
| --- | --- | --- |
| CAB-01 | As 13 rotas usam a mesma estrutura de cabeçalho e cada uma tem um único `h1` com seu título. | Conferir o inventário de rotas e abrir cada rota ou fixture editorial equivalente no navegador. |
| CAB-02 | As rotas têm fundo uniforme e mantêm o alinhamento, as dimensões e a hierarquia da versão anterior. | Comparar os limites da seção e do conteúdo no navegador em desktop, tablet e mobile. Conferir a ausência de desenhos, ondas e gradiente. |
| CAB-03 | Breadcrumb funciona por teclado, o foco permanece visível e os três tamanhos de fonte e o alto contraste preservam a leitura. | Testar navegação, `aria-current`, contraste e ampliação nas telas afetadas. |
| CAB-04 | Conteúdo editorial e seções fora do escopo mantêm aparência e comportamento. | Conferir detalhe com e sem capa e resumo, galeria quando disponível e retorno à listagem. Comparar cabeçalho global, demais seções e a rota de doações. |

## Plano

1. Registrar a geometria da versão ilustrada como referência.
2. Simplificar o componente compartilhado e remover seus SVGs e estilos decorativos.
3. Comparar as rotas com a referência e atualizar [DESIGN.md](../../DESIGN.md).

## Evidências da versão ilustrada

| ID | Verificação local |
| --- | --- |
| CAB-01 | Chromium em 1440, 768 e 390 px. Onze rotas fixas e dois modelos de detalhe, cada um exercitado com e sem capa e resumo. Cada página apresentou um único `h1` e um breadcrumb com a página atual sinalizada. |
| CAB-02 | Capturas de Sobre e Diretoria nos três tamanhos conferidas com o protótipo. As rotas testadas comportaram títulos longos sem cortes ou rolagem horizontal. |
| CAB-03 | Navegação do breadcrumb por teclado, foco visível, três tamanhos de texto e alto contraste exercitados no Chromium. SVGs decorativos ocultos da árvore de acessibilidade. |
| CAB-04 | Conteúdo rico, capa com alternativa textual, galeria e destino de retorno conferidos com dados fictícios. A comparação com a versão anterior conferiu textos, links e estilo dos elementos principais das seções preservadas. Doações e Studio abriram normalmente. |

O recorte do botão de doação no menu global em 768 px já aparece na versão anterior. O menu global faz parte das áreas preservadas deste trabalho.

## Evidências da simplificação

- Comparação no Chromium em 390, 768 e 1440 px nas onze rotas fixas e nos dois modelos editoriais com e sem capa. Verificações adicionais em 640, 1024, 1200 e 1536 px incluíram Sobre e Diretoria.
- As medições mantiveram altura da seção, posição e dimensões do breadcrumb, título, descrição e metadados, além da linha laranja. O fundo ficou uniforme, com a cor do modo de alto contraste respeitada. A ampliação de texto e a navegação por teclado pelo breadcrumb também passaram.
- A revisão de cor validou o fundo azul-claro uniforme em páginas institucionais e editoriais no Chromium. O modo de alto contraste continua usando o fundo preto do portal.
