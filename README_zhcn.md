[English](README.md) | *简体中文* | [繁体中文](README_zhtw.md)

# dsh-ops-toolview

给 [dsh-ops](https://github.com/T-Auto/dsh-ops) 的每个 `ops_*` 工具配上 DeepSeek Harness（DSH）内置对应工具同款图标，同一个仓库提供两个版本。

| 包 | 目录 | 说明 |
| --- | --- | --- |
| `@vzqwq/dsh-plugin-ops_toolview` | `packages/dsh-plugin-ops_toolview` | 独立 Client 插件，和原版 dsh-ops 一起装，不动上游文件。 |
| `@vzqwq/dsh-ops_toolview` | `packages/dsh-ops_toolview` | 改过的 dsh-ops 0.5.12 整包，内置图标，另附上游补丁与 PR 文案。 |

## 图标对应

全部 22 个 `ops_*` 工具直接复用 DSH 原生图标：`bash` 系用 `IconApiOutlineRegular`，`grep` / `glob` 系用 `IconSearchOutlineRegular`，`read` 系用 `IconBrowseOutlineRegular`，`edit` / `write` 系用 `IconEditOutlineRegular`，没有内置对应的沿用通用行图标 `IconSparkleRegular`。展开收起、摘要、参数与结果展示保持不变。

## 安装

二选一，不要同时装：

```sh
# 独立插件，与原版 dsh-ops 共存
dsh plugin add @vzqwq/dsh-plugin-ops_toolview

# 或改过的 dsh-ops 整包（先移除原版 dsh-ops）
dsh plugin add "link:packages/dsh-ops_toolview"
```

## 测试

```sh
node --test test.mjs
```

校验两个包全部 22 个工具映射与图标，并核对 `upstream.patch` 能应用到 dsh-ops v0.5.12。

## 上游 PR

[packages/dsh-ops_toolview/PR.md](packages/dsh-ops_toolview/PR.md) 放补丁与给 `T-Auto/dsh-ops` 的 PR 标题和正文草稿，供提交上游 PR 时直接使用。

## 许可证

独立插件与本仓库为 MIT + NO CLAUDE License（MITNC-1.0），见 [LICENSE](LICENSE)。派生的 dsh-ops 整包保留上游 MIT 许可与声明，新增 UI 代码以 MIT 回馈上游。
