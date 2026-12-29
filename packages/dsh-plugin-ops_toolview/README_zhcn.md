[English](README.md) | *简体中文* | [繁体中文](README_zhtw.md)

# @vzqwq/dsh-plugin-ops_toolview

给 [dsh-ops](https://github.com/T-Auto/dsh-ops) 的每个 `ops_*` 工具配上 DeepSeek Harness（DSH）内置对应工具同款图标。这是独立的 Web Client 插件，不修改也不替换 dsh-ops 本体。

## 功能

- 把 dsh-ops 0.5.12 的全部 22 个 `ops_*` 工具映射到 `@deepseek-ai/dsh-client-ui-primitives/client` 里的原生图标：`ops_bash` 用 `bash` 的图标，`ops_grep` 和 `ops_glob` 用 `grep` / `glob` 的图标，`ops_read_files` 用 `read` 的图标，`ops_edit_file` 和 `ops_write_file` 用 `edit` / `write` 的图标，没有内置对应的工具沿用通用行图标。
- 在按工具名分发的 `tool.call.toolview` 插槽中逐个注册行组件，保留原有的展开收起、摘要、参数和结果展示。
- 没有 Host 侧逻辑、不联网、不引入额外依赖。

## 前置条件

- DeepSeek Harness（DSH）`0.4.0-rc.1` 及以上，Web profile。
- 已安装并启用 `dsh-ops`，且这些工具对 Agent 可见。

## 用法

在插件管理器里安装这个 bundle，或执行：

```sh
dsh plugin add @vzqwq/dsh-plugin-ops_toolview
```

如果热更新没有重组 Client 模块，重启 DSH。调用任意 `ops_*` 工具，对话里那一行就会显示对应的原生图标。

## 配置

没有配置项。想单独改某个图标，编辑 `client.js` 里的 `TOOL_FAMILY` 或 `ICON_FAMILY` 后重载 Client 模块。

## 从源码安装

```sh
git clone https://github.com/VZqwq/dsh-ops-toolview.git
cd dsh-ops-toolview/packages/dsh-plugin-ops_toolview
dsh plugin add "link:$(pwd)"
```

## 开发与测试

`client.js` 是由 `window.__ModuleLoader__` 加载的纯 CommonJS 浏览器模块，`react` 和 `@deepseek-ai/dsh-client-ui-primitives/client` 从宿主模块表取用。在仓库根目录运行 `node --test test.mjs`，可检查全部 dsh-ops 工具都有映射、图标名都存在于 primitives 导出中。

## 许可证

MIT + NO CLAUDE License（MITNC-1.0），见 [LICENSE](LICENSE)。
