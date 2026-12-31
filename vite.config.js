import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// "./" keeps the site working on GitHub Pages, in a subfolder, or on its own domain.
export default defineConfig({ base: './', plugins: [vue()] })
