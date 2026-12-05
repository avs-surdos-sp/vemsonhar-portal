# Avisos de instalação do AVS

## Objetivo

Corrigir as dependências que provocam alertas de segurança, avisos de descontinuação e avisos de scripts na instalação com npm. Preservar o layout público, o Studio e o fluxo de desenvolvimento.

## Escopo

- Atualizar o CLI shadcn e conferir a folha de estilos que o portal importa.
- Restringir substituições no lockfile aos pais das dependências transitivas vulneráveis.
- Registrar a decisão sobre o script de pós-instalação de `unrs-resolver`, mantendo a política efetiva usada na instalação já validada.

## Critérios de aceite

- `npm ci` conclui sem avisos de dependências e a auditoria integral indica zero vulnerabilidades conhecidas.
- ESLint, checagem de tokens e build concluem. O CLI atualizado e o Sanity carregam sem erro nos fluxos verificados.
- A página de doações preserva aparência e interação nos modos padrão e de alto contraste em desktop e mobile. Notícias, home e Studio abrem localmente.

## Correções aplicadas

- O shadcn passou de 3.8.5 para 4.24.1. A folha de estilos distribuída pela versão nova preservou todas as regras da anterior. A atualização retirou `msw` e `node-domexception` da instalação.
- Os overrides limitam as versões corrigidas aos consumidores afetados. Tailwind Typography usa `postcss-selector-parser` 6.1.5. Na árvore do CLI do Sanity, `@oclif/core` usa `minimatch` 11.0.10, `@vercel/frameworks` usa `js-yaml` 3.15.2 e `smol-toml` 1.9.1, `skills` usa `tar` 8.1.3 e o plugin de tipos de Module Federation usa `ws` 8.23.1.
- O projeto registra a recusa do pós-instalação de `unrs-resolver`. O npm já pulava esse script, e a resolução usada pelo ESLint passou nas verificações da instalação limpa.
- A última execução de `npm ci` concluiu sem avisos de descontinuação ou de scripts e retornou zero vulnerabilidades. A auditoria separada confirmou o resultado.

## Verificação local

- `npm install-scripts ls` informou que todos os scripts de instalação da árvore atual têm uma decisão registrada. Os CLIs shadcn e Sanity responderam à consulta de versão.
- ESLint, checagem de tokens e build passaram. O ESLint manteve os seis avisos de código preexistentes.
- No Chromium, home, notícias e Studio abriram. As duas URLs inexistentes testadas continuaram retornando 404 com o layout público.
- As quatro capturas de doações foram idênticas pixel a pixel às anteriores, a 1280 px e 390 px e nos modos padrão e de alto contraste. O teste também verificou navegação por teclado, menus, ampliação de texto, persistência das preferências e cópia do Pix.
