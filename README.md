# nexa-skills

*[English](README.en.md)*

Skills para o Claude Opus 5.6 e quatro modelos de projeto prontos para começar: aplicativo, site e API.

- **51 skills** de design, web, mobile e entrega. 40 foram reescritas a partir do [MengTo/Skills](https://github.com/MengTo/Skills) e 11 são novas.
- **4 modelos** com camadas travadas por ferramenta, tipos estritos, testes e CI.
- **Uma base de design** para todos: os mesmos componentes, seis cores, claro e escuro, três idiomas.
- **Um comando** cria o projeto já com as skills certas.

![Painel de um sistema de vendas criado com o modelo web](docs/images/web-dashboard.png)

![Telas do aplicativo: pendências, negociações, agendamento e agenda](docs/images/mobile-app.png)

## Começar um projeto

Precisa do Node 22 ou mais novo. O modelo Laravel precisa também do PHP 8.3 e do Composer.

```bash
git clone https://github.com/ccpnexatech/nexa-skills.git
cd nexa-skills
node scripts/new-project.mjs web-nextjs ../minha-loja --system store
```

`--system` escolhe o tipo de sistema, no site e no app:

| Tipo | Sistema | Telas |
|---|---|---|
| `sales` | Vendas | painel, clientes, negociações, visitas |
| `clinic` | Clínica | painel, pacientes, consultas |
| `store` | Loja | painel, produtos, pedidos |
| `finance` | Financeiro | painel, cobranças |
| `school` | Escola | painel, alunos, matrículas, visitas |
| `projects` | Projetos | painel, projetos, tarefas, semana |

| Modelo | Para | Verificação |
|---|---|---|
| [`mobile-expo`](templates/mobile-expo) | Android e iOS | `npm run check` |
| [`web-nextjs`](templates/web-nextjs) | sites e aplicações web | `npm run check` |
| [`backend-laravel`](templates/backend-laravel) | API em PHP | `composer check` |
| [`backend-nestjs`](templates/backend-nestjs) | API em TypeScript | `npm run check` |

O site e o app usam o mesmo [sistema de design](design-system/README.md), com regras de uso por componente e por plataforma. Os quatro modelos têm o mesmo exemplo de agendamento e o mesmo contrato de API: o app e o site conversam com qualquer uma das duas, e as mensagens de erro vêm no idioma da pessoa.

## Usar só as skills

No Claude Code, como plugin:

```text
/plugin marketplace add ccpnexatech/nexa-skills
/plugin install nexa-skills@nexa
```

Ou copie as pastas que quiser de `skills/` para `.claude/skills/` do seu projeto. Leve junto o `LICENSE`.

Depois, peça normalmente ("cria uma página de preços") ou chame pelo nome. O [guia de uso](docs/pt-BR/como-usar.md) traz caminhos completos, do pedido à entrega.

## Skills

Para começar, bastam quatro: `professional-ui` para melhorar uma tela, `landing-page` para vender, `audit-ai-design-slop` para uma opinião e `workflow-ship-change` para entregar. O [catálogo](docs/pt-BR/skills.md) mostra o que pedir a cada uma.

<!-- catalog -->
| Quando | Skills |
| --- | --- |
| **Começar** | [`new-project-from-template`](skills/new-project-from-template/SKILL.md), [`design-first-ui-prompting`](skills/design-first-ui-prompting/SKILL.md), [`judge-references`](skills/judge-references/SKILL.md), [`golden-palette`](skills/golden-palette/SKILL.md) |
| **Construir** | [`shared-components`](skills/shared-components/SKILL.md), [`nextjs-feature`](skills/nextjs-feature/SKILL.md), [`mobile-expo-feature`](skills/mobile-expo-feature/SKILL.md), [`guided-tour`](skills/guided-tour/SKILL.md), [`nestjs-use-case`](skills/nestjs-use-case/SKILL.md), [`laravel-use-case`](skills/laravel-use-case/SKILL.md), [`tailwindcss`](skills/tailwindcss/SKILL.md), [`image-to-code`](skills/image-to-code/SKILL.md) |
| **Criar uma página de divulgação** | [`landing-page`](skills/landing-page/SKILL.md), [`pricing-page`](skills/pricing-page/SKILL.md), [`product-proof-saas`](skills/product-proof-saas/SKILL.md), [`editorial-service-booking`](skills/editorial-service-booking/SKILL.md), [`build-awwwards-quality-sites`](skills/build-awwwards-quality-sites/SKILL.md) |
| **Melhorar o visual** | [`professional-ui`](skills/professional-ui/SKILL.md), [`mobile-app-ui`](skills/mobile-app-ui/SKILL.md), [`no-ai-design-slop`](skills/no-ai-design-slop/SKILL.md), [`beautiful-shadows`](skills/beautiful-shadows/SKILL.md), [`css-border-gradient`](skills/css-border-gradient/SKILL.md), [`css-alpha-masking`](skills/css-alpha-masking/SKILL.md), [`progressive-blur`](skills/progressive-blur/SKILL.md), [`glass-dark-ui`](skills/glass-dark-ui/SKILL.md), [`container-lines`](skills/container-lines/SKILL.md), [`segmented-field-menu`](skills/segmented-field-menu/SKILL.md), [`company-logos`](skills/company-logos/SKILL.md) |
| **Animar** | [`animation-systems`](skills/animation-systems/SKILL.md), [`animation-on-scroll`](skills/animation-on-scroll/SKILL.md), [`staggered-word-reveal`](skills/staggered-word-reveal/SKILL.md), [`masked-reveal`](skills/masked-reveal/SKILL.md), [`marquee-loop`](skills/marquee-loop/SKILL.md), [`reveal-hover-effect`](skills/reveal-hover-effect/SKILL.md), [`scroll-progress-timeline`](skills/scroll-progress-timeline/SKILL.md), [`gsap`](skills/gsap/SKILL.md), [`gsap-scrolltrigger-storytelling`](skills/gsap-scrolltrigger-storytelling/SKILL.md), [`cinematic-gsap-lenis-motion-system`](skills/cinematic-gsap-lenis-motion-system/SKILL.md) |
| **Usar 3D** | [`threejs`](skills/threejs/SKILL.md), [`webgl-3d-object`](skills/webgl-3d-object/SKILL.md), [`light-threejs-backgrounds`](skills/light-threejs-backgrounds/SKILL.md) |
| **Revisar e corrigir** | [`audit-ai-design-slop`](skills/audit-ai-design-slop/SKILL.md), [`audit-reference-originality`](skills/audit-reference-originality/SKILL.md), [`audit-verify-explain`](skills/audit-verify-explain/SKILL.md), [`iterate-until-verified`](skills/iterate-until-verified/SKILL.md), [`workflow-score-to-target`](skills/workflow-score-to-target/SKILL.md), [`optimize-web-animations`](skills/optimize-web-animations/SKILL.md), [`compare-design-with-build`](skills/compare-design-with-build/SKILL.md) |
| **Entregar** | [`workflow-progress-screenshots`](skills/workflow-progress-screenshots/SKILL.md), [`workflow-ship-change`](skills/workflow-ship-change/SKILL.md), [`publish-project-to-github`](skills/publish-project-to-github/SKILL.md), [`create-project-history`](skills/create-project-history/SKILL.md), [`verify-mobile-release`](skills/verify-mobile-release/SKILL.md), [`repository-course`](skills/repository-course/SKILL.md) |
<!-- /catalog -->

## Documentação

- [Como usar](docs/pt-BR/como-usar.md): instalar, pedir bem, caminhos completos e o que fazer quando não sai certo.
- [Catálogo](docs/pt-BR/skills.md): cada skill com um pedido de exemplo.
- [Sistema de design](design-system/README.md): componentes, comportamentos, temas, idiomas e animação.
- [Padrões de desenvolvimento](docs/pt-BR/padroes.md): o que os modelos exigem e os erros que evitam.
- [Escrever para o Opus 5.6](docs/pt-BR/opus-5-6.md): o que mudou nas skills e por quê.

## Limites

- Só a tela de agendamentos está ligada à API. As outras mostram dados de exemplo.
- O app foi testado no navegador e empacotado para Android, mas não em aparelho nem emulador.
- As APIs de exemplo não têm autenticação. Não publique sem adicionar.
- O modelo NestJS guarda os dados em memória. Troque pela implementação do seu banco antes de usar de verdade.
- As skills orientam o Claude, mas não garantem o resultado. Quem trava os erros é a verificação de cada modelo.

## Contribuir

Leia o [AGENTS.md](AGENTS.md) e rode `node scripts/validate-skills.mjs` e `node scripts/build-catalog.mjs --check` antes de abrir o pull request.

## Licença

[MIT](LICENSE), com os créditos em [ATTRIBUTION.md](ATTRIBUTION.md). Projeto independente, sem vínculo com a Anthropic ou com Meng To.
