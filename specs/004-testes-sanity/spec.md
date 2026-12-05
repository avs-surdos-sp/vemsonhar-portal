# Simulação local das consultas do Sanity

## Objetivo

Verificar com dados fictícios se as consultas GROQ do portal entregam os resultados esperados, sem consultar ou gravar no dataset de produção.

## Escopo

- Compartilhar entre a aplicação e os testes as consultas atuais de notícias, blog e agenda. Preservar filtros, projeções, limites e opções de revalidação.
- Executar as consultas com GROQ-JS e amostras em memória. Incluir o comando no workflow de validação de PRs.

## Critérios de aceite

- `npm run test:sanity` funciona sem rede, token ou configuração do Sanity.
- A suíte verifica ordenação, filtros de visibilidade das listagens, seleção por slug, campos opcionais, limites de itens e ausência de resultados.
- O build e a tipagem passam com as mesmas consultas usadas na aplicação. A simulação cobre a leitura editorial e não depende de autenticação, publicação ou disponibilidade do Studio.

## Evidências

- A instalação limpa e os oito cenários locais passaram. Em uma cópia temporária, trocar `>=` por `>` no filtro da agenda fez falhar o teste que inclui os eventos do próprio dia.
- A comparação com a versão anterior confirmou que o texto das dez consultas é idêntico. ESLint, checagem de tokens, tipagem e build passaram. O ESLint manteve os seis avisos preexistentes e o npm audit indicou zero vulnerabilidades.
- No Chromium, a home, notícias, blog e Studio abriram a partir do build local. A verificação do Studio foi feita sem sessão editorial autenticada.
