# nexa-skills

*[Português](README.md)*

Skills for Claude Opus 5.6 and four project templates ready to build on: app, website and API.

- **51 skills** for design, web, mobile and delivery. 40 are rewritten from [MengTo/Skills](https://github.com/MengTo/Skills) and 11 are new.
- **4 templates** with tool-enforced layers, strict types, tests and CI.
- **One design base** for all: the same components, six colors, light and dark, three languages.
- **One command** creates the project with the right skills inside.

![Dashboard of a sales system created with the web template](docs/images/web-dashboard.png)

![App screens: what is waiting, deals, booking and agenda](docs/images/mobile-app.png)

## Start a project

You need Node 22 or newer. The Laravel template also needs PHP 8.3 and Composer.

```bash
git clone https://github.com/ccpnexatech/nexa-skills.git
cd nexa-skills
node scripts/new-project.mjs web-nextjs ../my-store --system store
```

`--system` chooses the kind of system, on the website and in the app:

| Kind | System | Screens |
|---|---|---|
| `sales` | Sales | dashboard, customers, deals, visits |
| `clinic` | Clinic | dashboard, patients, appointments |
| `store` | Store | dashboard, products, orders |
| `finance` | Finance | dashboard, charges |
| `school` | School | dashboard, students, enrollments, visits |
| `projects` | Projects | dashboard, projects, tasks, week |

| Template | For | Check |
|---|---|---|
| [`mobile-expo`](templates/mobile-expo) | Android and iOS | `npm run check` |
| [`web-nextjs`](templates/web-nextjs) | websites and web apps | `npm run check` |
| [`backend-laravel`](templates/backend-laravel) | API in PHP | `composer check` |
| [`backend-nestjs`](templates/backend-nestjs) | API in TypeScript | `npm run check` |

The website and the app use the same [design system](design-system/README.en.md), with rules for each component and platform. All four templates share one booking sample and one API contract: the app and the website work with either API, and error messages come in the person's language.

## Use only the skills

In Claude Code, as a plugin:

```text
/plugin marketplace add ccpnexatech/nexa-skills
/plugin install nexa-skills@nexa
```

Or copy the folders you want from `skills/` to your project's `.claude/skills/`. Take `LICENSE` with them.

Then ask as usual ("create a pricing page") or call a skill by name. The [usage guide](docs/en/how-to-use.md) has complete paths, from request to delivery.

## Skills

Four are enough to start: `professional-ui` to improve a screen, `landing-page` to sell, `audit-ai-design-slop` for an opinion and `workflow-ship-change` to deliver. The [catalog](docs/en/skills.md) shows what to ask each one.

<!-- catalog -->
| When | Skills |
| --- | --- |
| **Start** | [`new-project-from-template`](skills/new-project-from-template/SKILL.md), [`design-first-ui-prompting`](skills/design-first-ui-prompting/SKILL.md), [`judge-references`](skills/judge-references/SKILL.md), [`golden-palette`](skills/golden-palette/SKILL.md) |
| **Build** | [`shared-components`](skills/shared-components/SKILL.md), [`nextjs-feature`](skills/nextjs-feature/SKILL.md), [`mobile-expo-feature`](skills/mobile-expo-feature/SKILL.md), [`guided-tour`](skills/guided-tour/SKILL.md), [`nestjs-use-case`](skills/nestjs-use-case/SKILL.md), [`laravel-use-case`](skills/laravel-use-case/SKILL.md), [`tailwindcss`](skills/tailwindcss/SKILL.md), [`image-to-code`](skills/image-to-code/SKILL.md) |
| **Marketing pages** | [`landing-page`](skills/landing-page/SKILL.md), [`pricing-page`](skills/pricing-page/SKILL.md), [`product-proof-saas`](skills/product-proof-saas/SKILL.md), [`editorial-service-booking`](skills/editorial-service-booking/SKILL.md), [`build-awwwards-quality-sites`](skills/build-awwwards-quality-sites/SKILL.md) |
| **Polish** | [`professional-ui`](skills/professional-ui/SKILL.md), [`mobile-app-ui`](skills/mobile-app-ui/SKILL.md), [`no-ai-design-slop`](skills/no-ai-design-slop/SKILL.md), [`beautiful-shadows`](skills/beautiful-shadows/SKILL.md), [`css-border-gradient`](skills/css-border-gradient/SKILL.md), [`css-alpha-masking`](skills/css-alpha-masking/SKILL.md), [`progressive-blur`](skills/progressive-blur/SKILL.md), [`glass-dark-ui`](skills/glass-dark-ui/SKILL.md), [`container-lines`](skills/container-lines/SKILL.md), [`segmented-field-menu`](skills/segmented-field-menu/SKILL.md), [`company-logos`](skills/company-logos/SKILL.md) |
| **Motion** | [`animation-systems`](skills/animation-systems/SKILL.md), [`animation-on-scroll`](skills/animation-on-scroll/SKILL.md), [`staggered-word-reveal`](skills/staggered-word-reveal/SKILL.md), [`masked-reveal`](skills/masked-reveal/SKILL.md), [`marquee-loop`](skills/marquee-loop/SKILL.md), [`reveal-hover-effect`](skills/reveal-hover-effect/SKILL.md), [`scroll-progress-timeline`](skills/scroll-progress-timeline/SKILL.md), [`gsap`](skills/gsap/SKILL.md), [`gsap-scrolltrigger-storytelling`](skills/gsap-scrolltrigger-storytelling/SKILL.md), [`cinematic-gsap-lenis-motion-system`](skills/cinematic-gsap-lenis-motion-system/SKILL.md) |
| **3D** | [`threejs`](skills/threejs/SKILL.md), [`webgl-3d-object`](skills/webgl-3d-object/SKILL.md), [`light-threejs-backgrounds`](skills/light-threejs-backgrounds/SKILL.md) |
| **Review and fix** | [`audit-ai-design-slop`](skills/audit-ai-design-slop/SKILL.md), [`audit-reference-originality`](skills/audit-reference-originality/SKILL.md), [`audit-verify-explain`](skills/audit-verify-explain/SKILL.md), [`iterate-until-verified`](skills/iterate-until-verified/SKILL.md), [`workflow-score-to-target`](skills/workflow-score-to-target/SKILL.md), [`optimize-web-animations`](skills/optimize-web-animations/SKILL.md), [`compare-design-with-build`](skills/compare-design-with-build/SKILL.md) |
| **Deliver** | [`workflow-progress-screenshots`](skills/workflow-progress-screenshots/SKILL.md), [`workflow-ship-change`](skills/workflow-ship-change/SKILL.md), [`publish-project-to-github`](skills/publish-project-to-github/SKILL.md), [`create-project-history`](skills/create-project-history/SKILL.md), [`verify-mobile-release`](skills/verify-mobile-release/SKILL.md), [`repository-course`](skills/repository-course/SKILL.md) |
<!-- /catalog -->

## Documentation

- [How to use](docs/en/how-to-use.md): installing, asking well, complete paths and what to do when it goes wrong.
- [Catalog](docs/en/skills.md): each skill with a sample request.
- [Design system](design-system/README.en.md): components, behavior, themes, languages and motion.
- [Development standards](docs/en/standards.md): what the templates require and the mistakes they prevent.
- [Writing for Opus 5.6](docs/en/opus-5-6.md): what changed in the skills, and why.

## Limits

- Only the bookings screen is connected to the API. The others show sample data.
- The app was tested in a browser and bundled for Android, but not on a device or emulator.
- The sample APIs have no authentication. Do not publish them without it.
- The NestJS template keeps data in memory. Switch to your database's implementation before real use.
- Skills guide Claude but do not guarantee the result. Each template's check is what blocks mistakes.

## Contributing

Read [AGENTS.md](AGENTS.md) and run `node scripts/validate-skills.mjs` and `node scripts/build-catalog.mjs --check` before opening a pull request.

## License

[MIT](LICENSE), with credits in [ATTRIBUTION.md](ATTRIBUTION.md). Independent project, not affiliated with Anthropic or Meng To.
