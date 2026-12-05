# Fundação do SDD, tokens e CI

## Objetivo

Dar ao AVS uma forma verificável de evoluir a interface que atende à comunidade surda paulista, preservando os detalhes do portal construído até aqui. A implementação deste recorte foi autorizada após a revisão da proposta, com preservação do site original como requisito.

## Escopo

- Versionar a validação de pull requests para `dev` e `main` em um job Linux.
- Introduzir tokens AVS e migrar usos selecionados do cabeçalho e da página de doações com equivalência visual.
- Separar o layout público do Sanity Studio usando um grupo de rotas do App Router.

A refatoração preserva textos, ativos, URLs, conteúdo do Sanity, marca, hierarquia, espaçamentos e interações. Novas funcionalidades, produção de materiais em Libras, alterações de schemas e mudanças editoriais terão especificações próprias.

## Critérios de aceite

| ID | Critério | Verificação |
| --- | --- | --- |
| CI-01 | O workflow executa instalação, ESLint, validação de tokens e build nos PRs para as duas branches. | Inspecionar o workflow e executar os comandos em Node.js compatível. |
| CI-02 | A validação aceita cores legadas preservadas e declarações de paleta autorizadas. Sinaliza novos hexadecimais fora dos tokens de cor aprovados e nomes AVS inválidos em CSS e JSX/TSX. | Testar com alterações temporárias, renomeação de rota e ocorrências válidas e inválidas. |
| UI-01 | Os elementos migrados mantêm as cores, tipografia, transparências, foco e estados anteriores no modo padrão e em alto contraste. | Comparar em desktop e mobile com as mesmas condições. Conferir menu, tamanho de texto, foco e cópia do Pix. |
| ROT-01 | As URLs públicas continuam iguais. A barra de acessibilidade, o cabeçalho e o rodapé aparecem nas páginas públicas. O Studio continua em `/studio` com seu layout próprio. | Conferir o inventário de páginas, a home, doações, uma rota editorial e a abertura do Studio. |

## Plano

1. Medir a linha de base das verificações locais.
2. Implementar o workflow e testar a regra de tokens com exemplos positivos, negativos e arquivos movidos.
3. Migrar tokens da interface piloto e manter os seletores de alto contraste correspondentes.
4. Mover as páginas para `(site)` e conferir as rotas e os comportamentos.

## Evidências locais

- **CI-01.** YAML e sequência de comandos verificados. O ESLint concluiu com seis avisos preexistentes e zero erros. Três exceções pontuais preservam os efeitos existentes de hidratação, restauração das preferências e fechamento dos menus. A execução no GitHub será verificável quando houver um PR com o workflow.
- **CI-02.** A checagem passou no checkout. Em um repositório temporário, aceitou uma ocorrência legada em arquivo movido, um fragmento de link e uma declaração de paleta. Rejeitou uma nova cor repetida em TSX, uma cor literal fora da paleta em CSS e um nome AVS inválido.
- **UI-01.** Capturas de `/doacoes` a 1280 px e 390 px foram idênticas pixel a pixel nos modos padrão e de alto contraste, com transições desativadas nas duas versões. A comparação em Chromium também conferiu o primeiro foco por teclado, os menus, a ampliação do texto, a restauração das preferências após recarregar e a cópia do Pix.
- **ROT-01.** O inventário conservou as 16 rotas de página. No navegador, a home e `/noticias` usaram o layout público, `/studio` abriu com layout próprio e duas URLs inexistentes, incluindo uma notícia por slug, retornaram 404 com navegação pública. A verificação do Studio foi feita sem sessão editorial autenticada.
- O build de produção concluiu com Turbopack e Webpack. Uma execução intermediária do Turbopack falhou ao processar URLs de fonte do Google e a repetição passou com o comando padrão. A configuração da Inter e o comando de build do projeto foram preservados. [Ocorrência no Next.js](https://github.com/vercel/next.js/issues/99114)
