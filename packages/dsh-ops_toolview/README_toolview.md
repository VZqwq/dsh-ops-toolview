*English* | [简体中文](README_toolview_zhcn.md) | [繁体中文](README_toolview_zhtw.md)

# ops toolview icons in @vzqwq/dsh-ops_toolview

This directory is a modified build of [dsh-ops](https://github.com/T-Auto/dsh-ops) 0.5.12. The only change is the conversation row icon of every `ops_*` tool: each one now uses the same stock DeepSeek Harness (DSH) icon as its matching built-in tool. All other upstream files, presets, native payloads and configuration keys stay untouched.

See [README.md](README.md) / [README.en.md](README.en.md) for the upstream dsh-ops documentation.

## What changed

- `upstream/src/ui/settings/toolview.tsx`: new Client module that maps all 22 `ops_*` tools to the stock DSH icon families (`bash`, `grep` / `glob`, `read`, `edit` / `write`, generic) and registers one row per tool name in the keyed `tool.call.toolview` Slot.
- `upstream/src/ui/settings/index.tsx`: calls `registerOpsToolviews(ctx)` from `apply`.
- `upstream.patch`: unified diff against dsh-ops v0.5.12, ready for the upstream pull request described in [PR.md](PR.md).
- `lib/client.js`: compiled equivalent of the patch, packaged for direct installation.
- `cordis.patch.yml`, `package.json`, `dsh-plugin.json`: package identity renamed to `@vzqwq/dsh-ops_toolview`.

## Install

Remove the stock `dsh-ops` bundle first (both own the same tool names), then install this directory:

```sh
dsh plugin add "link:$(pwd)"
```

## Test

From the repository root, `node --test test.mjs` verifies all 22 tool mappings and icons in both packages and checks that `upstream.patch` contains both file changes.

## License

Upstream dsh-ops is MIT; see [LICENSE](LICENSE) and [NOTICE](NOTICE). The UI addition under `upstream/src/ui/settings/toolview.tsx` is contributed back to upstream under the same MIT license.
