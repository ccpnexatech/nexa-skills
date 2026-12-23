# Sistema de design

*[English](README.en.md)*

Uma base só para o site, o app e as APIs. Muda aqui, muda em todos.

| Arquivo | O que guarda | Quem usa |
|---|---|---|
| `themes.json` | seis cores principais, em HSB | site e app |
| `palette.js` | calcula os 16 tons de cada tema, claro e escuro | site e app |
| `tailwind-preset.js` | cores, tamanhos de letra, cantos e tempos de animação | site e app |
| `icons.json` | um conjunto de ícones, com o mesmo traço | site e app |
| `locales/*.json` | todas as frases, em português, inglês e espanhol | site, app e APIs (as de erro) |
| `text.ts` | frases, plural, números, dinheiro e datas em cada idioma | site e app |

Depois de mudar: `node scripts/sync-design-system.mjs`. O CI falha se as cópias ficarem diferentes.

## Componentes

O nome e o papel são os mesmos no site e no app.

| Componente | Use para | Não use para |
|---|---|---|
| `Button` | uma ação. Um `look="action"` por seção; o resto é `quiet` | navegar entre páginas (use link) |
| `Field` | pedir um dado, com rótulo visível e o erro embaixo | esconder a instrução dentro do campo |
| `EmptyState` | ensinar o primeiro passo quando não há nada | dizer só "vazio" |
| `ProblemNotice` | algo falhou e há uma saída ao lado | avisar que deu certo |
| `Icon` | reforçar uma palavra | substituir a palavra |

Só no site:

| Componente | Use para |
|---|---|
| `Status` | a situação de um registro: sempre ícone e palavra |
| `Tabs` | alternar visões do mesmo assunto, até cinco |
| `UndoNotice` com `useUndoable` | toda mudança que dá para desfazer. Dispensa a pergunta "tem certeza?" |
| `Tooltip` | um detalhe extra. Nunca a única forma de ler o dado |
| `AvatarStack` | quem participa |

Só no app:

| Componente | Use para |
|---|---|
| `LargeTitleList` | toda tela de lista: o título grande encolhe para a barra ao rolar |
| `BottomSheet` | detalhes, escolhas e formulários curtos. Fecha arrastando |
| `SwipeRow` | a ação mais comum de uma linha. O toque na linha oferece a mesma ação |
| `SwipeDeck` | pendências, uma de cada vez |
| `FilterBar` | filtrar uma lista, deslizando para o lado |
| `ListGroup`, `ChoiceRow`, `InfoRow` | preferências e detalhes, em linhas |
| `UndoSnackbar` | desfazer, perto do polegar |

Precisa de um componente novo? Só crie quando a segunda tela pedir a mesma coisa. Ele nasce com todos os estados: normal, foco, pressionado, ocupado, vazio e erro.

## Comportamentos

**Site**
- A escolha de idioma, cor e aparência fica em cookie e é lida no servidor. A página já chega pronta, sem piscar.
- Tudo funciona pelo teclado. O que se arrasta também tem setas.
- A tabela vira cartões no celular, e o planejamento vira uma lista por dia.
- O formulário mantém o que foi digitado quando algo falha, e o foco vai para o primeiro erro.

**App**
- Não é o site em tela pequena. A lista vai de ponta a ponta, sem cartões com borda, e a ação principal fica embaixo.
- Ninguém digita data: dia e hora são botões. Uma pergunta por vez.
- Todo gesto tem um toque equivalente e uma ação para o leitor de tela.
- O aparelho vibra de leve quando soltar o dedo vai fazer algo.
- As escolhas ficam salvas no aparelho. Na primeira vez, seguem o idioma e o tema do telefone.
- O toque responde na hora.
- Puxar a lista atualiza. O teclado não cobre o campo e some ao rolar.
- A navegação fica na barra de baixo, perto do polegar.

**APIs**
- Todo erro sai no mesmo formato: `{ "error": { "code", "message" } }`. Na validação há também `fields`, em inglês, para quem integra.
- O `code` nunca muda; a `message` segue o cabeçalho `Accept-Language`. A tela escolhe a frase pelo `code`.
- Datas saem como instantes, dinheiro em centavos. Quem formata é a tela, no idioma e no fuso da pessoa.
- Detalhe de erro interno fica no log e não chega ao cliente.

## Temas

Cada tema é uma cor principal. O destaque, a versão clara e a escura saem da proporção áurea (se o destaque cair no verde, que parece "concluído", o ângulo vai para o outro lado), e os fundos são misturas delas. Vermelho existe só para o que deu errado, sempre com ícone e palavra.

Para criar um tema: acrescente a cor em `themes.json`, o nome em `palette.d.ts` e a frase `theme.<nome>` nos três idiomas. Os testes medem o contraste de todos os temas, nos dois modos.

## Idiomas

Nenhuma frase fica dentro de um componente; um teste cobra isso. Use `t('chave', { valores })`. Para plural, crie `chave.one` e `chave.other` e passe `n`.

Para um idioma novo: crie o arquivo em `locales/`, acrescente em `LOCALES` e `LOCALE_NAMES` de `text.ts`, em `MESSAGES` do app, em `LOCALES` do script de sincronização e na lista do `ChooseLanguage.php`. Os textos de exemplo de cada sistema ficam em `src/system/presets`.

## Animação

- Só `transform` e `opacity`, porque não fazem a tela recalcular o layout. No app, o Reanimated roda fora do JavaScript.
- Três tempos: `fast` (120 ms), `base` (180 ms) e `slow` (240 ms), sempre desacelerando no fim.
- Anime para responder a uma ação ou explicar de onde algo veio. Ação repetida e atalho de teclado são imediatos.
- Quem pediu menos movimento no aparelho recebe quase nenhum.
