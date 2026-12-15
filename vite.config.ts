// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/goal-planner/',  // ← نام ریپازیتوری شما اینجاست
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})