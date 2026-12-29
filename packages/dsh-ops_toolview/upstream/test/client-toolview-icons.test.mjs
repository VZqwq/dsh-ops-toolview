/** Assert that every ops_* tool call row uses the matching stock DSH icon. */
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import { assert, test, report, PACKAGE_ROOT } from './lib/harness.mjs'

const require = createRequire(import.meta.url)
const h = (type, props, ...children) => ({ type, props, children })
const ICONS = [
  'DisclosureRow', 'IconApiOutlineRegular', 'IconBrowseOutlineRegular',
  'IconEditOutlineRegular', 'IconSearchOutlineRegular', 'IconSparkleRegular',
]
const primitives = Object.fromEntries(ICONS.map(name => [name, { name }]))
const external = name => name === 'react' ? { createElement: h }
  : name === 'react/jsx-runtime' ? { jsx: h, jsxs: h }
    : name === '@deepseek-ai/dsh-client-ui-primitives/client' ? primitives
      : require(name)

let definition
globalThis.window = { __ModuleLoader__: { load: value => { definition = value } } }
try {
  vm.runInThisContext(fs.readFileSync(path.join(PACKAGE_ROOT, 'lib/client.js'), 'utf8'), { filename: 'lib/client.js' })
} finally {
  delete globalThis.window
}
assert.ok(definition, 'client bundle did not register a module')

const rows = []
const ctx = {
  slots: {
    inject(name, factory) {
      if (name !== 'tool.call.toolview') return
      const result = factory()
      if (result && typeof result[Symbol.iterator] === 'function') rows.push(...result)
      else if (result) rows.push(result)
    },
    register(entry, component) { return { entry, component } },
  },
  effect() {},
  get() { return undefined },
  inject() { return { dispose() {} } },
}
await definition.factory(external).apply(ctx)

const expected = {
  ops_bash: 'IconApiOutlineRegular',
  ops_batch: 'IconApiOutlineRegular',
  ops_result: 'IconApiOutlineRegular',
  ops_glob: 'IconSearchOutlineRegular',
  ops_grep: 'IconSearchOutlineRegular',
  ops_discover_tool: 'IconSearchOutlineRegular',
  ops_read_files: 'IconBrowseOutlineRegular',
  ops_inspect_local_file: 'IconBrowseOutlineRegular',
  ops_stat: 'IconBrowseOutlineRegular',
  ops_read_docx: 'IconBrowseOutlineRegular',
  ops_read_pdf: 'IconBrowseOutlineRegular',
  ops_read_table: 'IconBrowseOutlineRegular',
  ops_write_file: 'IconEditOutlineRegular',
  ops_edit_file: 'IconEditOutlineRegular',
  ops_replace: 'IconEditOutlineRegular',
  ops_copy: 'IconEditOutlineRegular',
  ops_move: 'IconEditOutlineRegular',
  ops_diff: 'IconEditOutlineRegular',
  ops_remove: 'IconEditOutlineRegular',
  ops_status: 'IconSparkleRegular',
  ops_tool_info: 'IconSparkleRegular',
  ops_load_sdk: 'IconSparkleRegular',
}

const registered = rows.filter(item => item.entry.name === 'tool.call.toolview')
test(`registers all ${Object.keys(expected).length} ops_* tool views`, () => {
  assert.equal(registered.length, Object.keys(expected).length)
  for (const key of Object.keys(expected)) {
    assert.ok(registered.some(item => item.entry.key === key), `${key} is not registered`)
  }
})

for (const [key, icon] of Object.entries(expected)) {
  test(`${key} uses ${icon}`, () => {
    const row = registered.find(item => item.entry.key === key)
    assert.ok(row, `${key} is not registered`)
    const rendered = row.component({
      toolName: key,
      phase: 'result',
      block: { call: { argsRaw: '{}' }, content: [{ type: 'text', text: 'ok' }] },
      useDisclosure: () => ({ expanded: false, toggle() {} }),
    })
    assert.equal(rendered.children[0].props.icon.type.name, icon)
  })
}

report()
