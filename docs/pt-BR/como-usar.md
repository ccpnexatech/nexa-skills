# Como usar

*[English](../en/how-to-use.md)*

Você escreve o pedido com as suas palavras e o Claude escolhe a skill. Este guia mostra os caminhos mais comuns, do começo ao fim.

## Instalar

**No projeto criado por aqui:** nada a fazer. As skills certas já estão em `.claude/skills`.

**Em todos os seus projetos,** no Claude Code:

```text
/plugin marketplace add ccpnexatech/nexa-skills
/plugin install nexa-skills@nexa
```

**Em um projeto só,** sem plugin:

```bash
git clone https://github.com/ccpnexatech/nexa-skills.git
mkdir -p meu-projeto/.claude/skills
cp -r nexa-skills/skills/professional-ui nexa-skills/skills/golden-palette meu-projeto/.claude/skills/
cp nexa-skills/LICENSE meu-projeto/.claude/skills/
```

**Como saber se funcionou:** abra o projeto no Claude Code e digite `/`. Os nomes aparecem na lista.

## Fazer um bom pedido

Diga quatro coisas: **onde**, **o quê**, **para quem** e **o que não pode mudar**.

| Vago | Claro |
|---|---|
| "melhora essa tela" | "Na tela de cobranças, deixa claro quem está atrasado. Quem usa é a secretária, no computador. Não muda as cores." |
| "faz um app de clínica" | "Cria um app para uma clínica com 3 médicos. O paciente marca e remarca pelo celular. A API é em Laravel." |
| "arruma o endpoint" | "Dois pacientes conseguiram o mesmo horário. Isso não pode acontecer nem com dois cliques ao mesmo tempo." |

Para escolher a skill você mesmo, chame pelo nome: `/golden-palette azul calmo para uma clínica`. Se ela veio pelo plugin, o nome é `/nexa-skills:golden-palette`.

## Caminhos completos

### 1. Um sistema novo, com site, app e API

```bash
node scripts/new-project.mjs web-nextjs ../clinica-site --system clinic
node scripts/new-project.mjs mobile-expo ../clinica-app --system clinic
node scripts/new-project.mjs backend-nestjs ../clinica-api
```

Depois, em cada pasta, abra o Claude e peça:

1. "O nome é Clínica Boa Vista e a cor é um azul calmo. Ajusta." → `golden-palette`, `shared-components`
2. "Na API, paciente com menos de 18 anos precisa de responsável." → `nestjs-use-case`
3. "No app, mostra o responsável na tela do paciente." → `mobile-expo-feature`
4. "Só para quando a verificação passar e o fluxo funcionar em 360 px." → `iterate-until-verified`
5. "Commita e abre o PR." → `workflow-ship-change`

### 2. Uma tela que está feia

1. "O que está ruim nesta tela? Só analisa." → `audit-ai-design-slop`, sem mexer em nada
2. "Corrige os três primeiros." → `no-ai-design-slop`
3. "Agora melhora os estados de vazio, erro e carregando." → `professional-ui`
4. "Me manda antes e depois." → `workflow-progress-screenshots`

### 3. Uma página para vender

1. "Página de vendas do meu curso de confeitaria. A ação é entrar na lista de espera." → `landing-page`
2. "Os blocos devem aparecer ao rolar, sem biblioteca." → `animation-on-scroll`
3. "Está parecido demais com a referência?" → `audit-reference-originality`

### 4. Publicar um projeto seu

1. "Quero deixar esta pasta pública no GitHub. Procura segredos antes." → `publish-project-to-github`
2. "Documenta como ele foi feito." → `create-project-history`

## Duas skills parecidas

| Se você quer | Use | E não |
|---|---|---|
| só a opinião, sem mudanças | `audit-ai-design-slop` | `no-ai-design-slop` |
| tirar enfeite e cara de IA | `no-ai-design-slop` | `professional-ui` |
| melhorar hierarquia, formulário e estados | `professional-ui` | `no-ai-design-slop` |
| uma tela nova, com rota e dados | `nextjs-feature` ou `mobile-expo-feature` | `shared-components` |
| gesto, folha, confirmação e cara de aplicativo | `mobile-app-ui` | `mobile-expo-feature` |
| escolher o que aproveitar de referências | `judge-references` | `audit-reference-originality` |
| saber se o produto ficou igual ao design aprovado | `compare-design-with-build` | `image-to-code` |
| publicar app, servidor e banco | `verify-mobile-release` | `workflow-ship-change` |
| ensinar o produto inteiro a quem chega | `repository-course` | `create-project-history` |
| componente, tema ou tradução | `shared-components` | `professional-ui` |
| ensinar a usar uma tela, no primeiro acesso | `guided-tour` | `shared-components` |
| uma oferta e um botão | `landing-page` | `build-awwwards-quality-sites` |
| o produto funcionando na página | `product-proof-saas` | `landing-page` |
| impressionar pela direção de arte | `build-awwwards-quality-sites` | `landing-page` |
| aparecer ao rolar, sem biblioteca | `animation-on-scroll` | `gsap` |
| uma sequência ou uma seção fixa | `gsap` | `cinematic-gsap-lenis-motion-system` |
| contar o produto em cenas | `gsap-scrolltrigger-storytelling` | `gsap` |
| movimento no site inteiro | `cinematic-gsap-lenis-motion-system` | `gsap` |
| um objeto 3D de enfeite | `webgl-3d-object` | `threejs` |
| 3D interativo ou com defeito | `threejs` | `webgl-3d-object` |
| mudança em repositório que já existe | `workflow-ship-change` | `publish-project-to-github` |

## Quando não sair como você queria

| O que aconteceu | O que fazer |
|---|---|
| A skill não foi usada | Chame pelo nome, com `/` |
| Veio a skill errada | Diga qual quer. Depois abra uma issue com o seu pedido, para entrar no [teste](../../evals/triggers.json) |
| O visual saiu simples demais | Acrescente `Make visuals look better.` ao pedido. [Por quê](opus-5-6.md#acabamento-visual) |
| Mudou mais do que devia | Diga o que fica igual: "só a tabela, o resto não muda" |
| Disse que está pronto e não está | "Mostra a prova de cada item" → `audit-verify-explain` |

Todas as skills, com um pedido de exemplo para cada: [catálogo](skills.md).
