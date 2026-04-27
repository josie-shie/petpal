---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
  - "src/**/*.scss"
---

# SCSS Modules 規範

## 禁止事項
- 不使用 Tailwind CSS，不輸出任何 className="..." 含 Tailwind utility class
- 不使用 inline style（除非動態數值無法用 CSS variable 表達）
- 不使用 global CSS class，所有樣式寫在 `.module.scss`

## 命名
- SCSS class 使用 camelCase（`petCard`、`headerTitle`）
- 一個元件一個 `.module.scss`，與元件同名

## 變數
- 顏色、spacing 一律使用 `src/styles/variables.scss` 中定義的 CSS 變數
- 引入方式：`@use '../../styles/variables' as *;`（路徑依深度調整）
- 不寫死 hex 色碼，用變數名稱取代

## 設計系統色票（來自 variables.scss）
- `$color-dog`: #F5D5B3（米橘）
- `$color-cat`: #C8DDD8（鼠尾草綠）
- `$color-accent`: #D4DCB8（淡黃綠）
- `$color-blue-gray`: #CFDCE0（淡藍灰）
- `$color-neutral`: #8C8C8C（中性灰）
- `$color-text`: #2D2D2D（深炭黑）
- `$color-white`: #FFFFFF
