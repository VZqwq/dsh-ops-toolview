[English](README_toolview.md) | *简体中文* | [繁体中文](README_toolview_zhtw.md)

# @vzqwq/dsh-ops_toolview 的 ops 工具图标

本目录是 [dsh-ops](https://github.com/T-Auto/dsh-ops) 0.5.12 的修改版，唯一改动是给每个 `ops_*` 工具调用行换上图标：直接沿用 DeepSeek Harness（DSH）内置对应工具同款图标。上游其余文件、预设、原生载荷与配置项都没有动。

dsh-ops 本体说明见 [README.md](README.md) 与 [README.en.md](README.en.md)。

## 改动内容

- `upstream/src/ui/settings/toolview.tsx`：新增 Client 模块，把全部 22 个 `ops_*` 工具映射到 DSH 原生图标族（`bash`、`grep` / `glob`、`read`、`edit` / `write`、通用行），在 `tool.call.toolview` 插槽里按工具名逐个注册行组件。
- `upstream/src/ui/settings/index.tsx`：在 `apply` 中调用 `registerOpsToolviews(ctx)`。
- `upstream.patch`：针对 dsh-ops v0.5.12 的统一 diff，供 [PR.md](PR.md) 里向上游提 PR 使用。
- `lib/client.js`：与补丁等价的编译产物，可直接安装。
- `cordis.patch.yml`、`package.json`、`dsh-plugin.json`：包标识改为 `@vzqwq/dsh-ops_toolview`。

## 安装

先移除原版 `dsh-ops` bundle（两者占用同一批工具名），再安装本目录：

```sh
dsh plugin add "link:$(pwd)"
```

## 测试

在仓库根目录运行 `node --test test.mjs`，校验两个包全部 22 个工具映射与图标，并核对 `upstream.patch` 包含两处文件改动。

## 许可证

上游 dsh-ops 为 MIT，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。`upstream/src/ui/settings/toolview.tsx` 中新增的 UI 代码以同样的 MIT 许可回馈上游。
