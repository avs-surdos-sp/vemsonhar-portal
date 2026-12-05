# Atualização de dependências após auditoria npm

## Objetivo

Reduzir as vulnerabilidades apontadas pelo npm na instalação do AVS e verificar a atualização com os fluxos existentes do portal.

## Escopo

- Levantar dependências desatualizadas com `npm outdated` e registrar a linha de base de `npm audit`.
- Aplicar `npm audit fix` e corrigir versões fixadas quando existir uma atualização da mesma major recomendada pela auditoria. Manter Next.js e sua configuração ESLint alinhados.
- Preservar rotas, aparência e comportamento. Avaliar propostas de versões incompatíveis separadamente, com evidência de impacto.

## Critérios de aceite

- `package.json` e `package-lock.json` permitem uma instalação limpa com `npm ci`.
- O relatório final informa o total por gravidade e as correções que ainda exigem investigação ou mudança de versão.
- ESLint, validação de tokens e build concluem com as dependências atualizadas.
- Home, doações, notícias e Sanity Studio abrem localmente. A página de doações preserva o visual e o fluxo de cópia da chave Pix.

## Resultado da auditoria

| Escopo | Moderadas | Altas | Críticas | Total |
| --- | ---: | ---: | ---: | ---: |
| Instalação inicial | 31 | 29 | 4 | 64 |
| Instalação atualizada | 13 | 12 | 0 | 25 |
| Instalação atualizada com `--omit=dev` | 11 | 10 | 0 | 21 |

O `npm audit fix` atualizou as dependências compatíveis, incluindo Sanity, e o Next.js e o `eslint-config-next` passaram de 16.1.6 para 16.5.0. A auditoria ainda atribui pendências às árvores de Sanity, shadcn e Tailwind Typography. As soluções propostas pelo npm envolvem trocar a versão principal do shadcn ou rebaixar Sanity e Tailwind Typography. Essas mudanças ficam para avaliação própria.

O Next.js 16.5 gerou blocos automaticamente no `AGENTS.md` na primeira execução local. O projeto desativou a geração para manter o documento SDD do AVS sob controle do repositório. A regra ESLint atualizada também passou a sinalizar o efeito que sorteia as mãos decorativas após a hidratação. Uma exceção pontual preserva a animação e o momento em que ela começa.

## Verificação local

- `npm ci`, ESLint, verificação dos tokens e build de produção concluíram. O ESLint manteve seis avisos preexistentes.
- O Chromium abriu a home, notícias e o Studio. A interface do Studio montou sem sessão de edição. As duas rotas inexistentes testadas retornaram 404 com navegação pública.
- A página de doações ficou idêntica pixel a pixel às capturas anteriores, em 1280 px e 390 px, nos modos padrão e de alto contraste. O teste também verificou teclado, menus, restauração das preferências e cópia da chave Pix.
