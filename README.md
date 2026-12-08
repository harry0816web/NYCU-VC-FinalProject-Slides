# NYCU Video Compression Final Project — GVC1D

這個專案包含 GVC1D 論文報告、HEVC／VVC 對照實驗與影片示範。投影片使用 open-slide，以 React 和 TypeScript 撰寫。

## 安裝與預覽

需要 Git、Node.js 22.12 以上及 npm。執行 `npm ci` 會依照 lockfile 安裝 open-slide 和其他依賴。

```bash
git clone https://github.com/harry0816web/NYCU-VC-FinalProject-Slides.git
cd NYCU-VC-FinalProject-Slides
npm ci
npm run dev
```

開啟終端機顯示的網址，選擇 **GVC1D | Paper Report**。本機預設網址是 `http://localhost:5173/s/gvc1d-paper-report`。存檔後開發伺服器會重新載入。用方向鍵換頁，按 F 進入全螢幕，按 Esc 離開。

## 用自己的 agent 編輯

1. 在 repo 根目錄開啟 Codex、Claude Code 或其他能讀寫本機檔案的 agent。登入自己的 agent 帳號。
2. 指定要改的頁碼或標題，請 agent 先讀 `AGENTS.md` 和 `.agents/skills/slide-authoring/SKILL.md`，再查下表的來源。Claude Code 也可以透過 `CLAUDE.md` 和 `.claude/skills/` 讀取同一套規則。
3. 請 agent 修改 [投影片原始檔](./slides/gvc1d-paper-report/index.tsx)。檔案末尾的 `export default` 決定頁序，講稿放在與頁序對齊的 `notes` 陣列。投影片引用的素材放在 [assets](./slides/gvc1d-paper-report/assets/)。
4. 在 open-slide 查看結果，並在提交前執行 `npm run build`。若 Inspector 對共用元件顯示 `element has no editable text`，請在目標頁的 JSX 修改傳給元件的文字，例如 `<Sheet>` 的 `title` 和 `section`。

可直接交給 agent 的指令範例：

> 請讀 AGENTS.md 和 slide-authoring 技能，根據 sources/summary.csv 核對「Lower LPIPS at a cost in MS-SSIM」頁面的數字與講稿。只修改這一頁和對應的 notes，並執行 npm run build。

## 參考資料

| 路徑 | 用途 |
| --- | --- |
| [sources/GVC1D.pdf](./sources/GVC1D.pdf) | 核對論文的方法、圖表與原始結果 |
| [sources/codex-ppt.md](./sources/codex-ppt.md) | 報告整理與投影片草稿 |
| [sources/summary.csv](./sources/summary.csv) | 本組實驗的碼率、LPIPS 和 MS-SSIM，投影片也直接讀取此檔 |
| [sources/demo/](./sources/demo/) | 編碼器畫面比較影片 |
| [sources/exp-results/](./sources/exp-results/) | 實驗裁切、靜態比較圖與動態示例 |

## 提交修改

從最新的 `main` 建立自己的分支，預覽並確認 build 通過後，推送分支並開 Pull Request。若有多位組員同時修改同一個 TSX 檔，先在組內分配頁面。

`npm run preview` 可預覽 build 的成品。若需要重新同步專案內的 open-slide 技能，執行 `npm run sync:skills`。
