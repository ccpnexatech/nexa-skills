// Reads what each skill declares about itself. Used by the other scripts. No dependencies.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = join(dirname(fileURLToPath(import.meta.url)), '..')
export const skillsDir = join(root, 'skills')

export function readSkills() {
  return readdirSync(skillsDir).map((name) => {
    const text = readFileSync(join(skillsDir, name, 'SKILL.md'), 'utf8')
    const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? ''
    const read = (field) => new RegExp(`^  ${field}: (.+)$`, 'm').exec(frontmatter)?.[1] ?? ''
    const templates = read('templates')
    return {
      name,
      category: read('category'),
      declaresTemplates: templates !== '',
      templates: templates === 'none' ? [] : templates.split(' ').filter(Boolean),
    }
  })
}
