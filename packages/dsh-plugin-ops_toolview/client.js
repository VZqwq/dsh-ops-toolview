window.__ModuleLoader__.load({
  id: '@vzqwq/dsh-plugin-ops_toolview',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const P = require('@deepseek-ai/dsh-client-ui-primitives/client');

    // Each ops tool borrows the icon of the stock DSH tool it corresponds to.
    const ICON_FAMILY = {
      bash: 'IconApiOutlineRegular',   // stock bash
      grep: 'IconSearchOutlineRegular', // stock grep / glob
      read: 'IconBrowseOutlineRegular', // stock read
      edit: 'IconEditOutlineRegular',  // stock edit / write
      others: 'IconSparkleRegular',    // stock generic row
    };
    const TOOL_FAMILY = {
      ops_bash: 'bash',
      ops_batch: 'bash',
      ops_result: 'bash',
      ops_glob: 'grep',
      ops_grep: 'grep',
      ops_discover_tool: 'grep',
      ops_read_files: 'read',
      ops_inspect_local_file: 'read',
      ops_stat: 'read',
      ops_read_docx: 'read',
      ops_read_pdf: 'read',
      ops_read_table: 'read',
      ops_write_file: 'edit',
      ops_edit_file: 'edit',
      ops_replace: 'edit',
      ops_copy: 'edit',
      ops_move: 'edit',
      ops_diff: 'edit',
      ops_remove: 'edit',
      ops_status: 'others',
      ops_tool_info: 'others',
      ops_load_sdk: 'others',
    };
    const SUMMARY_KEYS = ['path', 'paths', 'pattern', 'query', 'command', 'file', 'file_path', 'target', 'text'];

    function clamp(text) {
      const value = String(text);
      return value.length > 120 ? value.slice(0, 120) + '...' : value;
    }

    function parseArgs(phase, block) {
      if (!block) return {};
      const raw = phase === 'result' ? block.call && block.call.argsRaw : phase === 'start' ? block.argsRaw : null;
      if (typeof raw === 'string' && raw !== '') {
        try {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
        } catch (_) {}
      }
      const args = phase === 'result' ? block.call && block.call.args : phase === 'start' ? block.args : null;
      return args && typeof args === 'object' && !Array.isArray(args) ? args : {};
    }

    function resultText(block) {
      if (!block || !Array.isArray(block.content)) return '';
      const parts = [];
      for (const item of block.content) {
        if (item && item.type === 'text' && typeof item.text === 'string') parts.push(item.text);
      }
      return parts.join('\n');
    }

    function describe(toolName, phase, block) {
      const args = parseArgs(phase, block);
      let summary = '';
      for (const key of SUMMARY_KEYS) {
        const value = args[key];
        if (typeof value === 'string' && value !== '') { summary = clamp(value); break; }
        if (Array.isArray(value) && value.length > 0 && typeof value[0] === 'string') {
          summary = clamp(value.slice(0, 3).join(', '));
          break;
        }
      }
      const state = !block ? 'preparing'
        : phase !== 'result' ? 'running'
        : block.error ? 'error' : 'ok';
      const body = phase === 'result' && block && block.call && typeof block.call.argsRaw === 'string' ? block.call.argsRaw
        : phase === 'start' && typeof block.argsRaw === 'string' ? block.argsRaw : '';
      const output = phase === 'result' ? resultText(block) : '';
      return { state, summary, body, output };
    }

    function OpsToolRow(props) {
      const { toolName, phase, block, useDisclosure } = props;
      const { expanded, toggle } = useDisclosure();
      const model = describe(toolName, phase, block);
      const expandable = model.body !== '' || model.output !== '';
      const open = expanded && expandable;
      const Icon = P[ICON_FAMILY[TOOL_FAMILY[toolName] || 'others']];
      const summary = model.summary === '' ? null : h('span', {
        style: { color: 'var(--dsw-alias-label-tertiary)', fontSize: '13px', marginLeft: '6px' },
      }, model.summary);
      const body = open ? h('div', {
        style: { display: 'grid', gap: '6px', padding: '8px 0', minWidth: 0 },
      },
        model.body !== '' ? h('pre', {
          style: { margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' },
        }, model.body) : null,
        model.output !== '' ? h('pre', {
          style: { margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: '12px', color: model.state === 'error' ? 'var(--dsw-alias-label-danger)' : 'var(--dsw-alias-label-primary)' },
        }, model.output) : null
      ) : null;
      return h('div', { 'data-ops-toolview': toolName, 'data-state': model.state },
        h(P.DisclosureRow, {
          icon: h(Icon, { size: 14 }),
          title: toolName,
          running: model.state === 'running' || model.state === 'preparing',
          open,
          expandable,
          expandOnRowClick: true,
          keepContentWhenOpen: true,
          onToggle: toggle,
          collapsedContent: summary,
        }, body)
      );
    }

    const name = '@vzqwq/dsh-plugin-ops_toolview';
    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('tool.call.toolview', function* () {
          for (const key of Object.keys(TOOL_FAMILY)) {
            yield ctx.slots.register({ name: 'tool.call.toolview', key }, OpsToolRow);
          }
        });
      },
    };
  },
});
