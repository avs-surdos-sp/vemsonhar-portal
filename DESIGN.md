# Identidade visual e experiência do AVS

## Conceito do portal

O AVS é um portal institucional e comunitário voltado à comunidade surda paulista. A [página Sobre](<src/app/(site)/sobre/page.tsx>) relaciona a história da associação à mobilização surda, à defesa de direitos e à valorização da Libras. Agenda, notícias, projetos, contato e doações oferecem caminhos para conhecer, participar e apoiar as ações da associação.

A linguagem visual combina azul-marinho nos títulos, laranja nos destaques, fonte Inter, títulos fortes e cartões arredondados. As mãos no [símbolo da marca](public/logo-avs.svg) e no [carrossel da home](src/components/sections/Hero.tsx) fazem parte da identidade do portal. O carrossel combina boas-vindas, história e doações. Preserve a relação entre a imagem, o texto e a ação de cada destaque.

## Referência atual

Os valores e comportamentos vigentes estão em [tokens.css](src/styles/tokens.css), [globals.css](src/app/globals.css), no [layout raiz](src/app/layout.tsx) e nos componentes que os usam. A interface combina Tailwind CSS 4, shadcn/ui e estilos locais. A paleta inclui azul-marinho `#14387F`, azul-marinho escuro `#061B45`, laranja `#F7931E`, laranja escuro `#C27215` e azul médio `#0069B4`. Os aliases `--brand-*` preservam o comportamento das referências existentes. A escala de cantos arredondados parte da variável `--radius`.

A [barra de acessibilidade](src/components/layout/AccessibilityBar.tsx) oferece alto contraste, link para pular ao conteúdo e três tamanhos de texto. O CSS aplica 112,5% e 125% para os dois tamanhos ampliados. O navegador persiste as preferências nas chaves `avs-hc` e `avs-fs`. O CSS também contém regras de movimento reduzido, e o Hero usa reprodução automática. A experiência com teclado e movimento reduzido deve ser conferida no navegador.

### Cabeçalhos de página e Agenda

Os [cabeçalhos públicos](specs/005-cabecalhos-de-pagina/spec.md) usam fundo azul-claro uniforme, títulos azul-marinho, breadcrumb e um traço laranja antes da descrição. Em artigos e notícias, a capa fica logo abaixo da área de título quando o conteúdo a fornece.

A [Agenda da home](specs/006-agenda-da-home/spec.md) usa a linha do tempo de produção, com fundo cinza-claro, data em cápsula azul à esquerda e cartão branco à direita. O controle no topo do cartão expande descrições longas. O seletor de calendário acompanha o botão enquanto ele está visível. As opções mudam apenas a cor de fundo no hover.

## Convenção para tokens

Use `--avs-<categoria>-<nome>` em minúsculas, com um hífen entre palavras. Descreva a cor para tokens de paleta e a função para tokens de uso. Por exemplo, `--avs-color-navy-dark` identifica uma cor e `--avs-color-action-primary` identifica a cor aplicada à ação principal. Um token de uso pode referenciar a paleta e receber um valor específico em alto contraste.

| Propriedades ou usos | Exemplos de nomes |
| --- | --- |
| Cor do texto, fundo, borda, foco e ações | `--avs-color-text`, `--avs-color-surface`, `--avs-color-border`, `--avs-color-focus-ring`, `--avs-color-action-primary`, `--avs-color-on-action-primary` |
| Gradiente de fundo recorrente | `--avs-gradient-page-header` |
| `font-family`, `font-size` e `font-weight` | `--avs-font-family-sans`, `--avs-font-size-caption`, `--avs-font-size-body`, `--avs-font-size-heading`, `--avs-font-weight-semibold`, `--avs-font-weight-bold` |
| `line-height` e `letter-spacing` | `--avs-line-height-body`, `--avs-line-height-heading`, `--avs-letter-spacing-label` |
| Padding, margem, `gap`, altura, largura e proporção | `--avs-space-page-gutter`, `--avs-space-section-block`, `--avs-size-header-height`, `--avs-size-content-max-width`, `--avs-aspect-ratio-editorial-media` |
| Espessura de borda, arredondamento, sombra, desfoque e opacidade | `--avs-border-width-default`, `--avs-radius-card`, `--avs-shadow-menu`, `--avs-blur-header`, `--avs-opacity-overlay` |
| Duração, curva de transição e `z-index` | `--avs-motion-duration-fast`, `--avs-motion-easing-standard`, `--avs-z-header`, `--avs-z-accessibility-bar`, `--avs-z-dialog` |

Reaproveite a escala do Tailwind para medidas e breakpoints de uso geral. Use classes ou estilos locais para flex, grid, posicionamento e valores calculados pela interação, como a largura da barra de progresso de leitura. Exponha pelo `@theme inline` os tokens que precisarem de utilitários. Crie cada token ao migrar um uso real, preservando seu valor computado em cada estado.

A primeira migração centraliza os tokens aplicados ao cabeçalho e a doações em `src/styles/tokens.css`. Alguns seletores de alto contraste ainda apontam para classes com cores hexadecimais. Migre o seletor e o componente juntos e confira ambos os modos. `npm run lint:tokens` verifica novas ocorrências em CSS e JSX/TSX em relação à base e permite hexadecimais nas definições de cor do arquivo de tokens.

## Libras e acesso ao conteúdo

- Planeje materiais em Libras nos fluxos que a associação priorizar. Deixe esses materiais fáceis de localizar e apresente as informações essenciais também em português claro.
- Em vídeo com Libras, mantenha mãos, rosto e expressões visíveis. Ofereça legendas quando houver fala. Os formatos complementares atendem necessidades diferentes. [W3C WAI, línguas de sinais em mídia](https://www.w3.org/WAI/media/av/sign-languages/)
- Ao propor mudanças de experiência, inclua a revisão dos fluxos por pessoas surdas da comunidade nos critérios de aceite adequados ao escopo.

## Preservação em refatorações

- Antes de mudar uma tela, registre sua referência no mesmo tamanho de viewport, estado da interface e modo de contraste que serão usados na comparação. Mantenha fixo o conteúdo usado na comparação quando a página depende do CMS.
- Compare cabeçalho, rodapé, ativos de marca, textos, ordem das seções, cores, tipografia, espaçamentos, dimensões e estados de interação nas telas afetadas. Inclua desktop e mobile.
- Confira teclado e foco, alto contraste, os três tamanhos de texto, movimento reduzido e persistência após recarregar. Onde o escopo afetar uma integração, inclua o caminho relevante, como menu, galeria, Pix ou Studio.
- Registre as diferenças observadas no PR. Qualquer mudança visual, editorial ou de comportamento proposta deve constar nos critérios de aceite e passar por aprovação explícita.
