import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import vm from 'node:vm'

const root = path.dirname(new URL(import.meta.url).pathname)
const standalone = path.join(root, 'packages/dsh-plugin-ops_toolview/client.js')
const derived = path.join(root, 'packages/dsh-ops_toolview/lib/client.js')

const PRIMITIVES = [
  'DisclosureRow', 'IconApiOutlineRegular', 'IconBrowseOutlineRegular',
  'IconEditOutlineRegular', 'IconSearchOutlineRegular', 'IconSparkleRegular',
]

const EXPECTED_TOOLS = [
  'ops_bash', 'ops_batch', 'ops_result',
  'ops_glob', 'ops_grep', 'ops_discover_tool',
  'ops_read_files', 'ops_inspect_local_file', 'ops_stat',
  'ops_read_docx', 'ops_read_pdf', 'ops_read_table',
  'ops_write_file', 'ops_edit_file', 'ops_replace',
  'ops_copy', 'ops_move', 'ops_diff', 'ops_remove',
  'ops_status', 'ops_tool_info', 'ops_load_sdk',
]

const EXPECTED_ICON = {
  ops_bash: 'IconApiOutlineRegular',
  ops_glob: 'IconSearchOutlineRegular',
  ops_grep: 'IconSearchOutlineRegular',
  ops_read_files: 'IconBrowseOutlineRegular',
  ops_edit_file: 'IconEditOutlineRegular',
  ops_write_file: 'IconEditOutlineRegular',
  ops_status: 'IconSparkleRegular',
}

function loadClient(file) {
  let loaded
  const sandbox = {
    window: { __ModuleLoader__: { load: value => { loaded = value } } },
    console,
    setTimeout,
    clearTimeout,
  }
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file })
  assert.ok(loaded, `${file} did not register a module`)
  return loaded
}

function mockRequire(request) {
  if (request === 'react') return { createElement: (type, props, ...children) => ({ type, props, children }) }
  if (request === 'react/jsx-runtime') return { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) }
  if (request === '@deepseek-ai/dsh-client-ui-primitives/client') {
    return Object.fromEntries(PRIMITIVES.map(name => [name, { name }]))
  }
  throw new Error(`Unexpected require: ${request}`)
}

function registrationsFor(client) {
  const registrations = []
  const ctx = {
    slots: {
      inject(name, factory) {
        if (name !== 'tool.call.toolview') return
        const result = factory()
        if (result && typeof result[Symbol.iterator] === 'function') registrations.push(...result)
        else if (result) registrations.push(result)
      },
      register(entry, component) {
        return { entry, component }
      },
    },
    effect() {},
    get() { return undefined },
    inject() { return { dispose() {} } },
  }
  const mod = client.factory(mockRequire)
  const result = mod.apply(ctx)
  if (result && typeof result.then === 'function') return result.then(() => registrations)
  return registrations
}

for (const [label, file] of [['standalone plugin', standalone], ['derived dsh-ops', derived]]) {
  test(`${label}: registers all ops_* tools with stock DSH icons`, async () => {
    const client = loadClient(file)
    const registrations = await registrationsFor(client)
    const rows = registrations.filter(item => item.entry.name === 'tool.call.toolview')
    const keys = rows.map(item => item.entry.key)
    assert.equal(keys.length, EXPECTED_TOOLS.length)
    for (const tool of EXPECTED_TOOLS) assert.ok(keys.includes(tool), `${tool} missing`)
    for (const [tool, icon] of Object.entries(EXPECTED_ICON)) {
      const row = rows.find(item => item.entry.key === tool)
      assert.ok(row, `${tool} row missing`)
      const rendered = row.component({
        toolName: tool,
        phase: 'result',
        block: { call: { argsRaw: '{}' }, content: [{ type: 'text', text: 'ok' }] },
        useDisclosure: () => ({ expanded: false, toggle() {} }),
      })
      const disclosed = rendered.children[0]
      assert.equal(disclosed.props.icon.type.name, icon, `${tool} icon mismatch`)
    }
  })
}

test('upstream patch applies to dsh-ops v0.5.12', () => {
  const patch = fs.readFileSync(path.join(root, 'packages/dsh-ops_toolview/upstream.patch'), 'utf8')
  assert.match(patch, /a\/src\/ui\/settings\/index\.tsx/)
  assert.match(patch, /b\/src\/ui\/settings\/toolview\.tsx/)
  assert.match(patch, /b\/test\/client-toolview-icons\.test\.mjs/)
  assert.match(patch, /registerOpsToolviews/)
})
