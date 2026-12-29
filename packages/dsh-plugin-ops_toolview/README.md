*English* | [简体中文](README_zhcn.md) | [繁体中文](README_zhtw.md)

# @vzqwq/dsh-plugin-ops_toolview

Give every `ops_*` tool from [dsh-ops](https://github.com/T-Auto/dsh-ops) the same icon that DeepSeek Harness (DSH) uses for its matching built-in tool. This is a standalone Web Client plugin: it does not modify or replace dsh-ops.

## Features

- Maps all 22 `ops_*` tools of dsh-ops 0.5.12 to stock DSH icons from `@deepseek-ai/dsh-client-ui-primitives/client`: `ops_bash` gets the `bash` icon, `ops_grep` and `ops_glob` get the `grep` / `glob` icon, `ops_read_files` gets the `read` icon, `ops_edit_file` and `ops_write_file` get the `edit` / `write` icon, and tools with no built-in counterpart keep the generic row icon.
- Registers one row per tool name in the keyed `tool.call.toolview` Slot, preserving the original expand/collapse, summary, arguments and result display.
- No Host-side logic, no network calls, no extra dependencies.

## Prerequisites

- DeepSeek Harness (DSH) `0.4.0-rc.1` or newer, Web profile.
- `dsh-ops` installed and enabled (tools must be visible to the Agent).

## Usage

Install the bundle with the Plugin Manager, or run:

```sh
dsh plugin add @vzqwq/dsh-plugin-ops_toolview
```

Restart DSH if hot reload does not recompose the Client module. Call any `ops_*` tool, and its conversation row shows the matching stock icon.

## Configuration

No configuration keys. To change a single icon, edit `TOOL_FAMILY` or `ICON_FAMILY` in `client.js` and reload the Client module.

## Install from source

```sh
git clone https://github.com/VZqwq/dsh-ops-toolview.git
cd dsh-ops-toolview/packages/dsh-plugin-ops_toolview
dsh plugin add "link:$(pwd)"
```

## Development and testing

`client.js` is a plain CommonJS browser module loaded by `window.__ModuleLoader__`; it imports `react` and `@deepseek-ai/dsh-client-ui-primitives/client` from the host module table. Run `node --test test.mjs` from the repository root to check that every dsh-ops tool is mapped and every icon name exists in the primitives export.

## License

MIT + NO CLAUDE License (MITNC-1.0), see [LICENSE](LICENSE).
