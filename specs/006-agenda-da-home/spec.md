# Agenda na página inicial

## Decisão

A reformulação visual em grade foi adiada a pedido do usuário. A Agenda volta ao layout publicado de registro em `origin/main` (`d8eb258`), conforme a captura enviada. Os cabeçalhos da [spec 005](../005-cabecalhos-de-pagina/spec.md) seguem aprovados.

## Escopo e requisitos

- Restaurar a linha do tempo da home com fundo cinza-claro, cápsula de data azul à esquerda e cartão branco à direita. Manter o título, a descrição recolhida em duas linhas e o botão de expansão ao lado do título quando houver texto cortado.
- Reusar `EventsList` e `EventCard` da produção. Preservar a navegação vertical quando houver mais de três atividades, o estado vazio e as opções Google Calendar, Outlook e Apple Calendar.
- Integrar os componentes à consulta GROQ compartilhada. Conservar o filtro de atividades ativas desde a data de referência, a ordem cronológica, o limite de dez e a revalidação de 60 segundos, com data final e local opcionais. Preservar os testes de calendário e o suporte de alto contraste e ampliação de fonte.
- Manter as demais seções da home e as rotas públicas como estão.
- Ao passar o cursor sobre as opções do seletor de calendário, aplicar a cor de fundo de hover com as opções na mesma posição. Preservar teclado, foco e seleção.
- Calcular a posição antes de mostrar o painel e mantê-lo junto ao botão durante a rolagem. Fechar se o botão sair da área visível ou se a janela for redimensionada. Em telas baixas, limitar a altura para manter a lista acessível.
- Exibir os dias do evento conforme publicados no Sanity. Nos intervalos entre anos diferentes, usar `DD/MM/AAAA` nas duas datas.

## Plano e critérios de aceite

1. Recuperar a composição e os componentes de produção, conectá-los à consulta centralizada e remover os estilos exclusivos da versão em grade.
2. Conferir a data, o cartão, o seletor de calendário e a expansão no navegador em desktop, tablet e celular. Exercitar também carrossel, alto contraste, ampliação de fonte e lista vazia.
3. Rodar o lint, a verificação de tokens, os testes de Sanity e calendário e o build. Registrar a evidência local.

## Evidências

- A comparação no Chromium com `origin/main`, usando o mesmo evento fictício, encontrou as mesmas dimensões, posições, cores e tamanhos de fonte nos elementos principais da Agenda em 1440, 768 e 390 px.
- A verificação no navegador passou pela expansão e pelo recolhimento com teclado, pelo avanço e retorno do carrossel, pelo foco no seletor de calendário, pelos links externos e pelo download de `.ics`. Também cobriu lista vazia, um, três e dez eventos, alto contraste e fonte ampliada.
- Passaram o build, a verificação de tokens e os 13 testes de Sanity e calendário. A home, Notícias, Blog e Studio abriram no servidor local de produção. O ESLint manteve o aviso preexistente de imagem na seção de notícias.
- A verificação de hover no Chromium mediu o seletor, as três opções e os ícones. Somente a cor de fundo mudou, tanto no modo padrão quanto em alto contraste. O fechamento com Escape continuou funcionando.
- Uma revisão intermediária fixou o painel na janela durante a rolagem. A captura enviada pelo usuário mostrou que essa posição separava a lista do botão. A especificação vigente mantém o painel junto ao botão e preserva o hover sem deslocamento.
- A verificação no Chromium em 390, 768 e 1440 px mediu a distância entre painel e botão durante a rolagem. O painel permaneceu junto ao botão, fechou quando ele saiu da área visível e manteve os itens imóveis no hover. Em 390 × 250 px, a rolagem interna, o teclado e o download de `.ics` funcionaram.
- O intervalo publicado de 07/12/2026 a 25/01/2027 apareceu com dois dígitos em ambos os meses no Chromium, nos fusos de São Paulo e Los Angeles. A exportação confirmou o mesmo período de dias inteiros.
