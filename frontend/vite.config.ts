import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// 与个人主站保持一致：相对路径 base + 输出到仓库根 docs/（GitHub Pages 发布目录）
export default defineConfig({
  base: './',
  build: {
    outDir: '../docs',
    emptyOutDir: true,
  },
  plugins: [tailwindcss(), react()],
})
