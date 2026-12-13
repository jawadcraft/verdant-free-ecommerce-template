import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The repository name determines the GitHub Pages project path.
const repoName = 'verdant-free-ecommerce-template'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? `/${repoName}/` : '/',
})
