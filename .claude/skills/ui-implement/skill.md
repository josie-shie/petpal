---
name: ui-implement
description: 當任務包含「實作元件」、「建頁面」、「設計 layout」、「新增 UI」、「做畫面」等關鍵詞時，先用 ui-ux-pro-max 規劃設計，確認後才開始寫程式碼。
---

在實作任何 UI 元件或頁面之前，請先不要直接寫程式碼。

## 步驟一：設計規劃（ui-ux-pro-max）

使用 ui-ux-pro-max skill 進行設計規劃，包含：
- 版面結構與排版建議
- 間距、字體大小、視覺層次
- 色彩搭配（參考專案色票）
- Responsive 考量（mobile-first）
- 互動狀態（hover、active、disabled）

## 步驟二：確認設計方向

整理規劃結果，向使用者說明：
- 打算怎麼排版
- 使用哪些色票變數
- 有哪些互動狀態要處理

等使用者確認後才進入步驟三。

## 步驟三：實作

按照確認的設計方向撰寫程式碼，遵守以下規範：
- 框架：Next.js 15 + TypeScript
- 樣式：SCSS Modules（不使用 Tailwind）
- 色彩與間距引用 `styles/variables.scss` 變數
- 元件命名：PascalCase，SCSS class 用 camelCase
