import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'
import detailSource from '../src/features/servers/electron/ServerDetail.vue?raw'

const stylesheet = readFileSync(resolve('src/components/media-detail/media-detail.less'), 'utf8')

// jsdom cannot evaluate this less file, so assert on the source: the season
// buttons rendered by the server detail page live in `.episodes-section`, and
// the base `.season-tabs { display: none }` rule must be overridden there.
it('keeps the server detail season buttons visible', () => {
  expect(detailSource).toMatch(/<section[^>]*class="episodes-section"[^>]*>\s*<div class="season-tabs">/)
  expect(stylesheet).toMatch(/:where\(\.media-detail\) \.season-tabs\s*\{\s*display:\s*none;/)
  const override = stylesheet.match(/\.media-detail \.episodes-section \.season-tabs\s*\{([^}]*)\}/)
  expect(override, 'override rule for .episodes-section .season-tabs').not.toBeNull()
  expect(override![1]).toMatch(/display:\s*flex/)
})
