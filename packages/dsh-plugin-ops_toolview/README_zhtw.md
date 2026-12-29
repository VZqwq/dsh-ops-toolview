[English](README.md) | [简体中文](README_zhcn.md) | *繁體中文*

# @vzqwq/dsh-plugin-ops_toolview

為 [dsh-ops](https://github.com/T-Auto/dsh-ops) 的每個 `ops_*` 工具配上 DeepSeek Harness（DSH）內建對應工具同款圖示。這是獨立的 Web Client 外掛，不修改也不替換 dsh-ops 本體。

## 功能

- 把 dsh-ops 0.5.12 的全部 22 個 `ops_*` 工具對應到 `@deepseek-ai/dsh-client-ui-primitives/client` 的原生圖示：`ops_bash` 用 `bash` 的圖示，`ops_grep` 與 `ops_glob` 用 `grep` / `glob` 的圖示，`ops_read_files` 用 `read` 的圖示，`ops_edit_file` 與 `ops_write_file` 用 `edit` / `write` 的圖示，沒有內建對應的工具沿用通用行圖示。
- 在按工具名稱分發的 `tool.call.toolview` 插槽中逐個註冊行元件，保留原有的展開收合、摘要、參數與結果顯示。
- 沒有 Host 側邏輯、不連網、不引入額外依賴。

## 前置條件

- DeepSeek Harness（DSH）`0.4.0-rc.1` 及以上，Web profile。
- 已安裝並啟用 `dsh-ops`，且這些工具對 Agent 可見。

## 用法

在外掛管理器裡安裝這個 bundle，或執行：

```sh
dsh plugin add @vzqwq/dsh-plugin-ops_toolview
```

若熱更新沒有重組 Client 模組，重啟 DSH。呼叫任意 `ops_*` 工具，對話裡那一行就會顯示對應的原生圖示。

## 設定

沒有設定項。想單獨改某個圖示，編輯 `client.js` 裡的 `TOOL_FAMILY` 或 `ICON_FAMILY` 後重載 Client 模組。

## 從原始碼安裝

```sh
git clone https://github.com/VZqwq/dsh-ops-toolview.git
cd dsh-ops-toolview/packages/dsh-plugin-ops_toolview
dsh plugin add "link:$(pwd)"
```

## 開發與測試

`client.js` 是由 `window.__ModuleLoader__` 載入的純 CommonJS 瀏覽器模組，`react` 與 `@deepseek-ai/dsh-client-ui-primitives/client` 從宿主模組表取得。在倉庫根目錄執行 `node --test test.mjs`，可檢查全部 dsh-ops 工具都有對應、圖示名稱都存在於 primitives 匯出中。

## 授權

MIT + NO CLAUDE License（MITNC-1.0），見 [LICENSE](LICENSE)。
