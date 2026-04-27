# PetPal

寵物健康追蹤 web app，目標是協助飼主集中管理分散的寵物健康資訊，未來將串聯獸醫端。

Figma 設計稿：https://www.figma.com/design/FLBdeXIgwDRScnqBBRMuXf/Petpal

## 技術棧

- Framework：Next.js 15 + TypeScript
- Styling：SCSS Modules（每個元件一個 `.module.scss`，不使用 Tailwind）
- UI 元件：Radix UI（headless，無預設樣式）
- 資料：目前使用 mock data

## 設計系統

### 色票（來自 Figma）

- 米橘（dog card）：`#F5D5B3`
- 鼠尾草綠（cat card）：`#C8DDD8`
- 淡黃綠（accent）：`#D4DCB8`
- 淡藍灰：`#CFDCE0`
- 中性灰：`#8C8C8C`
- 深炭黑（文字）：`#2D2D2D`
- 白底：`#FFFFFF`

### Nav bar icons（底部導覽）

Paw（首頁）/ Medical records / QR Code / Reminders / Profile

## 資料夾結構

```
src/
├── app/                  # Next.js App Router 頁面
│   ├── pets/
│   ├── pets/[id]/
│   ├── records/
│   ├── reminders/
│   └── qrcode/
├── components/           # 共用元件
├── styles/               # 全域樣式
│   ├── globals.scss
│   └── variables.scss    # 色票、spacing 變數
├── types/                # TypeScript 型別定義
└── data/                 # Mock data
```

## 命名規範

- 元件資料夾與檔案：PascalCase（`PetCard/PetCard.tsx`）
- SCSS module：與元件同名（`PetCard.module.scss`）
- 工具函式：camelCase

## 開發原則

- 不使用 Tailwind，所有樣式寫在 SCSS Modules
- 色票和 spacing 統一定義在 `styles/variables.scss`，用 CSS 變數管理
- Radix UI 只提供互動邏輯，外觀完全由 SCSS 控制
- 目前飼主端 MVP，暫不處理 auth
