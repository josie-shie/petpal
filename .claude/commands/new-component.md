---
description: 建立一個新的 React 元件，包含 TypeScript 檔案與對應的 SCSS Module
argument-hint: [元件名稱，PascalCase，例如 PetCard]
---

根據 $ARGUMENTS 建立一個新元件，步驟如下：

1. 在 `src/components/$ARGUMENTS/` 建立資料夾
2. 建立 `src/components/$ARGUMENTS/$ARGUMENTS.tsx`，內容為：
   - `'use client'`（若需要互動，否則省略）
   - import styles from `./$ARGUMENTS.module.scss`
   - 定義 Props interface（若無 props 則省略）
   - export default function $ARGUMENTS
3. 建立 `src/components/$ARGUMENTS/$ARGUMENTS.module.scss`，內容為：
   - `@use '../../styles/variables' as *;`（路徑視深度調整）
   - 一個對應 root element 的 class，camelCase 命名

建立完成後顯示兩個檔案的完整路徑。
