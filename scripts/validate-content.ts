import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  homeSchema,
  aboutSchema,
  programsSchema,
  donateSchema,
  impactSchema,
  contactSchema,
} from '../src/lib/content-schemas'

const contentDir = resolve(import.meta.dirname, '..', 'src', 'content')

const files: Record<string, { schema: import('zod').ZodSchema; path: string }> = {
  'home.json': { schema: homeSchema, path: resolve(contentDir, 'home.json') },
  'about.json': { schema: aboutSchema, path: resolve(contentDir, 'about.json') },
  'programs.json': { schema: programsSchema, path: resolve(contentDir, 'programs.json') },
  'donate.json': { schema: donateSchema, path: resolve(contentDir, 'donate.json') },
  'impact.json': { schema: impactSchema, path: resolve(contentDir, 'impact.json') },
  'contact.json': { schema: contactSchema, path: resolve(contentDir, 'contact.json') },
}

let hasErrors = false

for (const [name, { schema, path }] of Object.entries(files)) {
  const raw = readFileSync(path, 'utf-8')
  const parsed = JSON.parse(raw)
  const result = schema.safeParse(parsed)
  if (!result.success) {
    console.error(`\n❌ ${name}`)
    for (const issue of result.error.issues) {
      console.error(`   ${issue.path.join('.')}: ${issue.message}`)
    }
    hasErrors = true
  } else {
    console.log(`✓ ${name}`)
  }
}

if (hasErrors) {
  process.exit(1)
} else {
  console.log('\nAll content files valid.')
}
