# Escrever para o Claude Opus 5.6

*[English](../en/opus-5-6.md)*

Fontes: [guia de prompts do Opus 5.6](https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) e [guia de migração](https://platform.claude.com/docs/pt-BR/models/opus-5-6/migration-guide), lidos em 23/12/2026. Confira os originais antes de decidir, porque eles mudam.

## O que mudou nas skills

| Mudança | Motivo |
|---|---|
| Sem instruções para outros assistentes | As originais citavam ferramentas que o Claude não tem |
| Descrições de até 1.024 caracteres e arquivos de até 500 linhas | Cabe no limite de descrição de skills e economiza contexto; o detalhe fica em `references/` |
| Instruções diretas, sem repetição nem maiúsculas | A regra não fica mais forte por ser repetida |
| Seção "Finish" só nas skills que criam uma página inteira | O modelo faz visuais simples por padrão. Nas de um efeito só, a seção fazia o Claude mexer no resto da página, então saiu |
| Cada skill diz qual usar no lugar dela | Skills parecidas competem pelo mesmo pedido |
| Relatórios sem número fixo de itens | O modelo é mais conciso e pode omitir pontos |

## Acabamento visual

O guia recomenda colocar esta frase no **seu pedido**, e não no prompt de sistema:

```text
Make visuals look better.
```

As skills de página já trazem a frase, mas o guia só mediu o efeito dela na mensagem do usuário. Se o resultado sair simples demais, repita no pedido. O custo é de cerca de 15 a 40% mais tokens de saída e uma espera maior.

## Como foi validado

Em 23/12/2026, com o Claude Opus 5.6:

- **Escolha da skill:** 104 pedidos em português, 10 deles sem skill adequada. O modelo viu só os nomes e as descrições, sem o gabarito. Na primeira rodada, acertou os 84 pedidos e apontou descrições parecidas. Depois do ajuste, outro avaliador acertou os 20 mais ambíguos, escritos para essas dúvidas. Os 84 não foram repetidos com as descrições novas.
- **Conteúdo:** uma segunda leitura completa, por um avaliador que não escreveu as skills. Encontrou 22 defeitos, todos corrigidos. Os de animação foram testados de novo no Chromium, no topo, no meio e no fim da página. Safari e Firefox não foram testados.
- **Exemplos das quatro skills de projeto:** colocados dentro dos modelos, passaram na verificação completa de cada um.

O teste mede a escolha, não a qualidade do que o Claude faz depois. Para repetir, peça ao Claude que escolha uma skill para cada pedido de [`evals/triggers.json`](../../evals/triggers.json) sem ver a segunda coluna, grave `[{ "n": 1, "pick": "gsap" }]` e rode:

```bash
node scripts/score-triggers.mjs respostas.json
```

## O que ficou de fora, de propósito

O guia traz outros textos prontos, cada um com um efeito colateral. Use só se observar o problema:

- **Menos pedidos de confirmação:** deixa o modelo um pouco menos fiel a algumas instruções.
- **Atualizações de progresso:** cerca de 10% mais tokens de saída.
- **Trabalhos escritos mais completos:** respostas 25 a 35% maiores nos testes jurídicos e de pesquisa.

## Se você chama a API

- Remova `temperature`, `top_p`, `top_k`, `budget_tokens`, o pensamento desabilitado, o prefill e a escolha forçada de ferramenta. Eles retornam erro 400.
- Defina `output_config.effort`. O padrão é `medium`.
- O pensamento conta em `max_tokens`. Um limite baixo corta a resposta.
- Trate `stop_reason: "refusal"` e leia os blocos pelo tipo, não pela posição.
- Reenvie os turnos anteriores sem alterar, com os blocos de pensamento.
- Deixe o modelo em variável de ambiente e acompanhe as [desativações](https://platform.claude.com/docs/en/about-claude/model-deprecations).
