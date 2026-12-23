# nexa-skills

*[English](README.en.md)*

Skills para o Claude Opus 5.6 e quatro modelos de projeto prontos para começar: aplicativo, site e API.

- **47 skills** de design, web, mobile e entrega. 40 foram reescritas a partir do [MengTo/Skills](https://github.com/MengTo/Skills) e 7 são novas.
- **4 modelos** com camadas travadas por ferramenta, tipos estritos, testes e CI.
- **Um comando** cria o projeto já com as skills certas.

![Painel do modelo web: indicadores e planejamento da semana em cores suaves](docs/images/web-dashboard.png)

## Começar um projeto

Precisa do Node 22 ou mais novo. O modelo Laravel precisa também do PHP 8.3 e do Composer.

```bash
git clone https://github.com/ccpnexatech/nexa-skills.git
cd nexa-skills
node scripts/new-project.mjs web-nextjs ../meu-site
```

| Modelo | Para | Verificação |
|---|---|---|
| [`mobile-expo`](templates/mobile-expo) | Android e iOS | `npm run check` |
| [`web-nextjs`](templates/web-nextjs) | sites e aplicações web | `npm run check` |
| [`backend-laravel`](templates/backend-laravel) | API em PHP | `composer check` |
| [`backend-nestjs`](templates/backend-nestjs) | API em TypeScript | `npm run check` |

O site e o app calculam a paleta a partir de **uma cor principal**, pela proporção áurea. Os quatro modelos usam o mesmo exemplo, uma agenda, com o mesmo contrato de API. Assim, o app e o site conversam com qualquer uma das duas APIs.

## Usar só as skills

No Claude Code, como plugin:

```text
/plugin marketplace add ccpnexatech/nexa-skills
/plugin install nexa-skills@nexa
```

Ou copie as pastas que quiser de `skills/` para `.claude/skills/` do seu projeto. Leve junto o `LICENSE`.

Depois, peça normalmente ("cria uma página de preços") ou chame pelo nome.

## Skills

| Tema | Skills |
|---|---|
| Começar e construir | [`new-project-from-template`](skills/new-project-from-template/SKILL.md), [`mobile-expo-feature`](skills/mobile-expo-feature/SKILL.md), [`nextjs-feature`](skills/nextjs-feature/SKILL.md), [`laravel-use-case`](skills/laravel-use-case/SKILL.md), [`nestjs-use-case`](skills/nestjs-use-case/SKILL.md) |
| Qualidade de design | [`professional-ui`](skills/professional-ui/SKILL.md), [`golden-palette`](skills/golden-palette/SKILL.md), [`no-ai-design-slop`](skills/no-ai-design-slop/SKILL.md), [`audit-ai-design-slop`](skills/audit-ai-design-slop/SKILL.md), [`design-first-ui-prompting`](skills/design-first-ui-prompting/SKILL.md), [`audit-reference-originality`](skills/audit-reference-originality/SKILL.md) |
| Páginas | [`landing-page`](skills/landing-page/SKILL.md), [`pricing-page`](skills/pricing-page/SKILL.md), [`product-proof-saas`](skills/product-proof-saas/SKILL.md), [`editorial-service-booking`](skills/editorial-service-booking/SKILL.md), [`build-awwwards-quality-sites`](skills/build-awwwards-quality-sites/SKILL.md), [`image-to-code`](skills/image-to-code/SKILL.md) |
| Animação | [`animation-systems`](skills/animation-systems/SKILL.md), [`animation-on-scroll`](skills/animation-on-scroll/SKILL.md), [`staggered-word-reveal`](skills/staggered-word-reveal/SKILL.md), [`masked-reveal`](skills/masked-reveal/SKILL.md), [`gsap`](skills/gsap/SKILL.md), [`gsap-scrolltrigger-storytelling`](skills/gsap-scrolltrigger-storytelling/SKILL.md), [`cinematic-gsap-lenis-motion-system`](skills/cinematic-gsap-lenis-motion-system/SKILL.md), [`scroll-progress-timeline`](skills/scroll-progress-timeline/SKILL.md), [`marquee-loop`](skills/marquee-loop/SKILL.md), [`reveal-hover-effect`](skills/reveal-hover-effect/SKILL.md) |
| Estilo e CSS | [`tailwindcss`](skills/tailwindcss/SKILL.md), [`beautiful-shadows`](skills/beautiful-shadows/SKILL.md), [`css-border-gradient`](skills/css-border-gradient/SKILL.md), [`css-alpha-masking`](skills/css-alpha-masking/SKILL.md), [`progressive-blur`](skills/progressive-blur/SKILL.md), [`glass-dark-ui`](skills/glass-dark-ui/SKILL.md), [`container-lines`](skills/container-lines/SKILL.md), [`segmented-field-menu`](skills/segmented-field-menu/SKILL.md), [`company-logos`](skills/company-logos/SKILL.md) |
| 3D | [`threejs`](skills/threejs/SKILL.md), [`webgl-3d-object`](skills/webgl-3d-object/SKILL.md), [`light-threejs-backgrounds`](skills/light-threejs-backgrounds/SKILL.md) |
| Entrega e verificação | [`workflow-ship-change`](skills/workflow-ship-change/SKILL.md), [`publish-project-to-github`](skills/publish-project-to-github/SKILL.md), [`iterate-until-verified`](skills/iterate-until-verified/SKILL.md), [`workflow-score-to-target`](skills/workflow-score-to-target/SKILL.md), [`workflow-progress-screenshots`](skills/workflow-progress-screenshots/SKILL.md), [`audit-verify-explain`](skills/audit-verify-explain/SKILL.md), [`optimize-web-animations`](skills/optimize-web-animations/SKILL.md), [`create-project-history`](skills/create-project-history/SKILL.md) |

## Documentação

- [Padrões de desenvolvimento](docs/pt-BR/padroes.md): o que os modelos exigem e os erros que evitam.
- [Escrever para o Opus 5.6](docs/pt-BR/opus-5-6.md): o que mudou nas skills e por quê.

## Limites

- As APIs de exemplo não têm autenticação. Não publique sem adicionar.
- O modelo NestJS guarda os dados em memória. Troque pela implementação do seu banco antes de usar de verdade.
- As skills orientam o Claude, mas não garantem o resultado. Quem trava os erros é a verificação de cada modelo.

## Contribuir

Leia o [AGENTS.md](AGENTS.md) e rode `node scripts/validate-skills.mjs` antes de abrir o pull request.

## Licença

[MIT](LICENSE), com os créditos em [ATTRIBUTION.md](ATTRIBUTION.md). Projeto independente, sem vínculo com a Anthropic ou com Meng To.
