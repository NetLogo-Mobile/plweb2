import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'

const dom = new JSDOM('')
globalThis.window = dom.window
globalThis.document = dom.window.document

const { sanitizeMermaidSvg } = await import('../src/services/pltxt2htm/sanitizeMermaidSvg.ts')

test('Mermaid SVG sanitization preserves HTML labels and removes executable markup', () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">
    <foreignObject width="100" height="40">
      <div xmlns="http://www.w3.org/1999/xhtml" class="label">
        <span>Safe label</span><img src="x" onerror="alert(1)" />
      </div>
    </foreignObject>
    <script>alert(2)</script>
    <text onclick="alert(3)">SVG label</text>
  </svg>`

  const sanitized = sanitizeMermaidSvg(svg)
  const output = new JSDOM(sanitized).window.document

  assert.equal(output.querySelector('foreignObject .label span')?.textContent, 'Safe label')
  assert.equal(output.querySelector('foreignObject img')?.getAttribute('onerror'), null)
  assert.equal(output.querySelector('script'), null)
  assert.equal(output.querySelector('text')?.getAttribute('onclick'), null)
})
