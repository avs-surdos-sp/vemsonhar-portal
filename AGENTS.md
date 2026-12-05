# Trabalhar no portal AVS

Leia [constitution.md](constitution.md) antes de definir uma mudança. Use [ARCHITECTURE.md](ARCHITECTURE.md) para localizar rotas e integrações, [DESIGN.md](DESIGN.md) para decisões de interface e [README.md](README.md) para rodar o projeto.

## Especificações

- Para mudanças de interface, comportamento público, rotas, conteúdo no CMS ou integrações, escreva `specs/<mudanca>/spec.md` antes de implementar. Inclua objetivo, escopo, requisitos, critérios de aceite observáveis e como verificá-los. Registre decisões pendentes e riscos para páginas ou conteúdo existentes.
- Inclua plano e tarefas na própria spec. Use `plan.md` ou `tasks.md` quando a complexidade justificar arquivos próprios. Para correções editoriais simples, descreva a mudança e seu critério de aceite no PR.
- Obtenha aprovação da especificação antes de implementar mudanças de comportamento. Vincule a spec ao PR e registre a evidência de cada critério de aceite.

## Implementação e verificação

- Preserve aparência, conteúdo e comportamento nas refatorações. Consulte a referência de preservação em [DESIGN.md](DESIGN.md#preservação-em-refatorações) e compare com a versão anterior usando as mesmas condições de teste.
- Para código, use `npm ci`, `npm run lint`, `npm run lint:tokens` e `npm run build`. Para UI, confira as rotas afetadas no navegador. Para mudanças no layout ou no CMS, inclua as rotas públicas e a abertura de `/studio` na verificação.
- Ao tocar no Sanity, rode `npm run test:sanity` e compare rotas, consultas e conteúdo publicado. Considere documentos existentes com campos opcionais ou ausentes.
- Registre o que foi verificado e qualquer dependência externa que impediu a execução completa. A cada mudança aprovada, atualize os documentos de referência quando o comportamento documentado mudar.

## Convenção obrigatória de commits

Todo novo commit escrito para o AVS deve seguir [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/). Use `tipo: descrição` ou `tipo(escopo): descrição`. Escreva o tipo em minúsculas e uma descrição curta em português que diga o que mudou. O escopo é opcional e identifica a área afetada, como `sanity`, `doacoes` ou `ci`.

- Use `feat` para funcionalidades, `fix` para correções, `docs` para documentação, `style` para formatação de código ou ajustes de estilo sem mudança de comportamento e `refactor` para reorganização de código com comportamento preservado.
- Use `test` para testes, `ci` para workflows, `build` para o processo de build, `perf` para desempenho, `chore` para manutenção e `revert` para reverter uma mudança.
- Para uma mudança incompatível, adicione `!` antes dos dois-pontos ou inclua um rodapé `BREAKING CHANGE: <descrição>`, explicando o impacto.

```text
docs: documenta a estrutura de pastas
fix(sanity): corrige a consulta de eventos
test(sanity): adiciona simulação das consultas
ci: executa os testes do Sanity nos pull requests
```
