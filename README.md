*English* | [简体中文](README_zhcn.md) | [繁体中文](README_zhtw.md)

# dsh-ops-toolview

Two ways to give every `ops_*` tool from [dsh-ops](https://github.com/T-Auto/dsh-ops) the same stock DeepSeek Harness (DSH) icon as its matching built-in tool.

| Package | Directory | What it is |
| --- | --- | --- |
| `@vzqwq/dsh-plugin-ops_toolview` | `packages/dsh-plugin-ops_toolview` | Standalone Client plugin. Install it alongside stock dsh-ops; no upstream files changed. |
| `@vzqwq/dsh-ops_toolview` | `packages/dsh-ops_toolview` | Modified dsh-ops 0.5.12 build with the icons built in, plus the upstream patch and PR draft. |

## Icon mapping

All 22 `ops_*` tools reuse stock DSH icons: `bash` family uses `IconApiOutlineRegular`, `grep` / `glob` family uses `IconSearchOutlineRegular`, `read` family uses `IconBrowseOutlineRegular`, `edit` / `write` family uses `IconEditOutlineRegular`, and tools without a built-in counterpart keep the generic `IconSparkleRegular`. Expand/collapse, summary, arguments and result display stay the same.

## Install

Pick one of the two, not both:

```sh
# standalone plugin, kept alongside stock dsh-ops
dsh plugin add @vzqwq/dsh-plugin-ops_toolview

# or the modified dsh-ops build (remove stock dsh-ops first)
dsh plugin add "link:packages/dsh-ops_toolview"
```

## Test

```sh
node --test test.mjs
```

Checks all 22 tool mappings and icons in both packages, and that `upstream.patch` applies to dsh-ops v0.5.12.

## Upstream PR

[packages/dsh-ops_toolview/PR.md](packages/dsh-ops_toolview/PR.md) holds the patch and the drafted PR title/body for `T-Auto/dsh-ops`. The PR itself is submitted by the repository owner.

## License

Standalone plugin and this repository: MIT + NO CLAUDE License (MITNC-1.0), see [LICENSE](LICENSE). The derived dsh-ops package keeps upstream MIT license and notices; its UI addition is contributed back under MIT.
