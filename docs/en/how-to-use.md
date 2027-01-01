# How to use

*[Português](../pt-BR/como-usar.md)*

You write the request in your own words and Claude chooses the skill. This guide shows the most common paths, from start to finish.

## Install

**In a project created here:** nothing to do. The right skills are already in `.claude/skills`.

**In all your projects,** in Claude Code:

```text
/plugin marketplace add ccpnexatech/nexa-skills
/plugin install nexa-skills@nexa
```

**In a single project,** without the plugin:

```bash
git clone https://github.com/ccpnexatech/nexa-skills.git
mkdir -p my-project/.claude/skills
cp -r nexa-skills/skills/professional-ui nexa-skills/skills/golden-palette my-project/.claude/skills/
cp nexa-skills/LICENSE my-project/.claude/skills/
```

**To know it worked:** open the project in Claude Code and type `/`. The names are in the list.

## Write a good request

Say four things: **where**, **what**, **for whom** and **what may not change**.

| Vague | Clear |
|---|---|
| "improve this screen" | "On the charges screen, make it clear who is late. The receptionist uses it on a computer. Keep the colors." |
| "make a clinic app" | "Create an app for a clinic with 3 doctors. Patients book and reschedule on the phone. The API is in Laravel." |
| "fix the endpoint" | "Two patients got the same time. That cannot happen, even with two clicks at once." |

To choose the skill yourself, call it by name: `/golden-palette calm blue for a clinic`. If it came from the plugin, the name is `/nexa-skills:golden-palette`.

## Complete paths

### 1. A new system, with website, app and API

```bash
node scripts/new-project.mjs web-nextjs ../clinic-web --system clinic
node scripts/new-project.mjs mobile-expo ../clinic-app --system clinic
node scripts/new-project.mjs backend-nestjs ../clinic-api
```

Then, in each folder, open Claude and ask:

1. "The name is Boa Vista Clinic and the color is a calm blue. Adjust it." → `golden-palette`, `shared-components`
2. "In the API, patients under 18 need a guardian." → `nestjs-use-case`
3. "In the app, show the guardian on the patient screen." → `mobile-expo-feature`
4. "Do not stop until the check passes and the flow works at 360 px." → `iterate-until-verified`
5. "Commit and open the PR." → `workflow-ship-change`

### 2. A screen that looks bad

1. "What is wrong with this screen? Only review it." → `audit-ai-design-slop`, nothing changes
2. "Fix the first three." → `no-ai-design-slop`
3. "Now improve the empty, error and loading states." → `professional-ui`
4. "Send me before and after." → `workflow-progress-screenshots`

### 3. A page to sell something

1. "A sales page for my baking course. The action is joining the waiting list." → `landing-page`
2. "The blocks should appear on scroll, without a library." → `animation-on-scroll`
3. "Is it too close to the reference?" → `audit-reference-originality`

### 4. Publish your own project

1. "I want this folder public on GitHub. Look for secrets first." → `publish-project-to-github`
2. "Document how it was made." → `create-project-history`

## Two similar skills

| If you want | Use | Not |
|---|---|---|
| only an opinion, no changes | `audit-ai-design-slop` | `no-ai-design-slop` |
| to remove decoration and the AI look | `no-ai-design-slop` | `professional-ui` |
| better hierarchy, forms and states | `professional-ui` | `no-ai-design-slop` |
| a new screen with route and data | `nextjs-feature` or `mobile-expo-feature` | `shared-components` |
| gestures, sheets, confirmation and the feel of an app | `mobile-app-ui` | `mobile-expo-feature` |
| to choose what to use from references | `judge-references` | `audit-reference-originality` |
| to know if the product matches the approved design | `compare-design-with-build` | `image-to-code` |
| to publish an app with its server and database | `verify-mobile-release` | `workflow-ship-change` |
| to teach the whole product to newcomers | `repository-course` | `create-project-history` |
| a component, a theme or a translation | `shared-components` | `professional-ui` |
| people to learn a screen on the first visit | `guided-tour` | `shared-components` |
| one offer and one button | `landing-page` | `build-awwwards-quality-sites` |
| the product working on the page | `product-proof-saas` | `landing-page` |
| to impress with art direction | `build-awwwards-quality-sites` | `landing-page` |
| reveals on scroll, no library | `animation-on-scroll` | `gsap` |
| one sequence or one pinned section | `gsap` | `cinematic-gsap-lenis-motion-system` |
| the product told in scenes | `gsap-scrolltrigger-storytelling` | `gsap` |
| motion across the whole site | `cinematic-gsap-lenis-motion-system` | `gsap` |
| one decorative 3D object | `webgl-3d-object` | `threejs` |
| interactive or broken 3D | `threejs` | `webgl-3d-object` |
| a change in an existing repository | `workflow-ship-change` | `publish-project-to-github` |

## When it does not come out right

| What happened | What to do |
|---|---|
| The skill was not used | Call it by name, with `/` |
| The wrong skill came | Say which one you want. Then open an issue with your request, so it joins the [test](../../evals/triggers.json) |
| The visual is too plain | Add `Make visuals look better.` to the request. [Why](opus-5-6.md) |
| It changed too much | Say what stays: "only the table, nothing else changes" |
| It says done and it is not | "Show the proof of each item" → `audit-verify-explain` |

Every skill, with a sample request for each: [catalog](skills.md).
