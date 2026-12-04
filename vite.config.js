import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths so the site works under a sub-path such as GitHub Pages (/wedding/)
  base: './',
  plugins: [vue(), tailwindcss()],
})
