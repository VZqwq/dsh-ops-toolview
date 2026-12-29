[English](README.md) | [简体中文](README_zhcn.md) | *繁體中文*

# dsh-ops-toolview

為 [dsh-ops](https://github.com/T-Auto/dsh-ops) 的每個 `ops_*` 工具配上 DeepSeek Harness（DSH）內建對應工具同款圖示，同一個倉庫提供兩個版本。

| 套件 | 目錄 | 說明 |
| --- | --- | --- |
| `@vzqwq/dsh-plugin-ops_toolview` | `packages/dsh-plugin-ops_toolview` | 獨立 Client 外掛，與原版 dsh-ops 一起裝，不改動上游檔案。 |
| `@vzqwq/dsh-ops_toolview` | `packages/dsh-ops_toolview` | 改過的 dsh-ops 0.5.12 整包，內建圖示，另附上游補丁與 PR 文案。 |

## 圖示對應

全部 22 個 `ops_*` 工具直接複用 DSH 原生圖示：`bash` 系用 `IconApiOutlineRegular`，`grep` / `glob` 系用 `IconSearchOutlineRegular`，`read` 系用 `IconBrowseOutlineRegular`，`edit` / `write` 系用 `IconEditOutlineRegular`，沒有內建對應的沿用通用行圖示 `IconSparkleRegular`。展開收合、摘要、參數與結果顯示保持不變。

## 安裝

二選一，不要同時裝：

```sh
# 獨立外掛，與原版 dsh-ops 共存
dsh plugin add @vzqwq/dsh-plugin-ops_toolview

# 或改過的 dsh-ops 整包（先移除原版 dsh-ops）
dsh plugin add "link:packages/dsh-ops_toolview"
```

## 測試

```sh
node --test test.mjs
```

驗證兩個套件全部 22 個工具對應與圖示，並核對 `upstream.patch` 能套用到 dsh-ops v0.5.12。

## 上游 PR

[packages/dsh-ops_toolview/PR.md](packages/dsh-ops_toolview/PR.md) 放補丁與給 `T-Auto/dsh-ops` 的 PR 標題和正文草稿，供提交上游 PR 時直接使用。

## 授權

獨立外掛與本倉庫為 MIT + NO CLAUDE License（MITNC-1.0），見 [LICENSE](LICENSE)。衍生的 dsh-ops 整包保留上游 MIT 授權與聲明，新增 UI 程式碼以 MIT 回饋上游。
