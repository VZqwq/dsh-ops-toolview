[English](README_toolview.md) | [简体中文](README_toolview_zhcn.md) | *繁體中文*

# @vzqwq/dsh-ops_toolview 的 ops 工具圖示

本目錄是 [dsh-ops](https://github.com/T-Auto/dsh-ops) 0.5.12 的修改版，唯一改動是給每個 `ops_*` 工具呼叫行換上圖示：直接沿用 DeepSeek Harness（DSH）內建對應工具同款圖示。上游其餘檔案、預設、原生載荷與設定項都沒有動。

dsh-ops 本體說明見 [README.md](README.md) 與 [README.en.md](README.en.md)。

## 改動內容

- `upstream/src/ui/settings/toolview.tsx`：新增 Client 模組，把全部 22 個 `ops_*` 工具對應到 DSH 原生圖示族（`bash`、`grep` / `glob`、`read`、`edit` / `write`、通用行），在 `tool.call.toolview` 插槽裡按工具名稱逐個註冊行元件。
- `upstream/src/ui/settings/index.tsx`：在 `apply` 中呼叫 `registerOpsToolviews(ctx)`。
- `upstream.patch`：針對 dsh-ops v0.5.12 的統一 diff，供 [PR.md](PR.md) 裡向上游提 PR 使用。
- `lib/client.js`：與補丁等價的編譯產物，可直接安裝。
- `cordis.patch.yml`、`package.json`、`dsh-plugin.json`：套件標識改為 `@vzqwq/dsh-ops_toolview`。

## 安裝

先移除原版 `dsh-ops` bundle（兩者佔用同一批工具名稱），再安裝本目錄：

```sh
dsh plugin add "link:$(pwd)"
```

## 測試

在倉庫根目錄執行 `node --test test.mjs`，驗證兩個套件全部 22 個工具對應與圖示，並核對 `upstream.patch` 包含兩處檔案改動。

## 授權

上游 dsh-ops 為 MIT，見 [LICENSE](LICENSE) 與 [NOTICE](NOTICE)。`upstream/src/ui/settings/toolview.tsx` 中新增的 UI 程式碼以同樣的 MIT 授權回饋上游。
