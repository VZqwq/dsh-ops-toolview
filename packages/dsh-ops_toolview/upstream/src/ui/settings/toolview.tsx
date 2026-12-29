import { createElement, type ReactNode } from 'react'
import {
  DisclosureRow,
  IconApiOutlineRegular,
  IconBrowseOutlineRegular,
  IconEditOutlineRegular,
  IconSearchOutlineRegular,
  IconSparkleRegular,
} from '@deepseek-ai/dsh-client-ui-primitives/client'

/** Stock DSH tool icons reused by the corresponding ops_* tools. */
const ICON_FAMILY = {
  bash: IconApiOutlineRegular,
  grep: IconSearchOutlineRegular,
  read: IconBrowseOutlineRegular,
  edit: IconEditOutlineRegular,
  others: IconSparkleRegular,
} as const

/** Tool names are built from the public prefix once, never hand-written per tool. */
const OPS_PREFIX = 'ops_'
const toolName = (raw: string): string => `${OPS_PREFIX}${raw}`

/** Every ops_* tool shipped by dsh-ops, mapped to its stock DSH icon family. */
const TOOL_FAMILY = {
  bash: 'bash',
  batch: 'bash',
  result: 'bash',
  glob: 'grep',
  grep: 'grep',
  discover_tool: 'grep',
  read_files: 'read',
  inspect_local_file: 'read',
  stat: 'read',
  read_docx: 'read',
  read_pdf: 'read',
  read_table: 'read',
  write_file: 'edit',
  edit_file: 'edit',
  replace: 'edit',
  copy: 'edit',
  move: 'edit',
  diff: 'edit',
  remove: 'edit',
  status: 'others',
  tool_info: 'others',
  load_sdk: 'others',
} as const

const SUMMARY_KEYS = ['path', 'paths', 'pattern', 'query', 'command', 'file', 'file_path', 'target', 'text'] as const

interface ToolCallBlock {
  readonly phase?: string
  readonly argsRaw?: string
  readonly args?: Record<string, unknown>
  readonly call?: { readonly argsRaw?: string; readonly args?: Record<string, unknown> }
  readonly content?: ReadonlyArray<{ readonly type?: string; readonly text?: string }>
  readonly error?: unknown
}

interface OpsToolRowProps {
  readonly toolName: string
  readonly phase: string
  readonly block?: ToolCallBlock
  readonly useDisclosure: () => { readonly expanded: boolean; readonly toggle: () => void }
}

function clamp(text: string): string {
  return text.length > 120 ? `${text.slice(0, 120)}...` : text
}

function parseArgs(phase: string, block?: ToolCallBlock): Record<string, unknown> {
  if (block === undefined) return {}
  const raw = phase === 'result' ? block.call?.argsRaw : phase === 'start' ? block.argsRaw : undefined
  if (typeof raw === 'string' && raw !== '') {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch { /* Fall through to structured args. */ }
  }
  const args = phase === 'result' ? block.call?.args : phase === 'start' ? block.args : undefined
  return args !== null && typeof args === 'object' && !Array.isArray(args) ? args : {}
}

function resultText(block?: ToolCallBlock): string {
  if (block?.content === undefined) return ''
  return block.content
    .filter((item): item is { type: string; text: string } => item.type === 'text' && typeof item.text === 'string')
    .map(item => item.text)
    .join('\n')
}

function describe(toolName: string, phase: string, block?: ToolCallBlock) {
  const args = parseArgs(phase, block)
  let summary = ''
  for (const key of SUMMARY_KEYS) {
    const value = args[key]
    if (typeof value === 'string' && value !== '') { summary = clamp(value); break }
    if (Array.isArray(value) && value.length > 0 && typeof value[0] === 'string') {
      summary = clamp(value.slice(0, 3).join(', '))
      break
    }
  }
  const state = block === undefined ? 'preparing'
    : phase !== 'result' ? 'running'
    : block.error !== undefined ? 'error' : 'ok'
  const body = phase === 'result' ? block?.call?.argsRaw ?? ''
    : phase === 'start' ? block?.argsRaw ?? '' : ''
  const output = phase === 'result' ? resultText(block) : ''
  return { state, summary, body, output }
}

function OpsToolRow(props: OpsToolRowProps): ReactNode {
  const { toolName, phase, block, useDisclosure } = props
  const { expanded, toggle } = useDisclosure()
  const model = describe(toolName, phase, block)
  const expandable = model.body !== '' || model.output !== ''
  const open = expanded && expandable
  const family = TOOL_FAMILY[toolName.slice(OPS_PREFIX.length) as keyof typeof TOOL_FAMILY] ?? 'others'
  const Icon = ICON_FAMILY[family]
  const summary = model.summary === '' ? null : createElement('span', {
    style: { color: 'var(--dsw-alias-label-tertiary)', fontSize: '13px', marginLeft: '6px' },
  }, model.summary)
  const body = !open ? null : createElement('div', {
    style: { display: 'grid', gap: '6px', padding: '8px 0', minWidth: 0 },
  },
    model.body !== '' ? createElement('pre', {
      style: { margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' },
    }, model.body) : null,
    model.output !== '' ? createElement('pre', {
      style: { margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: '12px',
        color: model.state === 'error' ? 'var(--dsw-alias-label-danger)' : 'var(--dsw-alias-label-primary)' },
    }, model.output) : null
  )
  return createElement('div', { 'data-ops-toolview': toolName, 'data-state': model.state },
    createElement(DisclosureRow, {
      icon: createElement(Icon, { size: 14 }),
      title: toolName,
      running: model.state === 'running' || model.state === 'preparing',
      open,
      expandable,
      expandOnRowClick: true,
      keepContentWhenOpen: true,
      onToggle: toggle,
      collapsedContent: summary,
    }, body)
  )
}

interface ToolviewContext {
  readonly slots: {
    inject(name: string, factory: () => Iterable<unknown>): void
    register(entry: { name: string; key: string }, component: unknown): unknown
  }
}

/** Register one stock-icon row for each ops_* tool in the session-scoped toolview slot. */
export function registerOpsToolviews(ctx: ToolviewContext): void {
  ctx.slots.inject('tool.call.toolview', function* () {
    for (const raw of Object.keys(TOOL_FAMILY)) {
      yield ctx.slots.register({ name: 'tool.call.toolview', key: toolName(raw) }, OpsToolRow)
    }
  })
}
