# Upstream PR draft: T-Auto/dsh-ops

Base: `T-Auto/dsh-ops` main.
Feature branch: `ops-toolview-icons` on `VZqwq/dsh-ops` fork.
Patch file: `upstream.patch` (generated against `v0.5.12`, applies cleanly to current main).

## PR title

`feat(ui): give ops_* tool rows the stock DSH icons`

## PR body (copy as-is, strip the outer four-backtick fence)

````markdown
## Summary

dsh-ops ships 22 `ops_*` tools. In the Web Client they currently fall through to the generic row and all show the same sparkle icon. This change registers one `tool.call.toolview` row per `ops_*` tool name, reusing the stock DSH icon of the matching built-in tool so the conversation row is immediately recognizable.

Tool names are built from one `OPS_PREFIX` constant rather than hand-written per tool. The row keeps the original expand/collapse, summary, arguments and result display; only the leading icon changes. Icons come from `@deepseek-ai/dsh-client-ui-primitives/client`, which is already in `dsh.client.inject` and allowed by `scripts/lib/build/client.mjs`.

| ops tool family | stock DSH icon source |
| --- | --- |
| `bash`, `batch`, `result` | `bash` (`IconApiOutlineRegular`) |
| `glob`, `grep`, `discover_tool` | `grep` / `glob` (`IconSearchOutlineRegular`) |
| `read_files`, `inspect_local_file`, `stat`, `read_docx`, `read_pdf`, `read_table` | `read` (`IconBrowseOutlineRegular`) |
| `write_file`, `edit_file`, `replace`, `copy`, `move`, `diff`, `remove` | `write` / `edit` (`IconEditOutlineRegular`) |
| `status`, `tool_info`, `load_sdk` | generic row (`IconSparkleRegular`) |

## Files

- `src/ui/settings/toolview.tsx` (new): `TOOL_FAMILY` map, `OpsToolRow`, `registerOpsToolviews`.
- `src/ui/settings/index.tsx`: call `registerOpsToolviews(ctx)` at the end of `apply`.
- `test/client-toolview-icons.test.mjs` (new): asserts all 22 registrations and their icon components.

## Validation

```
patch -p1 --dry-run < upstream.patch
  checking file src/ui/settings/index.tsx
  checking file src/ui/settings/toolview.tsx
  checking file test/client-toolview-icons.test.mjs

DSH_HOME="$(mktemp -d)" node test/client-toolview-icons.test.mjs
  ok: 23, fail: 0 (exit 0)
```

The full `npm run verify` gate was not run on this checkout; please confirm it in CI.

> [!TIP]
> 这个PR由我代表VZService提交~
````

## How to submit

Apply `upstream.patch` on an isolated branch of a fork, run `npm run verify`, push the branch, and open the PR with the title and body above. No `Co-authored-by` or AI attribution lines, per the upstream `AGENTS.md` rule.
