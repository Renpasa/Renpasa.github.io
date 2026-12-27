import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

type JsonObject = Record<string, unknown>

function removeKeys(target: unknown, keys: string[]) {
  if (!target || typeof target !== 'object' || Array.isArray(target)) return
  const record = target as JsonObject
  for (const key of keys) delete record[key]
}

function sanitizeDemoFixtures(): Plugin {
  return {
    name: 'sanitize-demo-fixtures',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('/src/data/demos/') || !id.endsWith('.json')) return null
      const data = JSON.parse(code) as JsonObject

      if (id.endsWith('/ae_396.json')) {
        delete data.public_safe_before_after_visuals
        delete data.unknowns
        delete data.title
        delete data.notes
        removeKeys(data.source, [
          'project',
          'issue_ref',
          'pull_request',
          'base',
          'pr_head',
          'merge_commit',
          'measured_candidate_commit',
        ])
        removeKeys(data.design, ['effort', 'two_gitless_copies', 'same_model_effort'])
        const arms = data.arms as JsonObject | undefined
        removeKeys(arms?.before, ['version'])
        removeKeys(arms?.after, ['version'])
      }

      if (id.endsWith('/m1_fullday.json')) {
        delete data.selection
        delete data.unknowns
        removeKeys(data.full_day_overview, ['corpus_ledger_context'])
        const secondary = data.secondary_bug_catch_proof as JsonObject | undefined
        const attribution = secondary?.attribution_catch as JsonObject | undefined
        removeKeys(attribution, ['transcript_offsets', 'title'])
        removeKeys(attribution?.R03, ['transcript_offsets'])
        const fallback = secondary?.decoupling_fallback_proof as JsonObject | undefined
        removeKeys(fallback, ['proof_limits', 'rerun_2026_12_16'])
        removeKeys(fallback?.invariants, ['sdk_probe_calls_except_a3'])
      }

      if (id.endsWith('/m2_r2t_308.json')) {
        delete data.source
        delete data.notes
        delete data.unknowns
      }

      return { code: JSON.stringify(data), map: null }
    },
  }
}

function githubPagesSpaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const indexFile = resolve(outDir, 'index.html')
      const fallbackFile = resolve(outDir, '404.html')
      if (!existsSync(indexFile)) return
      copyFileSync(indexFile, fallbackFile)
      for (const route of [
        'cases/ae-factory',
        'cases/qbridge-m1',
        'cases/qbridge-m2',
        'cases/factory-testbed',
        'cases/biomedical-signals',
      ]) {
        const routeIndex = resolve(outDir, route, 'index.html')
        mkdirSync(dirname(routeIndex), { recursive: true })
        copyFileSync(indexFile, routeIndex)
      }
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [sanitizeDemoFixtures(), react(), tailwindcss(), githubPagesSpaFallback()],
})
